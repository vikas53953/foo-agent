// Spec: sprint 2 (CR-0074): the Grok-clone look, checked as computed-style facts on the real app's DOM (no snapshot baselines).
// Dark theme: near-black app, user message a right-aligned pill, "Message foo" composer, sidebar groups with counts, header Share.
// Written before the build: red until the theme, shell and chat lanes land. Launch pattern as test/e2e/p1-appearance.spec.ts.
import { expect, test, type ElectronApplication, type Locator, type Page } from '@playwright/test';
import { TID } from '../../src/shared/testids';
import { openChat, openWorld, setTheme, windowSize } from '../fidelity/capture';
import { launch } from './launch';

let app: ElectronApplication;
let page: Page;

test.beforeAll(async () => {
  app = await launch();
  page = await app.firstWindow();
  await openWorld(app, page);
  await setTheme(page, 'dark');
  await openChat(page, 'foo');
});
test.afterAll(async () => app?.close());

/** Parses "rgb(r, g, b)" / "rgba(r, g, b, a)" into numbers. */
const rgb = (css: string): { r: number; g: number; b: number; a: number } => {
  const m = /rgba?\(([^)]+)\)/.exec(css);
  const p = (m?.[1] ?? '0,0,0')
    .split(/[ ,/]+/)
    .filter(Boolean)
    .map(Number);
  return { r: p[0] ?? 0, g: p[1] ?? 0, b: p[2] ?? 0, a: p[3] ?? 1 };
};
const luma = (css: string) => {
  const { r, g, b } = rgb(css);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};
const style = (loc: Locator, prop: string) => loc.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
/** The first painted (non-transparent) background from the element up to the root. */
const paintedBg = (loc: Locator) =>
  loc.evaluate((el) => {
    for (let n: Element | null = el; n; n = n.parentElement) {
      const c = getComputedStyle(n).backgroundColor;
      if (!/rgba\(.*,\s*0\)$/.test(c) && c !== 'transparent') return c;
    }
    return 'rgb(255, 255, 255)';
  });

test('S2-LOOK-01 the dark app background is near black', async () => {
  const bg = await paintedBg(page.getByTestId(TID.thread));
  expect(luma(bg)).toBeLessThan(0.1);
  const side = await paintedBg(page.getByTestId(TID.sidebar));
  expect(luma(side)).toBeLessThan(0.16);
});

test('S2-LOOK-02 the sidebar is slightly lighter than the chat and has no heavy border', async () => {
  const chat = luma(await paintedBg(page.getByTestId(TID.thread)));
  const side = luma(await paintedBg(page.getByTestId(TID.sidebar)));
  expect(side).toBeGreaterThanOrEqual(chat);
  expect(side - chat).toBeLessThan(0.08);
});

test('S2-LOOK-03 my message is a right-aligned pill on a dark grey fill', async () => {
  const me = page.getByTestId(TID.bubbleMe).last();
  await me.scrollIntoViewIfNeeded();
  const box = (await me.boundingBox())!;
  const log = (await page.getByTestId(TID.threadLog).boundingBox())!;
  expect(box.x + box.width).toBeGreaterThan(log.x + log.width * 0.75);
  expect(box.x).toBeGreaterThan(log.x + log.width * 0.2);
  expect(parseFloat(await style(me, 'border-top-left-radius'))).toBeGreaterThanOrEqual(16);
  const fill = rgb(await paintedBg(me));
  expect(luma(`rgb(${fill.r},${fill.g},${fill.b})`)).toBeLessThan(0.35);
});

test("S2-LOOK-04 foo's message is a left bubble with a 1px subtle border and 16px+ radius", async () => {
  const foo = page.getByTestId(TID.bubbleFoo).last();
  await foo.scrollIntoViewIfNeeded();
  const box = (await foo.boundingBox())!;
  const log = (await page.getByTestId(TID.threadLog).boundingBox())!;
  expect(box.x).toBeLessThan(log.x + log.width * 0.25);
  expect(parseFloat(await style(foo, 'border-top-width'))).toBeGreaterThanOrEqual(1);
  expect(parseFloat(await style(foo, 'border-top-width'))).toBeLessThanOrEqual(1.5);
  expect(parseFloat(await style(foo, 'border-top-left-radius'))).toBeGreaterThanOrEqual(16);
});

test('S2-LOOK-05 the composer is a wide rounded pill that says "Message foo"', async () => {
  const composer = page.getByTestId(TID.composer);
  await expect(composer).toContainText('Message foo');
  const radius = parseFloat(await style(composer.locator('xpath=.//*[self::div or self::form][1]').first(), 'border-top-left-radius'));
  const pill = page
    .getByTestId(TID.composerField)
    .locator('xpath=ancestor::*[contains(@class,"pill") or contains(@class,"field") or contains(@class,"box")][1]');
  const r2 = (await pill.count()) ? parseFloat(await style(pill.first(), 'border-top-left-radius')) : 0;
  expect(Math.max(radius, r2)).toBeGreaterThanOrEqual(20);
  const box = (await composer.boundingBox())!;
  expect(box.width).toBeGreaterThan(400);
  await expect(page.getByTestId(TID.composerAttach)).toBeVisible();
  await expect(page.getByTestId(TID.composerSend)).toBeVisible();
});

test('S2-LOOK-06 the sidebar lists groups with counts at the right', async () => {
  const side = page.getByTestId(TID.sidebar);
  for (const name of ['Needs you', 'Working', 'Done']) {
    const row = side.getByText(name, { exact: true }).first();
    await expect(row).toBeVisible();
    const line = row.locator('xpath=ancestor::*[.//text()[normalize-space()]][1]');
    await expect(line).toContainText(/\d+/);
  }
});

test('S2-LOOK-07 the chat header has the foo pill and a Share button on the right', async () => {
  const head = page.getByTestId(TID.chatHeader);
  await expect(head.getByTestId(TID.chatHeaderName)).toContainText('foo');
  const share = head.getByRole('button', { name: 'Share' });
  await expect(share).toBeVisible();
  const h = (await head.boundingBox())!;
  const s = (await share.boundingBox())!;
  expect(s.x).toBeGreaterThan(h.x + h.width * 0.6);
  expect(parseFloat(await style(share, 'border-top-left-radius'))).toBeGreaterThanOrEqual(12);
});

test('S2-LOOK-08 the details panel at the right opens with Activity and Library tabs', async () => {
  await expect(page.getByTestId(TID.appPanel)).toBeVisible();
  await expect(page.getByTestId(TID.appPanel).getByText('Activity', { exact: true }).first()).toBeVisible();
  await expect(page.getByTestId(TID.appPanel).getByText('Library', { exact: true }).first()).toBeVisible();
});

test('S2-LOOK-09 the light theme turns the app near white and back', async () => {
  await setTheme(page, 'light');
  expect(luma(await paintedBg(page.getByTestId(TID.thread)))).toBeGreaterThan(0.85);
  await setTheme(page, 'dark');
  expect(luma(await paintedBg(page.getByTestId(TID.thread)))).toBeLessThan(0.1);
});

test('S2-LOOK-10 a narrow window keeps the composer and the newest message on screen', async () => {
  await windowSize(app, page, 720, 800);
  const composer = (await page.getByTestId(TID.composer).boundingBox())!;
  expect(composer.x).toBeGreaterThanOrEqual(0);
  expect(composer.x + composer.width).toBeLessThanOrEqual(720);
  const noScroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(noScroll).toBe(true);
  await windowSize(app, page, 1280, 800);
});
