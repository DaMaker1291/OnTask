# OnTask

A calm focus lock, classwork planner and evidence-based learning loop for macOS. Built for Shaurjesh ("sb"), Year 11, London.

OnTask is a local Electron app. It has no account, no server and no online sync. It never plays sound.

![Today view](docs/screenshots/04-today.png)

## What it does

**Focus lock.** Start a session on a task or a review. OnTask goes full screen and stays in front. Only OnTask and the study apps you allow stay open. Other apps are closed. Study web is the only browser inside OnTask, and it blocks the sites on your list. If you leave, OnTask logs it, shows a calm warning and comes back to the front. You cannot close or quit the session without the unlock code. An optional strict wait makes you wait before the code form opens. At the end you get a short focus recap with no shaming words.

**Lesson Lock.** Open **Lessons**, type any topic in your own words (for example “GCSE chemistry moles”, “fractions”, “Spanish preterite”, “the causes of World War One”, “Python loops” or “BMO1 number theory”), choose KS3, GCSE or A level (GCSE is the default), and start. OnTask builds and runs a real lesson: a short teaching step with a worked example, then a try-it question marked by the app, an explanation of why the answer is right, the next step, a recap and a final check. A wrong answer shows a different re-teach without revealing the answer, then gives another try on the same question; the third wrong try shows the answer and why. There is no “I got it right” button. Question types are typed answers, numeric answers (with tolerance, fractions and units), multiple choice, and short written answers marked against key-point mark schemes. A lesson has a progress path, a step counter like “Step 3 of 6”, instant feedback, a celebration and a summary (what you learned, right first try, time and re-teaches). While a lesson runs the whole Mac is locked to the lesson: only OnTask and the **Freebuff** app are allowed to stay open or in front. Every other app, including study apps that are allowed in a normal focus session and their helpers, is closed or blocked; a protected system app brings OnTask back to the front; Freebuff stays open and in front without a warning. Escape shortcuts (Cmd+Q/H/M/W/N/Tab/`, Cmd+Option+Esc and F11) are swallowed, hide/quit menu items are removed, the window is kiosk-locked and not closable, and a foreground-app sweep closes other apps when a lesson starts. A lesson never times out on a timer: only finishing the lesson or the salted unlock code ends it. The unlock code ends a lesson early (saved as “left early”) and strict wait applies if it is on. The lessons screen also remembers recent lessons and their summaries. **Honest note:** the app ships with 29 curated built-in lessons across maths, sciences, English, history, geography, computing and languages. No AI, API key or internet is used, and there is no generator: anything outside those lessons must be added as a class lesson in Teacher view (which then runs through the same lesson engine and travels in class packs).

**Classwork that feels better than Teams.** Today and Week views, due dates, priority, steps with minute estimates, resources and links, and four statuses: To do, In progress, Waiting for feedback, Done. You can submit typed work and one file; the submission carries your focus time and recall notes. A teacher marks it Done or Needs another look, adds one short feedback line and one next step, and sets the next revision date. That date appears on the student's list. Progress shows minutes focused, cards reviewed, steps done, times OnTask stepped in, estimate vs real focus time, and a weekly self-check that compares planned session time with actual focus time. Today and Week warn when a day is overbooked. You can edit and delete your own tasks, and a work draft is kept on this Mac if you close the task modal. Own tasks stay on this Mac and are not sent in work packs.

**Learning loop on every task.**
- **Learn**: a short explanation, one worked example, then faded practice with less help at each step (hint shown, hint behind a button, then on your own).
- **Practise**: a small prompt, plus steps and time estimates. The task compares your estimate with real focus time and says how far off it was.
- **Recall**: flashcards with Show answer and Again / Hard / Good / Easy. Every card can carry a short **reason why the answer is right**, shown after the answer. The rating sets the next review in plain words ("in 10 min", "today", "tomorrow", "next on Friday"). Hard on the first step says "in 12 hours", so it stays distinct from Good ("tomorrow") in the evening. You can mark any card **Still confusing**. Those cards appear together on the Review page with the worked example for that idea, and you clear the mark when it makes sense.
- **Space**: adaptive spacing at 1, 3, 7, 16, 35 and 60 days. Good moves one step along, Easy skips a step, Hard stays at the previous spacing, and Again returns in 10 minutes and drops a step. Missed cards go to **Mistakes to fix** and leave that list when answered well. A card answered wrong **three times in a row** is flagged **Needs re-teaching**: it stays on the Review page with its worked example until you have re-read it and mark the re-teaching done. It is not only shown sooner.
- **Warm-up**: the next focus session offers your mistakes as a checked warm-up review, so they come back automatically before new work.
- **After a focus session**: one quick "What do you remember?" box and a required "Explain it back in your own words" box, saved with the session and carried with your next submission. The recap shows planned vs actual time, the next review and one next step.
- **Weekly self-check**: Progress compares planned session time with actual focus time, shows task estimates due this week, and saves one short note about what helped or got in the way.
- **Planner**: a daily plan with all open tasks (including tasks with no due date), a short evening review offer, interleaving across subjects, an overbooked-day warning, and a **Start Here** card that picks the next task by deadline, weak cards and last focus time.

**Try it in under a minute.** On first run you can skip setup with **Try a sample workspace**. It opens a small sample with three tasks, four cards, one focus session and one submission to mark. The sample unlock code is `SAMPLE-2026`, shown in a banner on Today. Settings has a two-tap **Set up my own workspace** button that clears the sample and returns to normal setup.

**Teacher view.** Behind the same unlock code: class overview, help notes, marking with feedback and next step, class lessons for Lesson Lock, and import/export of `.ontask` class and work packs. Class lessons have a short editor with teaching text, worked example, question type, answer key (typed variants, numeric answer and tolerance, multiple choice with `*` on the correct option, or written mark-scheme points), why the answer is right, a re-teach line, recap points and a final check. Only the teacher view can edit or delete class cards or class lessons, and a student card made while the teacher view is open stays a student card.

## Install on a Mac (unsigned build)

Download these files from `files/` at the top of the workspace. They are copies of the built files, with simple names:

| Mac | Download file | Built copy |
| --- | --- | --- |
| Apple silicon (M1–M4) | `files/OnTask-arm64.zip` | `out/mac/OnTask-arm64.zip` |
| Intel | `files/OnTask-x64.zip` | `out/mac/OnTask-x64.zip` |
| Screenshots | `files/OnTask-screenshots.pdf` | `docs/OnTask-screenshots.pdf` |
| This guide | `files/OnTask-README.md` | `README.md` |

To find your chip: open **About This Mac** and look at **Chip**. If it says Apple M1, M2, M3 or M4, use `OnTask-arm64.zip`. If it says Intel, use `OnTask-x64.zip`. The SHA-256 of each file in `files/` matches its original. Checksums for the zips are also in `out/mac/SHA256SUMS.txt`.

1. Unzip the file. You get `OnTask.app`.
2. Drag `OnTask.app` to Applications.
3. Because the app is unsigned, macOS will block a normal double-click the first time. Right-click `OnTask.app` and choose **Open**, then **Open** again. If macOS still blocks it, run `xattr -dr com.apple.quarantine /Applications/OnTask.app` in Terminal and open it again.
4. On first run, either set up in about a minute (write the unlock code on paper, type it to confirm, and enter your name, class and teacher) or press **Try a sample workspace** to skip setup. The code is shown only during setup. OnTask stores only a salted one-way hash (scrypt). There is no in-app recovery.
5. No Accessibility, Screen Recording, Full Disk Access or admin rights are needed.

Checksums are in `out/mac/SHA256SUMS.txt`.

## Build and run from source

```sh
npm install
npm start                 # run the app
npm test                  # 103 logic tests (Node test runner)
npm run test:ui           # 24 Electron UI tests; needs a display (on Linux: xvfb-run -a npm run test:ui)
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
| Adaptive reviews at 1, 3, 7, 16, 35 and 60 days; wrong sooner, easy further | Spaced practice: spreading reviews out improves retention; expanding and adaptive intervals help | Cepeda et al. (2006), *Psychological Bulletin* 132(3), 354–380. [doi:10.1037/0033-2909.132.3.354](https://doi.org/10.1037/0033-2909.132.3.354); Karpicke & Bauernschmidt (2011), *Journal of Experimental Psychology: Learning, Memory, and Cognition* 37(5), 1250–1257. [doi:10.1037/a0023436](https://doi.org/10.1037/a0023436) |
| Practice testing and spacing as the two core tools | Both rate as high-utility techniques in a large review of study methods | Dunlosky et al. (2013), *Psychological Science in the Public Interest* 14(1), 4–58. [doi:10.1177/1529100612453266](https://doi.org/10.1177/1529100612453266) |
| Students underuse recall on their own, so OnTask builds it in | Most students choose rereading over self-testing | Karpicke, Butler & Roediger (2009), *Memory* 17(4), 471–479. [doi:10.1080/09658210902791314](https://doi.org/10.1080/09658210902791314) |
| Interleaving across subjects in the daily plan | Mixing problem types improves later performance | Rohrer & Taylor (2007), *Instructional Science* 35, 481–498. [doi:10.1007/s11251-007-9015-8](https://doi.org/10.1007/s11251-007-9015-8); Rohrer, Dedrick & Stershic (2015), *Journal of Educational Psychology* 107(3), 900–908. [doi:10.1037/edu0000001](https://doi.org/10.1037/edu0000001) |
| Short explanation, one worked example, then faded practice with less help | Worked examples lower load for new material; fading support helps learners move to independent problem solving; self-explanation deepens understanding | Sweller (1988), *Cognitive Science* 12(2), 257–285. [doi:10.1207/s15516709cog1202_4](https://doi.org/10.1207/s15516709cog1202_4); Renkl, Atkinson, Maier & Staley (2002), *Journal of Experimental Education* 70(4), 293–315. [doi:10.1080/00220970209599512](https://doi.org/10.1080/00220970209599512); Chi et al. (1994), *Cognitive Science* 18(3), 439–477. [doi:10.1207/s15516709cog1803_3](https://doi.org/10.1207/s15516709cog1803_3) |
| "What do you remember?" and required "Explain it back in your own words" after each session | Retrieval and self-explanation; making learning visible to the teacher | Roediger & Karpicke (2006); Chi et al. (1994) |
| A short reason why each answer is right, shown after the card | Feedback that explains why is more useful than right/wrong alone | Hattie & Timperley (2007), *Review of Educational Research* 77(1), 81–112. [doi:10.3102/003465430298487](https://doi.org/10.3102/003465430298487) |
| Mistakes to fix feed the next session as a warm-up | Retrieving errors and correcting them strengthens later recall | Kornell, Hays & Bjork (2009), *Journal of Experimental Psychology: Learning, Memory, and Cognition* 35(4), 989–998. [doi:10.1037/a0015729](https://doi.org/10.1037/a0015729) |
| A card can be marked "Still confusing" and is listed with its worked example | Judgements of learning help learners monitor what they do not yet understand and steer study time there | Bjork, Dunlosky & Kornell (2013), *Annual Review of Psychology* 64, 417–444. [doi:10.1146/annurev-psych-113011-143823](https://doi.org/10.1146/annurev-psych-113011-143823) |
| Three wrong answers in a row flag a card for re-teaching with its worked example, not only a sooner review | Repeated errors call for re-study and corrective feedback; worked examples and feedback explain the idea again | Kornell, Hays & Bjork (2009); Hattie & Timperley (2007); Renkl, Atkinson, Maier & Staley (2002) |
| Weekly self-check: planned time vs actual focus, plus one note | Self-regulated learning: monitoring progress and reflecting improves planning and effort | Zimmerman (2002), *Theory Into Practice* 41(2), 64–70. [doi:10.1207/s15430421tip4102_2](https://doi.org/10.1207/s15430421tip4102_2) |
| Overbooked-day warning and estimate vs actual difference | Planning fallacy: people underestimate task time; feedback on estimates improves planning | Buehler, Griffin & Ross (1994), *Journal of Personality and Social Psychology* 67(3), 366–381. [doi:10.1037/0022-3514.67.3.366](https://doi.org/10.1037/0022-3514.67.3.366) |
| One feedback line and one next step | Feedback works best when it tells the learner where to go next | Hattie & Timperley (2007), *Review of Educational Research* 77(1), 81–112. [doi:10.3102/003465430298487](https://doi.org/10.3102/003465430298487); Wiliam (2011), *Embedded Formative Assessment* |
| Estimate vs real focus time | Planning fallacy: people underestimate task time; comparing estimate with reality improves planning | Buehler, Griffin & Ross (1994), *Journal of Personality and Social Psychology* 67(3), 366–381. [doi:10.1037/0022-3514.67.3.366](https://doi.org/10.1037/0022-3514.67.3.366); Zimmerman (2002), *Theory Into Practice* 41(2), 64–70. [doi:10.1207/s15430421tip4102_2](https://doi.org/10.1207/s15430421tip4102_2) |
| Short sessions, breaks, "hard is useful" framing | Desirable difficulties: effortful retrieval and spacing feel harder but help memory | Bjork & Bjork (2011), "Making things hard on yourself, but in a good way", in *Psychology and the Real World*, 56–64 |

These sources support the design choices. OnTask is a study tool, not a clinical intervention, and it does not claim measured grade gains.

## Focus rules, permissions and limits

- **Front app check**: `/usr/bin/lsappinfo` (with `/bin/ps` fallback). No Accessibility or Screen Recording permission.
- **Helper processes**: a browser helper (for example `Google Chrome Helper (Renderer)`) is mapped back to its parent app, and the parent is closed instead of only the helper. This stops a helper from reopening the parent in a loop.
- **Closing other apps**: OnTask sends a normal `kill` signal to other apps owned by the same user. Finder, Dock, SystemUIServer, Control Center, loginwindow and other system processes are protected and never closed.
- **Relaunch backoff**: if the same app comes back straight away, OnTask waits longer before closing it again (1 s, 2 s, 4 s, up to 15 s) instead of thrashing. The backoff resets after 30 seconds or when a session starts or ends.
- **Locked window**: while a session is locked, minimize is disabled. If the window is minimized or hidden, OnTask restores itself and comes back to the front. This does not undo a deliberate hide when an allowed study app is in front.
- **Hidden then shown apps**: when an allowed study app is in front, OnTask hides its window and keeps the menu-bar timer. When the student returns to OnTask, the window is restored, shown and put back in front.
- **Spaces and full screen**: on every return to the front, OnTask re-asserts always-on-top and `visibleOnAllWorkspaces` with `visibleOnFullScreen`, so it comes back from another Space or a full-screen app. A minimized window is restored.
- **Sleep and wake**: `powerMonitor` suspend/resume events are wired to the service. Time asleep counts as off task, the session is marked interrupted, and OnTask comes back to the front. If the timer ended during sleep, the unlock code is required before the session closes.
- **Study apps**: opened with `/usr/bin/open -b <bundle id>`. Defaults: Calculator, Dictionary, Notes, Preview, TextEdit. Pages, Keynote, Numbers, Word, PowerPoint, Excel, Freeform and Books are in the catalogue and can be added to the study list.
- **Blocked apps**: browsers, Discord, Slack, Messages, WhatsApp, Telegram, Signal, Spotify, Music, Steam, Roblox, Minecraft, Epic Games, Netflix, Prime Video, Twitch and Chess.com are on the default blocked list.
- **Lesson Lock rules**: during a lesson the allowlist is only OnTask plus Freebuff (`com.freebuff.app`, `com.freebuff.desktop`, `com.freebuff.mac`, any `com.freebuff.*` bundle, or a name starting “Freebuff”; a Freebuff helper maps to Freebuff). Every other foreground app — including study apps, browsers and helpers — is blocked and closed with the same relaunch backoff. Protected system apps are never closed and OnTask returns to the front. Freebuff is on task, never closes, never hides OnTask and never shows a warning, and the “Open Freebuff” button in the lesson header opens it. A lesson also runs a best-effort `lsappinfo list` sweep of regular foreground apps when it starts and after an app resumes. On the locked window, Cmd+Q/H/M/W/N/Tab/backtick, Cmd+Option+Esc and F11 are swallowed in `before-input-event`, the application menu drops Quit/Hide/View during the lock, closing is disabled, and kiosk is kept on. (Real Mac kiosk/shortcut behaviour still needs a real Mac check.)
- **Study web**: an in-memory Electron session (`ontask-study`) with a `<webview>`. It is the only browser in a session. Blocked hosts and their subdomains show a calm blocked page, including links followed inside the page. Spaced or malformed web addresses are rejected before loading. Camera, microphone, notifications and other permissions are denied. All web contents are muted.
- **Blocked sites by default**: youtube.com, youtu.be, tiktok.com, instagram.com, x.com, twitter.com, snapchat.com, reddit.com, twitch.tv, netflix.com, discord.com, facebook.com, roblox.com, poki.com, friv.com, coolmathgames.com, chess.com. Adding a blocked site needs no code. Removing one or changing the study list needs the unlock code.
- **Leaving the session**: OnTask logs the attempt, shows a warning, and brings itself back to the front. Time away counts as off task.
- **Force-quit guard**: only in the packaged macOS app. During a session OnTask writes `session-guard.json`, `guard.sh` and a per-user LaunchAgent at `~/Library/LaunchAgents/app.ontask.guard.plist`. The agent runs only while the marker file exists and reopens OnTask if it disappears. Its reopen loop backs off (1 s, 2 s, 4 s, up to 15 s) so it does not thrash. Quick repeated force-quits keep growing the wait: the wait resets only after OnTask has stayed open for 30 seconds. No admin rights. After a normal session end the agent, marker, script and log are removed. Quitting OnTask outside a session also removes a stale guard. If a stale agent remains after a crash, run `launchctl bootout gui/$(id -u)/app.ontask.guard` and delete that plist.
- **Resume**: if the timer ended while OnTask was closed, the session asks for the unlock code before it closes.
- **No sound**: `setAudioMuted(true)` on every web contents, autoplay requires a user gesture, and OnTask has no sound code or notification sounds.
- **Limits**: OnTask is a strong focus blocker, not a security boundary. A determined user with admin rights can kill processes, unload the LaunchAgent or edit `state.json`. It does not filter the whole Mac's network, does not block sites inside allowed study apps, and does not stop another device. On macOS, closing another app is a normal `kill`; unsaved work in that app can be lost, so save often. Real `lsappinfo`, helper-process mapping, kiosk behaviour across Spaces, sleep/wake and LaunchAgent removal still need a real Mac check.

## Unlock code

- One code gates: ending a session early, opening Teacher view, changing the study list, removing a blocked site or app, and editing or deleting a teacher card.
- Format: 20 characters in five groups of four (for example `RMN5-TBVJ-EG8T-AD2D-MJRV`), generated from a random source. Letters and numbers, no confusing characters.
- Stored only as a salted scrypt hash in `state.json`. The plain code is never written to disk.
- Shown only during setup. OnTask cannot show it again. There is no in-app recovery. If the paper is lost, the local data file must be reset (which erases the workspace).

## Class and work packs (`.ontask`)

No online sync. Files move by AirDrop, email or a shared folder.

- **Class pack** (`format: "ontask-class"`, version 1): teacher assignments, teacher cards (with reasons), marked returns with feedback, next step and next revision date, and **class lessons** for Lesson Lock. A class lesson in a pack is merged by id, counted only when new or changed, and can never overwrite a built-in lesson. Export from Teacher view. Import on the student's Mac from Teacher view (or the import button). Reasons are kept on new cards and updated when the teacher changes them.
- **Work pack** (`format: "ontask-work"`, version 1): the student's progress (including practice with less help), self-made cards, card progress (including Still confusing and Needs re-teaching flags), submissions, focus sessions (including warm-up cards and teach-back), weekly self-checks and help notes. It also carries the teacher assignment definitions and teacher cards, so a fresh teacher workspace can import a student's work pack without importing the class pack first. Own tasks stay on this Mac and are not included. Export from the student's Mac. Import in Teacher view (needs the unlock code).
- Importing a pack merges by id and keeps local work. Re-importing a pack with nothing new is safe and says it is already up to date. An empty pack, an empty class pack, or a work pack with nothing for this class gives a clear error. A weekly self-check in a work pack counts as new work, and a second identical import says it is already up to date. Files are JSON with an `.ontask` extension. A pack can contain submitted text and attached file data, so share it only with your teacher.

## Data and privacy

- Data stays on the Mac in `~/Library/Application Support/OnTask/state.json`, with a rolling backup `state.bak.json`.
- No account, no telemetry, no background network activity. Only Study web talks to sites the student types.
- The demo/test seed uses the known code `ON-TASK-2026` and is only loaded when `ONTASK_SEED=demo` is set. Never use test mode for real work.

## Screenshots

- [Contact sheet PDF](docs/OnTask-screenshots.pdf) (106 screens)
- [Contact sheet HTML](docs/contact-sheet.html)
- [Full-size PNGs](docs/screenshots/)

The screenshots are captured under a virtual display by the Electron UI tests (plus the Round 5 matrix refresh for the 390/900/1920 existing screens). They cover onboarding (desktop and 320 px), the sample workspace, Today, Week, Review with Still confusing and Needs re-teaching, Progress with the weekly self-check, Settings, all four task tabs with practice with less help, active recall with reasons and plain-word intervals, warm-up review, focus lock, warnings, help, strict wait, recall and summary, teacher marking, Study web blocked page, submitted work kept visible, dark mode, 320 px (including the lock and recall screens), 390 px light and dark, 900 px light and dark, true 1920 px light and dark, empty states, and **Lesson Lock**: the Lessons library, teach step with worked example, a blocked-app warning in a lesson, try-it question, re-teach after a wrong answer, celebration, saved summary, early end, teacher class lessons and the class lesson editor, plus the lesson flow (teach, question, re-teach, celebration) at **320, 390, 900 and 1920 px in both light and dark**.

## Tests and what was checked

Run here (Linux container, Electron 45.8.0 under Xvfb):

- **Logic tests**: 103 passed, 0 failed (`node --test tests/unit/*.test.js`). Covers adaptive SRS scheduling and plain-word labels (including Hard on the first step saying "in 12 hours" and differing from Good in the evening), unlock hashing, engine rules (sessions, warnings, marking, packs, planner, progress, card reasons kept and updated by class packs, empty class pack error, changed-only import counts, practice with less help, warm-up cards, weekly self-check and its count on work-pack import, overbooked days, estimate differences, task deletion, fresh-teacher work-pack import, imported focus stats and help-only students, Still confusing, three wrong answers, re-teaching timestamps and re-teach history, URL rejection, sample workspace), and the service layer (helper mapping, relaunch backoff, sleep/wake, guard running-time backoff, teacher-card permission checks, explicit card source, pack errors, weekly check, help-request broadcast, sample start/reset, flag persistence). **Round 5 adds** 23 lesson tests: the built-in bank (29 lessons over 7 categories, valid mark schemes, level and subject resolution for the example topics, the requested-level fallback note, weak substring matches rejected, numeric tolerance/fractions/units, typed variants, multiple choice, written key-point marking with a minimum point count, real marking with no self-report path), the lesson engine (teach → question → feedback → re-teach → retry → next step → recap → final check → done, wrong answer hides the answer and shows a different re-teach, third wrong answer reveals the answer and why, first-try count, time tracking without timeout, early end saved as left early, history, class lesson save/edit/delete permissions and pack merge without overwriting built-ins), and the lesson lock service layer (Freebuff allowed by bundle id, prefix and name, Freebuff helpers allowed, all other apps including study apps blocked and closed in a lesson, protected system apps only focused back, foreground sweep skips self/OnTask/Freebuff/protected and closes other apps, blocked app warning wording, escape shortcuts blocked, unlock code ends a lesson, relaunching a blocked app uses the backoff, class lesson pack round trip).
- **Electron UI tests**: 24 passed, 0 failed (`tests/ui/run-ui-tests.js`). Covers onboarding (including Show the code again keeping typed fields and 320 px CTA above the fold), skip-setup sample workspace and reset, every main view, weekly self-check save, task modal with practice with less help, six stage dots and card reasons, existing card permissions hidden for teacher cards in student mode, submitted answer kept visible and safe to update, active recall with reasons and distinct plain-word intervals, Still confusing and re-teaching flow, focus lock with warm-up review and a blocked app, Study web invalid URL and full blocked page, live help-request update in an open Teacher view, wrong and right code, recall with required teach-back, summary with next review/next step and Due now, strict wait, teacher marking, new assignment selection, self-task delete with two-tap confirm, packs (including zero-change re-import), dark mode, rules modal, keyboard Escape, 320 px overflow and 44 px tap targets on every main screen, 1920 px, empty workspace with calm empty Progress, equal estimate/actual copy, **Lesson Lock start from “GCSE chemistry moles” with Freebuff allowed and another app blocked with a warning, wrong answer re-teaching and retry, completing the final check to unlock and save a summary, the unlock code ending a lesson early, a teacher creating a class lesson, running it as a student and carrying it in a class pack, and the 320/390/900/1920 light and dark lesson flow screenshot matrix**.
- **Round 5 lesson matrix**: 32 fresh lesson screenshots at 320, 390, 900 and true 1920 px, light and dark, in teach, question, re-teach and celebration states. Every shot had no horizontal overflow and no page or console errors. The existing 320/390/900/1920 matrix (14 shots) was refreshed on the Round 5 build and checked for height/width again.
- **Lesson Lock checks that are Linux-only**: the lesson logic, bank accuracy checks, mark schemes, engine flow, allowlist classification, shortcut rules, Freebuff keep-alive, blocked-app warning and quit backoff are tested in Node and in the Electron UI suite with the test adapter. Actual macOS kiosk behaviour, real `lsappinfo` front detection for Freebuff and other apps, hardware-key interception for Cmd+Tab/Mission Control/Force Quit, the LaunchAgent guard, sleep/wake and multiple displays are **not** verified here and are listed in the Mac-only checklist.
- **Round 4 width and theme check**: 120 captures from live Electron screens at 320x700, 390x844, 900x900 and true 1920x1080 (on a 2048-wide virtual display), in light and dark, covering every main view, task tabs, session setup, lock, recall and summary. No horizontal overflow, console errors or page errors. At 320 px the lock footer and recall save button fit in the viewport; at 320x560 both scroll.
- **Packaged Linux app smoke test**: `out/linux/OnTask-linux-x64/OnTask` launched, rendered Today, opened Lessons, started “GCSE chemistry moles”, rendered the lesson lock with the teach step, worked example, Freebuff button and try-it answer form, and reported no page errors from the packaged app.
- **Unsigned macOS zips**: built for arm64 and x64 on Linux. The bundles contain `OnTask.app`, `app.asar` with `src/` and `assets/`, the icon, `CFBundleIdentifier com.ontask.app`, and `LSMinimumSystemVersion 11.0`. They were **not** launched on macOS here.
- **Round 4 fresh independent playtests (6 read-only persona agents, then 2 fresh verification agents)**. The first six personas (new student, 320 px student, learning, focus lock, teacher, data) ran 261 small-screen captures and every journey. They found: submitted work blanked after submit and Update submission erased text; class packs dropped card reasons; students could edit or delete teacher cards without the code and teacher cards could get the wrong source; empty class packs were accepted and unchanged re-imports always reported counts; Week double-counted new cards with no due date; teacher class stats showed zero focus and sessions for imported students and missed help-only students; weekly self-check changes were not counted on work-pack import; Hard and Good showed the same "tomorrow" at stage 0 in the evening; "0 min less than planned" showed when time matched; Space showed 5 dots for 6 stages; re-teach time went stale on a later relapse; summary ignored new cards with no due date; Again completion copy promised an early return even after a Good; Study web in-page blocks only showed a banner and spaced invalid URLs were accepted; guard backoff reset to 1 s whenever OnTask was running and lock minimize/hide had no handler; 320 px clipped the Today CTA, lock footer, recall save button and Progress lead tile, and some tap targets were small. All were fixed with tests. After fixes, two fresh read-only verification agents passed 26/26 student/data/teacher checks and 30/30 layout/focus checks, with no new bugs; the 120-capture matrix above also passed. Real Mac-only items remain listed below.
- **Round 3 independent playtests (6 fresh agents, then 6 fresh verification agents)**. First round: new student 41/41 passed; 320 px student 34/41 (5 distinct layout issues); learning student 15/15 with minor notes; teacher 19/19 with minor notes; accessibility/design 42/42; data 31/32 (weekly self-check not merged on work-pack import). Fixes: stacked "Switch it up" and recent-session rows at 320 px; readable 11.5 px metric labels; 44 px task title target; task tabs as a 2 x 2 grid; section headings stack at 320 px; duration grid 2 columns at 400 px; singular "Review this card"; step 3 has no hint; toast moved to top centre; short sessions show "No score yet"; weekly self-checks merge on work-pack import; help-request broadcast keeps the lock help dialog open; Teacher view opens on waiting work; sample submission includes recall and teach-back notes; sample-ready toast removed; five small labels raised to 11 px. Verification round: new student 18/18, 320 px 32/32, learning 36/36, teacher 15/15, data 20/20, accessibility 19/20 with the one finding (five labels below 11 px) fixed.
- **Round 2 independent playtests (6 fresh agents)**: four student personas (distractible Year 11 mid-mock-season, ADHD-type reader at 320 px, weekly planner, 25-minute focus-lock user) and two teacher personas (class pack + marking, importing a student work pack). After fixes, the reruns passed: student mock 30/30, ADHD 320 px 51/51, planner 21/21, focus 23/23, teacher pack 16/16, teacher import 13/13. Fixes from these runs include: work drafts kept on modal close and across restarts; card reasons shown after the answer; faded practice; warm-up mistakes checked by default and started automatically; adaptive plain-word intervals with distinct Hard and Good; required teach-back; recap planned-vs-actual, next review and next step; weekly self-check; overbooked-day warning; all open tasks shown in Today including no-due-date tasks; self-task edit/delete with two-tap confirm; teacher new assignment selected after save; list badge counts only submitted work; saved revision date shown as text; fresh teacher work-pack import; pluralised import toast and already-up-to-date re-import; 320 px hero buttons, tap targets, onboarding placeholder, teacher unlock button and lock-screen scrollbar; custom duration input selects the custom option; warm-up review shows that the timer is running.

### Mac-only checklist (not verified on Linux)

These need a real Mac and are the first things to check after installing:

- [ ] First launch of the unsigned app (right-click Open) and the icon in the Dock.
- [ ] First-run **Try a sample workspace** opens the sample, `SAMPLE-2026` unlocks Teacher view, and **Set up my own workspace** clears it.
- [ ] Real front-app detection with `lsappinfo`; closing a blocked app such as Safari or Discord; protected system apps are never closed.
- [ ] Helper process mapping: open Chrome or Safari, trigger a helper process, and confirm the parent app closes instead of only the helper.
- [ ] Relaunch loop backoff: reopen a blocked app twice quickly and confirm OnTask waits longer before closing it again.
- [ ] Locked window: during a session try Cmd+M, Cmd+H and hiding from the Dock; OnTask should come straight back. Open an allowed study app and confirm OnTask hides on purpose and returns when you go back to it.
- [ ] Opening a study app with `open -b` (for example Calculator or Notes), hiding OnTask, then returning to OnTask restores and shows its window.
- [ ] Full-screen kiosk lock, always-on-top, and returning to the front after switching away, using Cmd+Tab, another Space or a full-screen app.
- [ ] **Lesson Lock on a real Mac**: open Safari, Discord or Calculator, start a lesson, and confirm each is closed and cannot come to the front; bring a protected system app to the front and confirm OnTask takes the screen back without closing it.
- [ ] **Freebuff during a lesson**: open Freebuff from the lesson header button and from the Dock/menu bar; confirm it stays open and in front, shows no blocked warning, and OnTask does not fight it. Put OnTask back in front and confirm the lesson is still running.
- [ ] **Lesson escape keys and quits**: during a locked lesson try Cmd+Tab, Mission Control, Cmd+Q, Cmd+H, Cmd+M, Cmd+W, Cmd+N, Cmd+`, Cmd+Option+Esc, F11 and the Dock menu Quit; none should close the window or hide it. Confirm the app menu has no Quit/Hide/View while locked.
- [ ] **Lesson force quit and relaunch**: force quit OnTask during a lesson and confirm the LaunchAgent reopens it into the same lesson (with growing backoff); confirm a lesson never ends because of the timer, only by finishing, the unlock code (including strict wait when on), or a chosen early end after the code.
- [ ] **Lesson wrong-answer flow**: answer a try-it question wrong and confirm the re-teach appears without the answer, then a retry appears; get it wrong three times and confirm the answer and why are shown before moving on.
- [ ] **Lesson sleep/wake and multiple displays**: sleep during a lesson, wake, and confirm OnTask returns to the lesson on the same display (check a second display and Stage Manager).
- [ ] Study web loads a real allowed site (for example bbc.co.uk/bitesize), rejects a malformed address, shows the blocked page for a listed site and for a blocked link followed inside a page, and plays no sound.
- [ ] Force-quit guard: start a session, force quit OnTask twice quickly, and confirm it reopens and the wait grows; leave it open for 30 seconds and confirm the wait resets. End the session normally and confirm the LaunchAgent, `session-guard.json`, `guard.sh` and log are removed. Quit outside a session and confirm a stale guard is removed.
- [ ] Resume after the timer ended while OnTask was closed asks for the unlock code.
- [ ] Sleep and wake during a session: time asleep counts as off task, OnTask comes back to the front, and waking after the timer ended asks for the unlock code.
- [ ] File dialogs for exporting/importing `.ontask` packs, attaching a resource file and saving a submitted file.
- [ ] macOS system fonts (SF Pro / New York) and the menu bar and tray countdown.
- [ ] The marking "Next revision date" field uses the Mac's date format (Linux test screens show `mm/dd/yyyy`).
- [ ] Multiple displays and Stage Manager during a locked session.
- [ ] No sound at any point, including Study web.

## Project layout

```
src/core/       pure logic: srs.js, engine.js, unlock.js, seed.js, lesson-bank.js, lesson.js, lessons/*.js (29 built-in lessons)
src/main/       Electron main: main.js, service.js, mac-adapter.js, guard.js, shortcuts.js
src/preload/    contextBridge API
src/renderer/   index.html, ui-core.js, ui-actions.js, styles.css
assets/         icon, tray icons, bundled fallback fonts
tests/unit/     Node logic tests
tests/ui/       Playwright Electron UI tests
scripts/        pack.js, build-mac.js, screenshots.js, contact-sheet-main.js, smoke-packaged.js, make-icons.js
docs/           contact sheet, PDF, screenshots
```

## What sb needs to do

1. On the Mac, download the zip that matches the chip from `files/` (Apple silicon: `files/OnTask-arm64.zip`; Intel: `files/OnTask-x64.zip`), unzip, and right-click **Open** `OnTask.app`. Check **About This Mac -> Chip** if you are not sure.
2. Write the unlock code on paper during setup and give it to a study partner or teacher. OnTask cannot show it again.
3. Check the Mac-only checklist above, starting with a short 5-minute test session using Calculator or Notes and one blocked site, then a short Lesson Lock lesson on “GCSE chemistry moles” with Freebuff open and Safari or Calculator blocked.
4. Add real study apps and blocked sites in Settings, then add real tasks, add class lessons in Teacher view, or import the teacher's class pack.
5. If anything on the Mac fails, note the step and the message. The Linux tests cannot exercise `lsappinfo`, the LaunchAgent guard, real macOS kiosk/shortcut interception or real Freebuff front-app detection.
