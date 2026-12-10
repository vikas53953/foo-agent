# Sprint 2 screen map: Grok boards to foo screens

Boards: `/mnt/project-files/foo/grok-redesign/boards/*.jpg` (also `/tmp/s2/*.jpg`). Code paths are under `src/renderer/`.
Batch 1 = features `install, ai, name, chat, settings` (`resources/features.json`). A screen outside batch 1 is hidden in the shipped build, so it is checked in FOO_TEST runs (which switch everything on), not on the PC gate.
Status is the expected state after sprint 2 and is **unverified** until foo-verify drives it (project rule 7 values: works / works-but-wrong-vs-design / broken / not-built). Test column: `LOOK-nn` = `test/e2e/s2-grok-look.spec.ts` (S2-LOOK-nn); `TODO` = no test yet.

| Board | What it shows | Built by | Feature switch | Batch 1 | Test | Status |
| --- | --- | --- | --- | --- | --- | --- |
| F00 | First run: Claude found on this PC, Use Claude / Use a key | `cards/setup/AiFinder.tsx`, `FinderChoice.tsx`, `FirstRunCards.tsx` | `ai` | yes | `test/e2e/p1-first-run.spec.ts`, real-pc G1-first-run; look TODO | unverified |
| F01 | Home chat: bill needs OK, sidebar, details panel | `shell/MainShell.tsx`, `chatlist/LeftShell.tsx`, `messages/Bubble.tsx`, `shell/RightShell.tsx`, `cards/Approval.tsx` | `chat` (card: `bills`) | yes (card no) | LOOK-01..08 | unverified |
| F02 | Long chat, no overlay | `messages/MessageList.tsx`, `Bubble.tsx` | `chat` | yes | LOOK-03, LOOK-04 | unverified |
| F03 | Search palette: helpers and chats | `chatlist/ChatSearch.tsx` (`sidebarSearchField`) | `search` | no | TODO | unverified |
| F04 | Search palette with a query ("bill") | `chatlist/ChatSearch.tsx` | `search` | no | TODO | unverified |
| F05 | Account menu: Personal, Money, Get foo for mobile, Support, Settings, Add account, Log out | `chatlist/SidebarFooter.tsx`, `chatlist/ChatListHeader.tsx` menu | `settings` | yes | `m1-shell-list.spec.ts` (menu); look TODO | unverified |
| F06 | Settings, General (account) | `screens/settings/SettingsPage.tsx`, `AccountAi.tsx` | `settings` | yes | `r1-ai-page.spec.ts`; look TODO | unverified |
| F07 | Settings, General (timezone, import memory) | `screens/settings/SettingsPage.tsx` | `settings` | yes (import memory no) | TODO | unverified |
| F08 | Settings, theme dropdown Follow system / Light / Dark | `screens/settings/AppearancePage.tsx` | `settings` | yes | `p1-appearance.spec.ts`; LOOK-09 | unverified |
| F09 | Settings, Browser (foo's browser, devices) | `screens/settings/ConnectionsPage.tsx`, `connections/` | `connections` | no | TODO | unverified |
| F10 | Settings, Permissions | `SettingsPage.tsx` (permissions) | `connections` | no | TODO | unverified |
| F11 | Settings, Saved logins (empty) | `SettingsPage.tsx`, `cards/SignIn.tsx` | `signin` | no | TODO | unverified |
| F12 | Settings, Money and spend | `SettingsPage.tsx` (money), `shell/SpentMeters.tsx` | `bills` | no | TODO | unverified |
| F13 | Settings, Updates | `screens/settings/AboutPage.tsx` | `settings` | yes | `qa-b1-about.spec.ts` | unverified |
| F14 | Composer "+" menu (attach file, add photo) | `composer/AttachMenu.tsx` | `chat` | yes | `m2-composer.spec.ts`; LOOK-05 (button) | unverified |
| F15 | Message menu: Copy this chat / share link | `shell/ShellDialogs.tsx`, `messages/MessageDialogs.tsx`, header Share | `chat` | yes (share link TODO: CR) | LOOK-07 (button only) | unverified |
| F16 | New helper dialog (face grid, colours) | `chatlist/menu.ts` (`sidebarMenuNewHelper`), `screens/profile/FooProfile.tsx` | `helpers` | no | TODO | unverified |
| F17 | Connections catalogue | `screens/settings/ConnectionsPage.tsx`, `cards/connect/` | `connections` | no | `m8-connectors.spec.ts`; look TODO | unverified |
| F19 | Chat, composer idle, no details panel | `shell/MainShell.tsx`, `composer/Composer.tsx` | `chat` | yes | LOOK-05 | unverified |
| F20 | Chat, composer idle (Hinglish thread) | `messages/MessageList.tsx` | `chat` | yes | LOOK-03 | unverified |
| F21 | Composer typing a Hinglish line | `composer/Composer.tsx`, `MorphButton.tsx` | `chat` | yes | `p1-composer.spec.ts`; LOOK-05 | unverified |
| F22 | "@" mention menu | `composer/MentionMenu.tsx` | `helpers` | no | TODO | unverified |
| F23 | Sidebar groups opened (rows with preview) | `chatlist/ChatList.tsx`, `ChatRow.tsx` | `chat` (groups: `groups`) | yes | LOOK-06 | unverified |
| F24 | Done group opened | `chatlist/ChatList.tsx` | `chat` | yes | LOOK-06 (counts); open TODO | unverified |
| F25 | Groups opened with details panel | `chatlist/ChatList.tsx`, `shell/RightShell.tsx` | `chat` | yes | LOOK-06, LOOK-08 | unverified |
| F26 | Groups opened, long list | `chatlist/ChatList.tsx` | `chat` | yes | TODO | unverified |
| F27 | Details panel, Library tab (files by week) | `shell/RightShell.tsx`, `shell/KnowList.tsx` | `chat` (files: `photos`) | yes (files no) | TODO | unverified |
| F28 | Details panel: voice and language settings | `shell/RightShell.tsx`, `composer/useVoice.ts` | `voice` | no | TODO | unverified |
| F29 | Foo thinking, composer busy | `messages/Markers.tsx`, `composer/MorphButton.tsx` | `chat` | yes | `m3-replies.spec.ts` | unverified |
| F30 | Bill reply with pay card | `cards/Approval.tsx`, `messages/Bubble.tsx` | `bills` | no | `m5-approval.spec.ts` | unverified |
| F31 | Narrow window with details panel | `shell/layout.ts`, `shell/MainShell.tsx` | `chat` | yes | LOOK-10 | unverified |
| F32 | Compact sidebar: tiles with labels, groups, large text | `chatlist/LeftShell.tsx`, `shell/layout.ts` | `chat` | yes | TODO | unverified |
| F33 | Rail only (tiles, "+" and grid icons), wide chat | `chatlist/LeftShell.tsx`, `shell/layout.ts` | `chat` | yes | TODO | unverified |
| F34 | Bill paid, receipt card | `cards/Approval.tsx`, `messages/ReceiptFooter.tsx` | `bills` | no | `m5-approval.spec.ts` | unverified |
| FS01 | Hover, focus, pressed states of every control | `chatlist/*.module.css`, `shell/ChatHeader.module.css`, `composer/Composer.module.css` | `chat` | yes | TODO (manual foo-verify) | unverified |
| FS02 | How a reply arrives: thinking, typing, answer | `messages/Markers.tsx`, `Bubble.tsx` | `chat` | yes | `p1-motion.spec.ts`; TODO look | unverified |
| FS03 | Composer growth: 1, 2, 6 lines, then scroll | `composer/Composer.tsx` (`fieldModel.ts`) | `chat` | yes | `m2-composer.spec.ts`; `U07-composer` journey | unverified |
| FS04 | Keyboard shortcuts sheet | `shell/ShortcutsSheet.tsx` | `settings` | yes | `m1-shell.spec.ts` (dialogShortcuts); look TODO | unverified |
| FS05 | Light theme, chat with panel | theme tokens, `shell/MainShell.tsx` | `chat` | yes | LOOK-09 | unverified |
| FS06 | Light theme, Settings | `screens/settings/SettingsPage.tsx` | `settings` | yes | LOOK-09 (colour only) | unverified |
| FS07 | Light theme, account menu open | `chatlist/SidebarFooter.tsx` | `settings` | yes | TODO | unverified |
| FS08 | Light theme, user bubble dark pill | `messages/Bubble.module.css` | `chat` | yes | TODO | unverified |
| FS09 | Narrow, details panel beside chat | `shell/layout.ts` | `chat` | yes | LOOK-10 | unverified |
| FS10 | Narrow, rail and chat only, large text | `shell/layout.ts`, `chatlist/LeftShell.tsx` | `chat` | yes | LOOK-10 | unverified |

Not built today (CR needed before code, per CLAUDE.md): F15 share link and Copy this chat, F07 import memory, F05 "Get foo for mobile" and "Add account" entries, F27 file library, F28 voice/language rows in the panel. Mark them not-built until a CR exists.
