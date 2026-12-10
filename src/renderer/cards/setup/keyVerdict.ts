// Spec: 06-1 §2.2 ("Saved key is tested": a key saved in its Secret box is tested at once; a failed test leaves the row
// "didn't work" with [ Replace key ]) and 05-2 §5.8.3 (Secret box saved state). The finder records each key row's last test
// here so the Secret box under it never says "Saved securely" for a key that failed (PC gate G5-wrong-key#8).
import { useSyncExternalStore } from 'react';
import { isKeyProvider } from '../../../shared/aiNames';
import type { SecretCardKind } from '../../../shared/types';
import type { FinderRow } from './aiFinderModel';

export type KeyVerdict = 'ok' | 'failed';

const verdicts = new Map<string, KeyVerdict>();
const listeners = new Set<() => void>();
let version = 0;

const emit = () => {
  version++;
  for (const l of listeners) l();
};

/** Called with every finder row change; only key rows that finished a test leave a verdict. */
export function recordKeyVerdict(row: FinderRow): void {
  if (!isKeyProvider(row.id)) return;
  const next: KeyVerdict | undefined = row.state === 'key_failed' ? 'failed' : row.state === 'works' ? 'ok' : undefined;
  if (next === undefined || verdicts.get(row.id) === next) return;
  verdicts.set(row.id, next);
  emit();
}

export const keyVerdict = (providerId: string): KeyVerdict | undefined => verdicts.get(providerId);

export function clearKeyVerdicts(): void {
  verdicts.clear();
  emit();
}

/** The "✓ Saved securely" line shows unless this is an AI key whose last test failed. */
export const showSavedSecurely = (kind: SecretCardKind, vaultName: string | undefined): boolean =>
  !(kind === 'ai_key' && vaultName !== undefined && keyVerdict(vaultName) === 'failed');

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Re-renders the caller when any key verdict changes. */
export function useKeyVerdicts(): number {
  return useSyncExternalStore(subscribe, () => version);
}
