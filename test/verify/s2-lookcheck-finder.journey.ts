// Spec: 06-1 §2.2, §F7.1 First run (sprint 2 Grok look check, CR-0074). foo-verify journey: the first-run AI finder card, dark and
// light. Run:
//   xvfb-run -a pnpm tsx scripts/foo-verify.ts test/verify/s2-lookcheck-finder.journey.ts
import type { Verify } from '../../scripts/foo-verify';
import { t } from '../../src/shared/copy/t';
import { TID } from '../../src/shared/testids';
import { aiHome } from '../e2e/ai-step-world';
import { advance } from '../e2e/m8-drafts-world';
import { byTid, setTheme, settle, windowSize } from '../fidelity/capture';

export default async function journey(v: Verify): Promise<void> {
  const { app, page } = await v.launch({
    fakeAi: [{ match: { purpose: 'verify' }, reply: 'ready', once: false, delayMs: 2_000 }],
    env: { FOO_TEST_FIRST_RUN: '1', FOO_TEST_AI_HOME: aiHome(['claude', 'codex']) },
  });
  await page.getByTestId(TID.titlebarStrip).waitFor();
  await windowSize(app, page, 1280, 800);
  await settle(page);
  await page.getByRole('button', { name: t('setup.welcome.start') }).click();
  const finder = page.locator(`[data-testid="${TID.cardSetup}"][data-row-id="ai_finder"]`).last();
  await finder.waitFor({ timeout: 20_000 });
  await advance(page, 3_000);
  await settle(page);
  for (const theme of ['dark', 'light'] as const) {
    await setTheme(page, theme);
    await settle(page);
    await v.shot(`finder-${theme}`);
    await v.shot(`finder-card-${theme}`, byTid(TID.cardSetup));
  }
}
