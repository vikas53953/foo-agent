# Sprint 2 acceptance: settings lane

Branch `s2/settings`. Boards in `/tmp/s2/`. Spec wins over a board or a PC-gate note (CLAUDE.md); where it does, the line says so.

| # | Board / note | What the user sees | Checked by |
|---|---|---|---|
| 1 | F00, G1-first-run#4, B1-batch1#2, QA2#2, QA5#2 | Find your AI card: the "Your own key" row shows its "Add in secret box" button and no spinner while the other rows still say "Looking…" | `test/unit/s2-settings.test.ts` "own-key row never spins" |
| 2 | G5-wrong-key#8 | After a saved Anthropic key fails its test, the Secret box under it no longer says "✓ Saved securely"; it keeps only the saved row with Replace / Remove | `test/unit/s2-settings.test.ts` "a failed key hides the saved-securely line" |
| 3 | QA4-settings-batch1#12, G5-wrong-key#8 (last bullet) | The collapsed finder line "✓ Using {AI} (your AI)" and the Secret box "✓ Saved securely" keep the checkmark on the same line as the words | CSS (`.summaryText`, `.done` inline-flex); foo-verify picture |
| 4 | G4-settings#18 | A finder card that was closed without a choice reads "Find your AI", not a second "I'm looking for the AI you already use…" line above the live card | `test/unit/s2-settings.test.ts` "collapsed finder summary" |
| 5 | F06–F13 | Settings: dark modal look, left nav rows, right pane rows with right-aligned controls, blue toggles (tokens only) | foo-verify picture (no baseline change) |
| 6 | QA4-settings-batch1#32 | About keeps "Version {v} · tester build" on unsigned tester builds: spec 06-2 §6.11 (X-44) asks for it. Not changed; needs a CR to drop | — |
| 7 | G4-settings#13 | Theme order stays "Same as Windows · Light · Dark": spec 06-2 §6.2 row `theme`. The emoji in "Chotu 😊" is the user's chosen name, not app copy. Not changed | — |
| 8 | G1-first-run#21 | Face card stays a 2 × 2 grid: spec 06-1 §2.3 "Grid 2 columns × 104px tiles". Not changed | — |
