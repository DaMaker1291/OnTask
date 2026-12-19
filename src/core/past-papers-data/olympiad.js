/*
 * Real olympiad competition questions for the end-of-lesson past paper step (Round 18).
 * IMO: 24 real IMO Shortlist problems (2023/2024 official PDFs; OnTask rubric rows are
 * our own, not the official mark scheme). IChO: 20 real UKChO 2024 Round 1 items with
 * the official RSC mark scheme. BBO: 32 official BBO sample paper questions with the
 * official UKBC answer key.
 */
'use strict';

module.exports = { questions: [
  {
    "id": "imo-sl-2024-n1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "N1",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Find all positive integers n with the following property: for all positive divisors d of n, we have that d + 1 | n or d + 1 is prime.\n\n[Real IMO 2024 Shortlist N1 problem (Ghana). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Verifies n = 1, 2, 4, 12 satisfy the condition",
        "any": [
          "1, 2, 4, 12",
          "1, 2, 4 and 12",
          "verify",
          "checks"
        ]
      },
      {
        "label": "Rules out any odd prime factor using a suitable divisor",
        "any": [
          "odd prime factor",
          "smallest odd prime",
          "n/p"
        ]
      },
      {
        "label": "Controls powers of 2 and concludes n ≤ 12",
        "any": [
          "power of 2",
          "powers of 2",
          "2^a",
          "n has the form"
        ]
      },
      {
        "label": "Checks the remaining divisors to finish the list",
        "any": [
          "remaining",
          "divisors",
          "only n = 12",
          "completes"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Verifies n = 1, 2, 4, 12 satisfy the condition (1, 2, 4, 12; 1, 2, 4 and 12; verify; checks). Rules out any odd prime factor using a suitable divisor (odd prime factor; smallest odd prime; n/p). Controls powers of 2 and concludes n ≤ 12 (power of 2; powers of 2; 2^a; n has the form). Checks the remaining divisors to finish the list (remaining; divisors; only n = 12; completes) n ∈ {1, 2, 4, 12}.",
    "why": "Official answer: n ∈ {1, 2, 4, 12}. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Start with the smallest odd prime factor p of n, and test the divisor d = n/p. What does d + 1 | n force?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n1",
      "p1",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-n4",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "N4",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Determine all positive integers a and b such that there exists a positive integer g such that gcd(a^n + b, b^n + a) = g for all sufficiently large n.\n\n[Real IMO 2024 Shortlist N4 problem (Indonesia). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Checks (a, b) = (1, 1) gives constant gcd 2",
        "any": [
          "(1, 1)",
          "a = b = 1",
          "g = 2"
        ]
      },
      {
        "label": "Uses a difference or congruence to bound the gcd as n varies",
        "any": [
          "a - b",
          "difference",
          "congruence",
          "prime divisor"
        ]
      },
      {
        "label": "Rules out unequal a and b",
        "any": [
          "unequal",
          "a = b",
          "cannot be constant",
          "contradiction"
        ]
      },
      {
        "label": "Rules out equal values a = b > 1",
        "any": [
          "a = b > 1",
          "common divisor",
          "a^n + a",
          "grows"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Checks (a, b) = (1, 1) gives constant gcd 2 ((1, 1); a = b = 1; g = 2). Uses a difference or congruence to bound the gcd as n varies (a - b; difference; congruence; prime divisor). Rules out unequal a and b (unequal; a = b; cannot be constant; contradiction). Rules out equal values a = b > 1 (a = b > 1; common divisor; a^n + a; grows) Only (a, b) = (1, 1), with g = 2.",
    "why": "Official answer: Only (a, b) = (1, 1), with g = 2. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Test what happens when n is a multiple of some exponent modulo a prime that divides a − b.",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n4",
      "p1",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-n1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "N1",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Determine all positive, composite integers n that satisfy the following property: if the positive divisors of n are 1 = d1 < d2 < ... < dk = n, then di divides d_{i+1} + d_{i+2} for every 1 ≤ i ≤ k − 2.\n\n[Real IMO 2023 Shortlist N1 problem (Colombia). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Shows every prime power p^r (r ≥ 2) works",
        "any": [
          "prime power",
          "p^r",
          "p^r works",
          "divisors are powers"
        ]
      },
      {
        "label": "Assumes n has at least two distinct prime factors",
        "any": [
          "two distinct prime",
          "at least two distinct",
          "distinct prime factors"
        ]
      },
      {
        "label": "Examines the last divisors to derive a divisibility contradiction",
        "any": [
          "last three",
          "largest proper divisor",
          "d_{k-1}",
          "contradiction"
        ]
      },
      {
        "label": "Concludes only prime powers are possible",
        "any": [
          "only prime powers",
          "prime powers are",
          "hence n = p^r"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Shows every prime power p^r (r ≥ 2) works (prime power; p^r; p^r works; divisors are powers). Assumes n has at least two distinct prime factors (two distinct prime; at least two distinct; distinct prime factors). Examines the last divisors to derive a divisibility contradiction (last three; largest proper divisor; d_{k-1}; contradiction). Concludes only prime powers are possible (only prime powers; prime powers are; hence n = p^r) All prime powers n = p^r with p prime and r ≥ 2.",
    "why": "Official answer: All prime powers n = p^r with p prime and r ≥ 2. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Write the divisors just below n as n/p, n/q where p < q are the smallest prime factors and see what the condition says.",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n1",
      "p1",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-n3",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "N3",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Determine all sequences a1, a2, ... of positive integers such that, for any pair of positive integers m ≤ n, the arithmetic and geometric means of a_m, a_{m+1}, ..., a_n are both integers.\n\n[Real IMO 2024 Shortlist N3 problem (Singapore). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Checks constant sequences satisfy both conditions",
        "any": [
          "constant",
          "a_n = c",
          "both means equal"
        ]
      },
      {
        "label": "Uses length-2 intervals to relate consecutive terms",
        "any": [
          "length 2",
          "m and m+1",
          "two terms",
          "consecutive"
        ]
      },
      {
        "label": "Uses integer geometric means to control prime exponents",
        "any": [
          "prime exponent",
          "perfect square",
          "geometric mean",
          "same parity"
        ]
      },
      {
        "label": "Forces a_m = a_{m+1} for all m and concludes",
        "any": [
          "a_m = a_{m+1}",
          "all terms equal",
          "constant sequence"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Checks constant sequences satisfy both conditions (constant; a_n = c; both means equal). Uses length-2 intervals to relate consecutive terms (length 2; m and m+1; two terms; consecutive). Uses integer geometric means to control prime exponents (prime exponent; perfect square; geometric mean; same parity). Forces a_m = a_{m+1} for all m and concludes (a_m = a_{m+1}; all terms equal; constant sequence) Only constant sequences a_n = c for one fixed positive integer c.",
    "why": "Official answer: Only constant sequences a_n = c for one fixed positive integer c. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Look at a_m and a_{m+1}: their product is a perfect square. What does that say about their prime exponents?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n3",
      "p1",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-n2",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "N2",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Determine all finite, nonempty sets S of positive integers such that for every a, b ∈ S there exists c ∈ S with a | b + 2c.\n\n[Real IMO 2024 Shortlist N2 problem (Netherlands). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Verifies the two families {t} and {t, 3t}",
        "any": [
          "{t}",
          "{t, 3t}",
          "both families",
          "families work"
        ]
      },
      {
        "label": "Scales by the gcd and takes the smallest element",
        "any": [
          "gcd",
          "smallest element",
          "divide by"
        ]
      },
      {
        "label": "Restricts a second element to a multiple of 3 times the smallest",
        "any": [
          "multiple of 3",
          "3t",
          "modulo 3"
        ]
      },
      {
        "label": "Shows no third element is possible",
        "any": [
          "third element",
          "at most two",
          "no other element"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Verifies the two families {t} and {t, 3t} ({t}; {t, 3t}; both families; families work). Scales by the gcd and takes the smallest element (gcd; smallest element; divide by). Restricts a second element to a multiple of 3 times the smallest (multiple of 3; 3t; modulo 3). Shows no third element is possible (third element; at most two; no other element) S = {t} or S = {t, 3t} for some positive integer t.",
    "why": "Official answer: S = {t} or S = {t, 3t} for some positive integer t. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Take a = b = the smallest element t. Which c makes t | t + 2c?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n2",
      "p2",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-a2",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "A2",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let n be a positive integer. Find the minimum possible value of S = 2^0 x_0^2 + 2^1 x_1^2 + ... + 2^n x_n^2, where x0, x1, ..., xn are nonnegative integers such that x0 + x1 + ... + xn = n.\n\n[Real IMO 2024 Shortlist A2 problem (China). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the answer n(n + 1)/2",
        "any": [
          "n(n + 1)/2",
          "n(n+1)/2"
        ]
      },
      {
        "label": "Sets up the recursion g(n) = min (x_0^2 + 2g(n − x_0))",
        "any": [
          "g(n)",
          "g(n - x_0)",
          "recursion",
          "min"
        ]
      },
      {
        "label": "Uses induction with transformation x^2 + 2g(n−x)",
        "any": [
          "induction",
          "induction hypothesis",
          "2g(n - x_0)"
        ]
      },
      {
        "label": "Completes the square / bounds by consecutive integers and checks equality",
        "any": [
          "consecutive",
          "(2x_0 - n)",
          "n(n + 1)/2",
          "nonnegative"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the answer n(n + 1)/2 (n(n + 1)/2; n(n+1)/2). Sets up the recursion g(n) = min (x_0^2 + 2g(n − x_0)) (g(n); g(n - x_0); recursion; min). Uses induction with transformation x^2 + 2g(n−x) (induction; induction hypothesis; 2g(n - x_0)). Completes the square / bounds by consecutive integers and checks equality (consecutive; (2x_0 - n); n(n + 1)/2; nonnegative) n(n + 1)/2.",
    "why": "Official answer: n(n + 1)/2. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Let g(n) be the minimum and choose x_0. The rest of the sum is 2 times the same problem with total n - x_0. Write down g(n) = min(x_0^2 + 2g(n - x_0)) and try induction.",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a2",
      "p2",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-n2",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "N2",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Determine all pairs (a, p) of positive integers with p prime such that p^a + a^4 is a perfect square.\n\n[Real IMO 2023 Shortlist N2 problem (Bangladesh). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Factors as (b - a^2)(b + a^2) = p^a",
        "any": [
          "(b - a^2)(b + a^2)",
          "b^2 - a^4",
          "difference of squares"
        ]
      },
      {
        "label": "Uses that both factors are powers of p",
        "any": [
          "powers of p",
          "p^u",
          "p^v"
        ]
      },
      {
        "label": "Obtains 2a^2 = p^u(p^{v-u} - 1) and bounds u",
        "any": [
          "2a^2",
          "p^{v-u}",
          "u is small",
          "v - u"
        ]
      },
      {
        "label": "Checks the cases and lists the four pairs",
        "any": [
          "(1, 3)",
          "(2, 3)",
          "(6, 3)",
          "(9, 3)"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Factors as (b - a^2)(b + a^2) = p^a ((b - a^2)(b + a^2); b^2 - a^4; difference of squares). Uses that both factors are powers of p (powers of p; p^u; p^v). Obtains 2a^2 = p^u(p^{v-u} - 1) and bounds u (2a^2; p^{v-u}; u is small; v - u). Checks the cases and lists the four pairs ((1, 3); (2, 3); (6, 3); (9, 3)) (a, p) = (1, 3), (2, 3), (6, 3), (9, 3).",
    "why": "Official answer: (a, p) = (1, 3), (2, 3), (6, 3), (9, 3). The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "If p^u and p^v are the two factors, their difference is 2a^2. Which prime can divide 2a^2?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n2",
      "p2",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-c1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "C1",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let n be a positive integer. A class of n students run n races, in each of which they are ranked with no draws. A student is eligible for a rating (a, b) for positive integers a and b if they come in the top b places in at least a of the races. Their final score is the maximum possible value of a − b across all ratings for which they are eligible. Find the maximum possible sum of all the scores of the n students.\n\n[Real IMO 2024 Shortlist C1 problem (Australia). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Gives the answer n(n − 1)/2",
        "any": [
          "n(n - 1)/2",
          "n(n-1)/2",
          "n(n − 1)/2"
        ]
      },
      {
        "label": "Constructs the same finishing order in every race",
        "any": [
          "same order",
          "same finishing order",
          "finishing order in every race"
        ]
      },
      {
        "label": "Proves the upper bound by double counting or averaging top-b places",
        "any": [
          "double count",
          "top-b",
          "top b",
          "average"
        ]
      },
      {
        "label": "Concludes the construction matches the upper bound",
        "any": [
          "matches",
          "attains",
          "equality"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Gives the answer n(n − 1)/2 (n(n - 1)/2; n(n-1)/2; n(n − 1)/2). Constructs the same finishing order in every race (same order; same finishing order; finishing order in every race). Proves the upper bound by double counting or averaging top-b places (double count; top-b; top b; average). Concludes the construction matches the upper bound (matches; attains; equality) n(n − 1)/2.",
    "why": "Official answer: n(n − 1)/2. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Fix b. In one race, how many top-b finishes are there in total? Now sum over all races and students.",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c1",
      "p2",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-a4",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "A4",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let Z>0 be the set of positive integers. Determine all subsets S of {2^0, 2^1, 2^2, ...} for which there exists a function f : Z>0 → Z>0 such that S = {f(a + b) − f(a) − f(b) | a, b ∈ Z>0}.\n\n[Real IMO 2024 Shortlist A4 problem (Thailand). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States that exactly the subsets of size 1 or 2 work",
        "any": [
          "size 1 or 2",
          "size 1 or two",
          "one or two elements"
        ]
      },
      {
        "label": "Constructs f for a one-element set",
        "any": [
          "f(n) = n + c",
          "constant",
          "single value"
        ]
      },
      {
        "label": "Constructs f for a two-element set",
        "any": [
          "two-element",
          "two elements",
          "f(n) = 2^n",
          "sum of two exponentials"
        ]
      },
      {
        "label": "Proves no set of size 3 or more is possible",
        "any": [
          "at most two",
          "no three",
          "size 3",
          "parity"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States that exactly the subsets of size 1 or 2 work (size 1 or 2; size 1 or two; one or two elements). Constructs f for a one-element set (f(n) = n + c; constant; single value). Constructs f for a two-element set (two-element; two elements; f(n) = 2^n; sum of two exponentials). Proves no set of size 3 or more is possible (at most two; no three; size 3; parity) S can be any subset of size 1 or 2.",
    "why": "Official answer: S can be any subset of size 1 or 2. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Check parity: f(a+b) and f(a)+f(b) have the same parity if the difference is divisible by 2. What if two differences are odd?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a4",
      "p3",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-c3",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "C3",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Let n be a positive integer. Arrange 1 + 2 + ... + n circles in a triangle with n rows, so row i contains exactly i circles. A ninja-path is a sequence of circles obtained by repeatedly going from a circle to one of the two circles directly below it. Find, in terms of n, the largest value k such that if one circle from every row is coloured red, we can always find a ninja-path containing at least k red circles.\n\n[Real IMO 2023 Shortlist C3 problem (Netherlands). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the answer 1 + floor(log2 n)",
        "any": [
          "1 + floor(log2 n)",
          "1+floor(log2 n)",
          "⌊log2 n⌋"
        ]
      },
      {
        "label": "Models the problem as choosing a position in each row",
        "any": [
          "position",
          "p_i",
          "each row"
        ]
      },
      {
        "label": "Proves the lower bound by a block or weight argument",
        "any": [
          "power of 2",
          "block",
          "weight",
          "halves"
        ]
      },
      {
        "label": "Gives a construction showing the bound is sharp",
        "any": [
          "construction",
          "sharp",
          "equality",
          "upper bound"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the answer 1 + floor(log2 n) (1 + floor(log2 n); 1+floor(log2 n); ⌊log2 n⌋). Models the problem as choosing a position in each row (position; p_i; each row). Proves the lower bound by a block or weight argument (power of 2; block; weight; halves). Gives a construction showing the bound is sharp (construction; sharp; equality; upper bound) k = 1 + ⌊log2 n⌋.",
    "why": "Official answer: k = 1 + ⌊log2 n⌋. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Try n = 3: can you always find 2 red circles on one path? What happens at n = 4?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c3",
      "p3",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-c1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "C1",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Let m and n be positive integers greater than 1. In each unit square of an m × n grid lies a coin with its tail-side up. A move selects a 2 × 2 square, flips the coins in the top-left and bottom-right unit squares, and flips the coin in either the top-right or bottom-left unit square. Determine all pairs (m, n) for which it is possible that every coin shows head-side up after a finite number of moves.\n\n[Real IMO 2023 Shortlist C1 problem (Thailand). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the condition 3 | mn",
        "any": [
          "3 | mn",
          "3 divides mn",
          "divisible by 3"
        ]
      },
      {
        "label": "Finds a colouring or weight invariant involving 3",
        "any": [
          "3-colour",
          "three colours",
          "modulo 3",
          "invariant"
        ]
      },
      {
        "label": "Proves impossibility when 3 does not divide mn",
        "any": [
          "not divisible by 3",
          "impossibility",
          "cannot",
          "obstruction"
        ]
      },
      {
        "label": "Gives a constructive sequence of moves when 3 | mn",
        "any": [
          "construction",
          "sequence of moves",
          "moves to flip",
          "achieve"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the condition 3 | mn (3 | mn; 3 divides mn; divisible by 3). Finds a colouring or weight invariant involving 3 (3-colour; three colours; modulo 3; invariant). Proves impossibility when 3 does not divide mn (not divisible by 3; impossibility; cannot; obstruction). Gives a constructive sequence of moves when 3 | mn (construction; sequence of moves; moves to flip; achieve) All pairs (m, n) with 3 | mn.",
    "why": "Official answer: All pairs (m, n) with 3 | mn. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Each move flips 3 coins. Find a 3-colouring where every move flips one cell of each colour; what does that say about the final all-heads board?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c1",
      "p3",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-a1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "A1",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Professor Oak is feeding his 100 Pokémon. Each Pokémon has a bowl whose capacity is a positive real number of kilograms. These capacities are known to Professor Oak, and the total capacity of all the bowls is 100 kilograms. Professor Oak distributes 100 kilograms of food so that each Pokémon receives a non-negative integer number of kilograms of food. The dissatisfaction level of a Pokémon who received N kilograms and whose bowl has capacity C is |N − C|. Find the smallest real number D such that, regardless of the capacities, Professor Oak can distribute the food so that the total dissatisfaction is at most D.\n\n[Real IMO 2023 Shortlist A1 problem (Ukraine). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States D = 50",
        "any": [
          "d = 50",
          "answer is 50"
        ]
      },
      {
        "label": "Gives the lower-bound example: 99 bowls of 0.5 and one of 50.5",
        "any": [
          "99 bowls",
          "0.5",
          "50.5"
        ]
      },
      {
        "label": "Uses floors and fractional parts to give an allocation",
        "any": [
          "floor",
          "fractional part",
          "f_i"
        ]
      },
      {
        "label": "Proves total dissatisfaction ≤ 50",
        "any": [
          "at most 50",
          "≤ 50",
          "upper bound"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States D = 50 (d = 50; answer is 50). Gives the lower-bound example: 99 bowls of 0.5 and one of 50.5 (99 bowls; 0.5; 50.5). Uses floors and fractional parts to give an allocation (floor; fractional part; f_i). Proves total dissatisfaction ≤ 50 (at most 50; ≤ 50; upper bound) D = 50.",
    "why": "Official answer: D = 50. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "For the lower bound, how much dissatisfaction does a 0.5-capacity bowl force if it must receive an integer number of kilograms?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a1",
      "p3",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-c3",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "C3",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let n be a positive integer. There are 2n knights sitting at a round table, consisting of n pairs of partners, each pair of which wishes to shake hands. A pair can shake hands only when next to each other. Every minute, one pair of adjacent knights swaps places. Find the minimum number of exchanges of adjacent knights such that, regardless of the initial arrangement, every knight can meet her partner and shake hands at some time.\n\n[Real IMO 2024 Shortlist C3 problem (Belarus). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the answer n(n − 1)/2",
        "any": [
          "n(n - 1)/2",
          "n(n-1)/2",
          "n(n − 1)/2"
        ]
      },
      {
        "label": "Represents pairs by chords across the table",
        "any": [
          "chord",
          "chains",
          "crossing"
        ]
      },
      {
        "label": "Gives the opposite-pairs lower bound: n(n−1)/2 crossings",
        "any": [
          "opposite",
          "pairwise cross",
          "crossings"
        ]
      },
      {
        "label": "Gives an upper-bound strategy with at most n(n−1)/2 swaps",
        "any": [
          "at most",
          "induction",
          "strategy",
          "uncross"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the answer n(n − 1)/2 (n(n - 1)/2; n(n-1)/2; n(n − 1)/2). Represents pairs by chords across the table (chord; chains; crossing). Gives the opposite-pairs lower bound: n(n−1)/2 crossings (opposite; pairwise cross; crossings). Gives an upper-bound strategy with at most n(n−1)/2 swaps (at most; induction; strategy; uncross) n(n − 1)/2 exchanges.",
    "why": "Official answer: n(n − 1)/2 exchanges. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "If two partner chords cross, can both pairs be sitting next to each other? What does one adjacent swap do to the number of crossings?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c3",
      "p4",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-a6",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "A6",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Let k ≥ 2 be an integer. Determine all sequences of positive integers a1, a2, ... for which there exists a monic polynomial P of degree k with non-negative integer coefficients such that P(a_n) = a_{n+1} a_{n+2} ... a_{n+k} for every integer n ≥ 1.\n\n[Real IMO 2023 Shortlist A6 problem (Malaysia). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the arithmetic-progression family and P(x) = ∏(x + id)",
        "any": [
          "arithmetic progression",
          "x + d",
          "common difference"
        ]
      },
      {
        "label": "Checks that these sequences and polynomials work",
        "any": [
          "substitute",
          "works",
          "p(a_n)"
        ]
      },
      {
        "label": "Compares growth of P(a_n) with a_{n+1}...a_{n+k}",
        "any": [
          "growth",
          "asymptotic",
          "degree",
          "leading coefficient"
        ]
      },
      {
        "label": "Forces all consecutive differences to be equal",
        "any": [
          "differences are equal",
          "d_n = d",
          "constant difference"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the arithmetic-progression family and P(x) = ∏(x + id) (arithmetic progression; x + d; common difference). Checks that these sequences and polynomials work (substitute; works; p(a_n)). Compares growth of P(a_n) with a_{n+1}...a_{n+k} (growth; asymptotic; degree; leading coefficient). Forces all consecutive differences to be equal (differences are equal; d_n = d; constant difference) The sequence must be an arithmetic progression of positive integers with common difference d ≥ 0, and P(x) = (x + d)(x + 2d)...(x + kd).",
    "why": "Official answer: The sequence must be an arithmetic progression of positive integers with common difference d ≥ 0, and P(x) = (x + d)(x + 2d)...(x + kd). The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Compute the leading term: P(a_n) is about a_n^k, while a_{n+1}...a_{n+k} is about the product of the next k terms. What must the ratios a_{n+i}/a_n look like?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a6",
      "p4",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-g1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "G1",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Let ABCDE be a convex pentagon such that ∠ABC = ∠AED = 90°. Suppose that the midpoint of CD is the circumcentre of triangle ABE. Let O be the circumcentre of triangle ACD. Prove that line AO passes through the midpoint of segment BE.\n\n[Real IMO 2023 Shortlist G1 problem (Slovakia). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Introduces X = BC ∩ ED, M midpoint of CD, and notes AX is a diameter",
        "any": [
          "x = bc",
          "x = bc ∩ ed",
          "diameter ax",
          "ax is a diameter"
        ]
      },
      {
        "label": "Shows M is the midpoint of AX and ACXD is a parallelogram",
        "any": [
          "midpoint of ax",
          "acxd",
          "parallelogram"
        ]
      },
      {
        "label": "Reduces AO bisecting BE to equal areas [OAB] = [OAE]",
        "any": [
          "[oab] = [oae]",
          "areas",
          "bisects be"
        ]
      },
      {
        "label": "Uses midpoints of AC and AD and right angles to prove the area equality",
        "any": [
          "midpoint of ac",
          "midpoint of ad",
          "c1",
          "d1",
          "od1",
          "right angle"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Introduces X = BC ∩ ED, M midpoint of CD, and notes AX is a diameter (x = bc; x = bc ∩ ed; diameter ax; ax is a diameter). Shows M is the midpoint of AX and ACXD is a parallelogram (midpoint of ax; acxd; parallelogram). Reduces AO bisecting BE to equal areas [OAB] = [OAE] ([oab] = [oae]; areas; bisects be). Uses midpoints of AC and AD and right angles to prove the area equality (midpoint of ac; midpoint of ad; c1; d1; od1; right angle) Proof: show AO bisects BE using equal areas (or a coordinate/vector proof).",
    "why": "Official answer: Proof: show AO bisects BE using equal areas (or a coordinate/vector proof). The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Draw X = BC ∩ ED. Which circle has diameter AX, and why is M its centre?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "g1",
      "p4",
      "geometry"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-a5",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "A5",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Find all periodic sequences a1, a2, ... of real numbers such that for all n ≥ 1, a_{n+2} + a_n^2 = a_n + a_{n+1}^2 and |a_{n+1} − a_n| ≤ 1.\n\n[Real IMO 2024 Shortlist A5 problem (Kosovo). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Factors the recurrence using consecutive sums",
        "any": [
          "a_{n+2} + a_{n+1}",
          "a_{n+1} + a_n",
          "factor"
        ]
      },
      {
        "label": "Handles the case some consecutive sum is zero: alternating c, −c",
        "any": [
          "alternating",
          "c, -c",
          "consecutive sum is zero"
        ]
      },
      {
        "label": "Handles the nonzero-sum case by multiplying over a period",
        "any": [
          "period",
          "multiply",
          "product"
        ]
      },
      {
        "label": "Uses AM-GM with |a_{n+1} − a_n| ≤ 1 to force constant sequence",
        "any": [
          "am-gm",
          "arithmetic mean",
          "constant",
          "differences"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Factors the recurrence using consecutive sums (a_{n+2} + a_{n+1}; a_{n+1} + a_n; factor). Handles the case some consecutive sum is zero: alternating c, −c (alternating; c, -c; consecutive sum is zero). Handles the nonzero-sum case by multiplying over a period (period; multiply; product). Uses AM-GM with |a_{n+1} − a_n| ≤ 1 to force constant sequence (am-gm; arithmetic mean; constant; differences) Alternating sequences c, −c, c, −c, ... with c ∈ [−1/2, 1/2], and constant sequences d, d, d, ... for any real d.",
    "why": "Official answer: Alternating sequences c, −c, c, −c, ... with c ∈ [−1/2, 1/2], and constant sequences d, d, d, ... for any real d. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "If a_{n+1} + a_n = 0, what does the recurrence say about a_{n+2} + a_{n+1}?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a5",
      "p4",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-c2",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "C2",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let n be a positive integer. The integers 1, 2, ..., n^2 are written in the n × n board, one per cell. For each divisor d of n, the d-division splits the board into (n/d)^2 non-overlapping d × d sub-boards. We call n cool if the numbers can be placed so that, for each divisor d with 1 < d < n, the sum in every d × d sub-board is not a multiple of d. Determine all even cool numbers.\n\n[Real IMO 2024 Shortlist C2 problem (Türkiye). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the even cool numbers are n = 2^k",
        "any": [
          "2^k",
          "power of 2",
          "powers of 2"
        ]
      },
      {
        "label": "Gives the recursive construction for n = 2^k",
        "any": [
          "four sub-boards",
          "induction",
          "add",
          "construction"
        ]
      },
      {
        "label": "Verifies the sub-board sums for all divisors d",
        "any": [
          "modulo d",
          "sum",
          "divisor"
        ]
      },
      {
        "label": "Rules out even n with an odd prime factor",
        "any": [
          "odd prime factor",
          "odd prime p",
          "p-division",
          "not a power of 2"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the even cool numbers are n = 2^k (2^k; power of 2; powers of 2). Gives the recursive construction for n = 2^k (four sub-boards; induction; add; construction). Verifies the sub-board sums for all divisors d (modulo d; sum; divisor). Rules out even n with an odd prime factor (odd prime factor; odd prime p; p-division; not a power of 2) The even cool numbers are exactly n = 2^k with k a positive integer.",
    "why": "Official answer: The even cool numbers are exactly n = 2^k with k a positive integer. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "For a p × p sub-board, what is the sum of entries modulo p if the board uses each residue equally often?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c2",
      "p5",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-c2",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "C2",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Determine the maximal length L of a sequence a1, ..., aL of positive integers such that every term is at most 2^2023, and there is no consecutive subsequence a_i, ..., a_j (with a choice of signs s_k ∈ {1, −1}) for which s_i a_i + s_{i+1} a_{i+1} + ... + s_j a_j = 0.\n\n[Real IMO 2023 Shortlist C2 problem (Czech Republic). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States L = 2^2024 − 1",
        "any": [
          "2^2024 - 1",
          "2^2024 − 1",
          "22024 - 1"
        ]
      },
      {
        "label": "Gives a construction reaching L = 2^2024 − 1",
        "any": [
          "construction",
          "example sequence",
          "powers of 2"
        ]
      },
      {
        "label": "Uses a 2-adic or parity argument for the upper bound",
        "any": [
          "2-adic",
          "valuation",
          "parity",
          "odd"
        ]
      },
      {
        "label": "Applies pigeonhole/interval sums to show L + 1 terms force a signed zero-sum",
        "any": [
          "pigeonhole",
          "partial sums",
          "l + 1",
          "signed sum"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States L = 2^2024 − 1 (2^2024 - 1; 2^2024 − 1; 22024 - 1). Gives a construction reaching L = 2^2024 − 1 (construction; example sequence; powers of 2). Uses a 2-adic or parity argument for the upper bound (2-adic; valuation; parity; odd). Applies pigeonhole/interval sums to show L + 1 terms force a signed zero-sum (pigeonhole; partial sums; l + 1; signed sum) L = 2^2024 − 1.",
    "why": "Official answer: L = 2^2024 − 1. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Try the bound 2^1 = 2: what is the longest sequence with terms 1 or 2 and no signed consecutive zero?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c2",
      "p5",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-g1",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "G1",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let ABCD be a cyclic quadrilateral such that AC < BD < AD and ∠DBA < 90°. Point E lies on the line through D parallel to AB such that E and C lie on opposite sides of line AD, and AC = DE. Point F lies on the line through A parallel to CD such that F and C lie on opposite sides of line AD, and BD = AF. Prove that the perpendicular bisectors of segments BC and EF intersect on the circumcircle of ABCD.\n\n[Real IMO 2024 Shortlist G1 problem (Ukraine). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Defines T as the midpoint of arc BAC and notes it lies on the perpendicular bisector of BC",
        "any": [
          "midpoint of arc",
          "arc bac",
          "perpendicular bisector of bc"
        ]
      },
      {
        "label": "Defines K, L and proves EF ∥ AD",
        "any": [
          "k",
          "l",
          "ef parallel",
          "ef ∥ ad",
          "equidistant"
        ]
      },
      {
        "label": "Shows KADE and FADL are parallelograms and KE = FL",
        "any": [
          "parallelogram",
          "ka = de",
          "dl = af",
          "ke = fl"
        ]
      },
      {
        "label": "Proves T is the centre of circle BKLC and concludes T is on the perpendicular bisector of EF",
        "any": [
          "bklc",
          "centre of circle",
          "cyclic",
          "perpendicular bisector of ef"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Defines T as the midpoint of arc BAC and notes it lies on the perpendicular bisector of BC (midpoint of arc; arc bac; perpendicular bisector of bc). Defines K, L and proves EF ∥ AD (k; l; ef parallel; ef ∥ ad; equidistant). Shows KADE and FADL are parallelograms and KE = FL (parallelogram; ka = de; dl = af; ke = fl). Proves T is the centre of circle BKLC and concludes T is on the perpendicular bisector of EF (bklc; centre of circle; cyclic; perpendicular bisector of ef) Proof: let T be the midpoint of arc BAC; show T lies on both perpendicular bisectors using a cyclic quadrilateral BKLC.",
    "why": "Official answer: Proof: let T be the midpoint of arc BAC; show T lies on both perpendicular bisectors using a cyclic quadrilateral BKLC. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Why is EF parallel to AD? Compare the distances from E and F to line AD using the sine rule in the cyclic quadrilateral.",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "g1",
      "p5",
      "geometry"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-n4",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "N4",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Let a1, ..., an, b1, ..., bn be 2n positive integers such that the n + 1 products a1a2...an, b1a2...an, b1b2a3...an, ..., b1b2...bn form a strictly increasing arithmetic progression in that order. Determine the smallest positive integer that could be the common difference of such an arithmetic progression.\n\n[Real IMO 2023 Shortlist N4 problem (Canada). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the minimum common difference is n!",
        "any": [
          "n!",
          "n factorial"
        ]
      },
      {
        "label": "Uses P_i = P_0 + i d and the ratios b_i/a_i",
        "any": [
          "p_i",
          "p_0 + i d",
          "b_i/a_i",
          "ratio"
        ]
      },
      {
        "label": "Proves n! divides d via divisibility conditions",
        "any": [
          "divides d",
          "divisible by d",
          "n! divides"
        ]
      },
      {
        "label": "Gives an explicit construction with d = n!",
        "any": [
          "construction",
          "choose",
          "p_0",
          "achieves"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the minimum common difference is n! (n!; n factorial). Uses P_i = P_0 + i d and the ratios b_i/a_i (p_i; p_0 + i d; b_i/a_i; ratio). Proves n! divides d via divisibility conditions (divides d; divisible by d; n! divides). Gives an explicit construction with d = n! (construction; choose; p_0; achieves) n!.",
    "why": "Official answer: n!. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "From a_i P_i = b_i P_{i-1} and P_i = P_{i-1} + d, what does a_i divide?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n4",
      "p5",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-a7",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "A7",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let Q be the set of rational numbers. Let f : Q → Q be a function such that for all x, y ∈ Q, f(x + f(y)) = f(x) + y or f(f(x) + y) = x + f(y). Determine the maximum possible number of elements of {f(x) + f(−x) | x ∈ Q}.\n\n[Real IMO 2024 Shortlist A7 problem (Japan). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the maximum is 2",
        "any": [
          "maximum is 2",
          "answer: 2",
          "is 2"
        ]
      },
      {
        "label": "Constructs an example attaining two values",
        "any": [
          "example",
          "f(x) =",
          "attains",
          "construction"
        ]
      },
      {
        "label": "Uses the symmetry between the two alternatives for x, y and −x, −y",
        "any": [
          "symmetry",
          "two alternatives",
          "negate",
          "x and -x"
        ]
      },
      {
        "label": "Proves three values are impossible",
        "any": [
          "at most two",
          "three values",
          "impossible",
          "contradiction"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the maximum is 2 (maximum is 2; answer: 2; is 2). Constructs an example attaining two values (example; f(x) =; attains; construction). Uses the symmetry between the two alternatives for x, y and −x, −y (symmetry; two alternatives; negate; x and -x). Proves three values are impossible (at most two; three values; impossible; contradiction) 2.",
    "why": "Official answer: 2. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Write the given condition for (x, y) and for (−x, −y). What do the two alternatives imply about f(x) + f(−x)?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a7",
      "p6",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-c5",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "C5",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let N be a positive integer. Geoff and Ceri play a game starting with the numbers 1, 2, ..., N on a board. They take turns, starting with Geoff. A move chooses k ≥ 0 and a number n on the board, then erases every number s on the board with 2^k | n − s. The player who erases the last number loses. Determine all N for which Geoff can ensure that he wins, no matter how Ceri plays.\n\n[Real IMO 2024 Shortlist C5 problem (Indonesia). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the winning N classification",
        "any": [
          "2^n",
          "n odd",
          "n even",
          "t > 1 odd",
          "t2^n"
        ]
      },
      {
        "label": "Uses the recursive decomposition J(S, T) of odd/even positions",
        "any": [
          "j(s",
          "odd",
          "even",
          "decomposition"
        ]
      },
      {
        "label": "Analyses the losing condition (last move loses) correctly",
        "any": [
          "last move loses",
          "misère",
          "losing",
          "wins"
        ]
      },
      {
        "label": "Proves the classification by induction on N / binary length",
        "any": [
          "induction",
          "recursion",
          "binary",
          "pattern"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the winning N classification (2^n; n odd; n even; t > 1 odd; t2^n). Uses the recursive decomposition J(S, T) of odd/even positions (j(s; odd; even; decomposition). Analyses the losing condition (last move loses) correctly (last move loses; misère; losing; wins). Proves the classification by induction on N / binary length (induction; recursion; binary; pattern) Geoff wins when N = 2^n for n odd, or N = t·2^n for n even and t > 1 odd.",
    "why": "Official answer: Geoff wins when N = 2^n for n odd, or N = t·2^n for n even and t > 1 odd. The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Start with N = 1, 2, 3, 4: who is forced to take the last number? Then write a move on odd and even numbers separately.",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "c5",
      "p6",
      "combinatorics"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2023-a4",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2023 Shortlist",
    "paperCode": "IMO 2023 SL",
    "session": "2023 Shortlist",
    "year": 2023,
    "questionRef": "A4",
    "paperTitle": "IMO 2023 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2023SL.pdf",
    "prompt": "Let R>0 be the set of positive real numbers. Determine all functions f : R>0 → R>0 such that x(f(x) + f(y)) ≥ (f(f(x)) + y) f(y) for every x, y > 0.\n\n[Real IMO 2023 Shortlist A4 problem (Belgium). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Substitutes y = x to get f(f(x)) ≤ x",
        "any": [
          "f(f(x)) ≤ x",
          "f^2(x)",
          "y = x"
        ]
      },
      {
        "label": "Uses x = f(y) to compare iterates / show f is non-increasing or f^2 = id",
        "any": [
          "x = f(y)",
          "iterates",
          "f^2",
          "f(f(f"
        ]
      },
      {
        "label": "Forces f(f(x)) = x for all x",
        "any": [
          "f(f(x)) = x",
          "f^2(x) = x",
          "involution"
        ]
      },
      {
        "label": "Concludes x f(x) is constant, so f(x) = c/x, and checks it",
        "any": [
          "x f(x)",
          "c/x",
          "constant",
          "c > 0"
        ]
      }
    ],
    "minPoints": 4,
    "model": "Substitutes y = x to get f(f(x)) ≤ x (f(f(x)) ≤ x; f^2(x); y = x). Uses x = f(y) to compare iterates / show f is non-increasing or f^2 = id (x = f(y); iterates; f^2; f(f(f). Forces f(f(x)) = x for all x (f(f(x)) = x; f^2(x) = x; involution). Concludes x f(x) is constant, so f(x) = c/x, and checks it (x f(x); c/x; constant; c > 0) All functions f(x) = c/x for c > 0.",
    "why": "Official answer: All functions f(x) = c/x for c > 0. The official 2023 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Put y = x into the inequality. What does it say about f(f(x))?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "a4",
      "p6",
      "algebra"
    ],
    "lessonIds": []
  },
  {
    "id": "imo-sl-2024-n7",
    "subject": "imo-olympiad",
    "board": "IMO",
    "code": "2024 Shortlist",
    "paperCode": "IMO 2024 SL",
    "session": "2024 Shortlist",
    "year": 2024,
    "questionRef": "N7",
    "paperTitle": "IMO 2024 Shortlist (official PDF with official solution)",
    "url": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "markSchemeUrl": "https://www.imo-official.org/problems/IMO2024SL.pdf",
    "prompt": "Let Z>0 be the positive integers. Let f : Z>0 → Z>0 satisfy the following property: for m, n ∈ Z>0, the equation f(mn)^2 = f(m^2) f(f(n)) f(m f(n)) holds if and only if m and n are coprime. For each positive integer n, determine all the possible values of f(n).\n\n[Real IMO 2024 Shortlist N7 problem (Japan). The official PDF includes the official solution; OnTask rubric rows and worked outline are OnTask's own, not the official mark scheme.]",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "States the answer: f(n) has the same prime factors as n (same radical)",
        "any": [
          "same set of prime factors",
          "same prime factors",
          "radical",
          "rad(n)"
        ]
      },
      {
        "label": "Uses m = 1 (coprime) to derive a relation for f(f(n))",
        "any": [
          "m = 1",
          "f(f(n))",
          "coprime"
        ]
      },
      {
        "label": "Uses non-coprime pairs and the \"if and only if\" direction",
        "any": [
          "not coprime",
          "non-coprime",
          "if and only if",
          "m = n"
        ]
      },
      {
        "label": "Proves both directions: any value with the same prime factors is possible",
        "any": [
          "conversely",
          "construction",
          "any positive integer",
          "same prime factors works"
        ]
      }
    ],
    "minPoints": 4,
    "model": "States the answer: f(n) has the same prime factors as n (same radical) (same set of prime factors; same prime factors; radical; rad(n)). Uses m = 1 (coprime) to derive a relation for f(f(n)) (m = 1; f(f(n)); coprime). Uses non-coprime pairs and the \"if and only if\" direction (not coprime; non-coprime; if and only if; m = n). Proves both directions: any value with the same prime factors is possible (conversely; construction; any positive integer; same prime factors works) All positive integers with the same set of prime factors as n (same radical).",
    "why": "Official answer: All positive integers with the same set of prime factors as n (same radical). The official 2024 Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.",
    "reteach": "Put m = 1. Since gcd(1, n) = 1, the equation must hold. What does it tell you about f(f(n))?",
    "topics": [
      "imo",
      "olympiad",
      "shortlist",
      "n7",
      "p6",
      "number theory"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-bronze-1",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q1(a)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q1(a) [official RSC mark scheme]: Which of the following represents the electronic configuration of a silver atom?\n\nA [Ar]4d10\nB [Ar]4d10 5s1\nC [Kr]4d10\nD [Kr]4d10 5s1",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Correct option: [Kr]4d10 5s1",
        "any": [
          "[kr]4d10 5s1",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D [Kr]4d10 5s1",
    "why": "Official mark scheme: [Kr]4d¹⁰5s¹. Silver has 47 electrons: krypton core (36) + 10 in 4d + 1 in 5s.",
    "reteach": "Start from the nearest noble gas below silver, krypton (Z = 36), then add 11 electrons: 4d¹⁰5s¹.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 atomic structure electronic configuration fcc unit cell density bronze",
      "UKChO Round 1: bronze, electronic configuration and unit cells"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-bronze-2",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q1(b)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q1(b) [official RSC mark scheme]: Which of the following represents the electronic configuration of a Cu²⁺ ion?\n\nA 1s2 2s2 2p6 3s2 3p6 3d10 4s1\nB 1s2 2s2 2p6 3s2 3p6 3d10\nC 1s2 2s2 2p6 3s2 3p6 3d9\nD 1s2 2s2 2p6 3s2 3p6 4s2 3d9",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Correct option: 1s2 2s2 2p6 3s2 3p6 3d9",
        "any": [
          "1s2 2s2 2p6 3s2 3p6 3d9",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C 1s2 2s2 2p6 3s2 3p6 3d9",
    "why": "Official mark scheme: 1s²2s²2p⁶3s²3p⁶3d⁹ (that is [Ar]3d⁹). Cu is [Ar]4d¹⁰5s¹; removing two electrons leaves 3d⁹.",
    "reteach": "Remove two electrons from Cu: first the single 4s electron, then one 3d electron.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 atomic structure electronic configuration fcc unit cell density bronze",
      "UKChO Round 1: bronze, electronic configuration and unit cells"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-bronze-3",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q1(c)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q1(c) [official RSC mark scheme]: Calculate the volume of the trophy assuming solid silver. The density of silver is 10.5 g cm−3. Give your answer in cm³ (3 significant figures).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "438 cm3",
    "why": "Official mark scheme: volume = 4600 g / 10.5 g cm⁻³ = 438 cm³ = 0.438 dm³ = 4.38 × 10⁻⁴ m³.",
    "reteach": "Convert 4.60 kg to grams (4600 g), then divide by 10.5.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 atomic structure electronic configuration fcc unit cell density bronze",
      "UKChO Round 1: bronze, electronic configuration and unit cells"
    ],
    "lessonIds": [],
    "answer": 438,
    "tolerance": 1,
    "unit": "cm3",
    "display": "438 cm3"
  },
  {
    "id": "ukcho-2024-r1-bronze-4",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q1(d)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q1(d) [official RSC mark scheme]: Calculate the percentage of tin in a sample of bronze with density 7.85 g cm−3. Use M(Cu) = 63.55, M(Sn) = 118.71 g mol−1, V = 5.93 × 10−23 cm3 and N_A = 6.022 × 1023 mol−1. Give the percentage (3 significant figures).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "11.8%",
    "why": "Official mark scheme: substitute into the density equation, solve for y = 26.12711/220.64 = 0.1184, and quote as 11.8%.",
    "reteach": "Substitute density 7.85, M(Cu) 63.55 and M(Sn) 118.71; solve the linear equation for y, then multiply by 100.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 atomic structure electronic configuration fcc unit cell density bronze",
      "UKChO Round 1: bronze, electronic configuration and unit cells"
    ],
    "lessonIds": [],
    "answer": 11.8,
    "tolerance": 0.2,
    "unit": "%",
    "display": "11.8%"
  },
  {
    "id": "ukcho-2024-r1-bronze-5",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q1(g)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q1(g) [official RSC mark scheme, extra real part]: Copper has a face-centred cubic unit cell with 4 atoms per cell and atomic mass 63.55 g mol−1. Using unit-cell volume 4.75 × 10−23 cm3 and N_A = 6.022 × 1023 mol−1, calculate the density of copper in g cm−3 (3 significant figures).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "8.89 g cm-3",
    "why": "Official mark scheme: mass of 4 Cu atoms in the cell = 4 × 63.55 / (6.022 × 10²³) = 4.2212 × 10⁻²² g; density = 4.2212 × 10⁻²² / 4.75 × 10⁻²³ = 8.89 g cm⁻³.",
    "reteach": "Find the mass of 4 Cu atoms by dividing 4 × 63.55 by Avogadro’s number, then divide by the cell volume.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 atomic structure electronic configuration fcc unit cell density bronze",
      "UKChO Round 1: bronze, electronic configuration and unit cells"
    ],
    "lessonIds": [],
    "answer": 8.89,
    "tolerance": 0.05,
    "unit": "g cm-3",
    "display": "8.89 g cm-3"
  },
  {
    "id": "ukcho-2024-r1-iodate-1",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q2(a)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q2(a) [official RSC mark scheme]: Give the oxidation state of iodine in the iodate ion, IO3−. Enter the signed integer.",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "+5",
    "why": "Official mark scheme: +5. With three O at −2, x − 6 = −1, so x = +5.",
    "reteach": "Use the overall charge: x + 3(−2) = −1.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 iodate redox balancing ionic equations thiosulfate titration oxidation state",
      "UKChO Round 1: iodate salts, redox and iodometric titration"
    ],
    "lessonIds": [],
    "answer": 5,
    "tolerance": 0,
    "unit": "",
    "display": "+5"
  },
  {
    "id": "ukcho-2024-r1-iodate-2",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q2(c)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q2(c) [official RSC mark scheme]: What is the most likely O–I–O bond angle in the iodate ion?\n\nA <109.5°\nB 109.5°\nC >109.5°\nD 180°",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Correct option: <109.5°",
        "any": [
          "<109.5°",
          "a"
        ]
      }
    ],
    "minPoints": 1,
    "model": "A <109.5°",
    "why": "Official mark scheme: <109.5°. The lone pair on iodine compresses the O–I–O angles below the tetrahedral value.",
    "reteach": "Count bonding pairs and lone pairs on iodine in IO₃⁻.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 iodate redox balancing ionic equations thiosulfate titration oxidation state",
      "UKChO Round 1: iodate salts, redox and iodometric titration"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-iodate-3",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q2(d)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q2(d) [official RSC mark scheme]: Calculate the mass of potassium iodate which contains the same amount of iodine as 130 mg of potassium iodide. Give your answer in mg (3 significant figures).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "168 mg",
    "why": "Official mark scheme: (130 mg / M(KI)) × M(KIO₃) = 168 mg = 0.168 g.",
    "reteach": "Find moles of KI in 0.130 g, then multiply by M(KIO₃) = 214 g mol⁻¹.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 iodate redox balancing ionic equations thiosulfate titration oxidation state",
      "UKChO Round 1: iodate salts, redox and iodometric titration"
    ],
    "lessonIds": [],
    "answer": 168,
    "tolerance": 1,
    "unit": "mg",
    "display": "168 mg"
  },
  {
    "id": "ukcho-2024-r1-iodate-4",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q2(e)(i)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q2(e)(i) [official RSC mark scheme]: Write an ionic equation for the reaction between iodate ions and iodide ions under acidic conditions.",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "IO3− and I− on the left forming I2",
        "any": [
          "io3",
          "io₃",
          "i-",
          "i−"
        ]
      },
      {
        "label": "H+ included on the left",
        "any": [
          "h+",
          "h⁺",
          "6h"
        ]
      },
      {
        "label": "I2 and H2O on the right",
        "any": [
          "i2",
          "i₂",
          "h2o",
          "h₂o"
        ]
      },
      {
        "label": "Balanced stoichiometry: IO3− + 5I− + 6H+ → 3I2 + 3H2O",
        "any": [
          "5i",
          "5 i",
          "6h",
          "3i2",
          "3h2o"
        ]
      }
    ],
    "minPoints": 4,
    "model": "IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O. Atom and charge balance: left I = 6, O = 3, H = 6, charge = 0; right I = 6, O = 3, H = 6, charge = 0.",
    "why": "Official mark scheme: IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O (correct species and balanced stoichiometry).",
    "reteach": "Balance iodine atoms, then oxygen with water, then hydrogen with H⁺, and check charge.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 iodate redox balancing ionic equations thiosulfate titration oxidation state",
      "UKChO Round 1: iodate salts, redox and iodometric titration"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-iodate-5",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q2(g)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q2(g) [official RSC mark scheme, extra real part]: 10.00 cm3 of a stock solution contains 3.9145 × 10−4 mol IO3− in the aliquot. Each mole of IO3− produces 3 mol I2, and each mole of I2 reacts with 2 mol thiosulfate. Calculate the volume in cm3 of 0.1000 mol dm−3 sodium thiosulfate needed (2 decimal places).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "23.49 cm3",
    "why": "Official mark scheme: I2 formed = 3 × 3.9145 × 10⁻⁴ = 1.1744 × 10⁻³ mol; thiosulfate = 2 × that = 2.3487 × 10⁻³ mol; volume = 2.3487 × 10⁻³ / 0.1000 = 0.02349 dm³ = 23.49 cm³.",
    "reteach": "Multiply moles of iodate by 3 to get moles of I₂, then by 2 to get moles of thiosulfate; divide by 0.1000 mol dm⁻³ and convert dm³ to cm³.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 iodate redox balancing ionic equations thiosulfate titration oxidation state",
      "UKChO Round 1: iodate salts, redox and iodometric titration"
    ],
    "lessonIds": [],
    "answer": 23.49,
    "tolerance": 0.1,
    "unit": "cm3",
    "display": "23.49 cm3"
  },
  {
    "id": "ukcho-2024-r1-thermo-1",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q3(a)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q3(a) [official RSC mark scheme]: Determine the molecular formula of cyclopropane. Enter it like C3H6.",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Correct answer: C3H6",
        "any": [
          "c3h6",
          "c₃h₆"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C3H6",
    "why": "Official mark scheme: C₃H₆. A ring of three CH₂ groups has 3 carbons and 6 hydrogens.",
    "reteach": "A cyclic alkane with n carbons has formula CₙH₂ₙ.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 thermochemistry enthalpy combustion formation cyclopropane ring strain hess",
      "UKChO Round 1: enthalpy of combustion and ring strain"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-thermo-2",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q3(b)(ii)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q3(b)(ii) [official RSC mark scheme]: The enthalpy of combustion of cyclopropane is −2091 kJ mol−1. Given ΔHf(CO2) = −393.5 and ΔHf(H2O) = −285.8 kJ mol−1, calculate the enthalpy of formation of cyclopropane in kJ mol−1.",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "+53.1 kJ mol-1",
    "why": "Official mark scheme: y = 3(−393.5) + 3(−285.8) + 2091 = +53.1 kJ mol⁻¹. Do not give the negative value.",
    "reteach": "Write ΔH_comb = Σ ΔH_f(products) − ΔH_f(cyclopropane) and solve for ΔH_f(cyclopropane).",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 thermochemistry enthalpy combustion formation cyclopropane ring strain hess",
      "UKChO Round 1: enthalpy of combustion and ring strain"
    ],
    "lessonIds": [],
    "answer": 53.1,
    "tolerance": 0.3,
    "unit": "kJ mol-1",
    "display": "+53.1 kJ mol-1"
  },
  {
    "id": "ukcho-2024-r1-thermo-3",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q3(b)(iii)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q3(b)(iii) [official RSC mark scheme]: Calculate the enthalpy of combustion per mol of carbon atom for cyclopropane, in kJ mol−1.",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "−697.0 kJ mol-1",
    "why": "Official mark scheme: −2091 kJ mol⁻¹ ÷ 3 = −697.0 kJ mol⁻¹. Keep the negative sign (combustion is exothermic).",
    "reteach": "Divide the molar combustion enthalpy by the number of carbon atoms in one molecule.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 thermochemistry enthalpy combustion formation cyclopropane ring strain hess",
      "UKChO Round 1: enthalpy of combustion and ring strain"
    ],
    "lessonIds": [],
    "answer": -697,
    "tolerance": 0.2,
    "unit": "kJ mol-1",
    "display": "−697.0 kJ mol-1"
  },
  {
    "id": "ukcho-2024-r1-thermo-4",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q3(b)(iv)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q3(b)(iv) [official RSC mark scheme]: The enthalpy of combustion of cyclohexane is −3951 kJ mol−1. Calculate the enthalpy of combustion per mol of carbon atom for cyclohexane, in kJ mol−1.",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "−658.5 kJ mol-1",
    "why": "Official mark scheme: −3951 kJ mol⁻¹ ÷ 6 = −658.5 kJ mol⁻¹ per mol C.",
    "reteach": "Divide −3951 by the 6 carbon atoms in cyclohexane.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 thermochemistry enthalpy combustion formation cyclopropane ring strain hess",
      "UKChO Round 1: enthalpy of combustion and ring strain"
    ],
    "lessonIds": [],
    "answer": -658.5,
    "tolerance": 0.2,
    "unit": "kJ mol-1",
    "display": "−658.5 kJ mol-1"
  },
  {
    "id": "ukcho-2024-r1-thermo-5",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q3(d)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q3(d) [official RSC mark scheme, extra real part]: In the reaction of an enolate intermediate with iodomethane, which statement is correct?\n\nA The enolate is a reducing agent; iodomethane is an oxidising agent\nB The enolate is an electrophile; iodomethane is a nucleophile\nC The enolate is a nucleophile; iodomethane is an electrophile\nD The enolate is an acid; iodomethane is a base",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Correct option: The enolate is a nucleophile; iodomethane is an electrophile",
        "any": [
          "the enolate is a nucleophile; iodomethane is an electrophile",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C The enolate is a nucleophile; iodomethane is an electrophile",
    "why": "Official mark scheme: the enolate intermediate acts as a nucleophile; iodomethane acts as an electrophile (the carbon bearing iodine is attacked).",
    "reteach": "Enolates are carbon nucleophiles; iodomethane supplies an electrophilic methyl carbon.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 thermochemistry enthalpy combustion formation cyclopropane ring strain hess",
      "UKChO Round 1: enthalpy of combustion and ring strain"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-mri-1",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q4(d)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q4(d) [official RSC mark scheme]: A dose is 6.00 cm3 of a 485.05 g dm−3 aqueous solution of gadopiclenol (M = 970.102 g mol−1). Calculate the mass of the element gadolinium required per dose, in mg. Use M(Gd) = 157.25 g mol−1.",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "472 mg",
    "why": "Official mark scheme: 485.05/970.102 = 0.5000 mol dm⁻³; × 0.00600 dm³ = 0.003000 mol; × 157.25 g mol⁻¹ = 0.472 g = 472 mg.",
    "reteach": "Convert dose volume to dm³, find concentration in mol dm⁻³, multiply by volume to get moles, then multiply by M(Gd).",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 mri gadolinium concentration mole fraction relaxation time graph",
      "UKChO Round 1: gadopiclenol, MRI relaxation and concentration"
    ],
    "lessonIds": [],
    "answer": 472,
    "tolerance": 2,
    "unit": "mg",
    "display": "472 mg"
  },
  {
    "id": "ukcho-2024-r1-mri-2",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q4(f)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q4(f) [official RSC mark scheme]: The net magnetisation is M = M0(1 − e^(−t/τ)). Calculate M as a percentage of M0 at t = 3τ (3 significant figures).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "95.0%",
    "why": "Official mark scheme: 1 − e⁻³ = 0.9502, so 95.0% of M₀.",
    "reteach": "Substitute t/τ = 3; compute e⁻³ then subtract from 1 and multiply by 100.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 mri gadolinium concentration mole fraction relaxation time graph",
      "UKChO Round 1: gadopiclenol, MRI relaxation and concentration"
    ],
    "lessonIds": [],
    "answer": 95,
    "tolerance": 0.2,
    "unit": "%",
    "display": "95.0%"
  },
  {
    "id": "ukcho-2024-r1-mri-3",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q4(g)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q4(g) [official RSC mark scheme]: Calculate χ = n(gadopiclenol)/n(H2O) if [gadopiclenol] = 0.0500 mol dm−3 and water density is 1.00 kg dm−3. Use M(H2O) = 18.016 g mol−1. Give your answer as a decimal (to 3 significant figures).",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "9.01 × 10^-4",
    "why": "Official mark scheme: [H₂O] = 1000/18.016 = 55.506 mol dm⁻³; χ = 0.0500/55.506 = 9.01 × 10⁻⁴.",
    "reteach": "Convert 1.00 kg dm⁻³ to 1000 g dm⁻³, divide by 18.016 to get mol dm⁻³ water, then form the ratio.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 mri gadolinium concentration mole fraction relaxation time graph",
      "UKChO Round 1: gadopiclenol, MRI relaxation and concentration"
    ],
    "lessonIds": [],
    "answer": 0.000901,
    "tolerance": 0.000005,
    "unit": "",
    "display": "9.01 × 10^-4"
  },
  {
    "id": "ukcho-2024-r1-mri-4",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q4(h)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q4(h) [official RSC mark scheme]: τ = τc + τe with τe ∝ 1/B². Measurements τ1 at field B1 and τ2 at field B2 are made. Express τc in terms of B1, B2, τ1 and τ2.",
    "marks": 4,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Writes τ = τc + k/B² with a constant k",
        "any": [
          "k/b",
          "k / b",
          "τ = τc",
          "tau_c"
        ]
      },
      {
        "label": "Forms two equations at B1 and B2",
        "any": [
          "b1",
          "b₁",
          "b2",
          "b₂",
          "τ1",
          "τ2"
        ]
      },
      {
        "label": "Eliminates k to get τc(B2² − B1²) = B2²τ2 − B1²τ1",
        "any": [
          "b2^2",
          "b₂²",
          "b1^2",
          "b₁²",
          "eliminate"
        ]
      },
      {
        "label": "Final formula τc = (B2²τ2 − B1²τ1)/(B2² − B1²)",
        "any": [
          "(b2",
          "b₂²",
          "b2^2",
          "b2²",
          "τc ="
        ]
      }
    ],
    "minPoints": 4,
    "model": "Writes τ = τc + k/B² with a constant k. Forms two equations at B1 and B2. Eliminates k to get τc(B2² − B1²) = B2²τ2 − B1²τ1. Final formula τc = (B2²τ2 − B1²τ1)/(B2² − B1²) Write τ = τc + k/B². At B1 and B2, k = B1²(τ1 − τc) = B2²(τ2 − τc). Expanding and collecting τc gives τc(B2² − B1²) = B2²τ2 − B1²τ1, so τc = (B2²τ2 − B1²τ1)/(B2² − B1²).",
    "why": "Official mark scheme: τc = (B2²τ2 − B1²τ1)/(B2² − B1²).",
    "reteach": "Write τ = τc + k/B², substitute (B1, τ1) and (B2, τ2), then eliminate k.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 mri gadolinium concentration mole fraction relaxation time graph",
      "UKChO Round 1: gadopiclenol, MRI relaxation and concentration"
    ],
    "lessonIds": []
  },
  {
    "id": "ukcho-2024-r1-mri-5",
    "subject": "icho-olympiad",
    "board": "RSC",
    "code": "UKChO",
    "paperCode": "UKChO 2024 Round 1",
    "session": "2024 Round 1",
    "year": 2024,
    "questionRef": "Q4(d)",
    "paperTitle": "UK Chemistry Olympiad 2024 Round 1 (official RSC paper and mark scheme)",
    "url": "https://edu.rsc.org/download?ac=533932",
    "markSchemeUrl": "https://edu.rsc.org/download?ac=533929",
    "prompt": "Real UKChO 2024 Round 1 Q4(d) extra check [official RSC mark scheme]: What is the molar concentration of the gadopiclenol dose solution, in mol dm−3, if it contains 485.05 g dm−3 and M = 970.102 g mol−1?",
    "marks": 1,
    "questionType": "numeric",
    "keyPoints": [],
    "minPoints": 1,
    "model": "0.5000 mol dm-3",
    "why": "Official mark scheme: concentration = 485.05/970.102 = 0.5000 mol dm⁻³.",
    "reteach": "Concentration in mol dm⁻³ = mass concentration ÷ molar mass.",
    "topics": [
      "ukcho",
      "chemistry olympiad",
      "olympiad",
      "rsc",
      "ukcho round 1 mri gadolinium concentration mole fraction relaxation time graph",
      "UKChO Round 1: gadopiclenol, MRI relaxation and concentration"
    ],
    "lessonIds": [],
    "answer": 0.5,
    "tolerance": 0.001,
    "unit": "mol dm-3",
    "display": "0.5000 mol dm-3"
  },
  {
    "id": "bbo-sample-q1",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q1",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q1 [official UKBC answer key]: All of the following are factors influencing membrane fluidity except which one?\n\nA Number of double bonds in the lipids\nB Temperature\nC Flip-flop movement of lipids\nD Cholesterol\nE Proteins",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: Flip-flop movement of lipids",
        "any": [
          "flip-flop movement of lipids",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C Flip-flop movement of lipids",
    "why": "Official answer key: C. Official answer C. Flip-flop movement is a consequence of membrane fluidity, not a factor that sets it; the other four factors influence fluidity.",
    "reteach": "Membrane fluidity depends on lipid tail saturation, temperature, cholesterol and membrane proteins. Flip-flop is slow movement across the bilayer.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo cell membrane fluidity protein synthesis atp endoplasmic reticulum",
      "BBO: cell membranes, proteins and ATP"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q2",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q2",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q2 [official UKBC answer key]: Which statement or combination of statements is correct about protein synthesis? 1. Protein synthesis only takes place on ribosomes bound to the endoplasmic reticulum. 2. tRNA molecules transport amino acids to ribosomes during protein synthesis. 3. A codon can code for more than one amino acid.\n\nA 1 only\nB 2 only\nC 3 only\nD 1 and 2 only\nE 2 and 3 only",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: 2 only",
        "any": [
          "2 only",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B 2 only",
    "why": "Official answer key: B. Official answer B. Statement 2 is correct; free ribosomes also make proteins (so 1 is false), and one codon normally specifies one amino acid, though an amino acid may have several codons (so 3 is false).",
    "reteach": "tRNA brings amino acids to the ribosome. Free ribosomes translate cytoplasmic proteins; codons are not ambiguous.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo cell membrane fluidity protein synthesis atp endoplasmic reticulum",
      "BBO: cell membranes, proteins and ATP"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q3",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q3",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q3 [official UKBC answer key]: The best explanation for the statement that ATP is better than either glucose or fatty acids as an energy source for cell metabolism is:\n\nA energy is released rapidly\nB more energy is released\nC there is no requirement for ATP to undergo respiration\nD energy is released in small manageable quantities\nE energy is released continuously",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: energy is released in small manageable quantities",
        "any": [
          "energy is released in small manageable quantities",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D energy is released in small manageable quantities",
    "why": "Official answer key: D. Official answer D. Hydrolysis of ATP releases a small, controlled amount of energy that can be coupled to many cell processes; glucose and fatty acids release much more energy per molecule and are better for storage.",
    "reteach": "ATP is a short-term energy currency: it releases energy in small manageable amounts when hydrolysed to ADP and phosphate.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo cell membrane fluidity protein synthesis atp endoplasmic reticulum",
      "BBO: cell membranes, proteins and ATP"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q4",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q4",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q4 [official UKBC answer key]: The endoplasmic reticulum is an extension of which membrane?\n\nA Outer cell membrane / unit membrane\nB Outer nuclear membrane\nC Inner nuclear membrane\nD Vesicular membrane\nE Tonoplast",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: Outer nuclear membrane",
        "any": [
          "outer nuclear membrane",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B Outer nuclear membrane",
    "why": "Official answer key: B. Official answer B. The rough endoplasmic reticulum is continuous with the outer membrane of the nuclear envelope.",
    "reteach": "The outer nuclear membrane is continuous with the endoplasmic reticulum, so the perinuclear space connects to the ER lumen.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo cell membrane fluidity protein synthesis atp endoplasmic reticulum",
      "BBO: cell membranes, proteins and ATP"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q5",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q5",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q5 [official UKBC answer key]: A bacterial cell wall performs all of the following functions except:\n\nA giving shape and rigidity to the cell\nB being the site of action for some antibiotics\nC being associated with some symptoms of disease\nD protecting the cell from phagocytosis\nE helping identify the type of bacterium",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer E: helping identify the type of bacterium",
        "any": [
          "helping identify the type of bacterium",
          "e"
        ]
      }
    ],
    "minPoints": 1,
    "model": "E helping identify the type of bacterium",
    "why": "Official answer key: E. Official answer E. The cell wall gives shape and rigidity, is the target of some antibiotics, contributes to some disease symptoms and helps protect the bacterium from phagocytosis; identifying the bacterial type is not a physiological function of the wall.",
    "reteach": "The bacterial cell wall maintains shape, protects against lysis, is a drug target and is antigenic; identification is not a physiological function of the wall.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo organelles respiration cyanide cell wall nadph electron transport",
      "BBO: organelles, respiration and endocytosis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q6",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q6",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q6 [official UKBC answer key]: How does cyanide (CN) cause the death of living things?\n\nA By stopping photosynthesis\nB By breaking down protein molecules\nC By stopping oxidation\nD By stopping the electron flow through the Electron Transport Chain\nE By stopping utilisation of energy reserves",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: By stopping the electron flow through the Electron Transport Chain",
        "any": [
          "by stopping the electron flow through the electron transport chain",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D By stopping the electron flow through the Electron Transport Chain",
    "why": "Official answer key: D. Official answer D. Cyanide blocks cytochrome oxidase in the electron transport chain, stopping electron flow and therefore aerobic ATP production.",
    "reteach": "Cyanide inhibits cytochrome c oxidase (complex IV), so electrons cannot pass to oxygen and oxidative phosphorylation stops.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo organelles respiration cyanide cell wall nadph electron transport",
      "BBO: organelles, respiration and endocytosis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q7",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q7",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q7 [official UKBC answer key]: Which combination of the following statements about organelles is correct? 1. Mitochondria contain their own DNA. 2. Lysosomes contain many types of enzyme. 3. Hepatocytes have well developed Golgi apparatus. 4. Ribosomes are always attached to the RER.\n\nA 1, 2 and 3\nB 2, 3 and 4\nC 1, 2 and 4\nD 1, 3 and 4\nE all of them",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer A: 1, 2 and 3",
        "any": [
          "1, 2 and 3",
          "a"
        ]
      }
    ],
    "minPoints": 1,
    "model": "A 1, 2 and 3",
    "why": "Official answer key: A. Official answer A. Mitochondria have their own DNA, lysosomes contain many hydrolytic enzymes, and hepatocytes are active in secretion/metabolism with a developed Golgi; ribosomes are not always attached (free ribosomes exist).",
    "reteach": "Statements 1, 2 and 3 are true; statement 4 is false because many ribosomes are free in the cytosol.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo organelles respiration cyanide cell wall nadph electron transport",
      "BBO: organelles, respiration and endocytosis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q8",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q8",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q8 [official UKBC answer key]: All the molecules below, except one, are involved in either the Krebs cycle or the electron transport chain in aerobic respiration. Which is the odd one out?\n\nA NADH\nB FADH2\nC NADPH\nD ATP synthase\nE Cytochrome oxidase",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: NADPH",
        "any": [
          "nadph",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C NADPH",
    "why": "Official answer key: C. Official answer C. NADPH is the reduced coenzyme used mainly in photosynthesis and biosynthesis; NADH, FADH2, ATP synthase and cytochrome oxidase all take part in aerobic respiration.",
    "reteach": "NADH and FADH2 carry electrons to the respiratory chain; NADPH is used in photosynthesis and biosynthesis.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo organelles respiration cyanide cell wall nadph electron transport",
      "BBO: organelles, respiration and endocytosis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q9",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q9",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q9 [official UKBC answer key]: Which combination of statements is correct? 1. Most cells are capable of phagocytosis. 2. Phagocytosis involves uptake of larger particles than pinocytosis. 3. In any given time period the volume of endocytosed matter is about twice that of exocytosed matter. 4. Pinocytosis uptakes molecules selectively according to the needs of the cell. 5. Receptor-mediated endocytosis can be an entry point for viruses.\n\nA 1 and 4\nB 2 and 5\nC 1, 3 and 5\nD 2, 3 and 4\nE all of them",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: 2 and 5",
        "any": [
          "2 and 5",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B 2 and 5",
    "why": "Official answer key: B. Official answer B. Phagocytosis takes up larger particles than pinocytosis (2), and receptor-mediated endocytosis can be exploited by viruses (5); most cells are not phagocytic, and pinocytosis is largely non-selective.",
    "reteach": "Phagocytosis is uptake of large particles by specialised cells; receptor-mediated endocytosis is selective and some viruses use it to enter cells.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo dna endocytosis fermentation yeast membrane transport",
      "BBO: DNA, fermentation and membrane transport"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q10",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q10",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q10 [official UKBC answer key]: The following statements about the structure of DNA are all true except which one?\n\nA There are always equal amounts of guanine and cytosine nucleotides\nB Purine bases pair with pyrimidine bases\nC Uracil pairs with adenine\nD Phosphodiester bonds link adjacent nucleotides\nE Hydrogen bonds are the major forces that maintain a double helix structure",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: Uracil pairs with adenine",
        "any": [
          "uracil pairs with adenine",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C Uracil pairs with adenine",
    "why": "Official answer key: C. Official answer C. In DNA, adenine pairs with thymine; uracil is found in RNA, not normally in DNA.",
    "reteach": "DNA uses A-T and G-C base pairs; RNA uses A-U.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo dna endocytosis fermentation yeast membrane transport",
      "BBO: DNA, fermentation and membrane transport"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q11",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q11",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q11 [official UKBC answer key]: The manufacture of bread, beer and wine all involve alcoholic fermentation of glucose to ethanol by yeast. Which combination of the following statements is correct? 1. Yeast carries out this fermentation because yeast cells lack mitochondria. 2. For every molecule of ethanol produced, one molecule of CO2 is evolved. 3. The net generation of ATP is only two molecules per molecule of glucose fermented. 4. More than 80% of the chemical energy of the glucose is released as heat. 5. Glycolysis is an integral part of this fermentation.\n\nA 1, 2 and 3\nB 1, 2 and 4\nC 2, 3 and 5\nD 2, 4 and 5\nE 3, 4 and 5",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: 2, 3 and 5",
        "any": [
          "2, 3 and 5",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C 2, 3 and 5",
    "why": "Official answer key: C. Official answer C. Statements 2, 3 and 5 are true: one CO2 per ethanol, net 2 ATP from glycolysis, and glycolysis is the first stage. Yeast has mitochondria (so 1 is false), and much of the energy remains in ethanol rather than being released as heat.",
    "reteach": "Alcoholic fermentation: glucose → 2 ethanol + 2 CO2, net 2 ATP from glycolysis, and the yeast can also use mitochondria when oxygen is present.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo dna endocytosis fermentation yeast membrane transport",
      "BBO: DNA, fermentation and membrane transport"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q12",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q12",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q12 [official UKBC answer key]: If all the protein molecules were suddenly removed from the plasma membrane of a cell (without destroying the cell), which of the following would one expect to happen?\n\nA Transport of all molecules across the plasma membrane would stop\nB Transport of most ions across the plasma membrane would stop\nC The amount of cholesterol in the plasma membrane would decrease\nD Amino acids would rapidly aggregate on the plasma membrane and replace the missing proteins\nE Large macromolecules would diffuse out of the cell",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: Transport of most ions across the plasma membrane would stop",
        "any": [
          "transport of most ions across the plasma membrane would stop",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B Transport of most ions across the plasma membrane would stop",
    "why": "Official answer key: B. Official answer B. Ions cross membranes mainly through protein channels and pumps, so most ion transport would stop; lipid-soluble molecules could still diffuse through the bilayer.",
    "reteach": "Ions are charged and need protein channels/pumps; small nonpolar molecules can still diffuse through the lipid bilayer.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo dna endocytosis fermentation yeast membrane transport",
      "BBO: DNA, fermentation and membrane transport"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q13",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q13",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q13 [official UKBC answer key]: The antibiotic erythromycin blocks the movement of the ribosome along prokaryotic mRNA. If erythromycin is administered, which immediate effect would be expected in a bacterial cell?\n\nA Inhibition of transcription of DNA to RNA\nB Inhibition of translation of RNA to protein\nC Inhibition of DNA replication\nD Inhibition of rRNA transcription only\nE Inhibition of amino acid synthesis",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: Inhibition of translation of RNA to protein",
        "any": [
          "inhibition of translation of rna to protein",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B Inhibition of translation of RNA to protein",
    "why": "Official answer key: B. Official answer B. Ribosomes carry out translation; blocking their movement along mRNA stops protein synthesis.",
    "reteach": "Translation is the ribosome reading mRNA to build a polypeptide; erythromycin blocks this in bacteria.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo translation antibiotic redox plasmolysis introns genes",
      "BBO: antibiotics, redox, osmosis and genes"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q14",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q14",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q14 [official UKBC answer key]: Which of the following is a “reduction” reaction?\n\nA Na + H2O → Na+ + HO− + ½H2\nB H2 → 2H+ + 2e−\nC CH4 + O2 → CH2O + H2O\nD 2H2 + O2 → 2H2O\nE Cl2 + 2e− → 2Cl−",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer E: Cl2 + 2e− → 2Cl−",
        "any": [
          "cl2 + 2e− → 2cl−",
          "e"
        ]
      }
    ],
    "minPoints": 1,
    "model": "E Cl2 + 2e− → 2Cl−",
    "why": "Official answer key: E. Official answer E. Reduction is gain of electrons; Cl₂ + 2e⁻ → 2Cl⁻ shows chlorine atoms gaining electrons.",
    "reteach": "Reduction = gain of electrons (OIL RIG: reduction is gain). In option E, Cl₂ gains 2e⁻.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo translation antibiotic redox plasmolysis introns genes",
      "BBO: antibiotics, redox, osmosis and genes"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q15",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q15",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q15 [official UKBC answer key]: When a cell shows incipient plasmolysis:\n\nA the water potential will be at its least negative value\nB the pressure potential will be zero\nC the solute potential will be high and positive\nD the solute potential will be high and negative\nE the pressure potential will be high",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: the pressure potential will be zero",
        "any": [
          "the pressure potential will be zero",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B the pressure potential will be zero",
    "why": "Official answer key: B. Official answer B. At incipient plasmolysis the protoplast just begins to pull away from the cell wall, so turgor (pressure potential) is zero.",
    "reteach": "At incipient plasmolysis, water potential equals solute potential because pressure potential (turgor) is zero.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo translation antibiotic redox plasmolysis introns genes",
      "BBO: antibiotics, redox, osmosis and genes"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q16",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q16",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q16 [official UKBC answer key]: The sections of a gene that do not code for protein are:\n\nA codons\nB clones\nC exons\nD introns\nE primers",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: introns",
        "any": [
          "introns",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D introns",
    "why": "Official answer key: D. Official answer D. Introns are non-coding sequences removed from pre-mRNA during splicing; exons are the coding/retained regions.",
    "reteach": "Introns are intervening non-coding sequences; exons are expressed sequences retained in mature mRNA.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo translation antibiotic redox plasmolysis introns genes",
      "BBO: antibiotics, redox, osmosis and genes"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q17",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q17",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q17 [official UKBC answer key]: Which of the following processes absorb free energy (i.e. are endergonic)? 1. Nitrogen fixation. 2. Respiration. 3. Photosynthesis. 4. Achieving homeostasis.\n\nA 1 only\nB 1 and 2\nC 1, 3 and 4\nD 1 and 4\nE 3 and 4",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: 1, 3 and 4",
        "any": [
          "1, 3 and 4",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C 1, 3 and 4",
    "why": "Official answer key: C. Official answer C. Nitrogen fixation, photosynthesis and maintaining homeostasis require energy input; respiration releases energy (exergonic).",
    "reteach": "Endergonic processes absorb energy: nitrogen fixation, photosynthesis and active homeostasis. Respiration is exergonic.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo endergonic photosynthesis nucleic acid electron microscope angiosperm",
      "BBO: energetics, nucleic acids and plant groups"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q18",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q18",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q18 [official UKBC answer key]: On which one of the following features of nucleic acids does protein synthesis in the cell ultimately depend?\n\nA DNA is in the form of a double helix\nB The bases of DNA are in a specific sequence\nC That the hydrogen bonds between the bases are weak\nD Messenger RNA is a single strand\nE DNA is self replicating",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: The bases of DNA are in a specific sequence",
        "any": [
          "the bases of dna are in a specific sequence",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B The bases of DNA are in a specific sequence",
    "why": "Official answer key: B. Official answer B. The sequence of bases in DNA determines the sequence of bases in mRNA and hence the amino acid sequence of the protein.",
    "reteach": "The base sequence of DNA is transcribed into mRNA and translated into a specific amino acid sequence.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo endergonic photosynthesis nucleic acid electron microscope angiosperm",
      "BBO: energetics, nucleic acids and plant groups"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q19",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q19",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q19 [official UKBC answer key]: An electron microscope (resolution 1 nm) can visualize structures smaller than 100 nanometres. Which structures could you only see with the aid of an electron microscope? 1. A frog egg. 2. A plant chloroplast. 3. A virus particle. 4. A protein molecule. 5. Most bacteria.\n\nA 1, 2 and 5\nB 2 and 3\nC 3 and 4\nD 3 and 5\nE 4 only",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: 3 and 4",
        "any": [
          "3 and 4",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C 3 and 4",
    "why": "Official answer key: C. Official answer C. Virus particles (about 20–300 nm) and protein molecules are below the resolution of a light microscope; chloroplasts, frog eggs and most bacteria are visible with light microscopy.",
    "reteach": "Light microscopes resolve about 200 nm; viruses and proteins are smaller than that, so need electron microscopy.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo endergonic photosynthesis nucleic acid electron microscope angiosperm",
      "BBO: energetics, nucleic acids and plant groups"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q20",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q20",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q20 [official UKBC answer key]: Which feature is possessed by angiospermophytes but not by coniferophytes?\n\nA Leaves\nB Seeds\nC Xylem\nD Flowers\nE Stomata",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: Flowers",
        "any": [
          "flowers",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D Flowers",
    "why": "Official answer key: D. Official answer D. Angiosperms (flowering plants) have flowers and fruit; conifers are seed plants with cones but no true flowers. Both have leaves, seeds, xylem and stomata.",
    "reteach": "Angiosperms are flowering plants; conifers (gymnosperms) bear cones, not flowers.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo endergonic photosynthesis nucleic acid electron microscope angiosperm",
      "BBO: energetics, nucleic acids and plant groups"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q21",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q21",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q21 [official UKBC answer key]: Tropic curvature in a root is due to:\n\nA gravity destroying auxin\nB movement of auxin in different amounts into each side of the region of growth\nC production of auxin in different amounts down each side of the region of growth\nD induction of different responses on each side of the root although the auxin is distributed evenly\nE destruction of auxin on the concave side of the region of growth",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: movement of auxin in different amounts into each side of the region of growth",
        "any": [
          "movement of auxin in different amounts into each side of the region of growth",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B movement of auxin in different amounts into each side of the region of growth",
    "why": "Official answer key: B. Official answer B. Gravity causes auxin to accumulate on the lower side of a horizontal root; high auxin inhibits root cell elongation there, so the root curves downwards.",
    "reteach": "Gravitropism in roots: auxin moves to the lower side, inhibiting cell elongation on that side, so the root bends down.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo auxin gibberellin tropism tuber plant hormones",
      "BBO: plant hormones and storage organs"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q22",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q22",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q22 [official UKBC answer key]: Which of the following effects is brought about by both gibberellic acid and indole acetic acid (auxin)?\n\nA Induction of alpha amylase in seed grains\nB Promotion of cell elongation\nC Breaking of dormancy in seeds\nD Reversal of genetic dwarfism\nE Inhibition of growth of side shoots",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: Promotion of cell elongation",
        "any": [
          "promotion of cell elongation",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B Promotion of cell elongation",
    "why": "Official answer key: B. Official answer B. Both gibberellins and auxins promote cell elongation (though they differ in other roles such as alpha-amylase induction by gibberellin and apical dominance by auxin).",
    "reteach": "Gibberellins and auxins both promote elongation of cells; gibberellins also break dormancy and induce alpha-amylase.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo auxin gibberellin tropism tuber plant hormones",
      "BBO: plant hormones and storage organs"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q23",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q23",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q23 [official UKBC answer key]: Horchata is made from the tubers of a sedge-like plant called Chufa. Tubers are:\n\nA enlarged ends of rhizomes or stolons specialised for storing food\nB enlarged roots that store nutrients over winter\nC specialised root structures found underground\nD another term for bulbs\nE specialised, swollen stems",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer A: enlarged ends of rhizomes or stolons specialised for storing food",
        "any": [
          "enlarged ends of rhizomes or stolons specialised for storing food",
          "a"
        ]
      }
    ],
    "minPoints": 1,
    "model": "A enlarged ends of rhizomes or stolons specialised for storing food",
    "why": "Official answer key: A. Official answer A. A tuber such as a potato is a swollen tip of an underground stem (rhizome or stolon) specialised for food storage.",
    "reteach": "Tubers are swollen storage stem structures at the ends of rhizomes or stolons, with buds (“eyes”).",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo auxin gibberellin tropism tuber plant hormones",
      "BBO: plant hormones and storage organs"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q24",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q24",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q24 [official UKBC answer key]: Which of the following plant hormones or class of plant hormones is mostly synthesized in the apical (stem) meristems of plants?\n\nA Ethylene\nB Abscisic acid\nC Gibberellin\nD Cytokinin\nE Auxin",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer E: Auxin",
        "any": [
          "auxin",
          "e"
        ]
      }
    ],
    "minPoints": 1,
    "model": "E Auxin",
    "why": "Official answer key: E. Official answer E. Auxin is synthesised mainly in the shoot apical meristem and young leaves, and moves downwards to regulate elongation and apical dominance.",
    "reteach": "Auxin (indole-3-acetic acid) is made in shoot apices and young leaves; it moves down the stem and suppresses side shoots.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo auxin gibberellin tropism tuber plant hormones",
      "BBO: plant hormones and storage organs"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q25",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q25",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q25 [official UKBC answer key]: Which one of the following structures provides a pollen grain with nourishment during its development in the pollen sac?\n\nA Endosperm\nB Nucellus\nC Placenta\nD Stomium\nE Tapetum",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer E: Tapetum",
        "any": [
          "tapetum",
          "e"
        ]
      }
    ],
    "minPoints": 1,
    "model": "E Tapetum",
    "why": "Official answer key: E. Official answer E. The tapetum is the innermost layer of the anther wall and nourishes developing pollen grains.",
    "reteach": "The tapetum secretes nutrients and wall materials for developing pollen; endosperm nourishes the embryo after fertilisation.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo pollen tapetum dcpip phytochrome c4 photosynthesis",
      "BBO: pollen, DCPIP, phytochrome and C4 photosynthesis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q26",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q26",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q26 [official UKBC answer key]: Dichlorophenol indophenol (DCPIP) is a blue dye that is decolorized when reduced. After being mixed with DCPIP which one of the following would show the greatest change in colour?\n\nA Isolated chloroplasts in the dark\nB Isolated chloroplasts in the light\nC Chlorophyll extract in the dark\nD Boiled chloroplasts in the dark\nE Boiled chloroplasts in the light",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer B: Isolated chloroplasts in the light",
        "any": [
          "isolated chloroplasts in the light",
          "b"
        ]
      }
    ],
    "minPoints": 1,
    "model": "B Isolated chloroplasts in the light",
    "why": "Official answer key: B. Official answer B. Illuminated isolated chloroplasts carry out the light reactions, reducing DCPIP and decolourising it; dark or boiled chloroplasts cannot reduce it efficiently.",
    "reteach": "DCPIP accepts electrons from the light-driven electron transport chain in illuminated chloroplasts, turning from blue to colourless.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo pollen tapetum dcpip phytochrome c4 photosynthesis",
      "BBO: pollen, DCPIP, phytochrome and C4 photosynthesis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q27",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q27",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q27 [official UKBC answer key]: In angiosperms the pigment involved in detecting day length is:\n\nA carotene\nB chlorophyll\nC cytochrome\nD phytochrome\nE auxin",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: phytochrome",
        "any": [
          "phytochrome",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D phytochrome",
    "why": "Official answer key: D. Official answer D. Phytochrome exists in two interconvertible forms (Pr and Pfr) and measures day length in photoperiodism.",
    "reteach": "Phytochrome detects the ratio of red to far-red light and controls flowering responses to day length.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo pollen tapetum dcpip phytochrome c4 photosynthesis",
      "BBO: pollen, DCPIP, phytochrome and C4 photosynthesis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q28",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q28",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q28 [official UKBC answer key]: In photosynthesis in a C4 plant:\n\nA CO2 is accepted by the substrate RuBP and is fixed as PGA\nB CO2 is accepted by the substrate RuBP and is fixed as oxaloacetic acid\nC CO2 is accepted by the substrate PEP and fixed as PGA\nD CO2 is accepted by the substrate PEP and fixed as oxaloacetic acid\nE CO2 is accepted by the substrate PEP and fixed as RuBP",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: CO2 is accepted by the substrate PEP and fixed as oxaloacetic acid",
        "any": [
          "co2 is accepted by the substrate pep and fixed as oxaloacetic acid",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D CO2 is accepted by the substrate PEP and fixed as oxaloacetic acid",
    "why": "Official answer key: D. Official answer D. In C4 plants, phosphoenolpyruvate (PEP) carboxylase fixes CO₂ onto PEP to form the four-carbon acid oxaloacetate.",
    "reteach": "C4 fixation: PEP + CO2 → oxaloacetate (4C); later CO2 is released to the Calvin cycle.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo pollen tapetum dcpip phytochrome c4 photosynthesis",
      "BBO: pollen, DCPIP, phytochrome and C4 photosynthesis"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q29",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q29",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q29 [official UKBC answer key]: Tissues that form long, tough strands, as in the leaf stalk of celery, are:\n\nA epidermis\nB collenchyma\nC sclerenchyma\nD parenchyma\nE phloem",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer C: sclerenchyma",
        "any": [
          "sclerenchyma",
          "c"
        ]
      }
    ],
    "minPoints": 1,
    "model": "C sclerenchyma",
    "why": "Official answer key: C. Official answer C. Sclerenchyma fibres have thick lignified walls and provide tough structural support, as in celery strings.",
    "reteach": "Sclerenchyma consists of thickened, lignified cells that provide rigid support; collenchyma provides flexible support.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo sclerenchyma fern prothallus kidney bowman capsule",
      "BBO: plant tissues, ferns and kidney filtration"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q30",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q30",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q30 [official UKBC answer key]: Ferns have:\n\nA leaves, stems and roots but no flowers or seeds\nB leaves and roots but no stems, flowers or seeds\nC leaves, stems, roots and seed but no flowers\nD leaves but no stems, roots, seeds, or flowers\nE stems, roots but no flowers or seeds and no leaves",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer A: leaves, stems and roots but no flowers or seeds",
        "any": [
          "leaves, stems and roots but no flowers or seeds",
          "a"
        ]
      }
    ],
    "minPoints": 1,
    "model": "A leaves, stems and roots but no flowers or seeds",
    "why": "Official answer key: A. Official answer A. Ferns are seedless vascular plants with true leaves (fronds), underground stems (rhizomes) and roots, but they reproduce by spores and have no flowers or seeds.",
    "reteach": "Ferns have leaves, stems and roots but no flowers or seeds; they reproduce by spores.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo sclerenchyma fern prothallus kidney bowman capsule",
      "BBO: plant tissues, ferns and kidney filtration"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q31",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q31",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q31 [official UKBC answer key]: When spores from ferns fall onto damp ground, they can develop into small heart-shaped structures which will contain:\n\nA the male reproductive organs\nB the female reproductive organs\nC no reproductive organs as this is the asexual stage\nD both male and female reproductive organs\nE the sporophyte generation",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: both male and female reproductive organs",
        "any": [
          "both male and female reproductive organs",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D both male and female reproductive organs",
    "why": "Official answer key: D. Official answer D. The heart-shaped prothallus is the fern gametophyte and bears both antheridia (male) and archegonia (female).",
    "reteach": "The fern gametophyte (prothallus) is bisexual, with both antheridia and archegonia.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo sclerenchyma fern prothallus kidney bowman capsule",
      "BBO: plant tissues, ferns and kidney filtration"
    ],
    "lessonIds": []
  },
  {
    "id": "bbo-sample-q32",
    "subject": "bbo-olympiad",
    "board": "UKBC",
    "code": "BBO Sample",
    "paperCode": "BBO sample paper",
    "session": "Sample paper",
    "year": 2017,
    "questionRef": "Q32",
    "paperTitle": "British Biology Olympiad official sample paper and answer key",
    "url": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf",
    "markSchemeUrl": "https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf",
    "prompt": "Real BBO sample paper Q32 [official UKBC answer key]: The major barrier to filtration of fluid into Bowman’s capsule is provided by the:\n\nA podocytes\nB capillary endothelium\nC pores\nD basement membrane\nE red blood cells",
    "marks": 1,
    "questionType": "written",
    "keyPoints": [
      {
        "label": "Official answer D: basement membrane",
        "any": [
          "basement membrane",
          "d"
        ]
      }
    ],
    "minPoints": 1,
    "model": "D basement membrane",
    "why": "Official answer key: D. Official answer D. The basement membrane between the capillary endothelium and podocytes is the main size-selective barrier in the glomerulus, filtering out large plasma proteins.",
    "reteach": "The glomerular basement membrane is the main filtration barrier; podocytes and endothelium contribute but the membrane is the key size barrier.",
    "topics": [
      "bbo",
      "biology olympiad",
      "olympiad",
      "bbo sclerenchyma fern prothallus kidney bowman capsule",
      "BBO: plant tissues, ferns and kidney filtration"
    ],
    "lessonIds": []
  }
] };
