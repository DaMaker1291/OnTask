# Round 25 zero-knowledge playtest — Spanish 4SP1

## Method

- App: OnTask Electron app in `ONTASK_TEST_MODE=1`, fresh temporary `ONTASK_DATA_DIR`, `ONTASK_SEED=demo`, real UI through Playwright-core. Display `:88` under Xvfb.
- Learner role: no prior Spanish knowledge. For each lesson I read the teaching screen, used the Ask tutor twice on the teaching screen and twice on the question screen (a naive "explain from the start" request and a "Give me a hint" request), advanced to question 1, answered it deliberately wrong, read all feedback, and clicked "Try the question again" to see the re-teach screen.
- The Spanish course lessons all have `level: "GCSE"` and no separate `difficulty` field. I chose three lessons spanning the course's own range: foundation vocabulary, middle reading, and harder writing with the subjunctive.
- Logs: `/tmp/playtest-spanish.log`, raw captured screens and responses in `/tmp/playtest-spanish-results.json`. No console or page errors occurred.

## Lessons tested

| Band (inferred from content) | Lesson id | Title |
|---|---|---|
| Foundation vocabulary | `spanish-course-theme-environment-1` | Environmental issues: vocabulary set 1 |
| Middle reading | `spanish-course-b03-reading-practice-festivals` | Reading practice: traditions and festivals in Spain |
| Harder writing / subjunctive | `spanish-course-a15-translating-a-speech` | Translating a speech: young people and voluntary work |

## Lesson 1 — `spanish-course-theme-environment-1`

### Teaching screen
Heading: **"Meaning of: el medio ambiente"**. The teaching says:

> "Environmental vocabulary: el medio ambiente (the environment), el cambio climático (climate change), la contaminación (pollution), reciclar (to recycle), proteger (to protect), contaminar (to pollute), reducir (to reduce), reutilizar (to reuse), los residuos (waste), la energía (energy), los coches eléctricos (electric cars), los árboles (trees), el planeta (planet). Give solutions with deberíamos + infinitive or Es importante que + subjunctive. This question practises “el medio ambiente” (the environment)."

Worked example:

> "Debemos proteger el medio ambiente y reciclar más. — We must protect the environment and recycle more."

Difficulty noticed: the first screen gives 13 new Spanish items plus two grammar frames at once. A zero-knowledge learner has no pronunciation or meaning support before being asked one item from the list. The screen also shows an unrelated lock strip: **"Next block: IMO training: Orders modulo a prime (Evan Chen handout) (imo-ho-orders)"**, **"English Language: in 17 days"**, **"BIO Round 1: in 16 days"**. This is distracting in a Spanish lesson and has no explanation.

### Ask tutor on teaching screen
Query: **"I do not understand this at all. Please explain from the start."**

Response:

> **"I cannot answer that from this lesson"**
> "I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Meaning of: el medio ambiente."
> Buttons: "Ask Freebuff — it stays open during the lesson", "Re-read step 1: Meaning of: el medio ambiente", "Study the worked example in step 1".

This is a hard stop for a zero-knowledge learner: the tutor refuses to explain the screen that is open and offers only "re-read step 1" or an external app.

Query: **"Give me a hint"**

Response:

> **"Hint for this step"**
> "Guiding question: what is the first thing the lesson says to notice in “Meaning of: el medio ambiente”? Look at the worked example and try only that step."

This is not a usable hint for the question "What does “el medio ambiente” mean in English?". It only points back to the page title and the worked example.

### Question screen
Heading: **"QUESTION 1 OF 28 · TRY IT"**, card title **"Meaning of: el medio ambiente"**.

> "What does “el medio ambiente” mean in English?"
> A: "to protect"  B: "to pollute"  C: "the environment"  D: "climate change"

The screen has "Check answer" and "Write your answer", but no separate hint button. I used the Ask box for hints. The lesson progress shows 20 numbered path dots and the line "8 past paper questions at the end count toward finishing" while the header says "Question 1 of 28". This is understandable only after the learner works out that 8 of the 28 are past-paper questions.

Ask tutor on this screen with the same "explain from the start" query gave the same **"I cannot answer that from this lesson"** response. "Give me a hint" gave the same generic guiding question.

### Wrong-answer feedback and re-teach
I chose wrong option D ("climate change"). The correct option was C ("the environment"). Feedback shown:

> **"MARKED · NOT QUITE"**
> "Not quite yet. Let us look at it another way."
> "Not quite yet."
> "Multiple-choice answers are checked exactly against the correct option."
> **"TRY THIS WAY"**
> "Link the Spanish and the English: el medio ambiente = the environment. Say the phrase aloud, then check it in a full sentence: Debemos proteger el medio ambiente y reciclar más. — We must protect the environment and recycle more."
> "OnTask takes you back to the explanation before you try again."
> Button: "Try the question again"

Problems:
- The feedback does not say why D ("climate change") is wrong. It does not contrast "el cambio climático" with "el medio ambiente". It simply gives the correct link in "Try this way".
- The learner gets the exact correct answer inside "Try this way" after one wrong click, although the feedback wording says the app will take them back to the explanation first.
- Clicking "Try the question again" returns to the same teaching screen with a new heading line **"GO BACK TO THE EXPLANATION"** and the text "Link the Spanish and the English: el medio ambiente = the environment...". The original long vocabulary paragraph is repeated unchanged below it. The re-teach sentence is not highlighted separately from the original text.

## Lesson 2 — `spanish-course-b03-reading-practice-festivals`

### Teaching screen
Card title: **"Reading: date detail"**. The screen gives one dense Spanish paragraph labelled **"READING TEXT"**:

> "En España hay muchas fiestas tradicionales. La Navidad es una fiesta muy importante para las familias: comemos juntos el veinticinco de diciembre y los niños reciben regalos el seis de enero de los Reyes Magos. En abril, Sevilla celebra la Feria de Abril: hay bailes, música y mucha gente. En Valencia, las Fallas son en marzo: la gente hace monumentos enormes de madera y los quema al final. A mí me interesa mucho la Feria de Abril porque me encanta el baile flamenco. El año pasado fui con mi familia y lo pasé muy bien."

Then: "Reading tips: scan for dates, places, opinion phrases and cognates." Worked example: "Los niños reciben regalos el seis de enero de los Reyes Magos."

Difficulty noticed: for a learner with no prior Spanish, the whole paragraph is presented with no gloss or sentence-by-sentence support before a question is asked. The "worked example" is the exact sentence that answers question 1, so the first question mainly checks whether the learner can spot a copied sentence rather than understand it. The unrelated IMO/English/BIO lock strip is repeated here too.

### Ask tutor
"Explain from the start" gave:

> **"I cannot answer that from this lesson"**
> "I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Reading: date detail."

"Give me a hint" gave:

> "Guiding question: what is the first thing the lesson says to notice in “Reading: date detail”? Look at the worked example and try only that step."

Again the hint does not point to "seis de enero" or "Reyes Magos"; it only repeats the title.

### Question screen
Card title: **"Reading: date detail"**.

> "Choose the correct Spanish: ¿Qué fiesta recibe regalos el seis de enero?"
> A: "People."  B: "Tres"  C: "Los Reyes Magos."  D: "La Feria de Abril."

Problems:
- The instruction **"Choose the correct Spanish"** is then followed by a Spanish question, but the options include an English word ("People.") and a number ("Tres") that is not a festival. A zero-knowledge learner cannot work out what kind of answer is expected.
- "People." is an English distractor; "Tres" is a number, not a plausible "fiesta". The distractor quality does not test reading comprehension.
- The question asks "¿Qué fiesta recibe regalos...?" and the answer "Los Reyes Magos" is the gift-givers, not a festival. The wording "¿Qué fiesta recibe regalos...?" itself is odd and confused.

### Wrong-answer feedback and re-teach
I chose wrong option D ("La Feria de Abril."); the correct option was C ("Los Reyes Magos.").

> **"MARKED · NOT QUITE"**
> "Not quite yet. Let us look at it another way."
> "Not quite yet."
> "Multiple-choice answers are checked exactly against the correct option."
> **"TRY THIS WAY"**
> "Scan for “seis de enero” in the text: it links to “los Reyes Magos”."
> "OnTask takes you back to the explanation before you try again."

Problems:
- It does not explain why D is wrong. It never says that "La Feria de Abril" is in April and is a different festival.
- Clicking "Try the question again" shows **"GO BACK TO THE EXPLANATION"** followed by "Scan for “seis de enero” in the text..." and then repeats the whole Spanish paragraph and the same worked example. The relevant sentence is not highlighted or separated.

## Lesson 3 — `spanish-course-a15-translating-a-speech`

### Teaching screen
Card title: **"Speech opening"**. Teaching:

> "A good speech has: a greeting (Buenos días), an opening opinion (En mi opinión... / Lo que más me gusta es...), arguments with porque and además, an impersonal expression such as Es importante que los jóvenes hagan trabajo voluntario, and a closing (Muchas gracias). Use a range of tenses: present, near future (van a participar) and subjunctive."

Worked example: "Buenos días a todos. Hoy quiero hablar del voluntariado."

Difficulty noticed: the first screen lists five speech parts and three tense types at once. For a zero-knowledge learner, "present, near future and subjunctive" are named but not explained; "van a participar" and "hagan" appear without a tense explanation. The unrelated IMO/English/BIO lock strip is present again.

### Ask tutor
Query: **"I do not understand this at all. Please explain from the start."**

Response:

> **"I cannot answer that from this lesson"**
> "I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 2: Speech connective."

Problem: the learner is on **step 1 "Speech opening"**, but the tutor sends them to **step 2 "Speech connective"**. That is the wrong step and the step title is not on the current screen.

"Give me a hint" gave:

> "Guiding question: what is the first thing the lesson says to notice in “Speech opening”? Look at the worked example and try only that step."

Again this is meta-level guidance, not a hint about the question.

### Question screen
Card title: **"Speech opening"**.

> "Choose the correct Spanish: Which greeting opens a formal speech?"
> A: "Descubren el mundo profesional."  B: "En primer lugar"  C: "Buenos días a todos."  D: "Es esencial que protejamos el medio ambiente."

Problems:
- "Choose the correct Spanish" is followed by an English question about a greeting. A zero-knowledge learner cannot tell whether to pick a greeting, a connector, or a full sentence.
- Options A and D are full sentences, B is a connector, and only C is a greeting. The instruction does not say "Choose the greeting".

### Wrong-answer feedback and re-teach
I chose wrong option D ("Es esencial que protejamos el medio ambiente."); the correct option was C ("Buenos días a todos.").

> **"MARKED · NOT QUITE"**
> "Not quite yet. Let us look at it another way."
> "Not quite yet."
> "Multiple-choice answers are checked exactly against the correct option."
> **"TRY THIS WAY"**
> "A speech starts with “Buenos días a todos”."
> "OnTask takes you back to the explanation before you try again."

Problems:
- It does not say why D is wrong. D is an impersonal subjunctive sentence, not a greeting; the feedback does not explain that.
- The re-teach screen repeats the original teaching and worked example, adding "GO BACK TO THE EXPLANATION" plus the same one-line reteach at the top. Nothing marks the new line as the key correction.

## Recurring difficulties (top 3–5)

1. **Ask tutor refuses a beginner's "explain from the start" request on every screen and in every lesson.** Exact reply each time: "I cannot answer that from this lesson". A zero-knowledge learner who says "I do not understand this at all. Please explain from the start." gets no explanation, only "Ask Freebuff" or "re-read step N". This is worse on the vocabulary lesson where the screen itself is just a list of translations. The hint path works only because the word "hint" matches; "Give me a hint" then gives a generic guiding question ("what is the first thing the lesson says to notice in...") rather than a content hint, and there is no separate Hint button.
2. **Wrong-answer feedback does not explain why the chosen answer is wrong.** All three lessons gave the same two lines: "Not quite yet." and "Multiple-choice answers are checked exactly against the correct option." The "Try this way" line then gives the correct answer/translation or the relevant sentence, but never contrasts the chosen distractor with the correct option (for example, it never says "climate change" is "el cambio climático" or "La Feria de Abril" is in April).
3. **Re-teach repeats the whole original teaching screen instead of isolating the correction.** The new "GO BACK TO THE EXPLANATION" line is placed above the unchanged long paragraph or reading text. There is no highlight, no short recap, and no indication of which line changed. In the reading lesson the whole Spanish text and the same worked example are repeated.
4. **Unclear question wording and poor multiple-choice distractors.** In `b03` the prompt "Choose the correct Spanish: ¿Qué fiesta recibe regalos el seis de enero?" uses options "People." and "Tres", which are not festivals; the question asks "which festival" but the intended answer is "Los Reyes Magos" (the gift-bringers). In `a15` "Choose the correct Spanish: Which greeting opens a formal speech?" mixes a Spanish instruction with an English question and does not say what kind of Spanish item to choose.
5. **Wrong step reference in Ask tutor on lesson 3.** On step 1 "Speech opening", the tutor says "re-read step 2: Speech connective". The learner is sent to a step that is not on screen.
6. **Unrelated planner strip distracts inside the lesson lock.** All three Spanish lessons show "Next block: IMO training: Orders modulo a prime (Evan Chen handout) (imo-ho-orders)", "English Language: in 17 days", and "BIO Round 1: in 16 days" in the lock header. This has no connection to the Spanish lesson and gives a zero-knowledge learner a competing task.

## What worked

- The lesson lock, start screen, question form, wrong-answer feedback and re-teach transition all worked without console or page errors.
- Spanish teaching text is visible in full and the worked examples are correct.
- The "Give me a hint" request does not reveal the marked answer; it returns a hint card.
- Multiple-choice answers are marked exactly, and a wrong answer returns to the explanation before a retry.
- The 20-question mastery path plus 8 past-paper questions is clearly stated once the learner sees "8 past paper questions at the end count toward finishing".
