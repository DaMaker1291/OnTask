# Round 37 learner audit — Biology

## Method
- Walked built-in Biology lessons through the real core lesson engine (`src/core/lesson.js`), reading the teach text, worked example, question, hint, why, re-teach, a deliberately wrong answer, the feedback, the return to the explanation, the retry question and the teach-back check.
- Lessons: course lesson `biology-course-enzymes-basics` (GCSE, 4BI1), legacy `biology-cells-ks3` (KS3) and legacy `biology-digestion-gcse` (GCSE).
- Note: `scripts/teaching-audit-walk.js` crashed at this commit (`retryPrompt is not defined`), so the same steps were run with an inline script against the same engine. The bug needs a one-line fix.
- This walk shows whether the lesson **contains** the teaching steps. It does not prove a child learned from it.

## Results

| Question | `biology-course-enzymes-basics` | `biology-cells-ks3` | `biology-digestion-gcse` |
|---|---|---|---|
| Questions asked | 20 (19 base + final check) | 12 (3 base + 8 practice + final) | 12 (3 base + 8 practice + final) |
| Explains before asking | Yes, but the **same 930-character paragraph is repeated on all 19 steps** (1 distinct teach text in the whole lesson) | Yes — 3 distinct explanations, then practice steps repeat them | Yes — same pattern |
| Worked examples | 3 distinct examples cycled across 19 steps; step 1 example ends "Step 3 catalase is a biological catalyst and a protein" — it gives away the answer "protein" | Yes, step-specific; practice steps copy the base example word for word | Yes, same |
| Per-step help (hint) | 19/19 steps + final have a hint; many are generic ("Look for the key word in the description.", "Match the exact meaning of the term.") | 9/11 steps have a hint; step 3 written question has an **empty** hint; the final check has a hint | Same |
| Feedback says why wrong | Weak: "Not quite." + short `why` ("Enzymes are proteins folded into a specific shape."). No diagnosis for the wrong word ("carbohydrate"). It never connects the learner's answer to the mistake | `why` explains the correct idea ("Plant cells contain chloroplasts..."); `summary` is only "Not quite."; no diagnosis | Same |
| Re-teach is a new explanation | Weak: reteach is "Key idea: <same why>. Work through the worked example again, one line at a time: <same example>" — repackaged, not a new angle | Yes: e.g. "Animal cells and plant cells share many organelles. Only plant cells have chloroplasts..." (similarity 0.33 to teach) | Yes |
| Teach-back | Yes, 3 points, rejects vague and accepts a full answer — but point 2 is "Spec point 4BI1 2.10 · Core." and point 3 is "Redo the worked example if a question felt hard...", so only **1 real idea** is checked | Yes, recap points are real ideas; rejects vague and accepts full answer | Same |
| Wrong answer → fresh problem with steps? | No: retry is "Fresh question on the same skill: What type of biological molecule is an enzyme?" (same prompt, typed again) | No: retry repeats the same prompt with a "Fresh question..." prefix; for choice it shuffles options | Same |

## Scope of the pattern
- **126 of 126** `biology-course-*` lessons repeat a single teach paragraph on every step (2,394 steps) and have a "Spec point ..." line inside `teachBack`.
- **336** course steps show the question's answer inside the worked example (e.g. "protein" in step 1 of `biology-course-enzymes-basics`).
- Legacy lessons (33) have only 3 base steps and pad to 12 questions with 8 "Practice:" steps that re-use the same 3 teach texts, examples and prompts (7 distinct prompts across 11 steps).

## Gaps and fixes
1. **One explanation for 19 questions** (course lessons). Each step is a quiz on the same paragraph, not step-by-step teaching. Fix: give each step its own short teach sentence aimed at that question, or group the 19 questions into 4–5 ideas with one explanation and worked example per idea.
2. **Worked example leaks the answer** (336 course steps). Fix: fade/hide the answer in the example when it equals the question answer, or use a different worked example.
3. **Re-teach repeats the same `why` + example** (course lessons). Fix: author a second explanation per step (already done in the legacy `reteach` strings) and use it as the step `reteach`.
4. **Feedback never names the learner's mistake** (diag = null for "carbohydrate"). Fix: add a wrong-answer diagnosis from comparing given vs expected (e.g. "You wrote 'carbohydrate', but enzymes are made from amino acid chains — that makes them proteins"), and add misconception rules for common Biology mix-ups (protein/carbohydrate, chloroplast/chlorophyll, liver/gall bladder).
5. **Retry is the same question with a prefix.** Fix: give each step a genuine fresh problem (new numbers/organelle/term) with a faded step-by-step path, not the identical prompt.
6. **Teach-back includes non-ideas** ("Spec point 4BI1 2.10 · Core.", "Redo the worked example..."). Fix: keep teach-back points to ideas only.
7. **Empty hint on Biology cells step 3** (written question) and final check hints missing in legacy steps. Fix: add hints, and auto-fill a hint from the re-teach when empty.
