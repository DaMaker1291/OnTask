# Round 22 AI marking check on real answers

This check ran through the real OnTask service and the real AI HTTP path on the build machine, not from unit tests alone.

- Date: 2026-12-20T23:20:37.995Z
- Model: Ollama (local model) · qwen2.5vl:3b
- Connection test: OK (8889 ms)
- Total time: 1409.4 s
- Cases passed: 18 of 18

Bands: correct should earn full marks; partly correct should earn some but not all marks with missed points and a targeted re-teach; wrong should earn 0.

| Subject | Band | Mode | Read / input | Marks | Correct | Missed points | Re-teach tips | Marker | Time | Pass |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mathematics | correct | typed | x = 3 or x = -2 | 2 / 2 | yes | — | 0 | AI (ollama) | 70.3s | PASS |
| Mathematics | correct | handwritten | Read: "x = 3 or x = -2" | 2 / 2 | yes | — | 0 | AI (ollama) | 84.9s (read 14.3s) | PASS |
| Mathematics | partial | typed | x = 3 | 1 / 2 | no | x = -2 | 1 | AI (ollama) | 50.1s | PASS |
| Mathematics | partial | handwritten | Read: "x = 3" | 1 / 2 | no | x = -2 | 1 | AI (ollama) | 57.7s (read 3.1s) | PASS |
| Mathematics | wrong | typed | x = 2 or x = -3 | 0 / 2 | no | x = 3; x = -2 | 2 | AI (ollama) | 96.2s | PASS |
| Mathematics | wrong | handwritten | Read: "x = 2 or x = -3" | 0 / 2 | no | x = 3; x = -2 | 2 | AI (ollama) | 156.0s (read 15.1s) | PASS |
| Chemistry | correct | typed | It is a giant ionic lattice with strong electrostatic attraction between oppositely charged ions. | 2 / 2 | yes | — | 0 | AI (ollama) | 64.6s | PASS |
| Chemistry | correct | handwritten | Read: "It is a giant ionic lattice with strong electrostatic attraction between oppositely charged ions." | 2 / 2 | yes | — | 0 | AI (ollama) | 29.5s (read 59.2s) | PASS |
| Chemistry | partial | typed | It is a giant ionic lattice. | 1 / 2 | no | strong electrostatic attraction between oppositely charged ions | 1 | AI (ollama) | 47.8s | PASS |
| Chemistry | partial | handwritten | Read: "It is a giant ionic lattice." | 1 / 2 | no | strong electrostatic attraction between oppositely charged ions | 1 | AI (ollama) | 35.5s (read 93.5s) | PASS |
| Chemistry | wrong | typed | It is a simple covalent molecule with weak intermolecular forces. | 0 / 2 | no | giant ionic lattice; strong electrostatic attraction between oppositely charged ions | 2 | AI (ollama) | 22.5s | PASS |
| Chemistry | wrong | handwritten | Read: "It is a simple covalent molecule with weak intermolecular forces." | 0 / 2 | no | giant ionic lattice; strong electrostatic attraction between oppositely charged ions | 2 | AI (ollama) | 27.9s (read 67.9s) | PASS |
| Computer Science | correct | typed | It halves the search range each step, so it needs far fewer comparisons than checking each item. | 2 / 2 | yes | — | 0 | AI (ollama) | 38.1s | PASS |
| Computer Science | correct | handwritten | Read: "It halves the search range each step, so it needs far fewer comparisons than checking each item." | 2 / 2 | yes | — | 0 | AI (ollama) | 41.8s (read 72.0s) | PASS |
| Computer Science | partial | typed | It halves the search range each step. | 1 / 2 | no | far fewer comparisons than checking each item | 1 | AI (ollama) | 52.4s | PASS |
| Computer Science | partial | handwritten | Read: "It halves the search range each step." | 1 / 2 | no | far fewer comparisons than checking each item | 1 | AI (ollama) | 24.3s (read 65.1s) | PASS |
| Computer Science | wrong | typed | It checks every item from the start of the list until it finds the answer. | 0 / 2 | no | halves the search range each step; far fewer comparisons than checking each item | 2 | AI (ollama) | 22.2s | PASS |
| Computer Science | wrong | handwritten | Read: "It checks every item from the start of the list until it finds the answer." | 0 / 2 | no | halves the search range each step; far fewer comparisons than checking each item | 2 | AI (ollama) | 30.7s (read 66.6s) | PASS |

Notes:
- Typed and handwritten answers both went through the real lesson/service marking path. Handwriting was drawn as pen strokes, read by the configured AI vision model, then the read text was sent to the AI marker with the same mark scheme.
- A failed read is reported as a failed read (the app asks for a rewrite or typing); it is not silently marked.
- This is a small local model on the build machine. It is a real AI model, but it can still make marking mistakes; the UI says so on each AI mark.
- No audio was played during this check. The app mutes all web contents.
