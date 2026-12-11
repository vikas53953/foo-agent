// Spec: 06-1 §2.2 ("Saved key is tested": a key saved in its Secret box is tested at once; a failed test leaves the row
// "didn't work" with [ Replace key ]) and 05-2 §5.8.3 (Secret box saved state). The finder records each key row's last test
// here so the Secret box under it never says "Saved securely" for a key that failed (PC gate G5-wrong-key#8).
import { useSyncExternalStore } from 'react';
import type { SecretCardKind } from '../../../shared/types';
import type { FinderRow } from './aiFinderModel';

/** Key rows (`*-key`) whose last test failed. */
const failed = new Set<string>();
const listeners = new Set<() => void>();

const notify = () => {
  for (const l of listeners) l();
};

/** Set or drop one key's failed mark, telling the Secret boxes when it changed. */
function mark(id: string, isFailed: boolean): void {
  if (failed.has(id) === isFailed) return;
  if (isFailed) failed.add(id);
  else failed.delete(id);
  notify();
}

/**
 * Called with every finder row change. Only the latest test counts: a key row is marked while its last test ended in
 * `key_failed`; any other state (a new test starting, works, slow, offline) drops the mark, so a re-tested key is not
 * shown as failed from an older verdict.
 */
export function recordKeyVerdict(row: FinderRow): void {
  if (!row.id.endsWith('-key')) return;
  mark(row.id, row.state === 'key_failed');
}

/** The Secret box saved a key (new or replaced): the old verdict was for another key, so its failed mark goes. */
export function keySaved(vaultName: string): void {
  mark(vaultName, false);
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
