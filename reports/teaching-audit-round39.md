# OnTask Round 39 report — real Past papers mode

Date: 23 December 2026

## What was built

- New top-level **Past papers** view in the left navigation, separate from lessons. It has no lesson steps, teaching sequence or hints before marking.
- **Folder picker** using the Electron folder dialog. The chosen folder is remembered in `past-paper-mode.json` in the app data folder. OnTask lists only PDFs directly inside that folder, at runtime. No papers are copied or changed, and nothing from sb's papers folder is in the repo.
- **Pairing**: choose a question paper PDF, then a mark scheme PDF. A matching mark scheme is auto-suggested from a similar filename (for example `9709_s23_qp_12.pdf` → `9709_s23_ms_12.pdf`). If no mark scheme exists, the screen says so plainly and will not mark anything.
- **Question view**: the real PDF page is drawn with pdf.js (vendored `pdf.js` 3.11.174 and its worker under `src/renderer/vendor/`), with previous/next, page number box, zoom −/+, and fit width. The answer box sits beside the page and carries the question number, the marks as the paper prints them, and the real mark-scheme band for that question.
- **Strict Groq marking**: “Mark my answer” sends Groq (existing `settings.ai.groqApiKey`, fixed existing model `openai/gpt-oss-120b`, temperature 0) the extracted question text, the exact mark-scheme lines and the learner answer. The prompt requires JSON with `marksAwarded`, `marksAvailable`, `earned`, `missed` and `why`, and instructs: award a mark only when the answer matches a mark-scheme point, no benefit of the doubt, no marks for restating the question, exact mark-scheme wording, never invent a point, return an error state if unclear.
- **Result view**: marks first, then earned and missed points with the learner's quoted words and one-line reasons, then the real mark-scheme panel. Fresh results offer “Try this question again” and “Next question”.
- **Offline saved attempts**: each marked attempt is saved as its own JSON file under `past-paper-attempts/` in the app data folder. The Past papers view lists saved attempts and can reopen them for review.
- **Honest failure states**: no mark scheme, unreadable PDF, no text layer, Groq off/no key, offline or HTTP 429 limit each gives a plain message and no marks. The marker validates every returned point against the real mark-scheme text and rejects invented or inconsistent marks. It never uses the lesson bank or built-in past-paper data.

## Tests and checks run here

- Full `npm test` (`out/r39-npm-test.log`): **402 tests, 401 passed, 1 skipped, 0 failed** (17.1 min).
- Focused Round 39 tests (`out/r39-focused.log`): **9 tests, 9 passed, 0 failed**. They cover filename pairing and no-scheme messaging, question/mark-scheme extraction, strict prompt contents (schema, temperature 0, no-invention rules), JSON parsing and invented-point rejection, fake-Groq error states with zero real network calls, folder reading/remembering/path checks without changing papers, offline attempt save/list/get, and no app-closing calls.
- Validators: **11 of 11 exited 0** (`validate-biology`, `validate-cs8525`, `validate-dt8552`, `validate-english`, `validate-fsmq`, `validate-geography`, `validate-maths-flow`, `validate-maths4ma1`, `validate-olympiad`, `validate-past-papers`, `validate-spanish-vocab`).
- Electron UI checks with synthetic PDFs in `/tmp` (not real papers): pdf.js rendered a real PDF page to canvas (530×750, visible ink), extracted `(2 marks)` and the exact scheme band, showed no console errors, kept 8 mobile bottom tabs, and opened a saved attempt with the result order (marks → answer/points → official mark scheme) and the expected buttons. Logs: `out/r39-ui-check.log`, `out/r39-result-ui-check.log`; screenshot `out/r39-pastpapers.png`.

## Fresh macOS arm64 build

- Build time: `2026-12-23T23:01:33Z`, Electron 45.8.0, built on Linux.
- arm64 zip: `/workspace/chats/3b02e6c74e38f3a09813e511/out/mac/OnTask-arm64.zip` (134.4 MB, 135 MB on disk)
- SHA-256: `a7a3f638ad18b7a175b1ed1a291abcf6a5ed70f338409adf69913531db5cd242`
- app.asar SHA-256: `320bd9466fa152e196c84d931b73113f20f2ed603fb4445129344554757d6532`
- `app.asar` was checked to contain `src/renderer/vendor/pdf.js`, `src/renderer/vendor/pdf.worker.js`, the past-paper core modules, `src/renderer/ui-pastpapers.js`, main and preload.
- Ad-hoc codesign was **skipped** because the build host is Linux; `OPEN-ON-MAC.txt` is included in the zip and next to it. `/Applications` was not touched.

## What still needs sb's Mac

1. Unzip the fresh build on the iMac, drag `OnTask.app` to Applications, and follow `OPEN-ON-MAC.txt` (right-click Open; run the codesign command if macOS asks).
2. Open **Past papers**, choose `/Users/shaurjeshbasu/Downloads/untitled folder`, and confirm the real PDFs are listed and a question paper pairs with the right mark scheme.
3. Open one real question paper and its mark scheme and check the real page draws and the question text, marks and mark-scheme band are extracted. A scanned/image-only PDF will correctly show a no-text-layer message instead of guessing.
4. Save the Groq key in Settings, turn Groq AI on, and do **one real Groq marking run** on a real question (the cloud tests used a fake Groq only). Check that the result shows marks, earned/missed quoted points, the official scheme panel, and that the attempt appears under saved attempts and in `past-paper-attempts/` in the app data folder.
