# OnTask on Windows

OnTask runs on Windows x64 as well as macOS. The lessons, past paper questions, whiteboard, planner, timetable and countdowns are the same code on both systems.

## Get the Windows app

The Windows zip is built on GitHub's Windows machines by the workflow `.github/workflows/windows-build.yml`.

1. Open the **Actions** tab on GitHub and choose **Build OnTask for Windows**.
2. Click **Run workflow** on the `main` branch.
3. When the run turns green, open it and download the **OnTask-win-x64** artifact.
4. Unzip `OnTask-win-x64.zip`. You get the `OnTask-win32-x64` folder with `OnTask.exe` and `OPEN-ON-WINDOWS.txt`. Keep the folder together.
5. Run `OnTask.exe`. If SmartScreen shows "Windows protected your PC", click **More info**, then **Run anyway**. The build is not code signed.

Pushing a tag like `v1.0.0` also attaches the zip to a GitHub Release.

## What changed for Windows

- `src/main/win-adapter.js` is the Windows adapter. It replaces the macOS adapter when `process.platform` is `win32`.
  - It reads the foreground window with `src/main/win-probe.ps1`, a read-only PowerShell script that uses the normal Windows API. No admin rights, no keystrokes and no screen capture.
  - It closes a blocked app with a normal close request (`process.kill` on the window's process), and never closes Windows shell windows such as Explorer, the Start menu, Search, the lock screen or Task Manager. Those carry the protected desktop bundle id.
  - It lists windowed processes for the Lesson Lock sweep, so every app except OnTask and Freebuff is closed.
  - It can open study apps that exist on Windows: Calculator, Notepad, Word, PowerPoint and Excel.
- `src/main/main.js` picks the Windows adapter, uses the app icon for the tray on Windows and calls `moveTop()` when it brings a locked window back to the front.
- `scripts/pack-win.js` builds `out/win/OnTask-win-x64.zip` with `@electron/packager`, and `scripts/make-ico.js` builds `assets/icon.ico` from `assets/icon.png`.
- `tests/unit/win-adapter.test.js` tests the adapter on any system with a fake probe.

## Limits

- The macOS restart guard is not in the Windows build. OnTask still blocks closing its window during a session, but it does not restart itself through a system service.
- The build is unsigned, so Windows may warn on first run.
- Dictionary and Preview are macOS apps and have no Windows version.
- The app was tested on Linux (logic and unit tests) and on the Windows build machine (package check and smoke start). It has not been checked by hand on a Windows desktop yet.
