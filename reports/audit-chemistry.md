# Round 37 learner audit — Chemistry (4CH1 course + legacy GCSE)

## Method
Zero-knowledge learner walk using `node scripts/teaching-audit-walk.js <lessonId>` on the real core lesson engine (same functions the app uses): read the teach step and worked example, see the step hint, answer wrongly on purpose (`zzzz wrong answer` / a wrong number), read the feedback and re-teach, advance back to the explanation, try the fresh retry question, then check the teach-back. I did not use the model answer to pick explanations, and I did not run Electron. A walk shows the lesson contains these teaching steps; it does not prove a child learned from it.

## Lessons walked
| Lesson | Qs | Explains before asking | Worked example | Per-step hint | Why answer is wrong | New re-teach | Teach-back | Fresh retry problem |
|---|---:|---|---|---|---|---|---|---|
| `chemistry-course-states-particles` | 19 (+ final) | Yes — one clear paragraph on solids/liquids/gases | Yes, but same ice→water example word for word in all 19 steps; shows "solid" for the "solid" question | Generic only ("Look at the key chemistry words", "Use the key facts in the explanation") | Partly: "The correct answer is: solid." then the whole teach paragraph again; no link to my answer, no diagnosis | No — "Key idea: <same why> + worked example again" | Yes, 3 points, but point 2 is "Spec point 4CH1 1.1 · Core (non-bold)." and point 3 is "Work through the worked example again…" | No — same question text with "Fresh question on the same skill:" prefix |
| `chemistry-course-formulae-balancing-equations` | 19 (+ final) | Yes — clear rule for balancing equations | Yes, genuinely step-by-step (count H, count O, put 2, recheck); never uses the term "balanced equation" | Generic only ("Look at the key chemistry words", "Eliminate the answers that contradict the explanation") | Partly: correct answer + whole teach paragraph; no specific reason about my answer | No — repeats the same teach paragraph and worked example | Yes, 3 points, same template filler as above | No — exact same question with prefix |
| `chemistry-atomic-structure-gcse` | 11 (+ final) | Yes — protons/neutrons/electrons, shells, isotopes explained | Yes: carbon-12 and chlorine-35/37. But step 3 example gives the asked answer "Chlorine has 17 electrons: 2, 8, 7" and the question asks for chlorine 2,8,7 | Yes for the 3 base steps ("Add protons and neutrons", "First shell holds 2, second holds 8…") | Partly: "Mass number = protons + neutrons = 6 + 8 = 14." — states the right working, never why my answer was wrong; no diagnosis | Yes on base steps (rephrased); padding steps repeat the base | Yes, 3 real points | No — base questions repeat 3 times as "Practice:" / "Fresh question…" with identical prompt and numbers |

## Gaps found (with quoted text)

1. **Padding by repetition, not by new problems.** In `chemistry-atomic-structure-gcse` the 3 base steps are expanded to 11 by copying the same teach, the same example and the same question:
   - Base Q: "An atom has 6 protons and 8 neutrons. What is its mass number?"
   - Practice 4 Q: "An atom has 6 protons and 8 neutrons. What is its mass number?" (same numbers, same example above it)
   - Practice 7 Q: "Practice: An atom has 6 protons and 8 neutrons…" again.
   That is "going through a problem and then repeating its answer", which sb has ruled out.
2. **Course lessons repeat one example in every step.** `chemistry-course-states-particles` uses the ice→water example in steps 1–19, even for later density ("mass 0.44 g … 240 cm3") and diffusion questions — the teaching text and example do not match the question. `chemistry-course-formulae-balancing-equations` repeats the hydrogen/oxygen example in all 19 steps and recycles ~4 ideas as typed/choice versions.
3. **Hints are generic, not per-step help.** Most course questions show "Look at the key chemistry words for this lesson.", "Use the key facts in the explanation.", or "Eliminate the answers that contradict the explanation." None point to the specific step or word.
4. **Feedback says the answer, not why the learner's answer is wrong.** Wrong answer "zzzz wrong answer" on states-particles gave: "The correct answer is: solid. Solids have particles packed closely…" (the teach paragraph again) with no diagnosis (`diagnosis: (none)`).
5. **The re-teach is the first explanation again.** The engine wraps the same teach text: "Key idea: The correct answer is: solid. Solids have particles… Work through the worked example again, one line at a time: In a solid such as ice…". A learner who did not understand it the first time reads the same words.
6. **The retry repeats the same question.** For typed questions the retry is prefixed "Fresh question on the same skill:" but keeps the same definition ("Name the scientific term: Particles packed closely in a fixed regular arrangement…") and the same answer. Numeric/choice retries also keep the same numbers.
7. **Worked example gives away the asked answer** in atomic-structure step 3 ("Chlorine has 17 electrons: 2, 8, 7" before "Write the electron configuration of a chlorine atom (17 electrons)").
8. **Teach-back filler points.** Course lessons include "Spec point 4CH1 1.1 · Core (non-bold)." and "Work through the worked example again if a question felt hard." as teach-back points, so a learner can pass teach-back by repeating meta text, not chemistry.
9. **Legacy recall question is copied from the teach sentence.** "Name the scientific term: Particles packed closely in a fixed regular arrangement that vibrate about fixed positions." is the teach sentence with "Solids have" removed; a learner can pattern-match, not use the idea.

## What works
- Every walked lesson explains the idea before it asks, has a worked example, has a why line, has a re-teach string and has teach-back points.
- `chemistry-atomic-structure-gcse` base steps are strong: clear teach, specific hints, per-step re-teach that rephrases the idea, and a sensible final check (mass number 17 + 18).
- The balancing-equations example is a good model of a step-by-step path ("Count each element… Put 2 before H2O… Now O is balanced…").
- Wrong answers do send the learner back to the explanation and then to a retry, and the final answer is revealed after repeated misses.

## Concrete fix ideas (for the main agent)
- Expand practice steps with **new numbers/questions and a faded step-by-step path**, not a copy of the base example; hide the final line of the example when it equals the question answer.
- Replace the six generic hints in the chemistry course data with question-specific hints; auto-fill a hint from the re-teach when empty.
- Build the wrong-answer feedback sentence from the learner's answer plus the expected answer and the `why`/`reteach`; add misconception diagnosis where the library has one.
- Make the re-teach a genuine second explanation (analogy/second route), and convert type-prefixed retries on typed/numeric questions into a fresh worked-step completion.
- Filter spec/meta lines out of teach-back points and ensure teach-back points are real chemistry statements.
