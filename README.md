# OnTask

A calm focus lock, classwork planner and evidence-based learning loop for macOS. Built for Shaurjesh ("sb"), Year 11, London.

OnTask is a local Electron app. It has no account, no server and no online sync. It never plays sound.

![Today view](docs/screenshots/04-today.png)

## What it does

**Focus lock.** Start a session on a task or a review. OnTask goes full screen and stays in front. Only OnTask and the study apps you allow stay open. Other apps are closed. Study web is the only browser inside OnTask, and it blocks the sites on your list. If you leave, OnTask logs it, shows a calm warning and comes back to the front. You cannot close or quit the session without the unlock code. An optional strict wait makes you wait before the code form opens. At the end you get a short focus recap with no shaming words.

**Classwork that feels better than Teams.** Today and Week views, due dates, priority, steps with minute estimates, resources and links, and four statuses: To do, In progress, Waiting for feedback, Done. You can submit typed work and one file; the submission carries your focus time and recall notes. A teacher marks it Done or Needs another look, adds one short feedback line and one next step, and sets the next revision date. That date appears on the student's list. Progress shows minutes focused, cards reviewed, steps done, times left, and estimate vs real focus time.

**Learning loop on every task.**
- **Learn**: a short explanation and one worked example, not a wall of text.
- **Practise**: a small prompt, plus steps and time estimates.
- **Recall**: flashcards with Show answer and Again / Hard / Good / Easy. The rating decides when the card returns.
- **Space**: reviews scheduled at about 1, 3, 7 and 16 days (then 35 days). Missed cards go to **Mistakes to fix** and leave that list when answered well.
- **After a focus session**: one quick "What do you remember?" box before the break, and a short "Teach it back in your own words" prompt that you or your teacher can read.
- **Planner**: a daily plan, a short evening review offer, interleaving across subjects, and a **Start Here** card that picks the next task by deadline, weak cards and last focus time.

**Teacher view.** Behind the same unlock code: class overview, help notes, marking with feedback and next step, and import/export of `.ontask` class and work packs.

## Install on a Mac (unsigned build)

Two unsigned zips are built in `out/mac/`:

| Mac | File |
| --- | --- |
| Apple silicon (M1–M4) | `out/mac/OnTask-arm64.zip` |
| Intel | `out/mac/OnTask-x64.zip` |

1. Unzip the file. You get `OnTask.app`.
2. Drag `OnTask.app` to Applications.
3. Because the app is unsigned, macOS will block a normal double-click the first time. Right-click `OnTask.app` and choose **Open**, then **Open** again. If macOS still blocks it, run `xattr -dr com.apple.quarantine /Applications/OnTask.app` in Terminal and open it again.
4. On first run, write the unlock code on paper, type it to confirm, and enter your name, class and teacher. The code is shown only during setup. OnTask stores only a salted one-way hash (scrypt). There is no in-app recovery.
5. No Accessibility, Screen Recording, Full Disk Access or admin rights are needed.

Checksums are in `out/mac/SHA256SUMS.txt`.

## Build and run from source

```sh
npm install
npm start                 # run the app
npm test                  # 50 logic tests (Node test runner)
npm run test:ui           # 14 Electron UI tests; needs a display (on Linux: xvfb-run -a npm run test:ui)
npm run screenshots       # copy screenshots to docs/, build contact sheet and PDF
npm run pack:linux        # Linux app in out/linux/
npm run pack:mac          # unsigned macOS arm64 + x64 zips in out/mac/
npm run build:mac         # same, plus SHA256SUMS.txt
```

On Linux, Electron needs `--no-sandbox` in this container. The test scripts already pass the flags they need. On a Mac, `npm start` and `npm run test:ui` work with the normal display.

## The learning method and the evidence

Each feature maps to a method with good evidence. The app keeps the wording plain and kind: a missed card is information, not a failure.

| In OnTask | Method | Short source |
| --- | --- | --- |
| Flashcards, Show answer, rating before checking | Retrieval practice (active recall) beats rereading for long-term memory | Roediger & Karpicke (2006), *Psychological Science* 17(3), 249–255. [doi:10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x) |
| Reviews at 1, 3, 7, 16 days, then 35 | Spaced practice: spreading reviews out improves retention | Cepeda et al. (2006), *Psychological Bulletin* 132(3), 354–380. [doi:10.1037/0033-2909.132.3.354](https://doi.org/10.1037/0033-2909.132.3.354) |
| Practice testing and spacing as the two core tools | Both rate as high-utility techniques in a large review of study methods | Dunlosky et al. (2013), *Psychological Science in the Public Interest* 14(1), 4–58. [doi:10.1177/1529100612453266](https://doi.org/10.1177/1529100612453266) |
| Students underuse recall on their own, so OnTask builds it in | Most students choose rereading over self-testing | Karpicke, Butler & Roediger (2009), *Memory* 17(4), 471–479. [doi:10.1080/09658210902791314](https://doi.org/10.1080/09658210902791314) |
| Interleaving across subjects in the daily plan | Mixing problem types improves later performance | Rohrer & Taylor (2007), *Instructional Science* 35, 481–498. [doi:10.1007/s11251-007-9015-8](https://doi.org/10.1007/s11251-007-9015-8); Rohrer, Dedrick & Stershic (2015), *Journal of Educational Psychology* 107(3), 900–908. [doi:10.1037/edu0000001](https://doi.org/10.1037/edu0000001) |
| Short explanation and one worked example before practice | Worked examples lower load for new material; self-explanation deepens understanding | Sweller (1988), *Cognitive Science* 12(2), 257–285. [doi:10.1207/s15516709cog1202_4](https://doi.org/10.1207/s15516709cog1202_4); Chi et al. (1994), *Cognitive Science* 18(3), 439–477. [doi:10.1207/s15516709cog1803_3](https://doi.org/10.1207/s15516709cog1803_3) |
| "What do you remember?" and "Teach it back" after each session | Retrieval and self-explanation; making learning visible to the teacher | Roediger & Karpicke (2006); Chi et al. (1994) |
| One feedback line and one next step | Feedback works best when it tells the learner where to go next | Hattie & Timperley (2007), *Review of Educational Research* 77(1), 81–112. [doi:10.3102/003465430298487](https://doi.org/10.3102/003465430298487); Wiliam (2011), *Embedded Formative Assessment* |
| Estimate vs real focus time | Planning fallacy: people underestimate task time; comparing estimate with reality improves planning | Buehler, Griffin & Ross (1994), *Journal of Personality and Social Psychology* 67(3), 366–381. [doi:10.1037/0022-3514.67.3.366](https://doi.org/10.1037/0022-3514.67.3.366); Zimmerman (2002), *Theory Into Practice* 41(2), 64–70. [doi:10.1207/s15430421tip4102_2](https://doi.org/10.1207/s15430421tip4102_2) |
| Short sessions, breaks, "hard is useful" framing | Desirable difficulties: effortful retrieval and spacing feel harder but help memory | Bjork & Bjork (2011), "Making things hard on yourself, but in a good way", in *Psychology and the Real World*, 56–64 |

These sources support the design choices. OnTask is a study tool, not a clinical intervention, and it does not claim measured grade gains.

## Focus rules, permissions and limits

- **Front app check**: `/usr/bin/lsappinfo` (with `/bin/ps` fallback). No Accessibility or Screen Recording permission.
- **Closing other apps**: OnTask sends a normal `kill` signal to other apps owned by the same user. Finder, Dock, SystemUIServer, Control Center, loginwindow and other system processes are protected and never closed.
- **Study apps**: opened with `/usr/bin/open -b <bundle id>`. Defaults: Calculator, Dictionary, Notes, Preview, TextEdit. Pages, Keynote, Numbers, Word, PowerPoint, Excel, Freeform and Books are in the catalogue and can be added to the study list.
- **Blocked apps**: browsers, Discord, Slack, Messages, WhatsApp, Telegram, Signal, Spotify, Music, Steam, Roblox, Minecraft, Epic Games, Netflix, Prime Video, Twitch and Chess.com are on the default blocked list.
- **Study web**: an in-memory Electron session (`ontask-study`) with a `<webview>`. It is the only browser in a session. Blocked hosts and their subdomains show a calm blocked page. Camera, microphone, notifications and other permissions are denied. All web contents are muted.
- **Blocked sites by default**: youtube.com, youtu.be, tiktok.com, instagram.com, x.com, twitter.com, snapchat.com, reddit.com, twitch.tv, netflix.com, discord.com, facebook.com, roblox.com, poki.com, friv.com, coolmathgames.com, chess.com. Adding a blocked site needs no code. Removing one or changing the study list needs the unlock code.
- **Leaving the session**: OnTask logs the attempt, shows a warning, and brings itself back to the front. Time away counts as off task.
- **Force-quit guard**: only in the packaged macOS app. During a session OnTask writes `session-guard.json`, `guard.sh` and a per-user LaunchAgent at `~/Library/LaunchAgents/app.ontask.guard.plist`. The agent runs only while the marker file exists and reopens OnTask if it disappears. No admin rights. After a normal session end the agent and marker are removed. If a stale agent remains after a crash, run `launchctl bootout gui/$(id -u)/app.ontask.guard` and delete that plist.
- **Resume**: if the timer ended while OnTask was closed, the session asks for the unlock code before it closes.
- **No sound**: `setAudioMuted(true)` on every web contents, autoplay requires a user gesture, and OnTask has no sound code or notification sounds.
- **Limits**: OnTask is a strong focus blocker, not a security boundary. A determined user with admin rights can kill processes, unload the LaunchAgent or edit `state.json`. It does not filter the whole Mac's network, does not block sites inside allowed study apps, and does not stop another device. On macOS, closing another app is a normal `kill`; unsaved work in that app can be lost, so save often. Multi-display, sleep/wake and Stage Manager behaviour still need a real Mac check.

## Unlock code

- One code gates: ending a session early, opening Teacher view, changing the study list, and removing a blocked site or app.
- Format: 20 characters in five groups of four (for example `RMN5-TBVJ-EG8T-AD2D-MJRV`), generated from a random source. Letters and numbers, no confusing characters.
- Stored only as a salted scrypt hash in `state.json`. The plain code is never written to disk.
- Shown only during setup. OnTask cannot show it again. There is no in-app recovery. If the paper is lost, the local data file must be reset (which erases the workspace).

## Class and work packs (`.ontask`)

No online sync. Files move by AirDrop, email or a shared folder.

- **Class pack** (`format: "ontask-class"`, version 1): teacher assignments, teacher cards, and marked returns with feedback, next step and next revision date. Export from Teacher view. Import on the student's Mac from Teacher view (or the import button).
- **Work pack** (`format: "ontask-work"`, version 1): the student's progress, self-made cards and card progress, submissions, focus sessions and help notes for teacher assignments. Export from the student's Mac. Import in Teacher view (needs the unlock code).
- Importing a pack merges by id and keeps local work. Files are JSON with an `.ontask` extension. A pack can contain submitted text and attached file data, so share it only with your teacher.

## Data and privacy

- Data stays on the Mac in `~/Library/Application Support/OnTask/state.json`, with a rolling backup `state.bak.json`.
- No account, no telemetry, no background network activity. Only Study web talks to sites the student types.
- The demo/test seed uses the known code `ON-TASK-2026` and is only loaded when `ONTASK_SEED=demo` is set. Never use test mode for real work.

## Screenshots

- [Contact sheet PDF](docs/OnTask-screenshots.pdf) (10 pages, 43 screens)
- [Contact sheet HTML](docs/contact-sheet.html)
- [Full-size PNGs](docs/screenshots/)

The screenshots are captured by the Electron UI tests under a virtual display. They cover onboarding, Today, Week, Review, Progress, Settings, all four task tabs, active recall, focus lock, warnings, help, strict wait, recall and summary, teacher marking, dark mode, 320 px, tablet, 1920 px and empty states.

## Tests and what was checked

Run here (Linux container, Electron 45.8.0 under Xvfb):

- **Logic tests**: 50 passed, 0 failed (`node --test tests/unit/*.test.js`). Covers SRS scheduling, unlock hashing, engine rules (sessions, warnings, marking, packs, planner, progress), and the service layer.
- **Electron UI tests**: 14 passed, 0 failed (`tests/ui/run-ui-tests.js`). Covers onboarding, every main view, task modal, active recall, focus lock with a blocked app, wrong and right code, recall and summary, strict wait, teacher marking, packs, dark mode, rules modal, keyboard Escape, 320 px overflow on every main screen, 1920 px, and empty workspace.
- **Packaged Linux app smoke test**: `out/linux/OnTask-linux-x64/OnTask` launched, rendered Today and reported no page errors.
- **Unsigned macOS zips**: built for arm64 and x64 on Linux. The bundles contain `OnTask.app`, `app.asar` with `src/` and `assets/`, the icon, `CFBundleIdentifier com.ontask.app`, and `LSMinimumSystemVersion 11.0`. They were **not** launched on macOS here.
- **Parallel student and teacher agent runs**: a distractible Year 11 student agent and a teacher agent used the app and reported problems. Fixes applied include: review header now follows the current card; Study web warning clears when an allowed site opens or Study web closes; 320 px wrapping for mistakes, settings and the task close button; unlock placeholder length matches the real code; future Week review items are not clickable; onboarding copy no longer contradicts the setup screen; new self tasks close the modal; new teacher assignments stay selected; step editor ids are unique and the overall estimate hides when steps exist; editing a card returns to the tab you came from; re-marking keeps earlier feedback in history; the marking toast describes local and pack behaviour accurately; submitting clears the draft so text is not shown twice; Linux test screenshots no longer get Mac window padding.

### Mac-only checklist (not verified on Linux)

These need a real Mac and are the first things to check after installing:

- [ ] First launch of the unsigned app (right-click Open) and the icon in the Dock.
- [ ] Real front-app detection with `lsappinfo`; closing a blocked app such as Safari or Discord; protected system apps are never closed.
- [ ] Opening a study app with `open -b` (for example Calculator or Notes) and returning to OnTask.
- [ ] Full-screen kiosk lock, always-on-top, and returning to the front after switching away or using Cmd+Tab.
- [ ] Study web loads a real allowed site (for example bbc.co.uk/bitesize) and blocks a listed site; no sound plays.
- [ ] Force-quit guard: start a session, force quit OnTask, confirm it reopens; end the session normally and confirm the LaunchAgent and `session-guard.json` are removed.
- [ ] Resume after the timer ended while OnTask was closed asks for the unlock code.
- [ ] File dialogs for exporting/importing `.ontask` packs, attaching a resource file and saving a submitted file.
- [ ] macOS system fonts (SF Pro / New York) and the menu bar and tray countdown.
- [ ] Sleep/wake, multiple displays and Stage Manager during a locked session.
- [ ] No sound at any point, including Study web.

## Project layout

```
src/core/       pure logic: srs.js, engine.js, unlock.js, seed.js
src/main/       Electron main: main.js, service.js, mac-adapter.js, guard.js
src/preload/    contextBridge API
src/renderer/   index.html, ui-core.js, ui-actions.js, styles.css
assets/         icon, tray icons, bundled fallback fonts
tests/unit/     Node logic tests
tests/ui/       Playwright Electron UI tests
scripts/        pack.js, build-mac.js, screenshots.js, contact-sheet-main.js, smoke-packaged.js, make-icons.js
docs/           contact sheet, PDF, screenshots
```

## What sb needs to do

1. On the Mac, download the zip that matches the chip (Apple silicon: `OnTask-arm64.zip`; Intel: `OnTask-x64.zip`), unzip, and right-click **Open** `OnTask.app`.
2. Write the unlock code on paper during setup and give it to a study partner or teacher. OnTask cannot show it again.
3. Check the Mac-only checklist above, starting with a short 5-minute test session using Calculator or Notes and one blocked site.
4. Add real study apps and blocked sites in Settings, then add real tasks or import the teacher's class pack.
5. If anything on the Mac fails, note the step and the message. The Linux tests cannot exercise `lsappinfo`, the LaunchAgent guard or real macOS kiosk behaviour.
