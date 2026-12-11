// Spec: 04 §17.1, §17.3 (the action row under the latest answer: Copy, Write again, Good, Bad), 04 §1.6 + 03-shell-2 §3.6.4
// (stick to bottom: only the user leaves the end); PC gate G2-chat #12 (ba489ad, XS one-pane window): after a long answer the
// sweep could not click Copy or Write again ("locator.click: Timeout 3000ms exceeded") and the list jumped. Fake AI (08-3 §22.3).
import Database from 'better-sqlite3';
import { join } from 'node:path';
import { expect, test, type ElectronApplication, type Page } from '@playwright/test';
import { TID } from '../../src/shared/testids';
import { openChat, openWorld } from '../fidelity/capture';
import { intake, launchWithFakeAi, VERIFY_OK } from './fakeAi';
import type { testDirs } from './launch';
import { settleSeededJobs } from './m4-start';

const ASK_0 = 'kal office jaana hai';
const SAY_0 = 'Mood off hona normal hai yaar, par kal ka din tumhare haath mein hai.';
const ASK = 'Write me a 3 paragraph story about a tiger';
const PARA =
  'Sheru the tiger was tired of eating the same plain meat every day in the jungles of Hyderabad. One evening, a warm, ' +
  'spicy smell drifted in from a village wedding, and his nose led him straight to a giant pot of biryani. He hid behind ' +
  'a banyan tree, watched the old cook layer rice and masala, and decided right there that he would learn to make it.';
const SAY = `${PARA}\n\n${PARA}\n\n${PARA}`;

let app: ElectronApplication;
let page: Page;
let dirs: ReturnType<typeof testDirs>;
let refs: Record<string, string>;

function emptyChat(chatId: string): void {
  const db = new Database(join(dirs.FOO_DATA_DIR, 'data', 'foo.db'));
  try {
    db.pragma('foreign_keys = OFF');
    for (const table of ['cards', 'messages', 'jobs']) db.prepare(`DELETE FROM ${table} WHERE chat_id = ?`).run(chatId);
  } finally {
    db.close();
  }
}

/** The PC gate's G2 window: the XS one-pane layout (~635×500 CSS px). */
async function setSize(width: number, height: number): Promise<void> {
  await app.evaluate(({ BrowserWindow }, [w, h]) => BrowserWindow.getAllWindows()[0]!.setContentSize(w!, h!), [width, height]);
  await page.waitForFunction((w) => window.innerWidth === w, width);
}

test.beforeAll(async () => {
  const run = await launchWithFakeAi([
    VERIFY_OK,
    intake(ASK_0, SAY_0),
    intake(ASK, `${SAY}\nSuggestions: Make it funnier | Tell it in Hindi | Give me a recipe`),
  ]);
  app = run.app;
  dirs = run.dirs;
  page = await app.firstWindow();
  refs = await openWorld(app, page);
  await settleSeededJobs(page, refs);
  emptyChat(refs.news!);
});
test.afterAll(async () => app?.close());

test('G2 fix: Copy, Write again, Good and Bad under a long answer take the click at XS, and the list does not jump', async () => {
  await openChat(page, 'News & X');
  await setSize(635, 500);
  await expect(page.getByTestId(TID.chatHeaderBack)).toBeVisible();
  const field = page.getByTestId(TID.composerField);
  for (const [ask, say] of [
    [ASK_0, 'Mood off hona'],
    [ASK, 'banyan tree'],
  ] as const) {
    await field.pressSequentially(ask);
    await field.press('Enter');
    await expect(page.getByTestId(TID.bubbleHelper).filter({ hasText: say })).toBeVisible();
  }
  const log = page.getByTestId(TID.threadLog);
  const scrollTop = () => log.evaluate((el) => el.scrollTop);
  // The PC sweep's reach (test/real-pc/foo-drive.js): the first control with that test id in the log, which is the older
  // answer's (its action row shows on hover only), scrolled into view, the row hovered, then the control hovered and clicked.
  for (const tid of [TID.bubbleActionsCopy, TID.bubbleActionsRetry, TID.bubbleActionsGood, TID.bubbleActionsBad]) {
    const target = log.getByTestId(tid).first();
    await target.scrollIntoViewIfNeeded({ timeout: 2_000 });
    const at = await scrollTop();
    const host = await target.evaluate((el) => {
      let a = el.parentElement;
      while (a && getComputedStyle(a).pointerEvents === 'none') a = a.parentElement;
      const r = (a ?? el).getBoundingClientRect();
      return [r.x + r.width / 2, r.y + Math.min(r.height / 2, 12)] as const;
    });
    await page.mouse.move(host[0], host[1]);
    await page.waitForTimeout(300);
    await target.hover({ timeout: 2_000 });
    await page.waitForTimeout(500);
    // The list stays where the scroll put it: only the user leaves (or returns to) the end.
    expect(await scrollTop()).toBe(at);
    // Copy is really pressed; Write again and Good only prove they take the click (a real retry needs another fake turn).
    await target.click({ timeout: 3_000, trial: tid !== TID.bubbleActionsCopy });
    expect(await scrollTop()).toBe(at);
  }
});
