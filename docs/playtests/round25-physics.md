# Round 25 zero-knowledge playtest — Physics 4PH1

## Method

- Ran the real Electron app on Linux with `ONTASK_TEST_MODE=1`, a fresh temporary `ONTASK_DATA_DIR` and `ONTASK_SEED=demo` (display 83).
- Played the role of a learner with no prior Physics knowledge. I used only text visible on the screen and did not use outside knowledge to fill gaps.
- Chose 3 `physics-course-*` lessons across the range. Physics lessons do not expose a `difficulty` field (all are `level: GCSE`), so the range is by unit and cognitive demand: introductory → core quantitative → harder abstract/large numbers.
- For each lesson: started it from the real lesson lock, read the teach text and worked example, advanced to the first question, asked the Ask tutor for a hint, asked the Ask tutor for a full explanation from the start, submitted a deliberately wrong answer, read the feedback/re-teach, and advanced to the retry. No app source was changed.

## Lessons tested

| Lesson id | Title | Unit / spec | Range role |
|---|---|---|---|
| `physics-course-forces-units-scalars-vectors` | Units, scalars and vectors | Forces and motion / 4PH1 1.1 | Foundation / introductory |
| `physics-course-elec-current-charge` | Current, charge and Q = I t | Electricity | Core / quantitative |
| `physics-course-astro-hubble-law` | Hubble law: v = H d | Astrophysics / 4PH1 8.10 | Harder / abstract and large numbers |

All three lessons had 20 teaching/question steps plus 8 past-paper questions (`Question 1 of 28` on the lock header) and no console or page errors.

---

## 1. `physics-course-forces-units-scalars-vectors` — Units, scalars and vectors

### What the learner sees

- Teach screen: **“Units, scalars and vectors: practice 1”**.
- Teach text: “A scalar has magnitude only, such as distance, speed, mass and time. A vector has magnitude and direction, such as displacement, velocity, acceleration, force and momentum. Always give a vector quantity with its direction when direction matters.”
- Worked example: “A car travels 120 m east in 8 s. Speed = 120 / 8 = 15 m/s (scalar). Velocity = 15 m/s east (vector). Distance is 120 m; displacement is 120 m east.”
- Question: **“Which type of quantity has both magnitude and direction?”** It is a typed question with an empty “Your answer” box. Under the box it says: “Spelling matters for key words. Check the worked example if you are unsure.”

### Where a zero-knowledge learner gets stuck

1. **The question is not explicit about what to type.** The screen asks “Which type of quantity…”, but does not say “type the word scalar or vector”. The only clue is the worked example. The learner may type “magnitude and direction”, “direction quantity”, or “vector quantity” rather than the single keyword the marker expects. The hint note “Spelling matters for key words” appears before any wrong attempt and does not say which word is wanted.
2. **“Give me a hint” gives no usable hint.**
   - Exact Ask tutor response: “HINT FROM THIS LESSON / Hint for this step / Re-read the worked example for ‘Units, scalars and vectors: practice 1’. Ask yourself what the question is testing, then try the first small step on your own.”
   - For a learner who does not know what a scalar or vector is, this only says to read the same example again. It does not point to “magnitude and direction” or say to compare scalar and vector.
3. **Asking for a full explanation is refused.**
   - Query: “I do not understand this at all. Please explain from the start.”
   - Exact response: “OFFLINE TUTOR / I cannot answer that from this lesson … I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Units, scalars and vectors: practice 1.”
   - The response offers “Study the worked example in step 1”, but the learner has already said they do not understand it. There is no step-by-step explanation of what “magnitude” and “direction” mean.
4. **Wrong-answer feedback does not say why the answer was wrong.**
   - Deliberate wrong answer: “I do not know”.
   - Exact feedback: “MARKED · NOT QUITE / Not quite yet. Let us look at it another way. / Not quite yet. / Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings. / TRY THIS WAY / Go back to the worked example for Units, scalars and vectors and follow each step, then use the key idea from the explanation. / OnTask takes you back to the explanation before you try again. / Try the question again.”
   - The correct idea exists in the mark data (“A vector has size and direction, for example force or velocity.”) but it is **not shown** on the wrong-feedback screen. The learner only sees “Not quite yet.” and generic advice to re-read the same example.
5. **The re-teach repeats the same explanation and retry is the same question.**
   - After “Try the question again”, the lesson goes back to the exact same teach text and worked example, with only the reminder banner “Go back to the worked example for Units, scalars and vectors and follow each step, then use the key idea from the explanation.”
   - The retry repeats “Which type of quantity has both magnitude and direction?” with no new clue and no easier wording. A zero-knowledge learner has no new information to answer differently on attempt 2 of 3.

---

## 2. `physics-course-elec-current-charge` — Current, charge and Q = I t

### What the learner sees

- Teach screen: **“Current, charge and Q = I t: practice 1”**.
- Teach text: “Electric current is the rate of flow of electric charge: I = Q / t, so Q = I t. Current is measured in amperes (A) with an ammeter in series, and charge in coulombs (C). One ampere is one coulomb per second.”
- Worked example: “A current of 2 A flows for 30 s. Charge Q = I t = 2 x 30 = 60 C. If 90 C flows in 45 s, current I = Q / t = 90 / 45 = 2 A.”
- Question: **“Write the equation linking charge, current and time.”** It is a typed question.

### Where a zero-knowledge learner gets stuck

1. **The prompt does not say whether to write symbols or words.** “Write the equation linking charge, current and time” could be answered “charge = current × time”, “Q = I × t”, “Q = I t” or “Q = It”. The answer box says only “Your answer”. The hint note says “Spelling matters for key words. Check the worked example if you are unsure.” The worked example uses `Q = I t` with a space, while the accepted display answer is `Q = It` without a space. The learner is not told that either symbol or word form is accepted, so the format feels like a guess.
2. **“Give me a hint” is still generic.**
   - Exact Ask tutor response: “HINT FROM THIS LESSON / Hint for this step / Guiding question: what is the first thing the lesson says to notice in ‘Current, charge and Q = I t: practice 1’? Look at the worked example and try only that step.”
   - It does not say “start from I = Q / t and rearrange”, even though that is the one useful next step in the teach text.
3. **Asking for a full explanation is refused.**
   - Exact response to “I do not understand this at all. Please explain from the start.”: “I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Current, charge and Q = I t: practice 1.”
   - This is the same refusal as lesson 1. A learner who cannot follow “I = Q / t, so Q = I t” is sent back to the same sentence.
4. **Wrong-answer feedback does not say what was missing.**
   - Deliberate wrong answer: “I do not know”.
   - Exact feedback: “MARKED · NOT QUITE / Not quite yet. Let us look at it another way. / Not quite yet. / Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings. / TRY THIS WAY / Go back to the worked example for Current, charge and Q = I t and follow each step, then use the key idea from the explanation. / OnTask takes you back to the explanation before you try again. / Try the question again.”
   - The feedback does not tell the learner that the answer needs an equation, does not show “Q = I t”, and does not say which part was missing. The stored “why” (“Charge = current x time.”) is not shown until the answer is correct or revealed.
5. **The re-teach is the same text and the retry is the same question.**
   - After retry: same teach text, same worked example, same prompt “Write the equation linking charge, current and time.” No new line or scaffold is added.

---

## 3. `physics-course-astro-hubble-law` — Hubble law: v = H d

### What the learner sees

- Teach screen: **“Hubble law: v = H d: practice 1”**.
- Teach text: “Hubble law states that the recessional speed of a galaxy is proportional to its distance from us: v = H0 x d, where H0 is the Hubble constant. A graph of recessional speed against distance is a straight line through the origin with gradient H0. This is evidence that the universe is expanding.”
- Worked example: “A galaxy is 100 Mpc away. Using H0 = 70 km/s per Mpc, v = H0 d = 70 x 100 = 7000 km/s. If another galaxy is 200 Mpc away, its recessional speed is 14 000 km/s.”
- Question: **“Write Hubble law.”** It is a typed question.

### Where a zero-knowledge learner gets stuck

1. **The prompt is too short and ambiguous for a first question.** “Write Hubble law.” does not say whether to use symbols or words, nor which symbols. The teach text uses `H0` (letter H followed by zero) while the lesson title uses `H d`. The worked example uses `H0 d` and `70 x 100` without units in the calculation. A zero-knowledge learner may write “galaxies move faster when farther away” or “v = H × d” and not know whether that is the expected form.
2. **Hint is generic.**
   - Exact Ask tutor response: “HINT FROM THIS LESSON / Hint for this step / Guiding question: what is the first thing the lesson says to notice in ‘Hubble law: v = H d: practice 1’? Look at the worked example and try only that step.”
   - It does not say “write recessional speed equals Hubble constant times distance” or point to the equation in the first sentence.
3. **Full explanation request is refused.**
   - Exact response to “I do not understand this at all. Please explain from the start.”: “I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Hubble law: v = H d: practice 1.”
   - The learner is sent back to the same text; the response does not explain what “recessional speed” or “Mpc” means.
4. **Wrong-answer feedback does not explain the mistake.**
   - Deliberate wrong answer: “I do not know”.
   - Exact feedback: “MARKED · NOT QUITE / Not quite yet. Let us look at it another way. / Not quite yet. / Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings. / TRY THIS WAY / Go back to the worked example for Hubble law: v = H d and follow each step, then use the key idea from the explanation. / OnTask takes you back to the explanation before you try again. / Try the question again.”
   - It does not state “recessional speed = H0 × distance” on the wrong screen, even though that is the stored `why`.
5. **Re-teach repeats the same content; the retry repeats the same prompt.** No extra example or smaller step is added.

---

## Recurring difficulties (ranked)

1. **Ask tutor refuses a full “explain from the start” request and only gives a generic hint.** In all 3 lessons, “Give me a hint” returned boilerplate (“Re-read the worked example…”, “Guiding question: what is the first thing…”), and “I do not understand this at all. Please explain from the start.” returned “I cannot answer that from this lesson’s offline content.” For a zero-knowledge learner, the tutor does not teach the idea. (3/3 lessons)
2. **Wrong-answer feedback does not say why the answer was wrong.** All 3 typed questions returned the same “Not quite yet. Let us look at it another way.” plus generic “Go back to the worked example…”. The specific `why` text exists in the question data but is not shown on the wrong screen. (3/3 lessons)
3. **“Go back to the explanation” re-teaches the identical text/example and the retry asks the identical question.** The learner gets no new scaffold, smaller step or different wording after a wrong attempt. (3/3 lessons)
4. **Typed prompts do not state the expected answer form (symbols vs words) clearly.** “Which type of quantity…”, “Write the equation linking charge, current and time” and “Write Hubble law” all accept specific keyword/equation strings, while the UI only says “Spelling matters for key words” and the teach text mixes notations (`Q = I t` vs display `Q = It`; `H0` vs `H d`). (3/3 lessons)
5. **Minor confusion: the lesson lock header shows unrelated planner information.** On every Physics lesson screen the header includes “Next block: IMO training: Orders modulo a prime (Evan Chen handout) (imo-ho-orders)”, “English Language: in 17 days” and “BIO Round 1: in 16 days”. For a learner focused on Physics, this looks like part of the lesson and is not explained on the screen. (3/3 lessons)
