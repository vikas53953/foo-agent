// Spec: 03-shell-2 §3.6.4 (stick to bottom), 04 §1.6 (the Thinking row and a new reply stay in view). Sprint 2 chat lane:
// PC gate B1-batch1#19, G2-chat#5, G2-chat#9 (the list stopped following after one of its own scrolls).
import { describe, expect, it } from 'vitest';
import { stillAtBottom } from '../../src/renderer/messages/stickToBottom';

describe('s2 chat: the list keeps following its own scrolls', () => {
  it('a scroll the list made itself never leaves the bottom, even when it lands above the end', () => {
    expect(stillAtBottom({ was: true, bottom: false, byUser: false })).toBe(true);
  });
  it('the user scrolling up leaves the bottom', () => {
    expect(stillAtBottom({ was: true, bottom: false, byUser: true })).toBe(false);
  });
  it('reaching the end, by anyone, sticks again', () => {
    expect(stillAtBottom({ was: false, bottom: true, byUser: false })).toBe(true);
    expect(stillAtBottom({ was: false, bottom: true, byUser: true })).toBe(true);
  });
  it('a list away from the bottom stays away through its own scrolls', () => {
    expect(stillAtBottom({ was: false, bottom: false, byUser: false })).toBe(false);
  });
});
