# Round 25 zero-knowledge playtest — AQA 8525 Computer Science

I acted as a learner with **no prior knowledge of Computer Science**. I used the real Electron app with `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo` and a fresh temporary `ONTASK_DATA_DIR` for each lesson. I read the teaching and worked example, asked the offline Ask tutor a naive question, used the hint, answered wrong on purpose, read the feedback and re-teach, then answered the retry correctly. I did not use outside subject knowledge.

Script: `out/r25-cs-playtest.js` (Playwright-core Electron, Xvfb display 90). Raw observations: `out/r25-cs-playtest.json` and `out/r25-cs-playtest.log`. No console or page errors were seen.

## Lessons played

| Difficulty | Lesson id | Title | Meta shown |
|---|---|---|---|
| Foundation | `cs8525-linear-search` | Linear search | `AQA 8525A`, `Paper 1 · C#`, `3.1.3`, `Foundation`, `January trial list` |
| Core | `cs8525-binary-search` | Binary search | `AQA 8525A`, `Paper 1 · C#`, `3.1.3`, `Core`, `January trial list` |
| Stretch | `cs8525-merge-sort` | Merge sort | `AQA 8525A`, `Paper 1 · C#`, `3.1.4`, `Stretch`, `January trial list` |

All three lessons showed `Question 1 of 28`, `20–30 min expected · Learn`, `Worked example`, and `8 past paper questions at the end count toward finishing`.

## What happened, lesson by lesson

### 1. `cs8525-linear-search` — Linear search (Foundation)

- **Step 1 teach screen:** heading `Linear search: practice 1`.
- **Instruction text:** “Linear search checks items one by one from the start of the list until it finds the target or reaches the end. It works on any list, sorted or unsorted.”
- **Worked example:** `Search for 7 in [3, 9, 7, 4]: compare 3 (no), compare 9 (no), compare 7 (yes) → found at position 2 (counting from 0). Three comparisons.`
- **Ask tutor — naive question:** I typed `I do not understand this at all. Please explain from the start.` The card said:
  - `FROM THIS LESSON`
  - `Linear search: practice 2`
  - `Linear search checks items one by one from the start of the list until it finds the target or reaches the end. It works on any list, sorted or unsorted.`
  - It then showed the **step 2** pseudo-code worked example, not the step 1 example I was looking at:
    `FOR i = 0 TO length(list) - 1` / `IF list[i] = target THEN RETURN i` / `ENDFOR` / `RETURN -1`.
- **Question 1:** `Which algorithm works on an unsorted list: linear search or binary search?` (typed answer, no choices). The form said: “Your answer / Spelling matters for key words. Check the worked example if you are unsure. / Check answer”.
- **Hint —** I asked `Give me a hint`. The card said: `HINT FROM THIS LESSON / Hint for this step / Re-read the worked example for “Linear search: practice 1”. Ask yourself what the question is testing, then try the first small step on your own.`
- **Wrong answer —** I typed `zzzz completely wrong`. Feedback:
  - `MARKED · NOT QUITE`
  - `Not quite yet. Let us look at it another way.`
  - `Not quite yet.`
  - `TRY THIS WAY`
  - `Go back to the worked example for Linear search and follow each step, then use the key idea from the explanation.`
  - `OnTask takes you back to the explanation before you try again.`
  - The feedback did **not** say why my answer was wrong or mention the distinction between linear and binary search.
- **After wrong:** the lesson returned to the step 1 teach screen with the reminder `GO BACK TO THE EXPLANATION` and the same generic `Go back to the worked example...` wording. The retry question was the same Question 1 (`tries: 1`). I answered `linear search` and saw `MARKED · CORRECT` with `WHY THIS IS RIGHT: Linear search checks every item in order, so it works on unsorted data; binary search needs sorted data.`
- **Step 2:** heading `Linear search: practice 2`. The Question 2 prompt was `Which key term matches this description? A search that checks each item in order from the start until the target is found or the list ends.` Choices:
  - `A linear search`
  - `B processing`
  - `C WHERE in DELETE`
  - `D pad with zeros`

### 2. `cs8525-binary-search` — Binary search (Core)

- **Step 1 teach screen:** heading `Binary search: practice 1`.
- **Instruction text:** “Binary search is a fast search that only works on a sorted list. It finds the middle item of the current search range and compares it with the target…”
- **Worked example:** `Search for 23 in sorted list [3, 8, 12, 19, 23, 31, 40]: middle is 19. 23 > 19, so discard left half including 19. Remaining [23, 31, 40], middle is 31. 23 < 31, discard right half. Remaining [23], middle is 23: found in 3 comparisons.`
- **Ask tutor — naive question:** I typed `I do not understand this at all. Please explain from the start.` The card said:
  - `OFFLINE TUTOR`
  - `I cannot answer that from this lesson`
  - `I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 2: Binary search: practice 2.`
  - `Ask Freebuff — it stays open during the lesson`
  - `Re-read step 2: Binary search: practice 2`
  - `Study the worked example in step 2`
  - This is confusing because I was on **step 1**, and no explanation was given.
- **Question 1:** `What must be true about a list before binary search can be used?` (typed answer).
- **Hint —** I asked `Give me a hint`. The card said: `HINT FROM THIS LESSON / Hint for this step / Guiding question: what is the first thing the lesson says to notice in “Binary search: practice 1”? Look at the worked example and try only that step.`
- **Wrong answer —** I typed `zzzz completely wrong`. Feedback:
  - `MARKED · NOT QUITE`
  - `Not quite yet. Let us look at it another way.`
  - `Not quite yet.`
  - `TRY THIS WAY`
  - `Binary search needs a sorted list. Compare the middle item, discard the half that cannot contain the target, and repeat until the target is found or the range is empty. Use DIV 2 for the middle index and update low = mid + 1 or high = mid - 1.`
  - `OnTask takes you back to the explanation before you try again.`
  - Again, it did not explicitly say “your answer did not say the list must be sorted”; the re-teach text is general.
- **After wrong:** returned to step 1 teach with reminder `GO BACK TO THE EXPLANATION` and the same general reminder. Retry question same prompt (`tries: 1`). Answered `it must be sorted`, then `Why this is right: Binary search decides which half to discard by comparing with the middle, so the list must be sorted.`
- **Step 2:** heading `Binary search: practice 2`. Question: `Which key term matches this description? A search on a sorted list that checks the middle item and discards half the list each time.` Choices:
  - `A place value in hex`
  - `B binary search`
  - `C conversion`
  - `D overflow`

### 3. `cs8525-merge-sort` — Merge sort (Stretch)

- **Step 1 teach screen:** heading `Merge sort: practice 1`.
- **Instruction text:** “Merge sort is a divide-and-conquer sorting algorithm. It splits the unsorted list into two halves, then splits each half again until every part has one item. A list with one item is already sorted…”
- **Worked example:** `Sort [5, 2, 9, 1]: split into [5, 2] and [9, 1]; split again into [5], [2], [9], [1]. Merge [5] and [2] → [2, 5]; merge [9] and [1] → [1, 9]. Merge [2, 5] and [1, 9]: compare 2 and 1 → take 1; compare 2 and 9 → take 2; compare 5 and 9 → take 5; take 9 → [1, 2, 5, 9].`
- **Ask tutor — naive question:** same naive prompt. Card said:
  - `OFFLINE TUTOR`
  - `I cannot answer that from this lesson`
  - `I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Merge sort: practice 1.`
  - It offered `Ask Freebuff`, `Re-read step 1: Merge sort: practice 1`, and `Study the worked example in step 1`.
- **Question 1:** `What does merge sort do before merging?` (typed answer).
- **Hint —** `Give me a hint` produced: `HINT FROM THIS LESSON / Hint for this step / Guiding question: what is the first thing the lesson says to notice in “Merge sort: practice 1”? Look at the worked example and try only that step.`
- **Wrong answer —** typed `zzzz completely wrong`. Feedback:
  - `MARKED · NOT QUITE`
  - `Not quite yet. Let us look at it another way.`
  - `Not quite yet.`
  - `TRY THIS WAY`
  - `Split the list in half until each part has one item. Then merge pairs of sorted lists by comparing their front items and taking the smaller one, appending what remains. Merge sort is divide and conquer and uses fewer comparisons than bubble sort on large lists.`
  - `OnTask takes you back to the explanation before you try again.`
- **After wrong:** returned to step 1 teach with reminder `GO BACK TO THE EXPLANATION` and the same general split/merge reminder. Retry question same prompt (`tries: 1`). Answered with the displayed answer and saw `MARKED · CORRECT` / `WHY THIS IS RIGHT: Merge sort repeatedly splits the list in half until each part has one item, which is already sorted.`
- **Step 2:** heading `Merge sort: practice 2`. Question: `Which key term matches this description? A divide-and-conquer sorting algorithm that splits a list into halves, sorts each half and merges the sorted halves.` Choices:
  - `A fixed-length code`
  - `B personal data`
  - `C address bus`
  - `D merge sort`

## Difficulties found

1. **Ask tutor does not give a full explanation for a from-zero learner.** Asking `I do not understand this at all. Please explain from the start.` was marked `unsupported` in Binary search and Merge sort, with only “I cannot answer that from this lesson’s offline content” and a suggestion to ask Freebuff. In Linear search it answered with `FROM THIS LESSON` content for **step 2** while I was on step 1. A learner who says they do not understand gets no direct explanation in 2 of 3 lessons, and in the third gets a different step.
2. **Ask tutor points to the wrong step number.** On Binary search step 1 it said `re-read step 2: Binary search: practice 2` and `Study the worked example in step 2`. I had not seen step 2.
3. **The hint is generic, not a useful hint.** All three hints only say to look at the worked example or ask “what is the first thing the lesson says to notice”. They do not give a concrete clue for the question, such as “Binary search needs the items in order” or “Think about what happens before the merge starts”.
4. **Wrong-answer feedback does not say why the learner’s answer was wrong.** The feedback says `Not quite yet` and then repeats a general `TRY THIS WAY` paragraph. It does not compare my answer with the mark point or tell me what was missing. Linear search’s feedback is especially thin: `Go back to the worked example for Linear search and follow each step, then use the key idea from the explanation.`
5. **Practice choices include unrelated distractors.** The “key term” questions mix the correct term with options from unrelated Computer Science topics, for example `WHERE in DELETE`, `pad with zeros`, `place value in hex`, `overflow`, `address bus`, `personal data`, `fixed-length code`, `catch criminals`, and `phone to earbuds` in other steps. A zero-knowledge learner cannot learn the topic from these options; they look like random answer banks and make the question feel broken.
6. **Teaching steps repeat the same heading and explanation.** Step 1 and step 2 both start with the same `Linear search checks items one by one...` / `Binary search is a fast search...` / `Merge sort is a divide-and-conquer sorting algorithm...` text. Headings are `Linear search: practice 1`, `Linear search: practice 2`, and so on. A learner cannot tell what is new in each step or when the teaching has moved on.
7. **The screen says `Question 1 of 28` while the lesson data has 20 steps.** The 8 past-paper questions are explained in a small note, but a new learner can be confused by “Question 1 of 28” and `20–30 min expected` before seeing the path. This is minor compared with the Ask tutor and feedback problems.

## What worked

- Deliberately wrong answers take the learner back to the explanation, show a re-teach reminder, and then offer the same question again without revealing the answer.
- Correct retry answers show `Why this is right` for all three lessons.
- No console or page errors occurred.

## Limits of this playtest

I checked the first two steps of each lesson, including the full wrong-answer, hint, Ask tutor, feedback, re-teach and correct retry loop. I did not run all 28 questions or the final mastery gate to completion in this session. I did not use AI marking because no AI provider is set up; feedback showed the honest offline fallback note.
