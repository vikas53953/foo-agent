// Spec: 03-shell-1 §3.4 left shell as re-skinned by CR-0074 (Grok F01): the open chat's bot tile is the current one and a
// tap on it still answers (focus to the composer, thread to the newest message), 03-shell-2 §3.9.3 (opening a chat moves
// focus to the composer). Plus the QA checker's control-over-text rule (test/qa-explore/inpage.js) on clipped one-line text:
// PC gate G1 run on ba489ad (10 Dec) failed the bot tile with "NO VISIBLE EFFECT" and reported the choice card's option
// over the chat row preview, whose ellipsis-clipped text range ran on into the chat pane.
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type {} from '../../src/shared/ipc';
import { launch } from './launch';

const INPAGE = readFileSync(join(__dirname, '..', 'qa-explore', 'inpage.js'), 'utf8');

async function start() {
  const app = await launch();
  const page = await app.firstWindow();
  await page.getByTestId('titlebar-strip').waitFor();
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setContentSize(1000, 420));
  await page.evaluate(() => window.__fooTest!.seed('demo'));
  await expect(page.getByTestId('sidebar-bot-tile').first()).toBeVisible();
  return { app, page };
}

const atBottom = (page: Page) => page.getByTestId('thread-log').evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight < 4);

test('S2 bot tile: tapping the open chat’s tile moves focus to the composer and shows the newest message', async () => {
  const { app, page } = await start();
  const tile = page.getByTestId('sidebar-bot-tile').first();
  await tile.click();
  await expect(tile).toHaveAttribute('aria-current', 'true');
  await expect(tile).toHaveAttribute('data-state', 'selected');
  await expect(page.getByTestId('thread-log')).toBeVisible();
  // Read back up the thread, then tap the same tile again.
  expect(await page.getByTestId('thread-log').evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(40);
  await page.getByTestId('thread-log').hover();
  await expect
    .poll(async () => {
      await page.mouse.wheel(0, -600);
      return atBottom(page);
    })
    .toBe(false);
  await page.getByTestId('thread-log').focus();
  await tile.click();
  await expect(page.getByTestId('composer-field')).toBeFocused();
  await expect.poll(() => atBottom(page), { timeout: 5_000 }).toBe(true);
  await expect(tile).toHaveAttribute('aria-current', 'true');
  await app.close();
});

test('QA checker: a control beside one-line clipped text is not "over" it; a control on the visible words still is', async () => {
  const { app, page } = await start();
  await page.evaluate(INPAGE);
  const found = await page.evaluate(() => {
    const host = document.createElement('div');
    host.setAttribute('style', 'position:fixed;left:0;top:0;width:600px;height:200px;z-index:99999;background:#000');
    // A 200-wide row whose one line of text is far longer, clipped with an ellipsis (as chatlist-row-preview is).
    host.innerHTML =
      '<div style="position:absolute;left:0;top:20px;width:200px;overflow:hidden"><span id="qa-clip" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:16px sans-serif">' +
      'All set, I am here whenever you need me, ask me anything at all or try one of these suggestions below'.repeat(2) +
      '</span></div>' +
      // A button past the clip, on the same line: not over any text a person can see.
      '<button id="qa-beside" style="position:absolute;left:320px;top:10px;width:120px;height:40px">Beside</button>' +
      // A button on the visible words: still a real overlap.
      '<button id="qa-on" style="position:absolute;left:40px;top:60px;width:120px;height:40px;opacity:0.9">On</button>' +
      '<span id="qa-under" style="position:absolute;left:20px;top:70px;white-space:nowrap;font:16px sans-serif">Visible words under it</span>';
    document.body.append(host);
    const qa = (window as unknown as { __qa: { controlOverText(): { control: string; text: string }[] } }).__qa;
    const issues = qa.controlOverText();
    host.remove();
    return issues.map((i) => `${i.control} | ${i.text}`);
  });
  expect(found.filter((f) => f.includes('"Beside"'))).toEqual([]);
  expect(found.filter((f) => f.includes('"On"'))).toHaveLength(1);
  await app.close();
});
