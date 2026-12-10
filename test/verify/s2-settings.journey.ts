// Spec: 06-2 §6.0 Settings frame, §6.2 Appearance, §6.8 Connections, §6.11 About (sprint 2 Grok look, CR-0074). foo-verify
// journey: open Settings with Ctrl+, and shoot Appearance, Connections and About in dark and light. Run:
//   xvfb-run -a pnpm tsx scripts/foo-verify.ts test/verify/s2-settings.journey.ts
import type { Verify } from '../../scripts/foo-verify';
import { TID } from '../../src/shared/testids';
import { VERIFY_OK } from '../e2e/fakeAi';
import { openWorld, setTheme, settle, windowSize } from '../fidelity/capture';

export default async function journey(v: Verify): Promise<void> {
  const { app, page } = await v.launch({ fakeAi: [VERIFY_OK] });
  await openWorld(app, page);
  await windowSize(app, page, 1440, 900);
  for (const theme of ['dark', 'light'] as const) {
    await setTheme(page, theme);
    await page.keyboard.press('Control+,');
    await page.getByTestId(TID.screenSettings).waitFor();
    for (const nav of ['settingsNavAppearance', 'settingsNavConnections', 'settingsNavAbout'] as const) {
      const item = page.getByTestId(TID[nav]);
      if (!(await item.count())) continue;
      await item.click();
      await settle(page);
      await v.shot(`${nav}`);
    }
    const label = await page.getByTestId(TID.settingsRowAboutVersion).innerText();
    v.note(`${theme}: About version line "${label}"`);
    await page.keyboard.press('Escape');
    await settle(page);
  }
}
