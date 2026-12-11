# Sprint 2 look check (wave 3, lane lookcheck)

Build: main dd04114, driven with foo-verify (`test/verify/s2-lookcheck.journey.ts`, `s2-lookcheck-finder.journey.ts`).
Shots: `/mnt/project-files/foo/sprint2/shots/` (home, settings, narrow, finder; dark and light). Boards: `/tmp/s2/`.
Scores: works / works-but-wrong-vs-design / broken / not-built.

## Home chat with messages (F01 dark, FS05/FS07 light): works-but-wrong-vs-design

1. Sidebar is a "foo" wordmark + "New helper" pill + search box + All/Needs you/Working/Done filter + big chat rows with avatars and badges. The board has only a search/plus icon pair, two bot tiles and plain group rows with counts (Needs you 1, Working 2, Home & bills 5...). Files: src/renderer/chatlist/ (ChatList, row CSS).
2. Chat header: foo pill is wide with a status line and amber dashed ring, plus Watch live and four icons. Board: small centered face + "foo" pill and a "Share" pill only. Files: src/renderer/shell/ chat header CSS.
3. Messages are boxed cards (table card, checklist card) at the same weight as replies; the board has plain 16px-radius bubbles with a grey "check + steps" line under a reply and a card with a white "Pay" pill. Files: src/renderer/messages/, cards/.
4. Right panel: "Details" title with a plain close X and sections; the board has a big face, name, Activity/Library tabs and an "Upcoming" card of blue toggles, "Browser", "Money". Spent-this-month meters and "What I know" cards are extra. Files: src/renderer/shell/ details panel CSS.
5. Composer is nearly right (pill, + left, mic right) but the right button is a white round mic, not the white round voice-bars button; placeholder carries an extra "hold Ctrl+Space" hint. Files: src/renderer/composer/.
   Light: bubbles for the user are dark pills like the board (good); foo bubbles are white-on-white with a thin border while the board uses light-grey fill (FS05). Files: src/renderer/messages/ bubble CSS.

## Settings (F06 dark, FS07/FS08 light): works-but-wrong-vs-design

1. Settings opens as a full page with a back arrow next to the sidebar; the board shows a centered modal card over the dimmed chat with a close X (F06). Files: src/renderer/pages/settings, screens/.
2. Left nav lists 11 items with a heavy grey selected pill; the board has 6 (General, Browser, Permissions, Saved logins, Money & spend, Updates) on a slightly lighter column with a thin divider. Files: settings nav CSS.
3. Panel content is a white inner card on a grey window in light, with a large drop shadow; the board uses flat rows, section headings (Account, Appearance) and no shadow. Files: settings panel CSS.
4. Secondary buttons (Test now, Change) are outline pills; the board uses filled dark-grey pills (Add account, Sign Out). Files: shared button CSS / tokens.
5. Window is not dimmed behind the panel and no modal corner radius, so no "dialog" feel. Score for light is the same as dark.

## First-run finder card (F00 dark): works-but-wrong-vs-design

1. Welcome is a large white card with a black "Let's go" pill with a double ring; the board shows the exchange as chat bubbles (hi foo / Namaste...) then a card. Files: src/renderer/cards/setup, messages/.
2. Finder card has a striped progress bar and an AI list with logo tiles and "Testing..." spinners; the board card is "Find your AI / Claude / Claude Code on this PC", two rows (Costs you, Your logins) and a white "Use Claude" pill with a grey "Use a key" pill. Files: src/renderer/cards/setup, cards/connect.
3. Header shows a blue "Step 1 of 2 - foo finds your AI" chip; the board has none. Files: shell chat header CSS.
4. Sidebar counts all 0 in the board; ours shows a single chat row. Details panel Upcoming items say "Suggested - off until setup" in the board; ours says "Nothing running".
5. Composer disabled copy is fine. Dark card fill is lighter than the bubble fill; board uses the same near-black fill with a 1px border.

## Narrow window (F31-F33 dark, FS08 light): works-but-wrong-vs-design

1. At 720px the sidebar stays at ~300px with the full tile row (clipped "Hom"), search box and filters; the board hides the details panel and keeps a 260px sidebar with only icons + group rows. Files: src/renderer/shell/ layout CSS, chatlist/.
2. Header pill is clipped ("Needs you: Pa...") and shows an extra icon row; the board shows pill + Share. Files: shell chat header CSS.
3. The tile row shows a horizontal scrollbar; the board has no scrollbar. Files: chatlist tile row CSS.
4. Content column is narrower than the board (about 380px of 720); bubbles wrap early. Files: messages/ max-width.
5. Composer is correct in shape; the voice button is white round (good) but shows a mic, not bars.

## Overall

Colours and tile faces are close to the boards in both themes; layout and information density are not. Nothing is broken; the sidebar, header and settings container are the biggest gaps.
