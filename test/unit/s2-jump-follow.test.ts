// Spec: 03-shell-2 §3.6.4 (stick to bottom) and §3.6.3 (find centres the current match). Sprint 2 review fixes: a jump
// (find, quote, reveal) to a row already in view at the end must not stop the follow, and find jumps only when its match changes.
import { describe, expect, it } from 'vitest';
import { findJumpKey, stickAfterJump } from '../../src/renderer/messages/stickToBottom';

describe('s2 chat: a jump that lands at the end keeps following', () => {
  it('re-reads the bottom from the scroller after the jump, with no scroll event needed', () => {
    expect(stickAfterJump({ scrollHeight: 2000, scrollTop: 1500, clientHeight: 500 })).toBe(true);
  });
  it('a jump that moved away from the end stops following', () => {
    expect(stickAfterJump({ scrollHeight: 2000, scrollTop: 600, clientHeight: 500 })).toBe(false);
  });
});

describe('s2 chat: find jumps only when the current match changes', () => {
  it('the same match re-found after rows change (streaming) keeps its key', () => {
    const a = findJumpKey({ messageId: 'm1', start: 4 }, 2);
    const b = findJumpKey({ messageId: 'm1', start: 4 }, 2);
    expect(a).toBe(b);
  });
  it('stepping to another match changes the key; no match has no key', () => {
    expect(findJumpKey({ messageId: 'm1', start: 4 }, 2)).not.toBe(findJumpKey({ messageId: 'm2', start: 0 }, 1));
    expect(findJumpKey(undefined, -1)).toBeUndefined();
  });
});
