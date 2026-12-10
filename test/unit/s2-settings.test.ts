// Sprint 2 settings lane: 06-1 §2.2 finder rows (the "Your own key" row offers its key button and never spins; a collapsed
// card with no choice names the card, not the live lead line) and 05-2 §5.8.3 Secret box saved state (an AI key whose test
// failed is not shown as saved securely). PC-gate notes G1-first-run#4, G4-settings#18, G5-wrong-key#8.
import { describe, expect, it } from 'vitest';
import {
  collapsedSummary,
  initialRows,
  needsScan,
  recalledFinderRows,
  rememberFinderRows,
  rowSpins,
  rowsFromDetect,
} from '../../src/renderer/cards/setup/aiFinderModel';
import { keySaved, recordKeyVerdict, showSavedSecurely } from '../../src/renderer/cards/setup/keyVerdict';
import { t } from '../../src/shared/copy/t';

describe('own-key row never spins', () => {
  it('while the other rows are Looking, only they show a spinner', () => {
    const rows = initialRows();
    expect(rows.filter(rowSpins).map((r) => r.id)).toEqual(['claude-cli', 'codex-cli', 'gemini-cli', 'ollama']);
  });
  it('a found key row waiting for its key in the vault does not spin', () => {
    const rows = rowsFromDetect([{ providerId: 'anthropic-key', state: 'not_signed_in', found: true }] as never);
    const key = rows.find((r) => r.id === 'anthropic-key')!;
    expect(rowSpins(key)).toBe(false);
    expect(rowSpins({ id: 'claude-cli', state: 'testing', found: true })).toBe(true);
  });
});

describe('a failed key hides the saved-securely line', () => {
  it('records the verdict of a key row test', () => {
    recordKeyVerdict({ id: 'anthropic-key', state: 'key_failed', found: true });
    expect(showSavedSecurely('ai_key', 'anthropic-key')).toBe(false);
    recordKeyVerdict({ id: 'anthropic-key', state: 'works', found: true });
    expect(showSavedSecurely('ai_key', 'anthropic-key')).toBe(true);
  });
  it('other secret kinds and untested keys still say saved', () => {
    expect(showSavedSecurely('ai_key', 'openai-key')).toBe(true);
    recordKeyVerdict({ id: 'openai-key', state: 'key_failed', found: true });
    expect(showSavedSecurely('login', 'openai-key')).toBe(true);
    recordKeyVerdict({ id: 'claude-cli', state: 'key_failed', found: true });
    expect(showSavedSecurely('ai_key', 'claude-cli')).toBe(true);
  });
  it('a key row that starts a new test, or a key saved again, drops the old failed mark', () => {
    recordKeyVerdict({ id: 'google-key', state: 'key_failed', found: true });
    recordKeyVerdict({ id: 'google-key', state: 'testing', found: true });
    expect(showSavedSecurely('ai_key', 'google-key')).toBe(true);
    recordKeyVerdict({ id: 'google-key', state: 'key_failed', found: true });
    recordKeyVerdict({ id: 'google-key', state: 'slow', found: true });
    expect(showSavedSecurely('ai_key', 'google-key')).toBe(true);
    recordKeyVerdict({ id: 'google-key', state: 'key_failed', found: true });
    keySaved('google-key');
    expect(showSavedSecurely('ai_key', 'google-key')).toBe(true);
  });
});

describe('collapsed finder summary', () => {
  it('names the card when no AI was chosen, never the live lead line', () => {
    expect(collapsedSummary(undefined)).toBe(t('setup.ai_finder.label'));
    expect(collapsedSummary(undefined)).not.toBe(t('setup.ai_finder.lead'));
    expect(collapsedSummary('claude-cli')).toContain('Claude');
  });
});

describe('a finder card that re-mounts keeps its scan (G4-settings#18)', () => {
  it('remembers the settled rows of a card and does not scan again', () => {
    const rows = rowsFromDetect([{ providerId: 'claude-cli', state: 'works', found: true, signedIn: true }] as never);
    rememberFinderRows('k-old', rows);
    expect(recalledFinderRows('k-old')).toEqual(rows);
    expect(needsScan(recalledFinderRows('k-old'))).toBe(false);
  });
  it('scans when nothing is remembered or a row is still looking or testing', () => {
    expect(recalledFinderRows('k-new')).toBeUndefined();
    expect(needsScan(undefined)).toBe(true);
    expect(needsScan(initialRows())).toBe(true);
    expect(needsScan([{ id: 'claude-cli', state: 'testing', found: true }])).toBe(true);
  });
});
