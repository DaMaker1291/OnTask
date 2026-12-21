# Round 25 zero-knowledge playtest — Edexcel Maths 4MA1 Higher

- **Subject:** Edexcel IGCSE Mathematics A (4MA1) Higher
- **Mode:** real Electron app, `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo`, fresh temporary `ONTASK_DATA_DIR`
- **Learner stance:** no prior knowledge of the topic. Each lesson was opened from the app with the real lesson UI, with no answer key used to answer on the first try.
- **Lessons tested (3 across the difficulty range):**
  1. `maths4ma1-integer-operations-order` — Integer operations and order of operations — **Foundation**
  2. `maths4ma1-reverse-percentages` — Reverse percentages and percentage change — **Core**
  3. `maths4ma1-completing-the-square` — Completing the square and the vertex of a quadratic — **Stretch**
- **Per-lesson actions:** read the first teaching step and worked example, asked the Ask tutor a from-zero question, advanced to Question 1, asked for a hint, submitted a deliberately wrong answer, read the feedback and re-teach, retried the same question with the correct answer, then read the next teaching step.
- **Console/page errors:** none (`errors: []`).

## Lesson 1 — `maths4ma1-integer-operations-order` (Foundation)

**Step 1 teaching (as shown):**
> Integers include positive numbers, zero and negative numbers. When adding and subtracting, think of a number line: adding a negative moves left and subtracting a negative moves right. For any calculation, use the order of operations: Brackets, Indices, Division and Multiplication (left to right), then Addition and Subtraction (left to right). In an expression such as -2^2, the index applies only to the 2, so the result is -4; write (-2)^2 with brackets when the negative sign is also squared.

**Worked example (as shown):**
> Work out 20 - 4(3 - 8). Step 1: brackets first, 3 - 8 = -5. Step 2: multiply, 4 × (-5) = -20. Step 3: subtract, 20 - (-20) = 40.

**Ask tutor, from zero:** asked — “I do not understand this at all. Please explain this lesson from the start, as if I know nothing.”

The response was a refusal card:
> OFFLINE TUTOR
> I cannot answer that from this lesson
> I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Integer operations and order of operations: learn 1.

This happened even though the lesson's own explanation was on the same screen. A from-zero learner who asks for a full explanation gets no explanation and no worked first step from the tutor.

**Question 1:** `Work out -6 + 11.`

**Hint** (asked “Give me a hint”):
> HINT FROM THIS LESSON
> Hint for this step
> Guiding question: what is the first thing the lesson says to notice in “Integer operations and order of operations: learn 1”? Look at the worked example and try only that step.

**Wrong answer submitted:** `zzzz completely wrong`

**Feedback shown:**
> MARKED · NOT QUITE
> Not quite yet. Let us look at it another way.
> Not quite yet.
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.
> TRY THIS WAY
> Go back to the worked example for Integer operations and order of operations and follow each step, then use the key idea from the explanation.
> OnTask takes you back to the explanation before you try again.
> Try the question again

**Stuck / confusing points:**

1. **The wrong-answer feedback does not say why the answer was wrong.** The screen says only “Not quite yet.” and gives a generic “Go back to the worked example…” instruction. The useful explanation exists in the lesson state (`why`: “-6 + 11 = 5: start at -6 and move 11 places right.”) but is not shown on this wrong-answer screen.
2. **“Try this way” is generic.** It says to go back to the worked example, but the worked example is the same one already shown, and no new line or hint explains the negative-number addition. The targeted hint in the question data (“Adding a positive moves right on a number line.”) was not used by Ask for “Give me a hint”.
3. **Ask tutor refuses a from-zero explanation request.** The learner asked for an explanation “from the start”; the tutor said “I cannot answer that from this lesson” rather than explaining the number-line idea in the lesson.
4. **The explanation assumes knowledge of indices before it has taught them.** It says “In an expression such as -2^2, the index applies only to the 2”, but a learner with no prior knowledge has not been told what an index or `^` means. This is a small step jump inside the first teaching paragraph.
5. **The first teaching example does not use a number-line diagram or a first tiny step** for `-6 + 11`, although the first question asks exactly that. The question jumps to a fresh example without a worked “start at -6, move 11 right” line.

**Retry:** clicking “Try the question again” returned the same question. With `5` submitted, feedback showed:
> MARKED · CORRECT
> That is it.
> WHY THIS IS RIGHT
> -6 + 11 = 5: start at -6 and move 11 places right.

That answer explanation was clear, but it only appeared after the correct retry, not on the first wrong attempt.

## Lesson 2 — `maths4ma1-reverse-percentages` (Core)

**Step 1 teaching (as shown):**
> In a reverse percentage problem you know the value after a change and must work backwards to the original. Write the change as a multiplier and divide by it. For example, if a price after a 20% increase is £54, the original price is 54 ÷ 1.2 = £45. Do not subtract 20% of the new amount: that finds a percentage of the wrong value. Percentage change is always change ÷ original amount × 100.

**Worked example:**
> A price is £54 after a 20% increase. Find the original price. Step 1 the multiplier is 1.2. Step 2 divide: 54 ÷ 1.2 = 45, so the original price was £45.

**Ask tutor, from zero:** same refusal card: “I cannot answer that from this lesson…” with the suggestion to ask Freebuff or re-read step 1. No step-by-step explanation of why the multiplier is 1.2 was given.

**Question 1:** `A price after a 20% increase is £54. What was the original price?`

**Hint:**
> Guiding question: what is the first thing the lesson says to notice in “Reverse percentages and percentage change: learn 1”? Look at the worked example and try only that step.

**Wrong answer submitted:** `zzzz completely wrong`

**Feedback shown:**
> Not quite yet. Let us look at it another way.
> Not quite yet.
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.
> TRY THIS WAY
> Go back to the worked example for Reverse percentages and percentage change and follow each step, then use the key idea from the explanation.
> OnTask takes you back to the explanation before you try again.
> Try the question again

**Stuck / confusing points:**

1. **The first question is exactly the same numbers as the worked example** (`£54` after `20%`). This makes the first “question” a copy of the worked example, so it does not check whether the learner can transfer the method. A from-zero learner can copy `45` from the example without understanding.
2. **Why the answer was wrong is not shown.** The lesson state has `why`: “The multiplier is 1.2, so 54 ÷ 1.2 = 45.”, but the wrong feedback hides it. A learner who typed a wrong value sees “Not quite yet.” and a generic instruction, not a correction of their method.
3. **The question-specific hint (“Divide by 1.2.”) is not given** for “Give me a hint”. The Ask result is a generic “what is the first thing the lesson says to notice…” question.
4. **Ask tutor gives no full explanation** when asked from zero, even though the lesson text contains the multiplier method.
5. **“Step 1 the multiplier is 1.2” skips how to get 1.2.** The example says “Step 1 the multiplier is 1.2” without showing `100% + 20% = 120% = 1.2`. A no-prior-knowledge learner must infer where `1.2` came from; the teaching paragraph also states “Write the change as a multiplier” without showing the conversion.

**Retry:** with `£45` the feedback showed:
> MARKED · CORRECT
> WHY THIS IS RIGHT
> The multiplier is 1.2, so 54 ÷ 1.2 = 45.

Good, but again only after the correct answer.

## Lesson 3 — `maths4ma1-completing-the-square` (Stretch)

**Step 1 teaching (as shown):**
> Completing the square rewrites x^2 + bx + c as (x + b/2)^2 + d. Write the bracket (x + b/2)^2, then subtract (b/2)^2 so the expression is unchanged: x^2 + bx + c = (x + b/2)^2 - (b/2)^2 + c. The graph of y = (x + p)^2 + q is the standard parabola shifted p units left and q units up, so its vertex is (-p, q). If the coefficient of x^2 is not 1, first factor it out of the x terms, complete the square inside the bracket and then multiply back. The completed-square form tells you the minimum value q when the bracket is zero, or the maximum if the x^2 coefficient is negative.

**Worked example:**
> Complete the square for x^2 + 6x + 5. Half of 6 is 3, so (x + 3)^2 = x^2 + 6x + 9. Subtract 9 and add 5: (x + 3)^2 - 9 + 5 = (x + 3)^2 - 4. The vertex is (-3, -4).

**Ask tutor, from zero:** same refusal card. It did not explain what “completing the square” means or why the bracket is `(x + 3)^2`.

**Question 1:** `Write x^2 + 10x + 21 in completed-square form.`

**Hint:**
> Guiding question: what is the first thing the lesson says to notice in “Completing the square and the vertex of a quadratic: learn 1”? Look at the worked example and try only that step.

**Wrong answer submitted:** `zzzz completely wrong`

**Feedback shown:**
> Not quite yet. Let us look at it another way.
> Not quite yet.
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.
> TRY THIS WAY
> Use (x + b/2)^2 - (b/2)^2 + c. Halve b carefully, keep the sign inside the bracket, and subtract the square of that half before adding c.
> OnTask takes you back to the explanation before you try again.
> Try the question again

**Stuck / confusing points:**

1. **The first teaching paragraph is dense and jumps straight to the general formula.** It introduces `x^2 + bx + c`, `(x + b/2)^2 + d`, vertex `(-p, q)`, and the non-1 coefficient case all in one block, before the worked example. A from-zero learner has no plain-English explanation of what completing the square is or why the method works.
2. **The worked example skips a line:** “Half of 6 is 3, so (x + 3)^2 = x^2 + 6x + 9.” It does not expand `(x + 3)^2` or state that `9` is `3^2`; it jumps from “half of 6 is 3” to the squared expression. A learner cannot see where `9` came from.
3. **The question-specific hint is not used:** this question has `hint: “Halve 10 and subtract 5^2.”`, but Ask for “Give me a hint” returns the generic guiding question instead.
4. **Wrong-answer feedback does not say why the answer was wrong.** It gives the general formula again, not the missing line for this question (`(x + 5)^2 - 25 + 21 = (x + 5)^2 - 4`), and the wrong answer is not acknowledged.
5. **Ask tutor refuses the from-zero explanation request** even though the lesson has the method. It says “I cannot answer that from this lesson”.
6. **The retry is the identical question** with the identical worked example; there is no easier scaffold between the first failure and the retry.

**Retry:** with `(x+5)^2-4` the correct feedback showed:
> MARKED · CORRECT
> WHY THIS IS RIGHT
> Half of 10 is 5, so (x + 5)^2 - 25 + 21 = (x + 5)^2 - 4.

## Top difficulties from this subject

1. **Ask tutor refuses a from-zero “explain from the start” request** in all 3 lessons (`OFFLINE TUTOR — I cannot answer that from this lesson`), even though the teaching text is available.
2. **“Give me a hint” never uses the question's own hint field** in all 3 lessons. It always returns the same generic “what is the first thing the lesson says to notice…” prompt, not the useful specific hint.
3. **Wrong-answer feedback never says why the answer was wrong** in all 3 lessons. The screen shows “Not quite yet.” and a generic re-teach; the useful `why` line is hidden until a correct answer.
4. **Worked examples skip lines or repeat the question verbatim** in the Core lesson (question is the exact worked example) and the Stretch lesson (no expansion of `(x + 3)^2`, no explanation of 1.2 from 100% + 20%).
5. **First teaching steps assume unstated prior knowledge** (indices in Foundation; multiplier conversion in Core; general completing-the-square formula in Stretch) before a concrete first small step.

**What worked:** After a correct retry, the “Why this is right” explanation was clear in all 3 lessons. The wrong-answer screen did take the learner back to the explanation and did not reveal the answer immediately. The lesson lock stayed active and no console errors occurred.
