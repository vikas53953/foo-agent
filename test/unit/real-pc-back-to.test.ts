// 07 journeys, 10 acceptance (real-PC / real-AI end-to-end check): between two controls the sweep goes back to where it
// began. PC gate 8cc71ed, G1 step 29: the footer status button opened Settings → Account & your AI, the sweep left it
// open, and the footer Settings button (same destination, 03-shell-1 §3.4.11) was then marked "NO VISIBLE EFFECT".
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

type At = { overlays: number; screens: string[] };
const { nextUndo } = createRequire(import.meta.url)('../real-pc/back-to.js') as {
  nextUndo: (at: At, base: string[]) => 'escape' | 'back' | null;
};

const SETTINGS = ['screen-settings', 'screen-back', 'screen-title'];

describe('real-PC driver: the sweep undoes the last control before it tries the next', () => {
  it('gate 8cc71ed G1 s29: Settings opened by the control before is left by its back button', () => {
    expect(nextUndo({ overlays: 0, screens: SETTINGS }, [])).toBe('back');
  });

  it('an open menu or dialog is closed with Escape first, then the screen under it is left', () => {
    expect(nextUndo({ overlays: 1, screens: SETTINGS }, [])).toBe('escape');
    expect(nextUndo({ overlays: 1, screens: [] }, [])).toBe('escape');
  });

  it('with nothing open there is nothing to undo: no bare Escape, which leaves the chat at the XS size', () => {
    expect(nextUndo({ overlays: 0, screens: [] }, [])).toBeNull();
  });

  it('a sweep that began on a screen stays on it', () => {
    expect(nextUndo({ overlays: 0, screens: SETTINGS }, SETTINGS)).toBeNull();
    expect(nextUndo({ overlays: 0, screens: ['screen-foo-profile', 'screen-back', 'screen-title'] }, SETTINGS)).toBe('back');
  });
});
