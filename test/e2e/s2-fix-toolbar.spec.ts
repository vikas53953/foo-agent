// Spec: 04 §9.2 (hover toolbar: 40px hit areas outside the bubble on the far side), §17 (action row under a reply), 02 F5
// (`--icon-btn` visual inside a 40 hit box); CR-0074 (FS01: a quiet tray 6px beside the bubble, vertically centred). Bug from
// the real-PC gate (G1 first run, sweep step 29): React and More options overlapped by 4 × 40 px. The checks follow
// test/qa-explore/inpage.js (`controls-overlap`, `control-over-text`). Every reply comes from the fake AI (FOO_FAKE_AI,
// 08-3 §22.3); no test reaches a real AI or the network.
import { expect, test, type Locator, type Page } from '@playwright/test';
import type {} from '../../src/shared/ipc';
import { TID } from '../../src/shared/testids';
import { intake, launchWithFakeAi } from './fakeAi';
import { settleSeededJobs } from './m4-start';
import { typeInComposer } from './typeInComposer';

const byTid = (id: string) => `[data-testid="${id}"]`;
/** The engine's hold before a reply streams (08-4 §25.5 item 2). */
const HOLD_MS = 1500;
const ANSWER = 'The train to Pune leaves at 7:10 from Dadar and gets in by 10:45. I kept the window seat you like.';

type Box = { left: number; top: number; right: number; bottom: number };
const box = (l: Locator) =>
  l.evaluate((el): Box => {
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  });
/** How far two boxes overlap on each axis; both above zero means they intersect. */
const overlap = (a: Box, b: Box) => ({
  x: Math.min(a.right, b.right) - Math.max(a.left, b.left),
  y: Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top),
});
const intersects = (a: Box, b: Box, slack = 0.5) => {
  const o = overlap(a, b);
  return o.x > slack && o.y > slack;
};

const advance = (page: Page, ms: number) => page.evaluate((n) => window.__fooTest!.clock.advance(n), ms);

async function replyRow(page: Page): Promise<Locator> {
  await page
    .getByTestId(TID.chatlistRow)
    .filter({ has: page.getByTestId(TID.chatlistRowName).getByText('foo', { exact: true }) })
    .first()
    .click();
  await expect(page.getByTestId(TID.composerField)).toHaveAttribute('contenteditable', 'true', { timeout: 15_000 });
  await typeInComposer(page, 'when is the train to Pune');
  await page.keyboard.press('Enter');
  const reply = page
    .locator(`${byTid(TID.threadLog)} [data-message-id]`)
    .filter({ has: page.getByTestId(TID.bubbleFoo).filter({ hasText: ANSWER }) });
  await expect
    .poll(async () => {
      await advance(page, HOLD_MS + 100);
      return reply.count();
    })
    .toBeGreaterThan(0);
  await advance(page, 2_000);
  return reply.last();
}

for (const [width, height] of [
  [1280, 800],
  // The one-pane layout the real-PC G2 window shows.
  [635, 500],
] as const) {
  test(`CR-0074 · the hover toolbar's buttons never overlap each other, the reply's words or its action row (${width}×${height})`, async () => {
    const { app } = await launchWithFakeAi([intake('train to Pune', ANSWER)]);
    const page = await app.firstWindow();
    await page.getByTestId(TID.titlebarStrip).waitFor();
    const { refs } = await page.evaluate(() => window.__fooTest!.seed('ux-world'));
    await expect(page.getByTestId(TID.chatlistRow).first()).toBeVisible();
    await settleSeededJobs(page, refs);
    const resize = async (w: number, h: number) => {
      await app.evaluate(({ BrowserWindow }, [cw, ch]) => BrowserWindow.getAllWindows()[0]!.setContentSize(cw, ch), [w, h] as const);
      await page.waitForFunction((cw) => window.innerWidth === cw, w);
    };
    // The chat is opened in the two-pane layout; the narrow run then shrinks the window around the open chat.
    await resize(1280, 800);
    const row = await replyRow(page);
    await resize(width, height);
    await expect(row).toBeVisible();
    const bubble = row.getByTestId(TID.bubbleFoo);
    await bubble.hover();
    const react = row.getByTestId(TID.bubbleToolbarReact);
    const more = row.getByTestId(TID.bubbleToolbarMore);
    await expect(react).toBeVisible();
    await expect(more).toBeVisible();
    await page.waitForTimeout(300);

    // 1) The two 40px hit areas do not intersect (inpage.js `controls-overlap`).
    const [a, b] = [await box(react), await box(more)];
    expect(a.right - a.left).toBe(40);
    expect(b.right - b.left).toBe(40);
    expect(intersects(a, b), `React and More options overlap by ${JSON.stringify(overlap(a, b))}`).toBe(false);

    // 2) Neither button sits on the bubble, or on a line of its words (inpage.js `control-over-text`).
    const bub = await box(bubble);
    const lines = await bubble.evaluate((el) => {
      const out: Box[] = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode;
        if (!n.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        for (const r of range.getClientRects())
          if (r.width > 4 && r.height > 4) out.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
      }
      return out;
    });
    expect(lines.length).toBeGreaterThan(0);
    for (const [name, c] of [
      ['React', a],
      ['More options', b],
    ] as const) {
      expect(intersects(c, bub), `${name} covers the bubble`).toBe(false);
      for (const line of lines) expect(intersects(c, line), `${name} covers the reply's words`).toBe(false);
    }

    // 3) Neither button sits on the action row under the reply (Copy, Good answer, Not a good answer).
    const actions = row.getByRole('toolbar').getByRole('button');
    await expect(actions.first()).toBeVisible();
    for (const act of await actions.all()) {
      const r = await box(act);
      expect(intersects(a, r), 'React covers an action-row button').toBe(false);
      expect(intersects(b, r), 'More options covers an action-row button').toBe(false);
    }

    // The tray stays inside the chat pane.
    const pane = await box(page.getByTestId(TID.thread));
    expect(Math.max(a.right, b.right)).toBeLessThanOrEqual(pane.right + 0.5);
    await app.close();
  });
}
