# Round 25 zero-knowledge playtest: OCR FSMQ Additional Maths 6993

## Method

- Ran the real Electron app with `ONTASK_TEST_MODE=1`, a fresh temporary `ONTASK_DATA_DIR` and `ONTASK_SEED=demo` under Xvfb display 85.
- Used the actual lesson UI (no engine bypass): opened each lesson with `window.ontask.startLesson({ lessonId })`, read the teaching and worked example, advanced to the first question, asked the Ask tutor, typed a deliberately wrong answer, read the feedback, and opened the re-teach/retry screen.
- No prior knowledge of FSMQ was assumed. The test tried to follow each explanation as a beginner would.
- Lessons chosen across the difficulty range:

| Lesson id | Title | Difficulty | Unit |
|---|---|---|---|
| `fsmq-algebra-notation` | Algebraic vocabulary and notation | Foundation | Algebra (AL) |
| `fsmq-quadratic-formula` | Solving quadratics with the quadratic formula | Core | Algebra (AL) |
| `fsmq-exponential-modelling` | Solving exponential modelling problems | Stretch | Exponentials and logarithms (EL) |

No console errors or page errors occurred in any of the three lessons.

## Lesson 1: `fsmq-algebra-notation` (Foundation)

### Teaching screen

The header shows the wrong course badge: **`4MA1 Higher`** next to `AL1` and `Foundation`, while the subject line says `FSMQ ADDITIONAL MATHS · FSMQ LEVEL 3`. A beginner sees two different qualifications on the same screen.

The first teaching text was readable:

> "Algebra uses letters to stand for numbers. A term is a product of numbers and letters, such as 5x2. The coefficient is the number in front of a letter, including its sign: in 7x2 - 4x + 9 the coefficient of x is -4. An expression has no equals sign (3x + 2). An equation is true only for particular values (3x + 2 = 11), while an identity is true for every value and uses the symbol ≡ (2(x + 1) ≡ 2x + 2). The notation f(x) means the value of the rule f at input x."

The worked example is:

> "In 7x2 - 4x + 9: Step 1 read the number in front of each power of x. Step 2 the coefficient of x2 is 7, the coefficient of x is -4 and the constant term is 9. Keep the minus sign with the term."

### Question and wrong answer

Question 1 of the lesson:

> "What is the coefficient of x in 9x2 - 6x + 1?"

A zero-knowledge learner can easily type `6` and miss the sign. When the answer `6` was submitted, the feedback was only:

> "MARKED · NOT QUITE  
> Not quite yet. Let us look at it another way.  
> Not quite yet.  
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.  
> TRY THIS WAY  
> Go back to the worked example for Algebraic vocabulary and notation and follow each step, then use the key idea from the explanation.  
> OnTask takes you back to the explanation before you try again.  
> Try the question again"

It does **not** say that `6` is wrong because the coefficient includes the minus sign, or that the answer is `-6`. The re-teach text is generic and does not mention the actual mistake.

After clicking "Try the question again", the app returned to the same teaching screen with:

> "GO BACK TO THE EXPLANATION  
> Go back to the worked example for Algebraic vocabulary and notation and follow each step, then use the key idea from the explanation."

The same paragraph and the same worked example were shown again. There was no new explanation of the sign rule.

### Ask tutor and hint

Asked on the teaching and question screens:

> "I do not understand this at all, please explain from the start"

The Ask tutor refused both times:

> "OFFLINE TUTOR  
> I cannot answer that from this lesson  
> I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Algebraic vocabulary and notation: learn 1.  
> Ask Freebuff — it stays open during the lesson  
> Re-read step 1: Algebraic vocabulary and notation: learn 1  
> Study the worked example in step 1"

Asked:

> "Give me a hint"

The tutor replied:

> "HINT FROM THIS LESSON  
> Hint for this step  
> Guiding question: what is the first thing the lesson says to notice in “Algebraic vocabulary and notation: learn 1”? Look at the worked example and try only that step."

This is not the question's own hint (`Look at the number in front of x.`). There is no visible hint button on the question screen; a learner must know to type "Give me a hint", and the reply is a generic instruction to re-read the whole step.

Asked `What is a coefficient?` the tutor did work:

> "FROM THIS LESSON’S GLOSSARY  
> coefficient  
> The number multiplying a letter in a term, including its sign."

So direct glossary questions work, but the "explain from the start" request does not.

## Lesson 2: `fsmq-quadratic-formula` (Core)

### Teaching and question

The teaching text introduced the formula:

> "Every quadratic equation in the form ax2 + bx + c = 0 can be solved with the quadratic formula: x = (-b ± sqrt(b^2 - 4ac)) / (2a). First rearrange the equation so one side is zero and identify a, b and c carefully, including signs. The ± sign gives two roots. If b is negative, then -b is positive. Substitute one step at a time and keep exact surds unless a decimal is requested."

The worked example was:

> "Solve x^2 - 4x - 3 = 0. Step 1 a = 1, b = -4, c = -3. Step 2 b^2 - 4ac = 16 + 12 = 28. Step 3 x = (4 ± sqrt(28))/2 = (4 ± 2sqrt(7))/2 = 2 ± sqrt(7), so x ≈ 4.646 or -0.646."

Question 1:

> "In the quadratic formula, what expression is under the square root?"

The answer box is labelled `Your maths answer`, with the palette and hint:

> "Type LaTeX or use the buttons. Fractions, roots, powers, pi and inequalities render below. Equivalent forms count (for example 3\\sqrt{2} and \\sqrt{18})."

The question asks for an expression (`b^2-4ac`), but the input hint only explains how to type numbers/surds. A beginner has to guess the expected typed form.

### Wrong feedback

Submitting a deliberately wrong answer gave:

> "Not quite yet. Let us look at it another way.  
> Not quite yet.  
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.  
> TRY THIS WAY  
> Go back to the worked example for Solving quadratics with the quadratic formula and follow each step, then use the key idea from the explanation."

The feedback does not name the discriminant, does not show `b^2 - 4ac`, and does not say what part of the answer was missing. The re-teach is the same generic sentence as Lesson 1.

### Ask tutor and hint

`I do not understand this at all, please explain from the start` was refused with the same "I cannot answer that from this lesson" card, and suggested Freebuff or re-reading step 1.

`Give me a hint` returned:

> "Guiding question: what is the first thing the lesson says to notice in “Solving quadratics with the quadratic formula: learn 1”? Look at the worked example and try only that step."

This is not the question hint (`It uses a, b and c.`) and does not help a learner who does not know what a discriminant is.

## Lesson 3: `fsmq-exponential-modelling` (Stretch)

### Teaching screen

Again the header shows **`4MA1 Higher`** on an FSMQ lesson, alongside `EL7` and `Stretch`.

The teaching text was:

> "For an exponential model y=k at, find an unknown time by isolating at and taking logarithms: t=log(y/k)/log a. When a quantity doubles, at=2; when it halves, at=1/2. For a doubling every d hours, the model can be written N=N0*2(t/d). In context, round time sensibly (for example, up to the next whole year if the question asks for a minimum time) and comment on limitations: a constant percentage rate may not continue forever, and real data may have random variation."

The worked example:

> "Bacteria start at 500 and double every 3 hours. Step 1 model N=500*2^(t/3). Step 2 set N=8000: 2^(t/3)=16. Step 3 t/3=4 because 2^4=16, so t=12 hours."

Question 1:

> "Bacteria follow N=500*2^(t/3). When N=8000, what is t?"

### Wrong feedback and re-teach

A deliberately wrong answer produced the same generic card:

> "Not quite yet. Let us look at it another way.  
> Not quite yet.  
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.  
> TRY THIS WAY  
> Go back to the worked example for Solving exponential modelling problems and follow each step, then use the key idea from the explanation."

It does not say to divide 8000 by 500 first, and does not explain why the learner's value is wrong. The re-teach screen repeats the same paragraph and worked example.

### Ask tutor and hint

Here `I do not understand this at all, please explain from the start` did return a lesson card, but it only repeated the same two paragraphs:

> "FROM THIS LESSON  
> Solving exponential modelling problems: learn 1  
> For an exponential model y=k a^t, find an unknown time by isolating a^t and taking logarithms: t=log(y/k)/log a. When a quantity doubles, a^t=2; when it halves, a^t=1/2.  
> WORKED EXAMPLE · SOLVING EXPONENTIAL MODELLING PROBLEMS: LEARN 1  
> Bacteria start at 500 and double every 3 hours. Step 1 model N=500*2^(t/3). Step 2 set N=8000: 2^(t/3)=16. Step 3 t/3=4 because 2^4=16, so t=12 hours."

It did not break the idea into simpler steps for a learner who said they do not understand it at all.

`Give me a hint` again returned the generic "Guiding question: what is the first thing the lesson says to notice..." text instead of the question's own hint (`Divide 8000 by 500 first.`).

## Top difficulties found

1. **Ask tutor refuses the main "explain from the start" request in 2 of 3 lessons.** Exact text: "I cannot answer that from this lesson" with a suggestion to ask Freebuff or re-read step 1. In the third lesson it only repeats the same lesson paragraph, not a simpler explanation. A zero-knowledge learner is left stuck.
2. **Wrong-answer feedback never says why the specific answer is wrong in any of the 3 lessons.** Every wrong answer gets "Not quite yet." and a generic "Go back to the worked example..." re-teach. It does not mention the sign in `-6x`, the discriminant, or the first algebra step. This also blocks the retry because the learner gets no new information.
3. **The hint is generic and not question-specific in all 3 lessons.** `Give me a hint` returns the same "Guiding question: what is the first thing the lesson says to notice..." text even when the question has a real hint. There is no visible hint button; the learner must know to ask. Asking again does not give a stronger/specific hint.
4. **FSMQ lessons display the `4MA1 Higher` badge in all 3 lessons.** The lock header shows `4MA1 Higher` next to the FSMQ difficulty (`Foundation`/`Core`/`Stretch`), which contradicts the FSMQ Advanced Maths subject line and can confuse a learner about which course they are studying.
5. **The retry/re-teach loop repeats the same explanation without a changed method.** After a wrong answer the app returns to the same teach paragraph/worked example and says "Try the question again"; for a zero-knowledge learner this feels like a loop rather than a re-teach.
