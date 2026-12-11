# Sprint 2 acceptance: THEME lane (CR-0074, Grok look)

Scope: `design/tokens.json` values and the files built from it (`src/renderer/styles/tokens.css`,
`src/shared/tokens.ts`, `design/tokens.paper.json`). Token names stay; values come from the Grok boards
(sampled with PIL). Test: `test/unit/grok-theme-tokens.test.ts` unless noted.

| #   | Board            | What the user sees                                                                                                                | Checked by                                                                      |
| --- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | F01              | Dark: chat area near-black `#121212`, sidebar a step darker `#0E0E0E`, details panel same as chat                                 | `--bg-app`, `--bg-sidebar` dark values                                          |
| 2   | F01              | Dark: user message is a grey pill `#3B3B3B` with white text                                                                       | `--bubble-me` dark, `--on-bubble-me`                                            |
| 3   | F01              | Dark: foo message is a dark bubble `#1F1F1F` with a subtle `#262626` edge                                                         | `--bubble-foo` dark, `--line` dark                                              |
| 4   | F01, F06         | Dark: cards and setting groups `#1F1F1F`, rows inside them `#262626`                                                              | `--bg-raised`, `--bg-sunken` dark                                               |
| 5   | F01              | Text: primary near-white, secondary `#B0B0B0`, tertiary `#8A8A8A` (steps line, placeholder)                                       | `--fg-1/2/3` dark                                                               |
| 6   | F01, FS07        | Accent is Grok blue `#1084FF` (toggles on, Bills tile)                                                                            | `--accent` dark and light                                                       |
| 7   | F01              | "Needs your OK" label is orange `#E8922D`                                                                                         | `--warn` dark                                                                   |
| 8   | F01, FS07        | Primary button is a white pill with black text in dark, black pill with white text in light                                       | new `--primary-fill`, `--primary-fg` tokens + `ui/Button.module.css` `.primary` |
| 9   | FS05, FS07, FS08 | Light: chat `#FCFCFC`, sidebar `#F5F5F5`, cards white, user bubble black `#222222` pill, foo bubble `#F1F1F1` with `#E3E3E3` edge | light `$value`s                                                                 |
| 10  | F01              | Radii unchanged: bubbles 18px, cards 16px, composer 24px, pills full (already Grok-like)                                          | `test/fidelity/tokens.test.ts` F4 row                                           |
| 11  | all              | Generated files equal a fresh build                                                                                               | `test/fidelity/tokens.test.ts` FID-12                                           |
| 12  | F32, FS09, FS10  | Narrow/thinking boards use the same dark palette (no extra tokens)                                                                | visual, lead review                                                             |

Known clash: FID-11 (`tokens.json = spec` F2 colour rows) goes red by design until the CR-0074 spec update
lands in `spec/constitution/02-foundations.md` (lane may not edit `spec/`).
