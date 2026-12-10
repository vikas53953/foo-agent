// Spec: 06-1 §2.2 ("Saved key is tested": a key saved in its Secret box is tested at once; a failed test leaves the row
// "didn't work" with [ Replace key ]) and 05-2 §5.8.3 (Secret box saved state). The finder records each key row's last test
// here so the Secret box under it never says "Saved securely" for a key that failed (PC gate G5-wrong-key#8).
import { useSyncExternalStore } from 'react';
import type { SecretCardKind } from '../../../shared/types';
import type { FinderRow } from './aiFinderModel';

/** Key rows (`*-key`) whose last test failed. */
const failed = new Set<string>();
const listeners = new Set<() => void>();

/** Called with every finder row change; a key row that finished a test sets or clears its failed mark. */
export function recordKeyVerdict(row: FinderRow): void {
  if (!row.id.endsWith('-key') || (row.state !== 'works' && row.state !== 'key_failed')) return;
  if (failed.has(row.id) === (row.state === 'key_failed')) return;
  if (row.state === 'key_failed') failed.add(row.id);
  else failed.delete(row.id);
  for (const l of listeners) l();
}

/** The "✓ Saved securely" line shows unless this is an AI key whose last test failed. */
export const showSavedSecurely = (kind: SecretCardKind, vaultName = ''): boolean => kind !== 'ai_key' || !failed.has(vaultName);

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** As `showSavedSecurely`, re-rendering the Secret box when the finder's test of its key ends. */
export const useShowSavedSecurely = (kind: SecretCardKind, vaultName?: string): boolean =>
  useSyncExternalStore(subscribe, () => showSavedSecurely(kind, vaultName));
