# Sprint 2 acceptance: chat lane (messages, composer, cards, live)

Boards: F01 (main), F02, F14, F19-F22, F28-F30, F34, FS01-FS04. One line per state: what the user sees, board, check.

| #   | What the user sees                                                                                                 | Board                           | Checked by                                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Their own message: a dark-grey pill on the right, no border, no tail                                               | F01                             | foo-verify screenshot vs F01                                                 |
| 2   | foo's reply: left bubble, dark fill, 1px subtle border, 16px radius, no avatar per message                         | F01                             | foo-verify screenshot vs F01                                                 |
| 3   | Date/time separator: small centred grey text, no chip box                                                          | F01                             | foo-verify screenshot vs F01                                                 |
| 4   | Steps line under a reply: small grey, check icon first                                                             | F01                             | foo-verify screenshot vs F01                                                 |
| 5   | Composer: one wide rounded pill, "+" left, "Message foo", mic and a white round voice/send button right            | F01, F19-F22                    | foo-verify screenshot; existing composer unit tests                          |
| 6   | Composer grows a line at a time up to its cap, then scrolls inside                                                 | FS03                            | existing composer tests (fieldModel)                                         |
| 7   | Approval card: "Needs your OK" (amber), big amount, rows on a darker inset, white "Pay" pill + grey "Not now" pill | F01                             | foo-verify screenshot vs F01                                                 |
| 8   | Paid receipt card                                                                                                  | F34                             | foo-verify screenshot vs F34                                                 |
| 9   | Hover toolbar on a bubble                                                                                          | FS01                            | foo-verify hover screenshot                                                  |
| 10  | Thinking row, then the answer in the same place                                                                    | FS02                            | foo-verify + rows 11-12                                                      |
| 11  | After Send, the Thinking row is fully in view above the composer (list follows)                                    | PC gate G2-chat#5, #9@3000      | `test/unit/s2-chat-follow.test.ts` (stillAtBottom), real-pc journeys G2-chat |
| 12  | foo's new reply scrolls into view; the list never stops following because of its own scroll                        | PC gate B1-batch1#19, G2-chat#9 | `test/unit/s2-chat-follow.test.ts`, real-pc B1-batch1                        |
| 13  | After the joke, the row of chips shown is the joke reply's own follow-ups (04-2 §21.7), not the starter row        | PC gate B1-batch1#21            | `test/unit/p1-suggestions.test.ts` (unchanged; spec-correct, see note)       |

Note on B1-batch1#21: the starter chips do go when the joke is asked. The chips seen after it ("Ek aur sunao", "Ek paheli
poochho") are the joke reply's own `suggestions`, which 04-2 §21.7 says to show. No behaviour change; the journey wording
("the chips row ... went when the joke was asked") describes the starter row.
