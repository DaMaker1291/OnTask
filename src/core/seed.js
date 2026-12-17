'use strict';
/* Sample workspace for tests, screenshots and a first look. No real student data. */
const Engine = require('./engine');
const srs = require('./srs');
const unlock = require('./unlock');

const TEST_CODE = 'ON-TASK-2026';

function buildSeed(nowInput) {
  const now = Number.isFinite(nowInput) ? nowInput : Date.now();
  const DAY = srs.DAY, MIN = srs.MINUTE;
  const e = new Engine(Engine.createInitialState(now), now);
  const state = e.state;
  const security = unlock.createRecord(TEST_CODE);
  state.security = { codeHash: security.codeHash, codeSalt: security.codeSalt };
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, now - 14 * DAY);
  const who = 'Shaurjesh';

  function addTeacherTask(id, data, createdAt) {
    return e.saveAssignment(Object.assign({ id: id }, data), 'teacher', createdAt);
  }
  function addSelfTask(id, data, createdAt) {
    return e.saveAssignment(Object.assign({ id: id }, data), 'student', createdAt);
  }
  function addCard(id, assignmentId, front, back, reason, source) {
    return e.addCard({ id: id, assignmentId: assignmentId, front: front, back: back, reason: reason || '' }, source || 'teacher', now - 10 * DAY);
  }
  function setProgress(cardId, p) {
    state.cardProgress[who + '::' + cardId] = Object.assign(Engine.helpers.defaultCardProgress(cardId, who), {
      createdAt: now - 10 * DAY, updatedAt: now - (p.daysAgo || 1) * DAY
    }, p, { studentName: who, cardId: cardId });
  }
  function addReview(cardId, assignmentId, rating, daysAgo, nextStage, nextDueAt, prevStage) {
    state.reviews.push({ id: 'rev_seed_' + state.reviews.length, cardId: cardId, assignmentId: assignmentId, studentName: who, rating: rating, at: now - daysAgo * DAY, previousStage: prevStage || 0, nextStage: nextStage, nextDueAt: nextDueAt });
  }
  function addSession(o) {
    const end = now - o.daysAgo * DAY - (o.lagMs || 0);
    const planned = o.plannedMin * 60;
    const onTask = Math.round((o.onTaskMin || o.plannedMin - 0.5) * 60);
    const actual = o.endReason === 'early' ? onTask + (o.offTaskSec || 0) : planned;
    const session = Engine.helpers.cleanSession({
      id: o.id, assignmentId: o.assignmentId, stepId: o.stepId || null, kind: 'task', studentName: who, startedAt: end - actual * 1000, endedAt: end, plannedSeconds: planned, actualSeconds: actual,
      onTaskSeconds: onTask, offTaskSeconds: Math.max(0, actual - onTask), leaveCount: o.leaveCount || 0, attempts: o.attempts || [], appsUsed: o.appsUsed || {},
      score: Math.round(100 * onTask / actual), endReason: o.endReason || 'completed', strict: false, recallNote: o.recallNote || '', teachBack: o.teachBack || '', hadInterruption: false
    });
    state.sessions.push(session);
    return session;
  }

  // 1. English Literature
  addTeacherTask('task_eng', {
    title: 'An Inspector Calls: guilt and responsibility', subject: 'English Literature', priority: 'high', dueAt: now + 22 * 3600000,
    instructions: 'Write one PEEL paragraph that answers: How does Priestley use the Inspector to teach us about responsibility? Use two short quotes.',
    steps: [
      { id: 'step_eng_1', title: 'Choose two quotes about guilt', estimateMin: 10 },
      { id: 'step_eng_2', title: 'Write one PEEL paragraph', estimateMin: 20 },
      { id: 'step_eng_3', title: 'Check it against the success criteria', estimateMin: 10 }
    ],
    learn: {
      explanation: "Priestley wrote the play in 1945, just after the Second World War. He sets it in 1912 to show a society that ignored its responsibilities. The Inspector speaks for Priestley. His final speech says that everyone is connected: 'We are members of one body.'",
      workedExample: "POINT: Priestley presents guilt as something that cannot be escaped. EVIDENCE: The Inspector warns that 'if men will not learn that lesson, then they will be taught it in fire and blood and anguish.' EXPLAIN: The noun 'fire' suggests destruction, and the audience knows two world wars follow. Priestley uses this to make the rich Birlings face the cost of ignoring other people. LINK: This teaches the audience that responsibility is shared.",
      practice: 'Write your own PEEL paragraph about the Inspector’s final speech. Keep it to five sentences.',
      faded: [
        { prompt: 'Finish this point: Priestley presents guilt as something that…', hint: 'Use the word “inescapable” or “shared”.' },
        { prompt: 'Choose one quote and write the EVIDENCE sentence on its own.', hint: 'Start with “The Inspector warns that…” and use the exact words.' },
        { prompt: 'Write the EXPLAIN sentence without looking at the worked example.', hint: 'Say what one key word suggests, then link it to the audience.' }
      ]
    }
  }, now - 8 * DAY);
  addCard('card_eng_1', 'task_eng', "What does the Inspector mean by 'We are members of one body'?", 'Everyone is connected. What one person does affects other people, so we are responsible for each other.', 'The phrase “one body” is a metaphor: one part cannot be hurt without the rest feeling it. That is why the Inspector says we share responsibility.');
  addCard('card_eng_2', 'task_eng', 'Give one quote that shows Mr Birling only cares about profit.', "'A man has to mind his own business and look after himself and his own.'", 'Birling says this just before the Inspector arrives. “His own” shows he puts profit and family above the wider community.');
  addCard('card_eng_3', 'task_eng', "What is Priestley's message about responsibility?", 'We are responsible for each other. Priestley uses the Inspector to warn that ignoring this leads to suffering and war.', 'Priestley wrote after two world wars. The Inspector’s warning about “fire and blood and anguish” links selfishness to real suffering.');
  setProgress('card_eng_1', { stage: 0, dueAt: now - 2 * 3600000, reviews: 2, lapses: 1, lastRating: 'again', lastReviewedAt: now - 1 * DAY, mistake: true, mistakeAt: now - 1 * DAY, daysAgo: 1 });
  setProgress('card_eng_2', { stage: 2, dueAt: now + 1 * DAY, reviews: 2, lapses: 0, lastRating: 'good', lastReviewedAt: now - 2 * DAY, mistake: false, mistakeAt: null, daysAgo: 2 });
  setProgress('card_eng_3', { stage: 3, dueAt: now + 4 * DAY, reviews: 3, lapses: 0, lastRating: 'good', lastReviewedAt: now - 3 * DAY, mistake: false, mistakeAt: null, daysAgo: 3 });
  addReview('card_eng_1', 'task_eng', 'good', 3, 1, now - 2 * DAY, 0);
  addReview('card_eng_1', 'task_eng', 'again', 1, 0, now - 1 * DAY + 10 * MIN, 1);
  addReview('card_eng_2', 'task_eng', 'good', 5, 2, now - 2 * DAY, 1);
  addReview('card_eng_2', 'task_eng', 'good', 2, 2, now + 1 * DAY, 1);
  addReview('card_eng_3', 'task_eng', 'good', 3, 3, now + 4 * DAY, 2);
  e.setStepDone('task_eng', 'step_eng_1', true, now - 12 * 3600000);
  e.setLearnDone('task_eng', 'learn', true, now - 2 * DAY);
  addSession({ id: 'sess_eng_1', assignmentId: 'task_eng', stepId: 'step_eng_1', daysAgo: 6, lagMs: 4 * 3600000, plannedMin: 20, onTaskMin: 18, leaveCount: 1, score: 90, attempts: [{ at: now - 6 * DAY - 4 * 3600000 + 6 * MIN, kind: 'notAllowed', appName: 'Messages', bundleId: 'com.apple.MobileSMS' }], appsUsed: { Notes: 720, Preview: 180 }, recallNote: 'The Inspector interrupts the dinner and controls the questions.', teachBack: 'Each Birling refuses responsibility until the Inspector shows their part.' });
  addSession({ id: 'sess_eng_2', assignmentId: 'task_eng', stepId: 'step_eng_1', daysAgo: 1, lagMs: 1 * 3600000, plannedMin: 25, onTaskMin: 23.2, leaveCount: 2, attempts: [{ at: now - DAY - 55 * MIN, kind: 'blocked', appName: 'Slack', bundleId: 'com.tinyspeck.slackmacgap' }, { at: now - DAY - 42 * MIN, kind: 'protected', appName: 'Finder', bundleId: 'com.apple.finder' }], appsUsed: { Notes: 240, Preview: 180, Dictionary: 60 }, recallNote: "Priestley uses the Inspector to show that everyone is linked. Mr Birling refuses to see it.", teachBack: "Guilt travels through the family like a chain. Each person's choice makes the next one worse." });

  // 2. Maths
  addTeacherTask('task_math', {
    title: 'Quadratic equations: factorising', subject: 'Maths', priority: 'high', dueAt: now + 3 * DAY + 4 * 3600000,
    instructions: 'Practise factorising quadratics where a = 1. Show the two numbers that multiply to c and add to b. Then solve three equations.',
    steps: [
      { id: 'step_math_1', title: 'Read one worked example', estimateMin: 10 },
      { id: 'step_math_2', title: 'Practise six factorising questions', estimateMin: 20 },
      { id: 'step_math_3', title: 'Check answers and fix one mistake', estimateMin: 15 }
    ],
    learn: {
      explanation: 'To factorise x² + bx + c, find two numbers that multiply to c and add to b. Put them inside two brackets: (x + p)(x + q).',
      workedExample: 'Factorise x² + 7x + 12. The numbers 3 and 4 multiply to 12 and add to 7. So x² + 7x + 12 = (x + 3)(x + 4). Check: 3 × 4 = 12 and 3 + 4 = 7.',
      practice: 'Factorise x² + 9x + 20. Then solve (x + 4)(x + 5) = 0.'
    }
  }, now - 7 * DAY);
  addCard('card_math_1', 'task_math', 'Factorise x² + 7x + 12.', '(x + 3)(x + 4)', '3 × 4 = 12 and 3 + 4 = 7. Expanding (x + 3)(x + 4) gives x² + 7x + 12, so the factors are correct.');
  addCard('card_math_2', 'task_math', 'In x² + bx + c, what two numbers do you need?', 'Two numbers that multiply to c and add to b.', 'Expanding (x + p)(x + q) gives x² + (p + q)x + pq. So p + q = b and pq = c.');
  addCard('card_math_3', 'task_math', 'Solve x² − 5x + 6 = 0.', 'x = 2 or x = 3', 'Factorise to (x − 2)(x − 3) = 0. A product is zero when either bracket is zero, so x = 2 or x = 3.');
  setProgress('card_math_1', { stage: 0, dueAt: now - 45 * MIN, reviews: 1, lapses: 0, lastRating: 'good', lastReviewedAt: now - 2 * DAY, mistake: false, daysAgo: 2 });
  setProgress('card_math_2', { stage: 0, dueAt: now - 1 * DAY + 10 * MIN, reviews: 2, lapses: 1, lastRating: 'again', lastReviewedAt: now - 1 * DAY, mistake: true, mistakeAt: now - 1 * DAY, daysAgo: 1 });
  setProgress('card_math_3', { stage: 2, dueAt: now + 2 * DAY, reviews: 2, lapses: 0, lastRating: 'good', lastReviewedAt: now - 1 * DAY, mistake: false, daysAgo: 1 });
  addReview('card_math_2', 'task_math', 'again', 1, 0, now - 1 * DAY + 10 * MIN, 1);
  addReview('card_math_3', 'task_math', 'good', 1, 2, now + 2 * DAY, 1);
  e.setStepDone('task_math', 'step_math_1', true, now - 2 * DAY);
  e.setLearnDone('task_math', 'learn', true, now - 2 * DAY);
  e.setLearnDone('task_math', 'practice', true, now - 2 * DAY);
  addSession({ id: 'sess_math_1', assignmentId: 'task_math', stepId: 'step_math_2', daysAgo: 5, lagMs: 6 * 3600000, plannedMin: 20, onTaskMin: 19, leaveCount: 0, appsUsed: { Notes: 900 }, recallNote: 'c is the product, b is the sum.', teachBack: 'Look for a factor pair of c that adds to b.' });
  addSession({ id: 'sess_math_2', assignmentId: 'task_math', stepId: 'step_math_2', daysAgo: 2, lagMs: 2 * 3600000, plannedMin: 45, onTaskMin: 38, leaveCount: 4, attempts: [{ at: now - 2 * DAY - 2 * 3600000 + 9 * MIN, kind: 'notAllowed', appName: 'Safari', bundleId: 'com.apple.Safari' }, { at: now - 2 * DAY - 2 * 3600000 + 17 * MIN, kind: 'blocked', appName: 'Discord', bundleId: 'com.hnc.Discord' }, { at: now - 2 * DAY - 2 * 3600000 + 25 * MIN, kind: 'notAllowed', appName: 'Finder', bundleId: 'com.apple.finder' }, { at: now - 2 * DAY - 2 * 3600000 + 33 * MIN, kind: 'notAllowed', appName: 'Music', bundleId: 'com.apple.Music' }], appsUsed: { Notes: 1200, Calculator: 300 }, recallNote: 'I kept mixing up the signs when c is positive and b is negative.', teachBack: 'Both numbers must be negative if c is positive and b is negative.' });

  // 3. Biology (waiting for feedback)
  addTeacherTask('task_bio', {
    title: 'Enzymes core practical', subject: 'Biology', priority: 'normal', dueAt: now + 4 * DAY,
    instructions: 'Write up the effect of pH on amylase. Include a method, a results table, and one conclusion.',
    steps: [
      { id: 'step_bio_1', title: 'Write the method in five steps', estimateMin: 10 },
      { id: 'step_bio_2', title: 'Copy the results table', estimateMin: 10 },
      { id: 'step_bio_3', title: 'Write a conclusion with the word optimum', estimateMin: 15 }
    ],
    learn: {
      explanation: 'Enzymes are biological catalysts. Each enzyme has an optimum pH. If the pH is too high or too low, the active site changes shape and the enzyme is denatured.',
      workedExample: 'At pH 7, starch disappeared in 45 seconds. At pH 4 it took 190 seconds. At pH 10 it never disappeared. Conclusion: the optimum pH for amylase is around 7.',
      practice: 'Explain why the enzyme did not work at pH 10. Use the word denatured.',
      faded: [
        { prompt: 'Fill the gap: At pH 10 the active site changes ____, so the enzyme is ____.', hint: 'shape; denatured' },
        { prompt: 'Write one sentence that links pH, active site shape and substrate.', hint: 'Start with “A high pH changes…”' },
        { prompt: 'Explain why pH 7 gave the fastest reaction, without looking at the worked example.', hint: 'Mention optimum pH and the active site.' }
      ]
    }
  }, now - 7 * DAY);
  addCard('card_bio_1', 'task_bio', 'What happens to an enzyme when the pH is far from its optimum?', 'The active site changes shape. The enzyme is denatured, so the substrate no longer fits.', 'pH changes the bonds holding the enzyme’s shape. The active site is specific, so a changed shape means the substrate cannot bind.');
  setProgress('card_bio_1', { stage: 2, dueAt: now + 4 * DAY, reviews: 2, lapses: 0, lastRating: 'good', lastReviewedAt: now - 2 * DAY, mistake: false, daysAgo: 2 });
  addReview('card_bio_1', 'task_bio', 'good', 2, 2, now + 4 * DAY, 1);
  e.setStepDone('task_bio', 'step_bio_1', true, now - 3 * DAY);
  e.setStepDone('task_bio', 'step_bio_2', true, now - 3 * DAY);
  e.setStepDone('task_bio', 'step_bio_3', true, now - 3 * DAY);
  e.setLearnDone('task_bio', 'learn', true, now - 3 * DAY);
  e.setLearnDone('task_bio', 'practice', true, now - 3 * DAY);
  addSession({ id: 'sess_bio_1', assignmentId: 'task_bio', stepId: 'step_bio_3', daysAgo: 3, lagMs: 5 * 3600000, plannedMin: 40, onTaskMin: 39.2, leaveCount: 1, attempts: [{ at: now - 3 * DAY - 5 * 3600000 + 18 * MIN, kind: 'notAllowed', appName: 'Finder', bundleId: 'com.apple.finder' }], appsUsed: { Notes: 1800, Preview: 240 }, recallNote: 'Amylase works best around pH 7. At pH 10 it denatured.', teachBack: 'The active site is like a lock. If the shape changes, the key does not fit.' });
  e.submitWork({ assignmentId: 'task_bio', text: 'Aim: To find how pH changes the time taken for amylase to break down starch.\n\nMethod: I put starch, amylase and buffer solution in a spotting tile. I tested every 30 seconds with iodine. I repeated at pH 4, 7 and 10.\n\nResults: At pH 7 the starch was gone after 45 seconds. At pH 4 it took 190 seconds. At pH 10 the starch was still there after 5 minutes.\n\nConclusion: The optimum pH is around 7. At pH 10 the enzyme was denatured, so the active site changed shape.', fileName: 'enzymes-writeup.txt', fileType: 'text/plain', fileData: Buffer.from('Enzymes core practical write-up. pH 7: 45 s. pH 4: 190 s. pH 10: no breakdown.').toString('base64') }, now - 1 * DAY - 2 * 3600000);

  // 4. Chemistry (done, marked, with next revision)
  addTeacherTask('task_chem', {
    title: 'Ionic bonding', subject: 'Chemistry', priority: 'normal', dueAt: now - 2 * DAY,
    instructions: 'Explain why sodium chloride has a high melting point and why it conducts electricity when molten.',
    steps: [
      { id: 'step_chem_1', title: 'Draw the dot-and-cross diagram', estimateMin: 10 },
      { id: 'step_chem_2', title: 'Write two paragraphs', estimateMin: 15 }
    ],
    learn: {
      explanation: 'Ionic bonds hold positive and negative ions in a giant lattice. Strong electrostatic forces of attraction between oppositely charged ions need a lot of energy to break.',
      workedExample: 'Sodium chloride has a high melting point because strong electrostatic forces between Na+ and Cl− ions in the giant ionic lattice need a lot of energy to overcome. It does not conduct when solid because the ions are fixed in place. When molten, the ions are free to move and carry charge.',
      practice: 'Explain in one sentence why solid sodium chloride does not conduct electricity.',
      faded: [
        { prompt: 'Fill the gap: In a solid, the ions are fixed in the ____, so they cannot ____.', hint: 'lattice; move' },
        { prompt: 'Write one sentence about why molten sodium chloride conducts.', hint: 'Use the words “free to move” and “carry charge”.' },
        { prompt: 'Explain both solid and molten behaviour in two sentences, without notes.', hint: 'Compare fixed ions with moving ions.' }
      ]
    }
  }, now - 10 * DAY);
  addCard('card_chem_1', 'task_chem', 'Why does sodium chloride conduct electricity when molten?', 'The ions are free to move, so they can carry charge through the liquid.', 'In a solid, ions are fixed in the lattice. Melting breaks the lattice, so the charged ions can move and carry current.');
  setProgress('card_chem_1', { stage: 2, dueAt: now + 7 * DAY, reviews: 2, lapses: 0, lastRating: 'good', lastReviewedAt: now - 2 * DAY, mistake: false, daysAgo: 2 });
  addReview('card_chem_1', 'task_chem', 'good', 2, 2, now + 7 * DAY, 1);
  e.setStepDone('task_chem', 'step_chem_1', true, now - 5 * DAY);
  e.setStepDone('task_chem', 'step_chem_2', true, now - 5 * DAY);
  e.setLearnDone('task_chem', 'learn', true, now - 5 * DAY);
  e.setLearnDone('task_chem', 'practice', true, now - 5 * DAY);
  addSession({ id: 'sess_chem_1', assignmentId: 'task_chem', stepId: 'step_chem_2', daysAgo: 4, lagMs: 7 * 3600000, plannedMin: 25, onTaskMin: 24.5, leaveCount: 0, appsUsed: { Notes: 1200 }, recallNote: 'Conducts when molten because ions are free to move.', teachBack: 'Solid: ions fixed. Molten: ions move and carry charge.' });
  const chemSub = e.submitWork({ assignmentId: 'task_chem', text: 'Sodium chloride has a high melting point because strong electrostatic forces of attraction between oppositely charged ions in the giant ionic lattice need a lot of energy to overcome. When solid, the ions are fixed in place so it does not conduct. When molten, the ions are free to move and carry charge.', fileName: null }, now - 3.5 * DAY);
  const chemMarked = e.markSubmission({ submissionId: chemSub.id, mark: 'done', feedback: 'Clear explanation of why molten NaCl conducts. You linked the diagram to moving ions.', nextStep: 'Add one sentence about why solid NaCl does not conduct.', nextRevisionAt: now + 2 * DAY + 5 * 3600000 }, now - 2 * DAY);

  // 5. Self tasks
  addSelfTask('task_phys', {
    title: 'Physics: electricity equations', subject: 'Physics', priority: 'low', dueAt: now + 8 * 3600000,
    instructions: 'Make a one-page sheet of the three equations and when to use each one.',
    steps: [
      { id: 'step_phys_1', title: 'Write the three equations', estimateMin: 10 },
      { id: 'step_phys_2', title: 'Do two practice questions', estimateMin: 15 }
    ],
    learn: {
      explanation: 'Charge, current and time are linked by Q = I × t. Q is charge in coulombs (C), I is current in amps (A), and t is time in seconds (s).',
      workedExample: 'A current of 2 A flows for 30 s. Charge Q = 2 × 30 = 60 C.',
      practice: 'A current of 0.5 A flows for 2 minutes. Find the charge in coulombs. (Change minutes to seconds first.)',
      faded: [
        { prompt: 'What must you change before using Q = I × t if time is in minutes?', hint: 'Multiply minutes by 60 to get seconds.' },
        { prompt: 'A current of 0.5 A flows for 120 s. Substitute into Q = I × t.', hint: 'Q = 0.5 × 120' },
        { prompt: 'A current of 0.3 A flows for 4 minutes. Find Q without looking at the example.', hint: 'First change 4 minutes to seconds.' }
      ]
    }
  }, now - 2 * DAY);
  addCard('card_phys_1', 'task_phys', 'What is the equation linking charge, current and time?', 'Q = I × t (charge = current × time)', 'Current is charge flowing each second (I = Q ÷ t). Rearranging gives Q = I × t, with Q in coulombs, I in amps and t in seconds.');
  setProgress('card_phys_1', { stage: 0, dueAt: now - 30 * MIN, reviews: 0, lapses: 0, lastRating: null, lastReviewedAt: null, mistake: false, daysAgo: 2 });
  addSelfTask('task_hist', {
    title: 'History: Cold War timeline', subject: 'History', priority: 'normal', dueAt: now + 5 * DAY,
    instructions: 'Make a timeline with six key events from 1945 to 1962. Add one sentence about why each event increased tension.',
    steps: [
      { id: 'step_hist_1', title: 'List six key events', estimateMin: 15 },
      { id: 'step_hist_2', title: 'Add one sentence for each event', estimateMin: 20 }
    ],
    learn: {
      explanation: 'The Cold War was a time of tension between the capitalist West, led by the USA, and the communist East, led by the USSR. They never fought each other directly, but they competed for power and influence.',
      workedExample: '1948–49: The Berlin Blockade. Stalin cut off land routes to West Berlin. The West responded with the Berlin Airlift. This increased tension because it was the first major crisis of the Cold War.',
      practice: 'Choose one event from your timeline. Write one sentence that explains how it made the USA and USSR trust each other less.',
      faded: [
        { prompt: 'Name one Cold War event and the year it happened.', hint: 'Berlin Blockade, 1948–49.' },
        { prompt: 'Write one sentence that says what happened in that event.', hint: 'Stalin cut off land routes to West Berlin.' },
        { prompt: 'Explain how that event increased tension, without looking at the example.', hint: 'Say what each side did and how the other side reacted.' }
      ]
    }
  }, now - 1 * DAY);
  addCard('card_hist_1', 'task_hist', 'Which two sides faced each other in the Cold War?', 'The capitalist West (led by the USA) and the communist East (led by the USSR).', 'The USA led the capitalist West and the USSR led the communist East. They competed for power but never fought each other directly.');
  setProgress('card_hist_1', { stage: 0, dueAt: now - 15 * MIN, reviews: 0, lapses: 0, lastRating: null, lastReviewedAt: null, mistake: false, daysAgo: 1 });

  e.addHelpRequest({ assignmentId: 'task_eng', text: 'I can find the quotes, but I am not sure how to explain what they show about guilt.' }, now - 2 * 3600000);
  state.security = { codeHash: security.codeHash, codeSalt: security.codeSalt };
  state.meta.updatedAt = now - 2 * 3600000;
  return state;
}

const SAMPLE_CODE = 'SAMPLE-2026';

/* A small sample workspace for the "Try a sample" button on first run. */
function buildSample(nowInput) {
  const now = Number.isFinite(nowInput) ? nowInput : Date.now();
  const DAY = srs.DAY, MIN = srs.MINUTE, HOUR = 3600000;
  const e = new Engine(Engine.createInitialState(now), now);
  const state = e.state;
  const security = unlock.createRecord(SAMPLE_CODE);
  state.security = { codeHash: security.codeHash, codeSalt: security.codeSalt };
  e.completeSetup({ studentName: 'Sample student', className: 'Year 11', teacherName: 'Ms Patel' }, now - 2 * DAY);
  state.meta.isSample = true;
  const who = 'Sample student';

  e.saveAssignment({
    id: 'sample_eng', source: 'teacher', title: 'An Inspector Calls: guilt and responsibility', subject: 'English Literature', priority: 'high', dueAt: now + 20 * HOUR,
    instructions: 'Write one short paragraph that answers: How does Priestley use the Inspector to teach us about responsibility? Use one quote.',
    steps: [
      { id: 'sample_eng_1', title: 'Choose one quote about guilt', estimateMin: 8 },
      { id: 'sample_eng_2', title: 'Write one short paragraph', estimateMin: 17 },
      { id: 'sample_eng_3', title: 'Check it against the success criteria', estimateMin: 5 }
    ],
    learn: {
      explanation: 'Priestley wrote the play in 1945, just after the Second World War. He sets it in 1912 to show a society that ignored its responsibilities. The Inspector speaks for Priestley. His final speech says that everyone is connected: “We are members of one body.”',
      workedExample: 'Priestley presents the Inspector as a moral force. When he says “We are members of one body”, the pronoun “we” includes everyone on stage and in the audience. This teaches the audience that responsibility is shared, not something one person can pass on.',
      practice: 'Write one sentence that explains what the Inspector means by “We are members of one body”. Use the word “shared”.',
      faded: [
        { prompt: 'What does the Inspector mean by “We are members of one body”?', hint: 'He means that every person is connected to every other person.' },
        { prompt: 'Write one sentence about what the Inspector teaches us about responsibility.', hint: 'Start with: The Inspector teaches us that responsibility is...' },
        { prompt: 'Explain how Priestley uses the Inspector to teach us about responsibility, using one quote.', hint: 'Name the quote, then say what it shows.' }
      ]
    }
  }, 'teacher', now - 2 * DAY);
  e.saveAssignment({
    id: 'sample_bio', source: 'teacher', title: 'Enzymes core practical', subject: 'Biology', priority: 'normal', dueAt: now + 3 * DAY,
    instructions: 'Write a short method and conclusion for the enzyme and pH practical.',
    steps: [
      { id: 'sample_bio_1', title: 'Write the method', estimateMin: 10 },
      { id: 'sample_bio_2', title: 'Write the conclusion', estimateMin: 10 }
    ],
    learn: {
      explanation: 'Enzymes are proteins that speed up reactions. Each enzyme has an active site that fits one substrate. If the pH is too high or too low, the enzyme changes shape and stops working. We say it has denatured.',
      workedExample: 'At pH 7, amylase breaks down starch quickly. At pH 10, the active site changes shape, so starch no longer fits and the reaction slows. This shows the enzyme has denatured.',
      practice: 'Explain why the reaction slows down at pH 10. Use the words “active site” and “denatured”.',
      faded: []
    }
  }, 'teacher', now - 2 * DAY);
  e.saveAssignment({
    id: 'sample_math', source: 'student', title: 'Revise fractions for Friday', subject: 'Maths', priority: 'normal', dueAt: now + 2 * DAY,
    instructions: 'Practise adding and subtracting fractions with different denominators.',
    steps: [
      { id: 'sample_math_1', title: 'Do five adding fractions questions', estimateMin: 12 },
      { id: 'sample_math_2', title: 'Do five subtracting fractions questions', estimateMin: 12 }
    ],
    learn: {
      explanation: 'To add or subtract fractions, the denominators must be the same. Find a common denominator, change each fraction, then add or subtract the numerators. Keep the denominator the same.',
      workedExample: '1/3 + 1/4. The common denominator is 12. 1/3 = 4/12 and 1/4 = 3/12. So 1/3 + 1/4 = 4/12 + 3/12 = 7/12.',
      practice: 'Work out 1/2 + 1/5. Show the common denominator first.',
      faded: []
    }
  }, 'student', now - 1 * DAY);

  function addCard(id, assignmentId, front, back, reason, source) {
    return e.addCard({ id: id, assignmentId: assignmentId, front: front, back: back, reason: reason }, source || 'teacher', now - 2 * DAY);
  }
  addCard('sample_card_eng_1', 'sample_eng', 'What does the Inspector mean by “We are members of one body”?', 'Everyone is connected, so we are all responsible for each other.', 'The Inspector says “we” to include everyone. He teaches that responsibility is shared, not passed on.');
  addCard('sample_card_eng_2', 'sample_eng', 'How does Priestley use the Inspector in An Inspector Calls?', 'As a moral voice who makes the family face their responsibility.', 'Priestley wrote the play after the Second World War. He uses the Inspector to speak for his own message about shared responsibility.');
  addCard('sample_card_bio_1', 'sample_bio', 'Why does an enzyme stop working at a very high pH?', 'Its active site changes shape, so the substrate no longer fits. The enzyme has denatured.', 'The active site fits only one substrate. A large pH change breaks the shape, so the reaction slows or stops.');
  addCard('sample_card_math_1', 'sample_math', 'What must be the same before you add two fractions?', 'The denominators.', 'You can only add the numerators when the denominators match. Change each fraction to a common denominator first.', 'student');

  function setProgress(cardId, p) {
    state.cardProgress[who + '::' + cardId] = Object.assign(Engine.helpers.defaultCardProgress(cardId, who), {
      createdAt: now - 2 * DAY, updatedAt: now - (p.daysAgo || 0) * DAY
    }, p, { studentName: who, cardId: cardId });
  }
  setProgress('sample_card_eng_1', { stage: 0, dueAt: now - 10 * MIN, reviews: 0, lapses: 0, lastRating: null, lastReviewedAt: null, mistake: false, daysAgo: 1 });
  setProgress('sample_card_eng_2', { stage: 1, dueAt: now + 2 * DAY, reviews: 1, lapses: 0, lastRating: 'good', lastReviewedAt: now - 1 * DAY, mistake: false, daysAgo: 1 });
  setProgress('sample_card_bio_1', { stage: 0, dueAt: now - 5 * MIN, reviews: 0, lapses: 0, lastRating: null, lastReviewedAt: null, mistake: false, daysAgo: 1 });
  setProgress('sample_card_math_1', { stage: 0, dueAt: now + 1 * DAY, reviews: 0, lapses: 0, lastRating: null, lastReviewedAt: null, mistake: false, daysAgo: 1 });

  // One finished focus session on the English task.
  const endedAt = now - 1 * HOUR;
  state.sessions.push(Engine.helpers.cleanSession({
    id: 'sample_session_1', assignmentId: 'sample_eng', stepId: 'sample_eng_1', kind: 'task', studentName: who,
    startedAt: endedAt - 25 * MIN, endedAt: endedAt, plannedSeconds: 25 * 60, actualSeconds: 25 * 60,
    onTaskSeconds: 24 * 60, offTaskSeconds: 60, leaveCount: 0, attempts: [], appsUsed: {},
    score: 96, endReason: 'completed', strict: false,
    recallNote: 'The Inspector says we are all connected.', teachBack: 'Priestley uses the Inspector to show that everyone shares responsibility for other people.', hadInterruption: false
  }));
  state.assignments.find(function (a) { return a.id === 'sample_eng'; }).studentProgress.stepsDone = { sample_eng_1: endedAt - 10 * MIN };

  // One submitted piece of work so Teacher view has something to mark.
  e.submitWork({
    assignmentId: 'sample_bio',
    text: 'Method: I cut potato into equal pieces and placed them in pH solutions from 4 to 10. I added hydrogen peroxide and timed the bubbles. Conclusion: the reaction was fastest at pH 7. At pH 10 the active site changed shape and the enzyme denatured.',
    recallNote: 'Enzymes have an active site that fits one substrate.',
    teachBack: 'The enzyme works fastest at the pH that fits its active site. At pH 10 the active site changes shape and the enzyme denatures.'
  }, now - 3 * HOUR);
  const sampleSub = state.submissions.find(function (sub) { return sub.assignmentId === 'sample_bio'; });
  if (sampleSub) {
    sampleSub.recallNote = 'Enzymes have an active site that fits one substrate.';
    sampleSub.teachBack = 'The enzyme works fastest at the pH that fits its active site. At pH 10 the active site changes shape and the enzyme denatures.';
  }

  state.meta.updatedAt = now - 1 * HOUR;
  return state;
}

module.exports = { buildSeed, buildSample, TEST_CODE, SAMPLE_CODE };
