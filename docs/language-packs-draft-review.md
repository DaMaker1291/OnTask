# Language pack draft review (Round 30)

Round 30 adds the user-facing text for local AI marking and built-in rules marking in all seven language packs under `src/core/locales/`.

| Code | Language | Direction | Status | Native review |
| --- | --- | --- | --- | --- |
| en | English | ltr | source | n/a |
| es | Español | ltr | draft | needed |
| fr | Français | ltr | draft | needed |
| de | Deutsch | ltr | draft | needed |
| ar | العربية | rtl | draft | needed |
| zh | 中文 | ltr | draft | needed |
| hi | हिन्दी | ltr | draft | needed |

The six non-English packs are marked `"status": "draft"` and `"reviewed": false` in their JSON metadata. They are new drafts written for this round and need a careful check by a native speaker before release. Do not present them as reviewed.

Keys covered: local AI marker label, built-in rules fallback label, point reasons, next step, local AI feedback label, local AI settings copy, whiteboard reader/marker labels and the 320 px wrapping guidance. English remains the source and default. Round 30 adds a Marking language selector in Settings > Local AI. Draft packs translate the new marking labels, per-point reason labels, next step labels and built-in-rules fallback labels only; the rest of the app is still English. Arabic switches the page to right-to-left. The six drafts still need a native-speaker check before release.
