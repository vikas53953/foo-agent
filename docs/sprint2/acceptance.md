# Sprint 2 acceptance: Grok look, foo words

Shape, colour, size, icon and layout come from the Grok boards; only the words are foo's. Every journey below is done by a non-technical Windows user on a signed-in PC (Claude app or own key). Each needs a pass in dark and in light. "State" checks cover empty, loading and error. Tests: `LOOK-nn` = `test/e2e/s2-grok-look.spec.ts`; real-PC journeys in `test/real-pc/`.

## 1. Shell (F01, F05, F23-F26, F32, F33, FS01)

Criteria

- Near-black app, sidebar a touch lighter, no hard borders (LOOK-01, 02). Bot tiles at top; groups are plain rows with counts at right; footer shows the user name and grid icon (LOOK-06).
- Header: centred foo pill, Share pill right (LOOK-07). Details panel right with Activity / Library (LOOK-08).
- Hover, focus (visible ring on Tab) and pressed states exist on every row, tile and button (FS01, manual foo-verify).
  Journeys
- Opens the app, clicks "Needs you", sees one waiting chat; clicks it; the header shows the right name.
- Types "bil" in search, gets the bill chat; types "bijli ka bill", "बिजली", "ਬਿੱਲ", or "zzzz": results or a plain "Nothing found", never blank.
- Presses Ctrl+K, Esc, Ctrl+, with the wrong focus; nothing breaks. Double-clicks Share; one menu only.
- States: no chats (empty text and a way to start), list loading (skeleton), a group with 0 (shows 0, not hidden), 99+ unread.
- Windows: title-bar buttons work, 125% and 150% display scaling, window dragged half off-screen, snap left/right, Ctrl+scroll zoom.

## 2. Chat (F02, F19-F22, F29, F30, F34, FS02, FS03, FS08)

Criteria

- My message: right-aligned dark-grey pill (LOOK-03). foo's message: left, 1px subtle border, 16px+ radius, small grey steps line (LOOK-04).
- Composer: wide rounded pill, "+" left, "Message foo", mic and round send right (LOOK-05). Grows to 6 lines then scrolls (FS03).
- Thinking shows within 1 s and is fully visible above the composer (PC notes G2#5, B1#19: chat must scroll to the newest item). Reply lands whole. No 👀 on a plain message.
  Journeys
- Sends "bhai bijli ka bill kitna aaya", "mummy ki dawai kab hai?", "ਮੈਨੂੰ ਕੱਲ੍ਹ ਦੀ ਯਾਦ ਦਵਾਓ", "kal 6 baje cab book kardo". Replies in the same language mix; an unbuilt ask gets one honest line, no fake booking.
- Pastes 5000 characters, an emoji-only line, spaces only, a line with `<script>`; sends nothing silly, shows no raw markup.
- Hits Enter by accident on empty field: nothing sent. Shift+Enter makes a new line. Presses Stop mid-reply; foo says it stopped.
- Types "@" with no helpers: no crash, plain empty list.
- States: offline (clear banner, message kept and retried), AI error (plain words, Try again), slow reply (steps line moves), very long reply (scroll, "Jump to latest").
- Windows: Hindi/Punjabi IME composition does not drop letters (U27), Ctrl+V of a screenshot, dragging a file onto the window.

## 3. Settings and first run (F00, F05-F08, F13, F14, FS04, FS06)

Criteria

- Finder card names the AI path in use: "Claude (your AI)" or "Your own key"; rows reach found/not found, none stuck on Looking or Testing; no spinner beside an enabled button.
- Name, face and vibe cards collapse to one line when answered. Step label appears once.
- Settings opens on real rows; Theme order Light, Dark, Windows; current choice clearly marked.
  Journeys
- First launch with no internet: "Can't reach the internet" in plain words and a retry.
- Types a wrong key ("abc", a key with spaces, a key from another site): row says it did not work and offers to try again; the "Saved" line never reads as success.
- Names the helper "Chotu", "छोटू", "ਛੋਟੂ", "😊", 80 characters, empty; accepts or explains.
- Says "text bada karo" in chat: zoom changes and Undo works. Opens Shortcuts sheet and filters "copy".
- States: key in the vault but expired; Claude app signed out; settings page failing to load (error with retry).
- Windows: first run with a locked-down user (no admin), a path with a space or non-ASCII user name, Defender prompt, signed-in CLI vs own key.

## 4. Theme and light (FS05-FS08)

Criteria

- Light theme near-white (LOOK-09); user bubble stays a dark pill with white text (FS08); contrast at least 4.5:1 for body text and grey step lines in both themes.
- Whole app switches at once: sidebar, header strip, dialogs, menus, composer, panel. No half-dark window (PC notes G4#2).
  Journeys
- Switches Windows to dark while foo is open with "Same as Windows": app follows within a second. Chooses Light then restarts: stays light.
- Opens every dialog in light: Settings, New helper, shortcuts, search; reads each.
- Windows: high-contrast mode, Mica off, 150% scaling.

## 5. Narrow (F31, F32, F33, FS09, FS10)

Criteria

- Below the panel breakpoint the details panel closes first, then the sidebar goes to the rail (tiles only); chat never scrolls horizontally and the composer stays on screen (LOOK-10).
- Text size 125% still keeps the composer pill and send button visible.
  Journeys
- Drags the window narrow, then wide again: layout returns, scroll position and half-typed text kept.
- Opens details panel at narrow width: it overlays or replaces, with a clear close.
- Tabs through the rail: every tile has a name for the screen reader and a visible focus ring.
- Windows: maximise, restore, snap to a third of the screen, move to a second monitor with other scaling.
