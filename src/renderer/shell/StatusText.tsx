// Spec: 03-shell-2 §3.6.2 (chat header status line), 02 §F7.1 "Chat" (CR-0021, X-179): new status words fade in.
// CR-0074: the old words leave at once so two lines never overlap (PC notes G1-first-run#14, B1-batch1#12,
// QA1-batch1-recheck#22).
import { useState } from 'react';
import { cx } from '../ui/cx';
import styles from './ChatHeader.module.css';

/**
 * 02 §F7.1 (CR-0021): new status words fade in. The old words leave at once: drawing both in one cell made them
 * overlap on the PC (notes G1-first-run#14, B1-batch1#12, QA1-batch1-recheck#22: "Typing…" over "Awake on your PC").
 * Opening another chat swaps the line with no fade (the chat switch has its own motion).
 */
export function StatusText({ text, chatId }: { text: string; chatId: string }) {
  const [shown, setShown] = useState<{ text: string; chatId: string; fade: boolean }>({ text, chatId, fade: false });
  if (shown.text !== text || shown.chatId !== chatId) setShown({ text, chatId, fade: shown.chatId === chatId });
  return (
    <span className={styles.statusStack}>
      <span key={text} className={cx(styles.statusText, shown.fade && styles.statusNew)}>
        {text}
      </span>
    </span>
  );
}
