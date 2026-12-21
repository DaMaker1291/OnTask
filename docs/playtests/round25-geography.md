# Round 25 zero-knowledge playtest — AQA 8035 Geography

## Method

- Ran the real Electron app on Linux under Xvfb with `ONTASK_TEST_MODE=1`, a fresh temporary `ONTASK_DATA_DIR` and `ONTASK_SEED=demo` (no subject knowledge assumed).
- Used a Playwright-core learner script against the real lesson lock UI. For each lesson I read the teaching step and worked example, asked the Ask tutor to explain from the start, advanced to the first question, asked for a hint, deliberately answered wrong, read the feedback and re-teach, advanced back through the re-teach screen, then answered the retry correctly to see the next step.
- No console or page errors occurred for any of the three lessons.

## Lessons tested

| Difficulty | Lesson id | Title |
|---|---|---|
| Foundation | `geography-course-coastal-waves` | Paper 1 · Coastal waves: constructive and destructive waves |
| Core | `geography-course-plate-tectonics` | Paper 1 · Plate tectonics and the structure of the Earth |
| Stretch | `geography-course-chile-earthquake-case-study` | Paper 1 · Chile 2010 earthquake case study: effects and responses |

## What happened, lesson by lesson

### Foundation — `geography-course-coastal-waves`

**Teaching screen (`QUESTION 1 OF 28 · LEARN`)**

- Teaching text began: “Waves are caused by wind blowing over the sea. Fetch is the distance the wind blows over open water...” and covered fetch, wave breaking, swash, backwash, constructive and destructive waves in one block.
- Worked example was only: “Wave data table. Step 1 read the wave height and period for each site. Step 2 describe: constructive waves have lower height and longer period; destructive waves are taller and more frequent. Step 3 explain: the destructive waves have a stronger backwash, so they remove sediment and make a steeper beach.”
- There was **no data table, no wave-height values and no period values** anywhere on the screen. A learner cannot do “Step 1 read the wave height and period for each site” because the table is missing.

**Ask tutor at the teaching step**

- Asked: “I do not understand this topic at all. Please explain it from the start.”
- Reply card: **“I cannot answer that from this lesson”** — “I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Coastal waves: constructive and destructive waves: practice 1.”
- This was not a full explanation. The tutor refused the exact “explain from the start” request.

**Question 1 (`QUESTION 1 OF 28 · TRY IT`)**

- Prompt: “Describe the main features of a constructive wave.”
- Asked: “Give me a hint”
- Reply card: **“Hint for this step”** — “Guiding question: what is the first thing the lesson says to notice in ‘Coastal waves: constructive and destructive waves: practice 1’? Look at the worked example and try only that step.”
- The question data actually has the useful hint “Think about which flow is stronger.”, but the learner never saw it. The displayed hint is generic and does not mention waves, swash, backwash or frequency.

**Wrong-answer feedback and re-teach**

- Answer submitted: “zzzz completely wrong”.
- Feedback: “MARKED · NOT QUITE — Not quite yet. Let us look at it another way.” Then “Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.”
- “TRY THIS WAY”: **“Go back to the worked example for Coastal waves: constructive and destructive waves and follow each step, then use the key idea from the explanation.”**
- The feedback does **not** say why the answer was wrong or what feature was missing. The re-teach is the same generic sentence for every question in the lesson. After advancing, the app returned to the full teaching text again, not a targeted explanation of the missed idea.
- On retry I typed the exact accepted phrase “low frequency” and got “That is it.” The why text then explained “Constructive waves have low frequency, low energy, a strong swash and a weak backwash.”

### Core — `geography-course-plate-tectonics`

**Teaching screen**

- Teaching text: “The Earth has three main layers: the thin solid crust, the thick semi-molten mantle, and the dense core (outer core liquid, inner core solid)...” It continued into lithosphere, plates, convection currents, ridge push and slab pull in one long block.
- Worked example: “Using a plate boundary map. Step 1 locate the Pacific Plate and the Ring of Fire. Step 2 name the plates it meets... Step 3 describe the pattern...” Again there was **no map on the screen**, so the worked example told the learner to use a resource that is not shown.

**Ask tutor**

- Asked: “I do not understand this topic at all. Please explain it from the start.”
- Reply: **“I cannot answer that from this lesson”** with the same offline-content refusal and “re-read step 1: Plate tectonics and the structure of the Earth: practice 1.”

**Question 1**

- Prompt: “Describe the structure of the Earth.”
- Hint reply: “Guiding question: what is the first thing the lesson says to notice in ‘Plate tectonics and the structure of the Earth: practice 1’? Look at the worked example and try only that step.”
- Useful hint in the data: “Think of the layers from outside to inside.” Not shown.
- Wrong feedback and re-teach used the same generic “Go back to the worked example for Plate tectonics and the structure of the Earth...” sentence and did not say that the answer needed the layers or what was missing.

**Unfair typed-answer gate — confirmed in the real UI**

I tested the same first question with three answers a zero-knowledge learner could type:

1. “The Earth has a thin crust, a thick semi-molten mantle and a dense core.” → **MARKED · NOT QUITE** (no explanation why).
2. “The Earth is made of a thin crust, a thick mantle and a dense core.” → **MARKED · NOT QUITE** (no explanation why).
3. “crust mantle outer core inner core” → **MARKED · CORRECT** with “The Earth has a thin crust, a thick semi-molten mantle and a dense core with a liquid outer part and solid inner part.”

A full, correct English sentence is marked wrong. The question says “Describe...”, but the typed marker only accepts the exact phrase strings in the lesson data. This is a mastery gate that blocks a correct learner unfairly.

### Stretch — `geography-course-chile-earthquake-case-study`

**Teaching screen**

- Long teaching block began: “Location: Chile is a long, narrow high-income country (HIC) on the west coast of South America. On 27 February 2010 a magnitude 8.8 earthquake struck offshore near the Maule region...” It then covered causes, primary effects, secondary effects, immediate responses, long-term responses and the HIC comparison in one block.
- Worked example: “Location and cause chain (map skill). Step 1 find Chile on a map of South America and mark the Peru-Chile Trench...” **No map is shown** on the screen.

**Ask tutor at the teaching step**

- Asked: “I do not understand this topic at all. Please explain it from the start.”
- Reply: **“I cannot answer that from this lesson”** and, worse, told the learner to **“re-read step 3: Chile 2010 earthquake case study...”** even though the learner was on step 1. The step number in the tutor’s refusal was wrong.

**Question 1**

- Prompt: “Describe where the 2010 Chile earthquake occurred.”
- Hint reply again used the generic “what is the first thing the lesson says to notice in ‘Chile 2010 earthquake case study: effects and responses: practice 1’?” sentence.
- Useful hint in the data: “Use the location in the case study.” Not shown.
- Wrong feedback and re-teach again used the same generic “Go back to the worked example for Chile 2010 earthquake case study: effects and responses...” wording with no reason why the answer was wrong.

## Top difficulties found

1. **Ask tutor refuses a zero-knowledge “explain from the start” request in all three lessons.** The card says “I cannot answer that from this lesson” and sends the learner to Freebuff or back to the same step. This is a full-explanation request, not a hint request, and a learner with no prior knowledge is left with no explanation from the tutor.
2. **“Give me a hint” does not show the question’s real hint.** All three lessons showed the same generic “Guiding question: what is the first thing the lesson says to notice in...?” text instead of the authored hints (“Think about which flow is stronger.”, “Think of the layers from outside to inside.”, “Use the location in the case study.”).
3. **Wrong-answer feedback does not say why the answer was wrong, and the re-teach is generic and identical for every question.** The learner sees “Go back to the worked example for [lesson title] and follow each step, then use the key idea from the explanation.” It does not name the missed idea or point to the sentence that answers the question.
4. **Typed “Describe...” questions reject valid full-sentence answers.** On `geography-course-plate-tectonics`, two correct natural sentences were marked NOT QUITE; only the exact phrase “crust mantle outer core inner core” was accepted. The form hint says “Spelling matters” but does not tell the learner an exact phrase is required.
5. **Worked examples tell the learner to use resources that are not shown.** The Foundation example refers to a “Wave data table” with wave height and period for each site, but no table or numbers appear. The Core and Stretch examples refer to a plate boundary map or a map of South America, but no map appears. The learner cannot follow “Step 1” of the worked example.
