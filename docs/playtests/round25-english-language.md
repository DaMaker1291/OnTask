# Round 25 zero-knowledge playtest — English Language 4EA1

## Method

- Ran the real Electron app on Linux under Xvfb with `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo` and a fresh temporary `ONTASK_DATA_DIR` for each lesson.
- Played as a learner with no prior English Language knowledge. For each lesson I read the teaching and worked example, moved to the first question, asked the Ask tutor for a hint and for a full explanation from the start, answered deliberately wrong, read the feedback, and followed the re-teach/retry screen.
- Script: `out/playtests/playtest-enlang.js`; raw results: `/tmp/playtest-enlang-results.json`; run log: `out/playtests/enlang-run.log`.
- No app files or tests were changed in Part A.

Lessons used (3 across the difficulty range):

1. Foundation: `english-language-course-comprehension-retrieval` — *Paper 1 · Comprehension: finding and retrieving information* (`ENGLISH LANGUAGE · GCSE`, `Foundation`)
2. Core: `english-language-course-language-analysis` — *Paper 1 · Analysing language: word choice, technique and effect* (`Core`)
3. Stretch: `english-language-course-evaluating-texts` — *Paper 1 · Evaluating a text and forming a critical judgement* (`Stretch`)

## Lesson 1 — Foundation: comprehension-retrieval

- Lesson id: `english-language-course-comprehension-retrieval`.
- Teach screen, step 1, title: `Comprehension: finding and retrieving information: practice 1`.
- First question: `Describe what you should do first when answering a comprehension question.`
- Learner screen: typed answer box, hint: `Spelling matters for key words. Check the worked example if you are unsure.`

**What went wrong / got stuck**

1. **Hint is generic and does not help answer the question.** Asked `Give me a hint`. The tutor replied:
   > `HINT FROM THIS LESSON`  
   > `Hint for this step`  
   > `Guiding question: what is the first thing the lesson says to notice in “Comprehension: finding and retrieving information: practice 1”? Look at the worked example and try only that step.`
   
   This repeats the question instead of naming the idea (find the focus words in the question). A learner who does not know what "focus" means gets no next action.

2. **Ask tutor full explanation returns the worked example, not an answer to the question.** Asked `I do not understand this at all, please explain from the start`. The answer was:
   > `FROM THIS LESSON`  
   > `Comprehension: finding and retrieving information: practice 1`  
   > `Comprehension questions ask you to find information that is stated in the text or clearly suggested by it. Start by reading the question carefully and underlining the focus: who, what, where, when, why or how.`  
   > `WORKED EXAMPLE ... Short answer. Question: "Where did the writer stay on the first night?" ...`
   
   This is useful background, but it does not explain the actual question ("Describe what you should do first") in simpler words.

3. **Wrong-answer feedback does not say why the answer was wrong or which key point was missing.** I typed `I do not know anything about this topic` and submitted. The feedback was:
   > `MARKED · NOT QUITE`  
   > `Not quite yet. Let us look at it another way.`  
   > `Not quite yet.`  
   > `Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.`  
   > `TRY THIS WAY`  
   > `Go back to the worked example for Comprehension: finding and retrieving information, then use the model paragraph and sentence starters to rebuild your answer.`  
   > `OnTask takes you back to the explanation before you try again.`
   
   There is no sentence such as "You did not say to read the question and underline the focus words." The learner is sent back to the same explanation without knowing what to change. The phrase `model paragraph` is also odd for a short-answer comprehension question.

4. **Re-teach repeats the same explanation and still does not narrow the gap.** After `Try the question again`, the screen again shows `Go back to the worked example for Comprehension: finding and retrieving information, then use the model paragraph and sentence starters to rebuild your answer.` then the same original paragraph. It is labelled `Let us look at it another way`, but the wording is the same.

## Lesson 2 — Core: language-analysis

- Lesson id: `english-language-course-language-analysis`.
- Teach screen, step 1: `Analysing language: word choice, technique and effect: practice 1`.
- Worked example on screen:
  > `Zooming in on a verb. Quotation: "The wind clawed at the windows." Step 1 name the method: personification through the verb "clawed". Step 2 explain the connotation: claws are sharp and animal-like, suggesting the wind is attacking the house. Step 3 explain the effect: the reader feels that the storm is aggressive and threatening, not just bad weather.`
- First question: `Describe the three steps for analysing a word or phrase.`

**What went wrong / got stuck**

1. **Hint again uses the generic template.** Asked `Give me a hint`:
   > `Guiding question: what is the first thing the lesson says to notice in “Analysing language: word choice, technique and effect: practice 1”? Look at the worked example and try only that step.`
   
   The lesson has a clear three-step method (method, meaning, effect) directly above the question, but the hint does not name or prompt any of those steps. A zero-knowledge learner does not know which "first thing" to pick.

2. **Wrong-answer feedback is generic and does not name the missing step.** With `I do not know anything about this topic`, the feedback was:
   > `Not quite yet. Let us look at it another way.`  
   > `Not quite yet.`  
   > `Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.`  
   > `TRY THIS WAY`  
   > `Go back to the worked example for Analysing language: word choice, technique and effect, then use the model paragraph and sentence starters to rebuild your answer.`
   
   The learner is not told "you need to name the method, then the connotation, then the effect" or which part was missing.

3. **The worked example and question do not match the three-step label in the feedback.** The question asks for three steps, the worked example demonstrates method/connotation/effect, but the feedback says `use the model paragraph and sentence starters` instead of pointing to the three-step method. The re-teach screen then repeats the whole original paragraph.

4. **Ask tutor full explanation gives the whole paragraph again, not a targeted explanation.** It returned the same `FROM THIS LESSON` paragraph and `WORKED EXAMPLE`, with no sentence explaining the question itself.

## Lesson 3 — Stretch: evaluating-texts

- Lesson id: `english-language-course-evaluating-texts`.
- Teach screen, step 1: `Evaluating a text and forming a critical judgement: practice 1`.
- Worked example on screen:
  > `Forming a judgement. Question: "Evaluate how effectively the writer persuades the reader to support the campaign." Step 1 choose a clear position: "The writer is largely effective." Step 2 give a criterion: a persuasive text needs to make the problem urgent and the solution practical. Step 3 select evidence for both criteria: the shocking opening and the clear list of actions. Step 4 decide which is stronger and why.`
- First question: `Describe what an evaluation answer must include.`

**What went wrong / got stuck**

1. **Ask tutor refuses a full explanation even though the lesson contains one.** On the teach screen I asked `I do not understand this at all, please explain from the start`. The tutor replied:
   > `OFFLINE TUTOR`  
   > `I cannot answer that from this lesson`  
   > `I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Evaluating a text and forming a critical judgement: practice 1.`  
   > `Ask Freebuff — it stays open during the lesson`  
   > `Re-read step 1: Evaluating a text and forming a critical judgement: practice 1`  
   > `Study the worked example in step 1`
   
   The lesson has a full explanation and worked example on the same screen, so telling a zero-knowledge learner "I cannot answer that from this lesson" is wrong and blocks help. The same refusal appeared on the question screen for the same question.

2. **Hint does not help with the actual question.** It again returned:
   > `Guiding question: what is the first thing the lesson says to notice in “Evaluating a text and forming a critical judgement: practice 1”? Look at the worked example and try only that step.`
   
   For `Describe what an evaluation answer must include`, the hint does not say "judgement", "criteria", "evidence" or "alternative view".

3. **Wrong-answer feedback again does not explain why.** With `I do not know anything about this topic`, the feedback again showed only `Not quite yet.`, the offline-fallback line, and:
   > `Go back to the worked example for Evaluating a text and forming a critical judgement, then use the model paragraph and sentence starters to rebuild your answer.`
   
   It does not say "Your answer needs a clear judgement supported by evidence" or quote the missing points.

4. **Re-teach repeats the same paragraph.** The retry screen again shows `Let us try it a different way` with the same generic instruction, then the same explanation. Nothing changes for the second attempt.

## Top difficulties (in order)

1. **Wrong-answer feedback is generic and never says why the answer is wrong or which key point was missed** (all 3 lessons; exact text above). The learner gets `Not quite yet` plus a generic "go back to the worked example/model paragraph" sentence.
2. **Ask tutor gives a generic or refused response instead of a full explanation for the actual question** (stretch lesson refuses with `I cannot answer that from this lesson`; foundation/core return the generic practice 1 paragraph and worked example). A learner who says "I do not understand this at all" still has to work out the question alone.
3. **The hint is a generic template that repeats the lesson title and says "look at the worked example"** (all 3 lessons; for the Core question it does not name the three steps, and for the Stretch question it does not name judgement, criteria or evidence).
4. **The "Try this way / another way" re-teach repeats the same original explanation** instead of giving a smaller, targeted explanation for the missed point (all 3 lessons). It is labelled as another way but is not different.
5. **Generic instructional wording does not fit the question type**: feedback says `use the model paragraph and sentence starters` for short-answer comprehension and "three steps" questions that do not ask for a paragraph (Foundation and Core lessons). This can confuse a learner about what format the answer should take.

No console or page errors were seen in any of the three lessons.
