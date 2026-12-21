# Round 25 zero-knowledge learner playtest — English Literature 4ET1

## Method

- Ran the real Electron app with `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo` and a fresh temporary `ONTASK_DATA_DIR` under Xvfb (display 87).
- Acted as a learner with no prior English Literature knowledge. For each lesson I read the teaching text and worked example, moved to the first question, asked the Ask tutor a naive question (`I do not understand this at all, please explain from the start`), asked for a hint (`Give me a hint`), answered wrong on purpose (`zzzz completely wrong`), read the wrong-answer feedback and re-teach, retried correctly, then advanced to the next question and asked for another hint.
- I did not finish all 28 steps of each lesson. This playtest covers the first teach screen, the first question, wrong-answer feedback, retry, and the next question. The app recorded no console or page errors.
- The playtest script and raw results are in `out/r25-englit-playtest.js` and `out/r25-englit-results.json` (build artifacts, not committed).

## Lessons tested

| Difficulty | Lesson id | Title |
|---|---|---|
| Foundation | `english-literature-course-klara-context` | Paper 1 · Context: Ishiguro, AI, gene editing and the near-future setting |
| Core | `english-literature-course-inspector-theme-class` | Paper 2 · Class and social hierarchy in An Inspector Calls |
| Stretch | `english-literature-course-macbeth-theme-ambition` | Paper 2 · Ambition: vaulting ambition and its consequences |

## What I got stuck on

### 1. Hint does not hint at the actual question (all 3 lessons)

In every lesson the question has a useful, specific hint attached to it, but asking the Ask tutor for a hint ignores it and returns generic guidance.

- Question: `Describe the setting of Klara and the Sun.` The question's own hint is `Where and when does the novel take place?` Asking `Give me a hint` returned:
  > `Guiding question: what is the first thing the lesson says to notice in “Context: Ishiguro, AI, gene editing and the near-future setting: practice 1”? Look at the worked example and try only that step.`
- Question: `Describe how the Birlings show their class status.` The question's own hint is `Think about wealth, knighthood and Gerald's parents.` The Ask tutor returned:
  > `Guiding question: what is the first thing the lesson says to notice in “Class and social hierarchy in An Inspector Calls: practice 1”? Look at the worked example and try only that step.`
- Question: `Describe how Macbeth describes his ambition in Act 1 Scene 7.` The question's own hint is `What image does he use for ambition?` The Ask tutor returned:
  > `Guiding question: what is the first thing the lesson says to notice in “Ambition: vaulting ambition and its consequences: practice 1”? Look at the worked example and try only that step.`

This does not tell a learner what to look for in the question. It is also wrong about the step number: in the Core lesson the Ask answer card was headed `Class and social hierarchy in An Inspector Calls: practice 13`, while the hint said `practice 1`.

### 2. Wrong-answer feedback does not say why the answer was wrong (all 3 lessons)

I entered `zzzz completely wrong` for every typed question. In all three lessons the whole feedback was:

> `MARKED · NOT QUITE`
> `Not quite yet. Let us look at it another way.`
> `Not quite yet.`
> `Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.`
> `TRY THIS WAY`
> `Go back to the worked example for [lesson title], then use the model paragraph and sentence starters to rebuild your answer.`
> `OnTask takes you back to the explanation before you try again.`
> `Try the question again`

A zero-knowledge learner is not told which idea was missing, that the answer did not mention the setting/class status/ambition image, or what a better answer needs to include. The re-teach also tells them to use `model paragraph and sentence starters` for short factual questions such as `Describe the setting of Klara and the Sun.`

### 3. The Ask tutor's full explanation is just the lesson text again (all 3 lessons)

Asking `I do not understand this at all, please explain from the start` returned a card headed `FROM THIS LESSON` with the same lesson paragraph and worked example that was already on screen. For example in `english-literature-course-klara-context` it returned the paragraph beginning `Klara and the Sun is a 2021 novel by Kazuo Ishiguro...` and the same `Context-to-method link...` worked example. It does not break the idea into simpler steps or connect it to the current question, and in the Core lesson the card heading was `Class and social hierarchy in An Inspector Calls: practice 13` even though this was the first question.

### 4. The next question has nonsense options from other lessons (all 3 lessons)

After answering the first question correctly, the next question repeats the same prompt with `Choose the correct answer:` and adds distractors that do not belong to the lesson. A learner who does not know the topic cannot take the question seriously; the answer is obvious because the other options are unrelated.

- `Choose the correct answer: Describe the setting of Klara and the Sun.` Options: `a near-future United States`, `to pretend to be Josie`, `it makes the speaker seem powerful and valuable`, `Banquo is a moral contrast`.
- `Choose the correct answer: Describe how the Birlings show their class status.` Options: `they link the texts directly`, `Shakespeare makes them manipulative and equivocal`, `weave it into the analysis`, `Birling is a wealthy factory owner`.
- `Choose the correct answer: Describe how Macbeth describes his ambition in Act 1 Scene 7.` Options: `AO5 vocabulary sentence variety and accuracy`, `as vaulting ambition`, `Sheila says "It frightens me the way you talk"`, `marriage gave women few rights`.

### 5. Re-teach jumps back to the same long teach screen with no smaller step (all 3 lessons)

After a wrong answer, clicking `Try the question again` goes back to the same long teaching paragraph and the same worked example, then returns to the same question. There is no shorter explanation of the one idea that was missed. For `english-literature-course-klara-context` the teach text is 1,255 characters and the worked example is 386 characters; the same text is repeated again after the retry (`practice 2`) without changing to a simpler example.

### 6. Minor wording issue: the question prompt is reused as a multiple-choice prompt

The next question says `Choose the correct answer: Describe how ...`, which is not a choice-style command for an open description. A learner may be confused about whether they should choose a full description or a single fact.

## What worked

- The lesson started cleanly from the lesson id and showed the subject, title and difficulty.
- The typed answer box accepted an answer and the wrong answer was not marked correct or revealed on the first wrong try.
- After clicking `Try the question again` and typing a correct answer, the feedback said `That is it.` and `WHY THIS IS RIGHT`, and gave the reason (`The novel is set in a near-future United States...`, `The Birlings are wealthy and status-conscious...`).
- There were no console or page errors during the three playtests.

## Top difficulties for the parent to fix

1. Ask-tutor hint ignores the question's real hint and gives a generic meta-question with the wrong practice number.
2. Wrong-answer feedback does not explain why the answer was wrong or what is missing.
3. Ask-tutor full explanation repeats the lesson text instead of explaining from the start.
4. Multiple-choice distractors come from unrelated lessons and make the answer obvious.
5. Re-teach repeats the same long teach screen with no smaller step.
