# foo release gate on Vikas's PC: FAIL

Commit b3df2c32ce5413f6191ca71fa386aee334e8b6c6, 1 round(s), AI: the signed-in Claude app (Claude Code 2.1.323 (Claude Code)), no API key.

| Feature | Verdict | Checkpoints | Broken | Wrong vs design |
|---|---|---|---|---|
| Install and open foo (the app as downloaded, restart, quit) | works | 13 | 0 | 0 |
| Connect your AI (find it, your own key, a wrong key) | not-reviewed | 25 | 0 | 6 |
| Name, face and vibe | wrong-design | 28 | 0 | 3 |
| Just chatting, in your language | broken | 93 | 3 | 4 |
| Settings, by page or by asking | wrong-design | 35 | 0 | 2 |
| What batch 1 must refuse plainly (tasks, memory) | broken | 33 | 1 | 3 |

Installer smoke test: installer exit code 0: yes; foo.exe installed: yes; uninstaller installed: yes; Start menu shortcut: yes; uninstall removed foo.exe: yes
Not run on this PC (need a real API key): 35 step(s).
Report: C:\Users\vikasmit\foo-pc-gate\gate-report\index.html
