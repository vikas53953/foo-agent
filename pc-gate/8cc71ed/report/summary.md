# foo release gate on Vikas's PC: FAIL

Commit 8cc71edc3cd6314f9ba2a484ccd3ebe838ed4a23, 1 round(s), AI: the signed-in Claude app (Claude Code 2.1.323 (Claude Code)), no API key.

| Feature | Verdict | Checkpoints | Broken | Wrong vs design |
|---|---|---|---|---|
| Install and open foo (the app as downloaded, restart, quit) | broken | 13 | 1 | 0 |
| Connect your AI (find it, your own key, a wrong key) | not-reviewed | 25 | 0 | 0 |
| Name, face and vibe | not-reviewed | 28 | 0 | 0 |
| Just chatting, in your language | broken | 94 | 4 | 0 |
| Settings, by page or by asking | not-reviewed | 36 | 0 | 0 |
| What batch 1 must refuse plainly (tasks, memory) | not-reviewed | 33 | 0 | 0 |

Installer smoke test: installer exit code 0: yes; foo.exe installed: yes; uninstaller installed: yes; Start menu shortcut: yes; uninstall removed foo.exe: yes
Not run on this PC (need a real API key): 35 step(s).
Report: C:\Users\vikasmit\foo-pc-gate\gate-report\index.html
