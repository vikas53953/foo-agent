# CR-0074: foo takes the Grok bot look (sprint 2)

- **Asked by:** Vikas, 22 Nov 2026: foo's look is a pure clone of the Grok bot from his Paper file "Grokbot Clone", page
  "foo in Grok style" (boards F00 to F34, FS01 to FS10); only the words are foo's. Sprint 2 started 10 Dec 2026 18:24Z
  ("start sprint 2 now on fully automatic mode").
- **Spec sections touched by the build:** 02 F2 (colour table, light and dark), 02 F4 (radii; unchanged), 03 shell
  (sidebar, header, right panel), 04 messages and composer, 06 settings, 05 cards (first-run finder, Secret box).
- **Status:** Proposed. Needs Vikas's DECISIONS X-line before the spec text and golden pictures change. Until then the
  build lives on branch `claude/project-thread-hjrnox` (draft PR, never merged) and the checks that pin the old look stay
  red on purpose (FID-11 colour table, golden lane).

## (a) What changes

1. **Colours (02 F2):** every colour token takes the Grok value sampled from boards F01, F06 and FS07 (dark page
   #121212, sidebar #0E0E0E, cards #1F1F1F, user bubble #3B3B3B, accent #1084FF, warning #E8922D; light page #FCFCFC,
   user bubble #222222, accent #0D7EF8). New tokens `--primary-fill/-fg/-hover/-pressed`: white pill with black text in
   dark, black pill in light. Names unchanged. Values in `design/tokens.json` (evidence "CR-0074 Grok <board>").
2. **Shell (F01, F23 to F27):** one-shade borderless sidebar, bot tiles row, group rows with counts at the right, centred
   header pill, details panel sections on raised rounded cards; dark theme surfaces solid (no Mica see-through).
3. **Chat (F01, FS01 to FS03):** foo bubble with a 1px line and no shadow, plain grey date line, composer as one rounded
   pill with a white send button, approval card rows on an inset panel, quieter hover tray and thinking line, menus
   radius 16.
4. **Settings (F06 to F13) and first run (F00):** rounded dark panel over the dimmed app, pill for the selected nav item,
   sentence-case labels, filled row blocks.

## (b) Left as today, each needs its own decision

- Default theme stays "Same as Windows" (Grok is dark only); tests pin it.
- Not built because the feature does not exist: Share link and Copy this chat (F15), Activity/Library as two views (F01
  panel), New helper dialog (F16), paid receipt card (F34), import memory, Get foo for mobile, Add account.
- Kept because the spec fixes them: 18px corners with a 6px tail (SV-01), per-message sender label (CR-0024), face picker
  2x2 (06-1 §2.3), theme order (06-2 §6.2), "tester build" in About (X-44).

## (c) Fixes from the 2e59219 PC-gate review (35 wrong-design notes)

Fixed in app: header status text overlap (3 notes), list stops following Thinking and replies (7 notes), key row spinner
(5 notes), failed key shown "Saved securely" (1), duplicated finder line (part of 3), checkmark on its own line (1), dark
sidebar grey (1). Fixed in test expectations (the PC uses his signed-in Claude, so "Claude (your AI)" is right): 14
notes. Spec says otherwise, left: 4 notes (B1#21 follow-up chips, G1#21, G4#13, QA4#32). Still open: G4#18 second live
finder card with spinners.
