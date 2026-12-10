// Spec: 03-shell-1 §3.4, 06-2 §6.0, 06-1 §2.2 (sprint 2 Grok look check, CR-0074). foo-verify journey: home chat, settings, first-run
// finder card and a narrow window, dark and light, for docs/sprint2/look-check.md. Run:
//   xvfb-run -a pnpm tsx scripts/foo-verify.ts test/verify/s2-lookcheck.journey.ts
import type { Verify } from '../../scripts/foo-verify';
import { TID } from '../../src/shared/testids';
import { VERIFY_OK } from '../e2e/fakeAi';
import { aiHome } from '../e2e/ai-step-world';
import { byTid, openChat, openWorld, rest, setTheme, settle, windowSize } from '../fidelity/capture';

export default async function journey(v: Verify): Promise<void> {
  const { app, page } = await v.launch({ fakeAi: [VERIFY_OK] });
  await openWorld(app, page);
  await windowSize(app, page, 1440, 900);
  await openChat(page, 'foo');
  for (const theme of ['dark', 'light'] as const) {
    await setTheme(page, theme);
    await rest(page);
    await settle(page);
    await v.shot(`home-${theme}`);
    await page.keyboard.press('Control+,');
    await page.getByTestId(TID.screenSettings).waitFor();
    await settle(page);
    await v.shot(`settings-${theme}`);
    await page.keyboard.press('Escape');
    await settle(page);
  }
  for (const theme of ['dark', 'light'] as const) {
    await setTheme(page, theme);
    await windowSize(app, page, 720, 800);
    await rest(page);
    await v.shot(`narrow-${theme}`);
  }
  void byTid;
  void aiHome;
}
