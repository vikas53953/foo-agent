// @vitest-environment jsdom
// Spec: 03-shell-2 §3.6.2 (chat header status line), 02 §F7.1 (CR-0021); CR-0074: one status text at a time, so the
// old and new words never draw over each other (PC notes G1-first-run#14, B1-batch1#12, QA1-batch1-recheck#22).
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it } from 'vitest';
import { StatusText } from '../../src/renderer/shell/StatusText';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('chat header status line', () => {
  it('shows only the new words when the status changes in the same chat', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    act(() => root.render(createElement(StatusText, { text: 'Awake on your PC', chatId: 'c1' })));
    act(() => root.render(createElement(StatusText, { text: 'Typing…', chatId: 'c1' })));
    expect(host.textContent).toBe('Typing…');
    act(() => root.render(createElement(StatusText, { text: 'Setting up · step 2 of 2', chatId: 'c1' })));
    expect(host.textContent).toBe('Setting up · step 2 of 2');
    act(() => root.unmount());
  });
});
