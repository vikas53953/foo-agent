// Spec: 07 journeys, 10 acceptance (real-PC / real-AI end-to-end check).
// What the sweep does to get back to where it started before it tries the next control. One step at a time, so the
// driver looks at the page again after each. PC gate 8cc71ed (G1 s29): the footer status button opened Settings, nothing
// closed it (Escape is pressed only while a menu or dialog is open, because a bare Escape at the XS one-pane size leaves
// the chat, 03-shell-2 §3.9.4), so the footer Settings button was clicked with Settings already open on the same page
// and was marked "NO VISIBLE EFFECT", and "Open profile" behind the screen was skipped as "no longer on screen".
'use strict';

/**
 * at: { overlays: open menus and dialogs, screens: the `screen-*` test ids on the page now }.
 * base: the `screen-*` test ids when the sweep began.
 * Returns 'escape' (close a menu or dialog), 'back' (leave a screen an earlier click opened) or null (nothing to undo).
 */
function nextUndo(at, base) {
  if (at.overlays > 0) return 'escape';
  if (at.screens.includes('screen-back') && at.screens.join() !== base.join()) return 'back';
  return null;
}

module.exports = { nextUndo };
