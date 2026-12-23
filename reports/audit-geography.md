# Teaching audit — Geography (Round 37)

Method: I walked 3 built-in lessons through the real core lesson engine as a zero-knowledge learner with
`node scripts/teaching-audit-walk.js <lessonId>` (the script reads the same teach, worked example, hint,
why, re-teach, wrong-answer feedback, return-to-teach and teach-back that the app renders). For the first
question of each lesson I deliberately sent `zzzz wrong answer`, read the feedback, advanced back to the
teach screen, answered the retry question right, and checked the teach-back with a vague and with a full
explanation. Lessons: `geography-course-coastal-waves`, `geography-rivers-ks3`,
`geography-course-tropical-storm-formation`. Source files read: `src/core/lessons/humanities.js`,
`geo-kit.js`, `geography-course.js`, `geo-data-*.js`. No Electron run.

| Lesson | Explains before asking | Worked examples | Per-step help | Feedback says why wrong | New re-teach | Teach-back | Questions |
|---|---|---|---|---|---|---|---|
| `geography-course-coastal-waves` | Yes: a full paragraph on wave formation, fetch, swash/backwash, constructive vs destructive before every question. | Yes, but only **2 examples repeated across 19 steps**: "Wave data table" and "Photograph comparison". Steps 1, 3, 8, 12 repeat a term/key phrase that is the answer inside the example. | Yes on all steps, e.g. "Think about which flow is stronger." Steps 2/8/12 are weak: "Look for the key word in the description." | Partly. Wrong answer gives `Not quite.`, then "Why this is not right yet" with the correct idea, e.g. "Constructive waves have low frequency... a strong swash and a weak backwash." No diagnosis for the wrong answer and nothing about what the learner's answer got wrong. | No. Re-teach is auto-built: "Key idea: <same why>. Work through the worked example again, one line at a time: <same example>. Hint: <same hint>." It recycles the same words/example, not a new explanation. | Yes: 3 points; rejects "I do not know." and accepts a full explanation. But point 2 is junk: "AQA 8035 AQA 8035 3.1.3.2 · Paper 1 · Foundation." | 20 (19 steps + final check). Only **9 unique prompts and 2 unique worked examples**, so steps 3–17 repeat earlier questions with a "Choose the correct answer:" or shuffled-option wrapper. |
| `geography-rivers-ks3` | Yes: 3 solid teach steps (long profile; four erosion processes; transportation and deposition). | Yes: 3 one-line examples, e.g. "Upper course: V-shaped valley, rapids, waterfalls. Middle: meanders. Lower: floodplain, oxbow lakes, delta." Examples for erosion/transport list the exact term-to-meaning answers asked later. | **No. 0 of 11 hints are set** (`"hint": ""` in `humanities.js`); the engine only fills a generic default when rendering. | Partly. Wrong answer shows the correct idea ("Waterfalls form where a river flows over hard rock onto softer rock...") and a re-teach ("The upper course is steep and fast... Oxbow lakes... belong lower down"). No diagnosis of the learner's answer. | Yes for step 1: re-teach is a different wording from the teach. No for steps 2–3: re-teach is just an answer list ("Match the picture to the word..."). | Yes: 4 recap points, rejects vague, accepts full explanation. | 12 (3 base steps + **8 "Practice:" steps** + final check). The 8 practice steps copy the 3 base questions and 3 examples **word for word** (only 3 unique prompts across 11 steps). |
| `geography-course-tropical-storm-formation` | Yes: clear teach paragraph on warm tropical oceans, names, 5–30° band. | Yes, but only **2 examples across 19 steps**: "Formation sequence" (Step 1–3) and "Map question" (Step 1–3). Steps 7 and 13 repeat the accepted phrases in the example. | Yes, e.g. "They form in the tropics but not at the equator.", "Think about what starts the spin and what keeps the storm together." Definition questions use the weak "Look for the key word in the description." | Partly. Same pattern: "Not quite.", the correct idea, no diagnosis of the learner's answer and no reason tied to what they wrote. | No. Same auto-built re-teach that repeats the why + the same worked example + the same hint. | Yes: 3 points; rejects vague, accepts full. Point 2 is junk: "AQA 8035 AQA 8035 3.1.1.3 · Paper 1 · Core." | 20 (19 + final). Only **9 unique prompts and 2 unique examples**; 10 steps duplicate earlier prompts ("Choose the correct answer: ..." repeats the typed question). |

## Gaps found (with quotes)

1. **Question padding repeats the same few questions, not new problems.** In the course lessons two
   question generators cycle on the same bank: `typed` (e.g. "Describe the main features of a constructive
   wave."), then `choice` ("Choose the correct answer: Describe the main features of a constructive
   wave."), then a glossary question ("Which key term matches this description? The distance of open water
   over which wind blows to create waves.") over 19 steps. In `geography-rivers-ks3` the 8 practice steps
   keep the same prompt and the same example verbatim (only the question type changes: typed instead of
   choice). Fix: for practice/expansion steps, generate a new problem on the skill (new data or a new
   scenario) with its own short worked path, or reduce the repeat cycle and use a faded worked-example
   completion (the `Teaching.buildFaded` path already exists) so the learner completes a worked problem
   instead of seeing the same question again.

2. **Retry after a wrong answer is not a fresh problem.** In all three lessons the retry prompt is the
   original prompt with a prefix, e.g. `Fresh question on the same skill: Describe the main features of a
   constructive wave.` (typed) or the same choices in a new order (choice). Fix: supply a genuinely
   different retry item for non-maths typed questions (or a scaffolded sub-step), and for choice
   questions reword the stem, not just shuffle.

3. **Worked examples are reused, and sometimes show the answer.** Only 2 worked examples cover 19 steps in
   both course lessons, and the "Photograph comparison" example says "link the evidence to swash and
   backwash" while the question asks "Which key term matches this description? The movement of water up
   the beach after a wave breaks." (answer: swash). The first step's example says "Site A is constructive
   because it has lower height and longer period" and the accepted key point is "low frequency" (quoted
   from the same example). Fix: give each step its own example, and where the example uses the exact answer
   phrase, fade the answer (`exampleFinalAnswer`/`fadeMathExample` logic currently only runs for maths).

4. **Re-teach is auto-wrapped, not a new explanation.** `normalizeQuestion` / `improveQuestionReteach`
   builds: `Key idea: <q.why> Work through the worked example again, one line at a time: <step.example>
   Hint: <q.hint>`. It is different text but the same reasoning and the same example. Fix: author a
   separate re-teach per step (a second explanation, e.g. a table/steps or a counter-example), and do not
   append the whole example to every re-teach.

5. **Feedback does not diagnose the learner's mistake.** For `zzzz wrong answer` the app shows `Not quite.`
   (diag: none), the correct idea and a re-teach. There is no "you wrote X, but…" sentence. Fix: add a
   general wrong-answer reason built from the marked result (e.g. "You did not include the key point
   'strong swash'…") and/or author `misconceptionId` items for the common geography errors (e.g. swapping
   swash and backwash, constructive vs destructive).

6. **Missing hints on legacy KS3 geography.** `geography-rivers-ks3` has `"hint": ""` on all 11
   questions. Fix: add hints (e.g. for "Which feature is most likely to be found in the upper course of a
   river?" -> "Think about steep slopes and vertical erosion.").

7. **Junk in recap / teach-back.** Both course lessons end with recap points `"AQA 8035 AQA 8035 3.1.3.2
   · Paper 1 · Foundation."` and `"Redo the worked example if a question felt hard, then explain the idea
   in your own words."` (from `geo-kit.js` lines 300–305). Those points become teach-back targets, so the
   learner is asked to "hit" a spec code. Fix: keep the spec code as metadata, not a recap point, and
   write 3–4 real geography recap points.

8. **Definition questions just match the copy.** "Which key term matches this description? The distance of
   open water over which wind blows to create waves." copies the glossary definition straight from the
   teach paragraph. It checks recall of a copied phrase, not understanding. Fix: ask the learner to use
   the term in a new short context (e.g. two coasts with different fetch), or make the definition question
   a faded recall with a clue, not a verbatim copy.

Honest limit: this walk shows the lessons contain (or miss) these teaching steps and what the engine
displays on a deliberate wrong answer. It does not prove a child learned from the lesson.
