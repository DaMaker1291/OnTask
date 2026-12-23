# Round 37 learner audit — FSMQ Additional Maths (OCR 6993)

## Method
Zero-knowledge learner walk over the real core lesson engine with
`node scripts/teaching-audit-walk.js <lessonId>`, plus reading the raw data in
`src/core/lessons/fsmq-data-*.js`. For each lesson I read the teach screen and
worked example, looked at the hint, answered the first question wrongly on
purpose, read the feedback, returned to the explanation, and tried the retry
question. This shows whether the lesson **contains** the teaching steps. It
does not prove that a learner learned from it.

Lessons walked:
- `fsmq-quadratic-formula` (algebra, AL6) — `fsmq-data-algebra-a.js`
- `fsmq-index-laws-multiply-divide` (algebra) — `fsmq-data-algebra-a.js`
- `fsmq-discriminant` (algebra, AL6) — `fsmq-data-algebra-a.js`

## Per-lesson table

| Lesson | Explains before asking | Worked examples | Per-step help (hint) | Feedback says why wrong | Re-teach is new | Teach-back | Questions |
|---|---|---|---|---|---|---|---|
| `fsmq-quadratic-formula` | Yes, a clear formula method — but the SAME 11-line paragraph for all 9 steps | Yes, 3 full worked examples cycled; step 1 example contains the answer `b^2 - 4ac` | 3 of 10 questions have NO hint (steps 2, 5, 7) | Yes: "The discriminant b^2 - 4ac sits under the square root." No diagnosis of the learner's own mistake | Wording changes ("Key idea: … Work through the worked example again …") but it replays the same example, not a new explanation of the error | Yes, 4 points; rejects "I do not know", accepts a full explanation | 10 (9 steps + final written check) |
| `fsmq-index-laws-multiply-divide` | Yes, all laws in one paragraph — repeated unchanged for all 9 steps | Yes, 3 worked examples; each step reuses one of them even when it is a different law | 3 of 10 questions have NO hint (steps 2, 5, 7: term/definition and one simplify question) | Yes: "Subtract the indices: 9 - 4 = 5…" No misconception check when a typed answer is wrong | Same template: "Key idea: <why>. Work through the worked example again…" (same example) | Yes, 4 points; works as expected | 10 (9 steps + final written check) |
| `fsmq-discriminant` | Yes, clear rule for D > 0, D = 0, D < 0 — repeated unchanged for all 9 steps | Yes, 3 worked examples; question examples and worked examples are different problems, good | 3 of 10 questions have NO hint (steps 2, 5, 7) | Yes: "D = 4^2 - 4(1)(1) = 16 - 4 = 12." No diagnosis for a wrong number | Same template with the same recycled example | Yes, 4 points; works as expected | 10 (9 steps + final written check) |

## Gaps found (with quotes)

1. **One explanation for nine steps.** Every step has `title: '…: learn 2'` but the
   teach text is identical to step 1's paragraph every time (unique teach texts
   = 1 of 9 in all three lessons). Example: step 2 asks *"Which key term matches
   this description? The rule x = (-b ± sqrt(b^2 - 4ac))/(2a)…"* and step 5 asks
   *"Which definition matches the key term standard form?"* but both repeat the
   whole quadratic-formula paragraph untouched. Fix: build per-step teach text
   from the step's term / fact / worked example (like the course lessons do).

2. **Worked example gives away the answer once.** In `fsmq-quadratic-formula`
   step 1 the question is *"In the quadratic formula, what expression is under
   the square root?"* (answer `b^2-4ac`) and the worked example shown above it
   is *"Solve x^2 - 4x - 3 = 0. … Step 2 b^2 - 4ac = 16 + 12 = 28. …"*. A learner
   can copy the answer from the example. Fix: fade the answer term or use a
   different example for that step.

3. **Missing per-step hints.** 3 of 10 questions in each lesson have
   `hint: ''` on screen: steps 2, 5, 7. Example in `fsmq-quadratic-formula`:
   *"What are the exact roots of x^2 - 2x - 4 = 0?"* shows no hint at all.
   Fix: always give a real hint, e.g. "Find a, b and c; then D = b^2 - 4ac."

4. **Re-teach recycles the same worked example.** The feedback re-teach text is
   generated as *"Key idea: <why>. Work through the worked example again, one
   line at a time: Solve 2x^2 + 5x - 3 = 0. Step 1 …"* even when the learner's
   question was about the discriminant or a different method. Fix: re-teach
   should explain the learner's step using that step's own example, and add a
   diagnosis when the typed value is wrong.

5. **"Fresh question" on typed questions is the same question.** For
   `fsmq-discriminant` the retry prompt is
   *"Fresh question on the same skill: Find the discriminant of x^2 + 4x + 1 = 0."*
   — identical wording and identical numbers to the original question, only a
   prefix. That is repeating the answer, not a new problem with a step-by-step
   path. Fix: put a genuinely new question (new coefficients, or complete the
   faded last line of the worked example) on the retry.

6. **Definitions are asked right after showing the dictionary answer.** Steps
   "Which key term matches this description?" / "Which definition matches the
   key term?" ask the learner to match text that is in the lesson's `terms`
   list verbatim (e.g. *"The arrangement ax^2 + bx + c = 0 with zero on one
   side."*). With no hint this is a reading check, not a problem. Fix: give a
   short applied question after the definition, or use a faded/delayed recall.

## What works
- Every lesson starts with an explanation before any question, has real worked
  examples, and ends with a written final check that asks for reasoning.
- Wrong answers go back to the explanation first, then to a retry (engine walk
  confirms `backToTeachStage: 'teach'`).
- Teach-back exists (4 key points) and rejects a vague answer, accepts a full
  explanation.
- No invented IMO problems here; FSMQ content matches the OCR 6993 spec code (AL6 etc.).

## Still weak
- No real macOS/Electron click-through was done by this subagent; rendering was
  inferred from the core engine and `src/renderer/ui-actions.js`.
- None of the lessons diagnose the learner's specific numeric mistake (e.g.
  dropped a minus sign) for typed answers in these three lessons.
