# Sprint 2 acceptance: shell lane

One line per board or note: what the user sees, the board, and the check.

| #   | What the user sees                                                                                                           | Board / note                                         | Checked by                                                                       |
| --- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| S1  | Sidebar has no right border and one dark shade from top strip to footer; footer is not a darker band                         | F01, G4-settings#2                                   | foo-verify screenshot (dark theme)                                               |
| S2  | Filter groups are plain rows stacked down the sidebar, label left, count right-aligned, selected row has a soft rounded fill | F01, F23-F27                                         | foo-verify screenshot; existing FilterChips tests (roles, ids, counts unchanged) |
| S3  | Search box is a borderless rounded field at the top of the sidebar                                                           | F01, F03                                             | foo-verify screenshot                                                            |
| S4  | Footer shows the user's initial in a round tile and name; settings button sits right                                         | F01, F05                                             | existing SidebarFooter tests                                                     |
| S5  | Chat header: the face and name sit centred as a pill; actions stay at right; no bottom border                                | F01                                                  | foo-verify screenshot; ChatHeader tests (ids unchanged)                          |
| S6  | Header status line never shows two texts drawn over each other (no "Typing…" over "Awake on your PC", no smudged "2 of 2")   | G1-first-run#14, B1-batch1#12, QA1-batch1-recheck#22 | test/unit ChatHeader status test: one status text node at a time                 |
| S7  | Right details panel: no left border, dark surface, rounded cards                                                             | F01                                                  | foo-verify screenshot                                                            |
| S8  | Narrow windows keep the same look (XS back button, one pane)                                                                 | F31-F33                                              | existing layout tests                                                            |

Not covered this sprint (time): bot tiles row, Share pill, Activity/Library tabs, search palette and account menu restyle (F03-F05, F15).

## Wave 2

- F01 / FS light: the header pill shows as a grey capsule on the light header (`--bg-sunken`; dark keeps `--bg-raised`). Check: look (foo-verify light theme).
- PC note G4-settings#2: with Mica on, dark theme sidebar and title bar stay solid near-black; light keeps the 82 % tint. Check: look on the PC; AT-319 still green.
- F01 bot tiles: a row of tiles above the groups, foo first then each helper; the open chat's tile on the selected fill; click opens that chat. Check: `test/unit/s2-bot-tiles.test.ts` (order and filter), look.
- F01 Activity / Library tabs: not built; the panel has stacked sections, no two views to switch between (needs a CR).
