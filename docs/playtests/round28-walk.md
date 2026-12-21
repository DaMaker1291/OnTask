# Round 28 playtest and UI audit notes

## Job 1: UI audit at 360 / 768 / 1280 / 1440 px
Screens captured before and after in `out/round28/before` and `out/round28/after` (36 screens each, plus `sheet-360.png`, `sheet-768.png`, `sheet-1280.png`, `sheet-1440.png`). No horizontal overflow at any width before or after.

Before (real problems seen in screenshots):
- Lesson teach/question focus scrolled the fixed lesson screen down, hiding the lesson title and header at 360/768. At 1440 the Ask panel sat above the card and pushed **Check answer** below the fold.
- Whiteboard at 360 opened with a large Wi-Fi/Surface paragraph above the canvas, so the canvas was mostly below the fold.
- Bottom navigation labels were about 8.8 px at 360 (hard to read), and "Review" clipped.
- Today had a filled **Add task** button, a filled hero **Begin 40 min focus**, and a filled planner **Start next block** competing as primaries.
- Lesson library cards at 360 showed 6–7 tiny metadata chips before the title.
- Mastery credit (`x / 20` and queued skills) was only shown on the done screen, not during the lesson.

After:
- Lesson focus uses `preventScroll`; title stays at the top and the question starts at the top. Ask panel is below the lesson card. At 1440 **Check answer** is visible without scrolling.
- Whiteboard Wi-Fi help is a collapsed `<details>` bar; the Surface Wi-Fi address stays visible on one compact line above the canvas, so the canvas is visible on the phone screen.
- Bottom nav is at least 10 px at 360; non-essential `.is-trial`, `.is-rich`, `.is-spec` chips are hidden on phones and chips are 11 px.
- Today has one clear primary action (hero focus/review). **Add task** and planner **Start next block** are secondary on Today.
- Live mastery line (`Mastery: 0 / 20 correct · every skill answered right twice more`) is always visible in the lesson header.

## Job 2: full lesson walks, one per subject
Walked from zero with every first try wrong (then retry and re-check right), through recap, final check, mastery, 8 past-paper questions and done:
Physics `physics-course-elec-power-i2r`, Chemistry `chemistry-course-states-particles`, Biology `biology-course-enzymes-basics`, Maths 4MA1 `maths4ma1-reverse-percentages`, FSMQ `fsmq-quadratic-formula`, Computer Science `cs8525-binary-search`, DT `dt8552-systems-input-process-output`, Geography `geography-course-coastal-waves`, English Language `english-language-course-comprehension-retrieval`, English Literature `english-literature-course-inspector-theme-class`, Spanish `spanish-course-theme-environment-1`.

Stumbles found and fixed:
- Maths 4MA1 and FSMQ got stuck in infinite mastery extension cycles: a wrong answer on an extra mastery question queued its own key, but the correct re-check credited the old source key, leaving queue entries like `step-9:1/2` pending forever while credited grew. `creditMasteryCorrect` now credits a queued key for the current question first, then falls back to the source key. All 11 walks now finish with 20 credited (22 on the two courses that needed extra cycles), queue pending 0, `met: true`.
- Mastery/retry prompts grew by repeatedly prepending `Fresh question on the same skill:` / `New question N...` / `New final question N...`. Prompts are now cleaned before re-tagging; no long or nested prompts remain.
- Wrong-answer feedback never revealed the answer; it gave what was wrong, the exact re-teach, then a fresh question of the same type; retry right returned to the original; finishing required 20 credited correct and all queued skills right twice more. Lesson end finishes to the Lessons summary, which offers run-again and library/start card (not a dead end).

## Job 3: planner with a real trial-subject mistake
- Recorded a real wrong answer on `physics-course-elec-power-i2r` (electrical power, P = I²R). Planner `meaningfulWords` dedupes repeated keywords, so the mistake maps to `phy-electricity` (not `phy-forces`).
- Plan puts the weak electricity block at 09:00 the next day (Sat 19 Dec), with a new-question revisit at 09:00 on 20 Dec (within 3 days), and no duplicate weak block on the mistake day.
- Competition IMO/BIO/UKChO/BBO slots now take the latest free slot (`latest: true`), so trial-subject blocks keep the earliest slots. First trial block on 18 Dec is 16:00; first competition is later.
- Two right answers on a secure topic remove all planned blocks for it and weights return to base.

## Job 4: olympiad tracks
- IMO proof (`imo-sl-p1`): proved hints-only via Ask; asking for the full solution/final answer returns hints only. The first hint no longer reveals `{1, 2, 4, 12}`. Proof marking now requires reasoning: word floor plus a logical connective (`because`, `suppose`, `therefore`, a calculation or clear if-then argument); a bare final list fails, the worked outline passes.
- UKChO-style (`ukcho-r1-bronze`, `ukcho-r1-iodate`, all 4 lessons): teach/example text no longer contains the official answers before the learner tries; official paper/mark-scheme links stay. Written items (Q2(e)(i) ionic equation, Q4(h) formula rearrangement) require reasoning as well as rubric key points: equation-only fails, full solution passes.
- BIO-style (`bio-alg-binary`): binary-search question now asks for the final number plus reasoning and marks three key points (8; middle discarded; one half remains). A bare `8` fails; the reasoned answer passes. Hint says only "half of 16" without giving 8.

### Exact walk sequence (used for every subject)
1. Open Lessons, pick the subject, start the lesson with zero progress.
2. Learn step: read teach text, then the worked example (no answer to a question is shown before the learner tries).
3. Try it: first attempt deliberately wrong. Feedback must say what was wrong, show the correct step/re-teach, and give a fresh question of the same type (prompt differs).
4. Answer the fresh question right, then re-answer the original step right.
5. Continue through all base steps; open recap (teach-back summary) and final check.
6. Enter mastery: answer every step correctly until 20 credited correct. Wrong answers re-queue the skill; every queued skill must be answered right twice more. Check live `Mastery: X / 20` and queue pending.
7. Finish the 8 past-paper questions, then Done. Done shows mastery and offers run-again + Lessons library (not a dead end).
8. Check no prompt grew, no answer leaked before an attempt, and `issues` is empty.

| Subject | Lesson | Base steps | First-try wrong / fresh questions | Final credited | Issues |
|---|---|---:|---:|---:|---:|
| Physics | `physics-course-elec-power-i2r` | 19 | 19 / 19 | 20 | 0 |
| Chemistry | `chemistry-course-states-particles` | 19 | 19 / 19 | 20 | 0 |
| Biology | `biology-course-enzymes-basics` | 19 | 19 / 19 | 20 | 0 |
| Maths 4MA1 | `maths4ma1-reverse-percentages` | 9 | 21 / 21 | 22 | 0 |
| FSMQ | `fsmq-quadratic-formula` | 9 | 21 / 21 | 22 | 0 |
| Computer Science | `cs8525-binary-search` | 19 | 19 / 19 | 20 | 0 |
| Design Technology | `dt8552-systems-input-process-output` | 19 | 19 / 19 | 20 | 0 |
| Geography | `geography-course-coastal-waves` | 19 | 19 / 19 | 20 | 0 |
| English Language | `english-language-course-comprehension-retrieval` | 19 | 18 / 18 | 20 | 0 |
| English Literature | `english-literature-course-inspector-theme-class` | 19 | 18 / 18 | 20 | 0 |
| Spanish | `spanish-course-theme-environment-1` | 19 | 17 / 17 | 20 | 0 |

All 11 finish `doneReached: true`, mastery `met: true`, queue pending 0, and longest prompt stays short. The two maths courses needed extra mastery cycles because of the queue-credit bug above; they now complete normally.
