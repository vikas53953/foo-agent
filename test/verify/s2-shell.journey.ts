// Spec: 03-shell-1 §3.4 left shell, 03-shell-2 §3.6.2 chat header, §3.7 right shell; CR-0074 (sprint 2 Grok reskin, F01,
// G4-settings#2). foo-verify journey for the shell lane: the home chat with the details panel at 1440×900, light and dark,
// and a narrow window. Run:
//   xvfb-run -a pnpm tsx scripts/foo-verify.ts test/verify/s2-shell.journey.ts
import type { Verify } from '../../scripts/foo-verify';
import { TID } from '../../src/shared/testids';
import { openChat, openWorld, rest, setTheme, settle, windowSize } from '../fidelity/capture';

export default async function journey(v: Verify): Promise<void> {
  const { app, page } = await v.launch();
  await openWorld(app, page);
  await windowSize(app, page, 1440, 900);
  await openChat(page, 'foo');
  const panel = page.getByTestId(TID.chatHeaderPanel);
  if ((await panel.count()) && (await panel.getAttribute('aria-pressed')) !== 'true') await panel.click();
  for (const theme of ['dark', 'light'] as const) {
    await setTheme(page, theme);
    await rest(page);
    await settle(page);
    await v.shot(`home-${theme}`);
  }
  await setTheme(page, 'dark');
  await windowSize(app, page, 720, 800);
  await rest(page);
  await v.shot('narrow-dark');
  v.note(`status line texts: ${await page.getByTestId(TID.chatHeaderStatus).innerText()}`);
}
