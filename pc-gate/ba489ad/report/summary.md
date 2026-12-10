# foo release gate on Vikas's PC: FAIL

Commit ba489ad43f3fcd8f5b0562e66ee6e3d1bd7bd80f, 1 round(s), AI: the signed-in Claude app (Claude Code 2.1.323 (Claude Code)), no API key.

| Feature | Verdict | Checkpoints | Broken | Wrong vs design |
|---|---|---|---|---|
| Install and open foo (the app as downloaded, restart, quit) | broken | 12 | 7 | 0 |
| Connect your AI (find it, your own key, a wrong key) | broken | 13 | 6 | 0 |
| Name, face and vibe | broken | 12 | 5 | 0 |
| Just chatting, in your language | broken | 51 | 15 | 0 |
| Settings, by page or by asking | broken | 6 | 3 | 0 |
| What batch 1 must refuse plainly (tasks, memory) | broken | 19 | 2 | 0 |

Installer smoke test: installer exit code 0: yes; foo.exe installed: yes; uninstaller installed: yes; Start menu shortcut: yes; uninstall removed foo.exe: yes
Not run on this PC (need a real API key): 10 step(s).
Report: C:\Users\vikasmit\foo-pc-gate\gate-report\index.html
