/*
 * OnTask Trial Revision Planner (18 Dec 2026 to 21 Jan 2027).
 * Offline, deterministic and local-time. Builds study blocks around the
 * Week A / Week B school timetable, never over a school lesson or exam, weighs
 * subjects, links every block to a real OnTask resource, and reflows around
 * ticked, missed and weak topics. No network, no sound.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lesson-bank'), require('./mock-papers'));
  else root.OnTaskPlanner = factory(root.OnTaskLessonBank, root.OnTaskMockPapers);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Bank, MockPapers) {
  'use strict';

  const DAY = 86400000;
  // Percentage of weekly study time outside school lessons (sums to 100).
  const WEIGHTS = {
    'spanish': 13, 'geography': 13, 'english-literature': 13, 'english-language': 11, 'physics': 13,
    'chemistry': 10, 'biology': 7, 'maths': 4, 'computer-science': 8, 'design-technology': 8
  };
  const SUBJECT_LABELS = {
    'english-language': 'English Language', 'english-literature': 'English Literature', 'spanish': 'Spanish', 'physics': 'Physics',
    'chemistry': 'Chemistry', 'biology': 'Biology', 'geography': 'Geography', 'maths': 'Maths + FSMQ',
    'computer-science': 'Computer Science', 'design-technology': 'Design and Technology', 'imo': 'IMO training', 'icho': 'IChO / UKChO', 'bio': 'BIO Informatics Round 1', 'bbo': 'BBO Biology'
  };
  const EXAM_DATES = [
    { id: 'english-language', subject: 'english-language', title: 'English Language', y: 2027, m: 0, d: 7, h: 9, min: 0, durationMin: 120, paper: 'Trial exam' },
    { id: 'chemistry', subject: 'chemistry', title: 'Chemistry', y: 2027, m: 0, d: 8, h: 9, min: 0, durationMin: 120, paper: 'Core 90 min + Extension 30 min', note: 'One 120 minute paper: Core 90 minutes + Extension 30 minutes.' },
    { id: 'physics', subject: 'physics', title: 'Physics', y: 2027, m: 0, d: 11, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'spanish', subject: 'spanish', title: 'Spanish', y: 2027, m: 0, d: 12, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'english-literature', subject: 'english-literature', title: 'English Literature', y: 2027, m: 0, d: 12, h: 13, min: 30, durationMin: 90, paper: 'Trial exam' },
    { id: 'biology', subject: 'biology', title: 'Biology', y: 2027, m: 0, d: 13, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'geography', subject: 'geography', title: 'Geography', y: 2027, m: 0, d: 13, h: 11, min: 30, durationMin: 90, paper: 'Trial exam' },
    { id: 'maths', subject: 'maths', title: 'Maths A 4MA1H', y: 2027, m: 0, d: 14, h: 9, min: 0, durationMin: 90, paper: 'Trial exam · Paper 1H / 2H · calculator allowed' },
    { id: 'design-technology', subject: 'design-technology', title: 'DT 8552', y: 2027, m: 0, d: 14, h: 13, min: 30, durationMin: 90, paper: 'Trial exam · 8552/8555 · Paper 1 + NEA' },
    { id: 'computer-science', subject: 'computer-science', title: 'Computing 8525A', y: 2027, m: 0, d: 15, h: 9, min: 0, durationMin: 90, paper: 'Trial exam · Paper 1 / Paper 2 · C# examples' },
    { id: 'fsmq', subject: 'maths', title: 'FSMQ Additional Maths', y: 2027, m: 0, d: 15, h: 11, min: 30, durationMin: 90, paper: 'Trial exam', fsmq: true }
  ];
  const COMPETITIONS = [
    { id: 'bio-round-1', title: 'BIO Round 1', y: 2027, m: 0, d: 6, h: 9, min: 0, note: 'British Informatics Olympiad Round 1.' },
    { id: 'bbo-2027', title: 'British Biology Olympiad 2027', y: 2027, m: 0, d: 15, h: 9, min: 0, note: 'BBO 2027 runs 15–25 January 2027: two 45-minute multiple-choice papers. Separate from BIO Informatics Round 1 on 6 Jan.' },
    { id: 'ukcho-round-1', title: 'UKChO Round 1', y: 2027, m: 0, d: 21, h: 9, min: 0, note: 'UK Chemistry Olympiad Round 1.' },
    { id: 'bmo2-2028', title: 'BMO2 checkpoint', y: 2028, m: 0, d: 25, h: 9, min: 0, note: 'IMO 2028 track checkpoint (BMO2, January 2028). Keep IMO training going daily.' }
  ];

  function dateMs(y, m, d, h, min) { return new Date(y, m, d, h || 0, min || 0, 0, 0).getTime(); }
  function toMs(d, h, min) { return dateMs(d.getFullYear(), d.getMonth(), d.getDate(), h, min); }
  function keyOf(ms) { const d = new Date(ms); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayStart(ms) { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function fmtTime(ms) { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function startDay() { return dateMs(2026, 11, 18, 0, 0); }
  function endDay() { return dateMs(2027, 0, 21, 23, 59); }
  function examDate(e) { return dateMs(e.y, e.m, e.d, e.h, e.min); }

  // School timetable. Slot times in minutes from midnight. 'form' and 'pshe' are not exam subjects.
  const SLOT_TIMES = [
    { key: '0835', start: 8 * 60 + 35, end: 9 * 60, form: true },
    { key: '0900', start: 9 * 60, end: 9 * 60 + 30 }, { key: '0930', start: 9 * 60 + 30, end: 10 * 60 },
    { key: '1000', start: 10 * 60, end: 10 * 60 + 30 }, { key: '1030', start: 10 * 60 + 30, end: 11 * 60 },
    { key: '1120', start: 11 * 60 + 20, end: 11 * 60 + 50 }, { key: '1150', start: 11 * 60 + 50, end: 12 * 60 + 20 },
    { key: '1220', start: 12 * 60 + 20, end: 12 * 60 + 50 }, { key: '1250', start: 12 * 60 + 50, end: 13 * 60 + 20 },
    { key: '1440', start: 14 * 60 + 40, end: 15 * 60 + 10 }, { key: '1510', start: 15 * 60 + 10, end: 15 * 60 + 40 }
  ];
  const CODE_SUBJECT = { Ch2: 'chemistry', En4: 'english-language', Ph2: 'physics', Gy1: 'geography', Ma1: 'maths', Co1: 'computer-science', Sp1: 'spanish', By2: 'biology', Dt1: 'design-technology' };
  function cell(code, room) { return { code: code, subject: CODE_SUBJECT[code] || code, room: room || '' }; }
  function dayPlan(spec) {
    const out = {};
    SLOT_TIMES.forEach(function (t) { out[t.key] = null; });
    Object.keys(spec).forEach(function (k) { out[k] = spec[k]; });
    return out;
  }
  // Built from the real Week A / Week B screenshot, double periods two 30-minute slots.
  const DEFAULT_TIMETABLE = {
    A: {
      Mon: dayPlan({ '0835': { code: 'FORM', subject: 'form', room: 'En34' }, '0900': cell('Ch2', 'Ch48'), '0930': cell('Ch2', 'Ch48'), '1000': cell('En4', 'En34'), '1030': cell('En4', 'En34'), '1120': cell('Ph2', 'Ph11'), '1150': cell('Ph2', 'Ph11'), '1220': cell('Gy1', 'GY2.1'), '1250': cell('Gy1', 'GY2.1') }),
      Tue: dayPlan({ '0835': { code: 'Tutor', subject: 'form', room: 'Hy-2.52' }, '0900': cell('Ph2', 'Ph11'), '0930': cell('Ph2', 'Ph11'), '1000': cell('Ma1', 'Ma8'), '1030': cell('Ma1', 'Ma8'), '1120': cell('Ch2', 'Ch48'), '1150': cell('Ch2', 'Ch48'), '1220': cell('Co1', 'Ph15'), '1250': cell('Co1', 'Ph15'), '1440': cell('Sp1', 'MI76'), '1510': cell('Sp1', 'MI76') }),
      Wed: dayPlan({ '0835': { code: 'Tutor', subject: 'form', room: 'Hy-2.52' }, '0900': cell('By2', 'By63'), '0930': cell('By2', 'By63'), '1000': cell('En4', 'En34'), '1030': cell('En4', 'En34'), '1120': cell('Dt1', 'Design Studio 3'), '1150': cell('Dt1', 'Design Studio 3'), '1220': { code: 'PSHE', subject: 'pshe', room: 'GY2.1' }, '1250': { code: 'PSHE', subject: 'pshe', room: 'GY2.1' } }),
      Thu: dayPlan({ '0835': { code: 'Exam Hall', subject: 'form', room: 'Exam Hall' }, '0900': cell('En4', 'En34'), '0930': cell('En4', 'En34'), '1000': cell('Sp1', 'MI76'), '1030': cell('Sp1', 'MI76'), '1120': cell('Ma1', 'Ma5'), '1150': cell('Ma1', 'Ma5'), '1220': cell('Dt1', 'Design Studio 3'), '1250': cell('Dt1', 'Design Studio 3'), '1440': cell('Co1', 'Ph15'), '1510': cell('Co1', 'Ph15') }),
      Fri: dayPlan({ '0835': { code: 'FORM', subject: 'form', room: 'En34' }, '0900': cell('Co1', 'Ph15'), '0930': cell('Co1', 'Ph15'), '1000': cell('Gy1', 'GY3.1'), '1030': cell('Gy1', 'GY3.1'), '1120': cell('By2', 'By63'), '1150': cell('By2', 'By63'), '1220': cell('Sp1', 'MI76'), '1250': cell('Sp1', 'MI76'), '1440': cell('Ma1', 'Ma5'), '1510': cell('Ma1', 'Ma5') })
    },
    B: {
      Mon: dayPlan({ '0835': { code: 'FORM', subject: 'form', room: 'En34' }, '0900': cell('Ch2', 'Ch48'), '0930': cell('Ch2', 'Ch48'), '1000': cell('En4', 'En34'), '1030': cell('En4', 'En34'), '1120': cell('Ph2', 'Ph11'), '1150': cell('Ph2', 'Ph11'), '1220': cell('Gy1', 'GY2.1'), '1250': cell('Gy1', 'GY2.1') }),
      Tue: dayPlan({ '0835': { code: 'Tutor', subject: 'form', room: 'Hy-2.52' }, '0900': cell('Ph2', 'Ph11'), '0930': cell('Ph2', 'Ph11'), '1000': cell('Ma1', 'Ma8'), '1030': cell('Ma1', 'Ma8'), '1120': cell('Ch2', 'Ch48'), '1150': cell('Ch2', 'Ch48'), '1220': cell('En4', 'En34'), '1250': cell('En4', 'En34'), '1440': cell('Sp1', 'MI76'), '1510': cell('Sp1', 'MI76') }),
      Wed: dayPlan({ '0835': { code: 'Tutor', subject: 'form', room: 'Hy-2.52' }, '0900': cell('By2', 'By63'), '0930': cell('By2', 'By63'), '1000': cell('En4', 'En34'), '1030': cell('En4', 'En34'), '1120': cell('Dt1', 'Design Studio 3'), '1150': cell('Dt1', 'Design Studio 3'), '1220': cell('Gy1', 'GY3.3'), '1250': cell('Gy1', 'GY3.3') }),
      Thu: dayPlan({ '0835': { code: 'Exam Hall', subject: 'form', room: 'Exam Hall' }, '0900': cell('En4', 'En34'), '0930': cell('En4', 'En34'), '1000': cell('Sp1', 'MI76'), '1030': cell('Sp1', 'MI76'), '1120': cell('Ma1', 'Ma5'), '1150': cell('Ma1', 'Ma5'), '1220': cell('Dt1', 'Design Studio 3'), '1250': cell('Dt1', 'Design Studio 3'), '1440': cell('Co1', 'Ph15'), '1510': cell('Co1', 'Ph15') }),
      Fri: dayPlan({ '0835': { code: 'FORM', subject: 'form', room: 'En34' }, '0900': cell('Co1', 'Ph15'), '0930': cell('Co1', 'Ph15'), '1000': cell('Gy1', 'GY3.1'), '1030': cell('Gy1', 'GY3.1'), '1120': cell('By2', 'By63'), '1150': cell('By2', 'By63'), '1220': cell('Dt1', 'Design Studio 3'), '1250': cell('Dt1', 'Design Studio 3'), '1440': cell('Ma1', 'Ma5'), '1510': cell('Ma1', 'Ma5') })
    }
  };
  function cloneTimetable(tt) { return JSON.parse(JSON.stringify(tt || DEFAULT_TIMETABLE)); }

  // Week cycle: Monday 14 Dec 2026 is Week A; alternate each week.
  function weekLetter(d) {
    const monday = dayStart(d) - ((new Date(d).getDay() + 6) % 7) * DAY;
    const anchor = dayStart(dateMs(2026, 11, 14, 0, 0));
    const diff = Math.round((monday - anchor) / (7 * DAY));
    return ((diff % 2) + 2) % 2 === 0 ? 'A' : 'B';
  }
  function dayName(d) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(d).getDay()]; }
  function isHoliday(d) { const s = dayStart(d); return s >= dateMs(2026, 11, 19, 0, 0) && s <= dateMs(2027, 0, 4, 0, 0); }
  function examsOn(d) { const s = dayStart(d), e = s + DAY; return EXAM_DATES.map(function (x) { return Object.assign({}, x, { at: examDate(x), endsAt: examDate(x) + x.durationMin * 60000 }); }).filter(function (x) { return x.at >= s && x.at < e; }); }
  function competitionsOn(d) { const s = dayStart(d), e = s + DAY; return COMPETITIONS.map(function (x) { const at = dateMs(x.y, x.m, x.d, x.h, x.min); return Object.assign({}, x, { at: at }); }).filter(function (x) { return x.at >= s && x.at < e; }); }
  function schoolBlocksOn(d, timetable) {
    const day = dayName(d);
    if (day === 'Sat' || day === 'Sun' || isHoliday(d) || examsOn(d).length) return [];
    const wk = weekLetter(d);
    const plan = ((timetable || DEFAULT_TIMETABLE)[wk] || {})[day] || {};
    const s = dayStart(d);
    return SLOT_TIMES.filter(function (t) { return plan[t.key] && plan[t.key].subject && plan[t.key].subject !== 'form' && plan[t.key].subject !== 'pshe'; }).map(function (t) {
      const c = plan[t.key];
      return { start: s + t.start * 60000, end: s + t.end * 60000, subject: c.subject, code: c.code, room: c.room || '', slot: t.key };
    });
  }
  function overlaps(aStart, aEnd, bStart, bEnd) { return aStart < bEnd && bStart < aEnd; }

  /* ---------- topic checklists ---------- */
  function topic(id, title, lessonId, extra) {
    const o = extra || {};
    return Object.assign({ id: id, title: title, lessonId: lessonId || null, topic: o.topic || '', resource: o.resource || (lessonId ? { type: 'lesson', lessonId: lessonId } : { type: 'generate', topic: o.topic || title }), core: o.core !== false, bold: !!o.bold, tier: o.bold ? 'Extension' : 'Core', tierLabel: o.bold ? 'Extension (bold)' : 'Core (non-bold)', excluded: !!o.excluded, summer: !!o.summer, trial: !o.excluded && !o.summer && o.trial !== false, examWindow: o.excluded ? '' : (o.summer ? 'Summer exams' : 'January trial'), trialLabel: o.excluded ? '' : (o.summer ? 'Summer exams (not in January trial)' : 'January trial list'), note: o.note || '' }, extra || {});
  }
  const CHECKLISTS = {
    'physics': [
      topic('phy-forces', 'Forces and motion (Edexcel iGCSE Physics 4PH1 section 1)', 'physics-course-forces-units-scalars-vectors'),
      topic('phy-momentum', 'Momentum, collisions and impulse (4PH1 section 1)', 'physics-course-forces-momentum'),
      topic('phy-energy', 'Energy stores, transfers and efficiency (4PH1 section 4)', 'physics-course-energy-stores-transfers'),
      topic('phy-electricity', 'Electricity: circuits, charge and mains (4PH1 section 2)', 'physics-course-elec-current-charge'),
      topic('phy-solids', 'Solids, liquids and gases / thermal physics (4PH1 section 5)', 'physics-course-slg-density'),
      topic('phy-waves', 'Waves and the electromagnetic spectrum (4PH1 section 3)', 'physics-course-waves-types'),
      topic('phy-circuits', 'Magnetism and electromagnetism / circuits (4PH1 section 6)', 'physics-course-mag-magnets-fields'),
      topic('phy-radioactivity', 'Radioactivity and particles (4PH1 section 7)', 'physics-course-rad-alpha-beta-gamma'),
      topic('phy-astrophysics', 'Astrophysics (4PH1 section 8)', 'physics-course-astro-scale-universe'),
      topic('phy-maths-skills', 'Maths skills appendix (4PH1 Appendix 4)', 'physics-course-math-units-prefixes'),
      topic('phy-summer-specific-heat', 'Specific heat capacity — summer exams (not in January trial)', 'physics-course-slg-specific-heat-capacity', { summer: true, trial: false }),
      topic('phy-summer-gas-laws', 'Gas law equations — summer exams (not in January trial)', 'physics-course-slg-gas-law-pressure-temperature', { summer: true, trial: false }),
      topic('phy-summer-transformers', 'Transformers — summer exams (not in January trial)', 'physics-course-mag-transformers', { summer: true, trial: false }),
      topic('phy-excluded-black-body', 'Black body radiation curves (excluded point on the revision list — black cross)', null, { excluded: true, topic: 'Excluded point: do not schedule', resource: { type: 'generate', topic: 'GCSE Physics black body radiation' } }),
      topic('phy-excluded-fission-detail', 'Nuclear fission reactor details (excluded point — black cross)', null, { excluded: true, topic: 'Excluded point: do not schedule', resource: { type: 'generate', topic: 'GCSE Physics fission reactor detail' } })
    ],
    'chemistry': [
      topic('chem-states', 'States of matter and kinetic theory', 'chemistry-course-states-particles', { core: true, bold: false }),
      topic('chem-states-separating', 'Separating mixtures and solubility', 'chemistry-course-states-distillation', { core: true, bold: false }),
      topic('chem-atomic', 'Atomic structure', 'chemistry-course-atomic-subatomic-particles', { core: true, bold: false }),
      topic('chem-bonding', 'Bonding: ionic, covalent and structure', 'chemistry-course-bonding-ionic-lattice', { core: true, bold: false }),
      topic('chem-covalent', 'Covalent bonding and giant structures', 'chemistry-course-bonding-covalent-bond', { core: true, bold: false }),
      topic('chem-structure', 'Structure and bonding: metallic, giant covalent and properties', 'chemistry-course-bonding-metallic', { core: false, bold: true }),
      topic('chem-tests', 'Tests for ions and gases', 'chemistry-course-tests-gases-hydrogen-oxygen', { core: true, bold: false }),
      topic('chem-tests-anions', 'Flame tests and tests for cations and anions', 'chemistry-course-tests-flame', { core: true, bold: false }),
      topic('chem-periodic', 'Periodic table, Group 1 and Group 7', 'chemistry-course-periodic-groups-trends', { core: true, bold: false }),
      topic('chem-group-trends-ext', 'Group 1 and Group 7 reactivity: electron explanations', 'chemistry-course-periodic-group1-electrons', { core: false, bold: true }),
      topic('chem-reactivity', 'Reactivity series and redox', 'chemistry-course-reactivity-series', { core: true, bold: false }),
      topic('chem-extraction', 'Extracting metals and alloys', 'chemistry-course-reactivity-extraction', { core: false, bold: true }),
      topic('chem-gases', 'Gases in the atmosphere', 'chemistry-course-atmosphere-composition', { core: true, bold: false }),
      topic('chem-formulae', 'Formulae, equations and mole calculations', 'chemistry-course-formulae-word-equations', { core: true, bold: false }),
      topic('chem-calculations', 'Calculations: moles, masses and concentrations', 'chemistry-course-formulae-moles', { core: true, bold: false }),
      topic('chem-calculations-ext', 'Calculations: concentration and gas volumes', 'chemistry-course-formulae-concentration', { core: false, bold: true }),
      topic('chem-organic', 'Organic chemistry: crude oil, alkanes, alkenes and polymers', 'chemistry-course-organic-crude-oil', { core: true, bold: false }),
      topic('chem-organic-ext', 'Organic chemistry: alcohols, carboxylic acids and condensation polymers', 'chemistry-course-organic-alcohols', { core: false, bold: true }),
      topic('chem-acids', 'Acids, bases and salts', 'chemistry-course-acids-indicators', { core: true, bold: false }),
      topic('chem-acids-titration', 'Titration and preparing salts', 'chemistry-course-acids-titration', { core: false, bold: true }),
      topic('chem-electrolysis', 'Electrolysis', 'chemistry-course-other-electrolysis-molten', { core: false, bold: true }),
      topic('chem-energetics', 'Energetics: exothermic and endothermic reactions', 'chemistry-course-other-energetics-exo-endo', { core: true, bold: false }),
      topic('chem-rates', 'Rates of reaction and equilibrium', 'chemistry-course-other-rates', { core: true, bold: false }),
      topic('chem-equilibrium-ext', 'Equilibrium: position of equilibrium and the Haber process', 'chemistry-course-other-equilibrium-conditions', { core: false, bold: true })
    ],
    'spanish': [
      topic('sp-listening', 'Listening practice (Christmas Holiday Revision sheet)', 'languages-spanish-preterite-gcse', { topic: 'GCSE Spanish listening practice', resource: { type: 'generate', topic: 'GCSE Spanish listening practice' } }),
      topic('sp-reading', 'Reading practice', 'spanish-comparatives-gcse', { topic: 'GCSE Spanish reading practice', resource: { type: 'generate', topic: 'GCSE Spanish reading practice' } }),
      topic('sp-writing', 'Writing: 130–150 words', null, { topic: 'GCSE Spanish 130-150 word writing task', resource: { type: 'generate', topic: 'GCSE Spanish writing 130-150 words' } }),
      topic('sp-grammar-tenses', 'Grammar: preterite, imperfect, future and ser/estar', 'languages-spanish-preterite-gcse'),
      topic('sp-grammar-connectives', 'Grammar: comparatives, connectives and opinions', 'spanish-comparatives-gcse'),
      topic('sp-vocab', 'Core vocabulary list', 'spanish-near-future-gcse', { topic: 'GCSE Spanish core vocabulary', resource: { type: 'generate', topic: 'GCSE Spanish core vocabulary list' } }),
      topic('sp-subjunctive', 'Subjunctive and higher grammar', 'spanish-subjunctive-a:A'),
      topic('sp-vocab-core', 'Vocabulary deck: Edexcel IGCSE Minimum Core Vocabulary (1,721 terms)', 'spanish-vocab-core'),
      topic('sp-vocab-wow', "Vocabulary deck: Spanish GCSE 'WOW' Phrases", 'spanish-vocab-wow'),
      topic('sp-vocab-environment', 'Vocabulary deck: Environment (06 Environment SB01-06)', 'spanish-vocab-environment'),
      topic('sp-vocab-time', 'Vocabulary deck: Time Expressions', 'spanish-vocab-time'),
      topic('sp-vocab-e1', 'Vocabulary deck: Special Occasions', 'spanish-vocab-e1'),
      topic('sp-vocab-e2', 'Vocabulary deck: Hobbies, Interests, Sports & Exercise', 'spanish-vocab-e2'),
      topic('sp-vocab-e3', 'Vocabulary deck: Shopping & Money Matters', 'spanish-vocab-e3'),
      topic('sp-vocab-e4', 'Vocabulary deck: Accidents, Injuries, Common Ailments & Health Issues', 'spanish-vocab-e4'),
      topic('sp-vocab-e5', 'Vocabulary deck: Food & Drink', 'spanish-vocab-e5'),
      topic('sp-vocab-d2', 'Vocabulary deck: Weather & Climate', 'spanish-vocab-d2'),
      topic('sp-vocab-d3', 'Vocabulary deck: Travel & Transport', 'spanish-vocab-d3'),
      topic('sp-vocab-c1', 'Vocabulary deck: House & Home', 'spanish-vocab-c1'),
      topic('sp-vocab-c2', 'Vocabulary deck: Daily Routines & Helping at Home', 'spanish-vocab-c2'),
      topic('sp-vocab-c3', 'Vocabulary deck: Role Models', 'spanish-vocab-c3'),
      topic('sp-vocab-c4', 'Vocabulary deck: Relationships with Family & Friends', 'spanish-vocab-c4'),
      topic('sp-vocab-c5', 'Vocabulary deck: Childhood', 'spanish-vocab-c5'),
      topic('sp-vocab-b1', 'Vocabulary deck: School Life & Routine', 'spanish-vocab-b1'),
      topic('sp-vocab-b2', 'Vocabulary deck: School Rules & Pressures', 'spanish-vocab-b2'),
      topic('sp-vocab-b4', 'Vocabulary deck: Work, Careers & Volunteering', 'spanish-vocab-b4'),
      topic('sp-vocab-b5', 'Vocabulary deck: Future Plans', 'spanish-vocab-b5')
    ],
    'english-language': [
      topic('enla-p1-read-overview', 'Paper 1 · Reading non-fiction: overview and exam method', 'english-language-course-lang-p1-reading-overview', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-language', 'Paper 1 · Analysing language: word choice, technique and effect', 'english-language-course-language-analysis', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-structure', 'Paper 1 · Analysing structure: openings, shifts and whole-text shape', 'english-language-course-structure-analysis', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-evaluating', 'Paper 1 · Evaluating texts and forming a critical judgement', 'english-language-course-evaluating-texts', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-unseen', 'Paper 1 · Unseen 20th/21st-century non-fiction extract', 'english-language-course-unseen-extract', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-adichie', 'Paper 1 · The Danger of a Single Story — Adichie', 'english-language-course-lang-p1-anthology-dangers-single-story', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-alagiah', 'Paper 1 · A Passage to Africa — Alagiah', 'english-language-course-anthology-passage-to-africa', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-herbert', 'Paper 1 · The Explorer\'s Daughter — Herbert', 'english-language-course-anthology-explorers-daughter', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-morris', 'Paper 1 · Explorers, or boys messing about? — Morris', 'english-language-course-anthology-explorers-or-boys', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-ralston', 'Paper 1 · 127 Hours — Ralston', 'english-language-course-anthology-127-hours', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-zephaniah', 'Paper 1 · Young and dyslexic? — Zephaniah', 'english-language-course-anthology-young-dyslexic', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-levine', 'Paper 1 · A Game of Polo with a Headless Goat — Levine', 'english-language-course-anthology-game-of-polo', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-zeppa', 'Paper 1 · Beyond the Sky and the Earth — Zeppa', 'english-language-course-anthology-beyond-sky-earth', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-macdonald', 'Paper 1 · H is for Hawk — Macdonald', 'english-language-course-anthology-h-is-for-hawk', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-yenmah', 'Paper 1 · Chinese Cinderella — Yen Mah', 'english-language-course-anthology-chinese-cinderella', { paper: 1, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p1-trans-overview', 'Paper 1 · Transactional writing: audience, purpose and form', 'english-language-course-transactional-overview', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-letter', 'Paper 1 · Transactional writing: formal letter', 'english-language-course-transactional-letter', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-speech', 'Paper 1 · Transactional writing: speech', 'english-language-course-transactional-speech', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p1-trans-model', 'Paper 1 · Transactional writing: 45-mark workshop and model answer', 'english-language-course-transactional-model-answer', { paper: 1, englishSubject: 'Language' }),
      topic('enla-p2-overview', 'Paper 2 · Poetry and prose 30-mark essay overview', 'english-language-course-p2-exam-overview', { paper: 2, englishSubject: 'Language' }),
      topic('enla-p2-comparing', 'Paper 2 · Comparing poems and prose: short embedded quotations', 'english-language-course-comparing-poems-prose', { paper: 2, englishSubject: 'Language' }),
      topic('enla-p2-disabled', 'Paper 2 · Disabled — Wilfred Owen', 'english-language-course-disabled', { paper: 2, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p2-story-hour', 'Paper 2 · The Story of an Hour — Kate Chopin', 'english-language-course-story-of-an-hour', { paper: 2, englishSubject: 'Language', anthology: true, rich: true }),
      topic('enla-p2-imaginative', 'Paper 2 · Imaginative writing: planning, purpose and hooks', 'english-language-course-imaginative-overview-planning', { paper: 2, englishSubject: 'Language' }),
      topic('enla-p2-imaginative-model', 'Paper 2 · Imaginative writing: SPaG and a 30-mark model response', 'english-language-course-imaginative-spag-model', { paper: 2, englishSubject: 'Language' }),
      topic('enla-p3-coursework', 'Paper 3 · Coursework: poetry and prose essay assignment', 'english-language-course-p3-coursework-poetry-prose', { paper: 3, englishSubject: 'Language' })
    ],
    'english-literature': [
      topic('enlt-macbeth-context', 'Paper 2 · Macbeth context: Jacobean England, witchcraft and kingship', 'english-literature-course-macbeth-context', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-plot', 'Paper 2 · Macbeth plot overview and tragic structure', 'english-literature-course-macbeth-plot-overview', { paper: 2, englishSubject: 'Literature' }),
      topic('enlt-macbeth-act1-witches', 'Paper 2 · Macbeth Act 1: witches, prophecy and bravery', 'english-literature-course-macbeth-act1-witches-bravery', { paper: 2, englishSubject: 'Literature' }),
      topic('enlt-macbeth-act1-lady', 'Paper 2 · Macbeth Act 1: Duncan, Malcolm and Lady Macbeth', 'english-literature-course-macbeth-act1-duncan-lady-macbeth', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-act2-dagger', 'Paper 2 · Macbeth Act 2: the dagger, murder and guilt', 'english-literature-course-macbeth-act2-dagger-murder', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-act3-banquet', 'Paper 2 · Macbeth Act 3: Banquo\'s murder and the banquet ghost', 'english-literature-course-macbeth-act3-banquo-banquet', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-act4-macduff', 'Paper 2 · Macbeth Act 4: Macduff\'s family, Malcolm and Macduff', 'english-literature-course-macbeth-act4-macduff-family', { paper: 2, englishSubject: 'Literature' }),
      topic('enlt-macbeth-act5-sleep', 'Paper 2 · Macbeth Act 5: Lady Macbeth\'s sleepwalking and guilt', 'english-literature-course-macbeth-act5-sleepwalking', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-lady', 'Paper 2 · Macbeth: Lady Macbeth — power, manipulation and guilt', 'english-literature-course-macbeth-character-lady-macbeth', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-ambition', 'Paper 2 · Macbeth: ambition and its consequences', 'english-literature-course-macbeth-theme-ambition', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-guilt', 'Paper 2 · Macbeth: guilt, blood and conscience', 'english-literature-course-macbeth-theme-guilt', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-macbeth-essay', 'Paper 2 · Macbeth: extract question, whole-text essay and model paragraphs', 'english-literature-course-macbeth-extract-essay-skills', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-context', 'Paper 2 · An Inspector Calls context: 1912, 1945, class and gender', 'english-literature-course-inspector-context', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-plot', 'Paper 2 · An Inspector Calls plot overview and dramatic structure', 'english-literature-course-inspector-plot-overview', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-act1', 'Paper 2 · An Inspector Calls Act 1: the engagement dinner and the Inspector', 'english-literature-course-inspector-act1-arrival', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-act2', 'Paper 2 · An Inspector Calls Act 2: Gerald and Mrs Birling', 'english-literature-course-inspector-act2-gerald-mrs-birling', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-act3', 'Paper 2 · An Inspector Calls Act 3: Eric, the final speech and the twist', 'english-literature-course-inspector-act3-eric-final', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-character', 'Paper 2 · An Inspector Calls: the Inspector — mouthpiece and presence', 'english-literature-course-inspector-character-inspector', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-sheila', 'Paper 2 · An Inspector Calls: Sheila — change, guilt and responsibility', 'english-literature-course-inspector-character-sheila', { paper: 2, englishSubject: 'Literature' }),
      topic('enlt-inspector-responsibility', 'Paper 2 · An Inspector Calls: responsibility and social duty', 'english-literature-course-inspector-theme-responsibility', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-class', 'Paper 2 · An Inspector Calls: class and social hierarchy', 'english-literature-course-inspector-theme-class', { paper: 2, englishSubject: 'Literature' }),
      topic('enlt-inspector-quotes', 'Paper 2 · An Inspector Calls: key quotations and quotation recognition', 'english-literature-course-inspector-key-quotations', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-inspector-essay', 'Paper 2 · An Inspector Calls: extract question, essay and model paragraphs', 'english-literature-course-inspector-extract-essay-skills', { paper: 2, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-context', 'Paper 1 · Klara and the Sun context: AI, gene editing and loneliness', 'english-literature-course-klara-context', { paper: 1, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-narrator', 'Paper 1 · Klara and the Sun: Klara\'s limited narrative viewpoint', 'english-literature-course-klara-narrative-viewpoint', { paper: 1, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-part1', 'Paper 1 · Klara and the Sun Part 1: the store, Manager and Josie\'s choice', 'english-literature-course-klara-plot-part1-store', { paper: 1, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-part3', 'Paper 1 · Klara and the Sun Part 3: Mother, Rick and the portrait sessions', 'english-literature-course-klara-plot-part3-portraits', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-klara-part4', 'Paper 1 · Klara and the Sun Part 4: Josie\'s illness and the Sun', 'english-literature-course-klara-plot-part4-illness', { paper: 1, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-part6', 'Paper 1 · Klara and the Sun Part 6: the ending and Klara\'s reflection', 'english-literature-course-klara-plot-part6-ending', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-klara-character', 'Paper 1 · Klara and the Sun: Klara — observer, carer and AI consciousness', 'english-literature-course-klara-character-klara', { paper: 1, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-josie', 'Paper 1 · Klara and the Sun: Josie — loneliness, adolescence and hope', 'english-literature-course-klara-character-josie', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-klara-mother', 'Paper 1 · Klara and the Sun: Mother — love, control and grief', 'english-literature-course-klara-character-mother', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-klara-human', 'Paper 1 · Klara and the Sun: what it means to be human', 'english-literature-course-klara-theme-human', { paper: 1, englishSubject: 'Literature', rich: true }),
      topic('enlt-klara-ai', 'Paper 1 · Klara and the Sun: technology, AI and the Sun', 'english-literature-course-klara-theme-technology-ai', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-poetry-overview', 'Paper 1 · Anthology poetry overview and comparison map', 'english-literature-course-poetry-anthology-overview', { paper: 1, englishSubject: 'Literature', anthology: true }),
      topic('enlt-poetry-compare', 'Paper 1 · Comparing poems: thesis, paragraphs and short quotations', 'english-literature-course-comparing-poems-workshop', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-poetry-unseen', 'Paper 1 · Unseen poetry: meaning, method and effect', 'english-literature-course-unseen-poetry-approaches', { paper: 1, englishSubject: 'Literature' }),
      topic('enlt-war-photographer', 'Paper 1 · War Photographer by Carol Ann Duffy', 'english-literature-course-war-photographer', { paper: 1, englishSubject: 'Literature', anthology: true, rich: true }),
      topic('enlt-my-last-duchess', 'Paper 1 · My Last Duchess by Robert Browning', 'english-literature-course-my-last-duchess', { paper: 1, englishSubject: 'Literature', anthology: true, rich: true }),
      topic('enlt-sonnet-116', 'Paper 1 · Sonnet 116 by William Shakespeare', 'english-literature-course-sonnet-116', { paper: 1, englishSubject: 'Literature', anthology: true, rich: true }),
      topic('enlt-la-belle-dame', 'Paper 1 · La Belle Dame sans Merci by John Keats', 'english-literature-course-la-belle-dame-sans-merci', { paper: 1, englishSubject: 'Literature', anthology: true, rich: true }),
      topic('enlt-30-mark-essay', 'Paper 1 · Writing a 30-mark essay: thesis, argument and model paragraphs', 'english-literature-course-lit-30-mark-essay', { paper: 1, englishSubject: 'Literature', rich: true })
    ],
    'biology': [
      topic('bio-living-organisms', 'Characteristics and variety of living organisms (4BI1 section 1)', 'biology-course-characteristics-living-organisms'),
      topic('bio-cells-stem', 'Cell structure, differentiation and stem cells (4BI1 2.1-2.6B)', 'biology-course-stem-cells', { triple: true, note: 'Includes Triple Award only (B) stem cell statements 2.5B and 2.6B.' }),
      topic('bio-molecules-food', 'Biological molecules and food tests (4BI1 2.7-2.9)', 'biology-course-food-tests-practical', { practical: true }),
      topic('bio-enzymes', 'Enzymes, enzyme action and temperature/pH core practicals (4BI1 2.10-2.14B)', 'biology-course-enzyme-ph-practical', { triple: true, practical: true, note: '2.14B is Triple Award only (B); 2.12 and 2.14B are core practicals.' }),
      topic('bio-movement', 'Diffusion, osmosis, active transport and surface area to volume ratio (4BI1 2.15-2.16)', 'biology-course-exchange-surfaces-sav', { rich: true }),
      topic('bio-osmosis-practical', 'Osmosis core practical (4BI1 2.17)', 'biology-course-osmosis-practical', { practical: true }),
      topic('bio-photosynthesis', 'Photosynthesis, limiting factors and leaf structure (4BI1 2.18-2.21)', 'biology-course-photosynthesis-limiting-factors', { rich: true }),
      topic('bio-leaf-mineral', 'Leaf structure, mineral ions and gas exchange (4BI1 2.21-2.22)', 'biology-course-mineral-ions', { rich: true }),
      topic('bio-photosynthesis-practical', 'Photosynthesis core practical (4BI1 2.23)', 'biology-course-photosynthesis-practical', { practical: true, rich: true }),
      topic('bio-human-nutrition', 'Balanced diet, digestion, bile and absorption (4BI1 2.24-2.32)', 'biology-course-bile-liver-gallbladder', { rich: true }),
      topic('bio-energy-food-practical', 'Energy in food core practical (4BI1 2.33B)', 'biology-course-energy-in-food-practical', { triple: true, practical: true }),
      topic('bio-respiration', 'Respiration, ATP and respiration core practical (4BI1 2.34-2.39)', 'biology-course-respiration-practical', { practical: true }),
      topic('bio-plant-gas-exchange', 'Gas exchange in plants and hydrogencarbonate core practical (4BI1 2.40B-2.45B)', 'biology-course-hydrogencarbonate-practical', { triple: true, practical: true, rich: true }),
      topic('bio-human-gas-exchange', 'Human gas exchange, ventilation, smoking and breathing core practical (4BI1 2.46-2.50)', 'biology-course-breathing-practical', { practical: true }),
      topic('bio-plant-transport', 'Xylem, phloem, transpiration and potometer core practical (4BI1 2.51-2.58B)', 'biology-course-potometer-practical', { triple: true, practical: true, rich: true }),
      topic('bio-human-transport', 'Blood, heart, vessels, immunity and circulation (4BI1 2.59-2.69)', 'biology-course-vaccination-immunity', { triple: true, note: 'Includes Triple Award only (B) statements 2.63B and 2.64B.' }),
      topic('bio-plant-reproduction', 'Flowering plant reproduction, pollination, pollen tube and seed germination (4BI1 3.1-3.7)', 'biology-course-insect-wind-pollination', { rich: true, note: 'The course also includes the 3.5 seed germination core practical in its own lesson.' }),
      topic('bio-human-reproduction', 'Human reproduction, menstrual cycle hormones and pregnancy (4BI1 3.8-3.13)', 'biology-course-menstrual-hormones-fsh-lh', { triple: true, rich: true, note: '3.10B FSH and LH is Triple Award only (B).' }),
      topic('bio-inheritance', 'DNA, RNA, protein synthesis, inheritance, cell division, mutation and selection (4BI1 3.14-3.39)', 'biology-course-monohybrid-inheritance', { note: 'Includes Triple Award only (B) statements 3.16B-3.18B, 3.21B and 3.35B-3.37B.' }),
      topic('bio-ecology', 'Ecology, energy transfer, carbon and nitrogen cycles, pollution and deforestation (4BI1 4.1-4.18B)', 'biology-course-eutrophication', { rich: true, note: 'The course also covers the 4.2 and 4.4B quadrat core practicals and the Triple Award only (B) statements 4.3B, 4.4B, 4.11B and 4.18B in their own lessons.' }),
      topic('bio-resources', 'Food production, microorganisms, fermenters, selective breeding, genetic engineering and cloning (4BI1 5.1-5.14, 5.17B-5.19B)', 'biology-course-industrial-fermenter', { rich: true, note: 'The course also covers the 5.6 yeast core practical and Triple Award only (B) statements 5.9B and 5.17B-5.19B in their own lessons. The school trial list does not include 5.15, 5.16 or 5.20B.' })
    ],
    'geography': [
      topic('geo-plate-margins', 'Paper 1 · Tectonic hazards: plate margins, earthquakes and volcanoes (3.1.1.2)', 'geography-course-plate-margins', { paper: 1 }),
      topic('geo-tectonics-chile', 'Paper 1 · Chile 2010 earthquake case study (3.1.1.2)', 'geography-course-chile-earthquake-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-tectonics-nepal', 'Paper 1 · Nepal 2015 earthquake case study (3.1.1.2)', 'geography-course-nepal-earthquake-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-living-risk', 'Paper 1 · Living with tectonic risk and management (3.1.1.2)', 'geography-course-living-with-tectonic-risk', { paper: 1 }),
      topic('geo-atmos-circulation', 'Paper 1 · Global atmospheric circulation (3.1.1.3)', 'geography-course-global-atmospheric-circulation', { paper: 1 }),
      topic('geo-tropical-storms', 'Paper 1 · Tropical storms: formation, structure and management (3.1.1.3)', 'geography-course-tropical-storm-formation', { paper: 1 }),
      topic('geo-typhoon-haiyan', 'Paper 1 · Typhoon Haiyan 2013 case study (3.1.1.3)', 'geography-course-typhoon-haiyan-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-uk-weather', 'Paper 1 · UK weather hazards and the 2022 heatwave and drought (3.1.1.3)', 'geography-course-uk-heatwave-drought-2022-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-climate-causes', 'Paper 1 · Climate change: evidence and natural and human causes (3.1.1.4)', 'geography-course-climate-change-human-causes', { paper: 1 }),
      topic('geo-climate-responses', 'Paper 1 · Climate change: effects, mitigation and adaptation (3.1.1.4)', 'geography-course-climate-change-mitigation', { paper: 1 }),
      topic('geo-ecosystems', 'Paper 1 · Ecosystems, food webs and biomes (3.1.2.1)', 'geography-course-ecosystems-components', { paper: 1 }),
      topic('geo-malaysia-rainforest', 'Paper 1 · Tropical rainforests and Malaysia case study (3.1.2.2)', 'geography-course-malaysia-rainforest-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-thar-desert', 'Paper 1 · Hot deserts and Thar Desert case study (3.1.2.3)', 'geography-course-thar-desert-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-svalbard', 'Paper 1 · Cold environments and Svalbard case study (3.1.2.4)', 'geography-course-svalbard-cold-environment-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-rivers', 'Paper 1 · UK rivers: processes, landforms and River Tees case study (3.1.3.3)', 'geography-course-river-tees-valley-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-river-flooding', 'Paper 1 · River flooding, hydrographs and Boscastle case study (3.1.3.3)', 'geography-course-boscastle-flood-management-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-coasts', 'Paper 1 · UK coasts: waves, landforms and Swanage Bay case study (3.1.3.2)', 'geography-course-swanage-bay-coast-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-lyme-regis', 'Paper 1 · Coastal management and Lyme Regis case study (3.1.3.2)', 'geography-course-lyme-regis-coastal-management-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-glaciation', 'Paper 1 · Glaciation landforms and Lake District case study (3.1.3.4)', 'geography-course-lake-district-glacial-tourism-case-study', { paper: 1, caseStudy: true, rich: true }),
      topic('geo-urbanisation', 'Paper 2 · Global urbanisation, push and pull factors and megacities (3.2.1)', 'geography-course-global-urbanisation', { paper: 2 }),
      topic('geo-lagos', 'Paper 2 · Lagos, Nigeria urban case study (3.2.1)', 'geography-course-lagos-city-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-rio-favela', 'Paper 2 · Rio Favela Bairro case study (3.2.1)', 'geography-course-rio-favela-bairro-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-london', 'Paper 2 · London urban case study (3.2.1)', 'geography-course-london-city-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-stratford', 'Paper 2 · Stratford and Queen Elizabeth Olympic Park regeneration (3.2.1)', 'geography-course-stratford-olympic-park-regeneration-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-urban-sustainability', 'Paper 2 · Sustainable urban living and BedZED (3.2.1)', 'geography-course-bedzed-sustainable-urban-living-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-urban-challenges', 'Paper 2 · Squatter settlements, traffic and pollution (3.2.1)', 'geography-course-squatter-settlements', { paper: 2 }),
      topic('geo-development-gap', 'Paper 2 · Development gap: indicators, causes and uneven development (3.2.2)', 'geography-course-development-indicators', { paper: 2 }),
      topic('geo-kenya-tourism', 'Paper 2 · Reducing the development gap: Kenya tourism case study (3.2.2)', 'geography-course-kenya-tourism-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-nigeria', 'Paper 2 · Nigeria NEE case study and TNCs (3.2.2)', 'geography-course-nigeria-tncs-aid-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-uk-economy', 'Paper 2 · UK economy: post-industrial change and Nissan Sunderland (3.2.2)', 'geography-course-nissan-sunderland-sustainable-manufacturing-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-uk-infrastructure', 'Paper 2 · UK infrastructure, north-south divide and rural change (3.2.2)', 'geography-course-uk-infrastructure-improvements', { paper: 2 }),
      topic('geo-resources-uk', 'Paper 2 · UK food, water and energy management (3.2.3.1)', 'geography-course-uk-resources-overview', { paper: 2 }),
      topic('geo-food-security', 'Paper 2 · Global food security and India Green Revolution (3.2.3.2)', 'geography-course-india-green-revolution-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-water-security', 'Paper 2 · Global water security and China South-North Water Transfer (3.2.3.3)', 'geography-course-china-south-north-water-transfer-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-energy-security', 'Paper 2 · Global energy security and North Sea oil and gas (3.2.3.4)', 'geography-course-north-sea-oil-gas-case-study', { paper: 2, caseStudy: true, rich: true }),
      topic('geo-paper3-issue', 'Paper 3 · Issue evaluation and analysing the pre-release booklet (3.3.1)', 'geography-course-issue-evaluation-paper3', { paper: 3 }),
      topic('geo-fieldwork-enquiry', 'Paper 3 · Fieldwork enquiry, sampling and methods (3.3.2)', 'geography-course-fieldwork-enquiry-process', { paper: 3 }),
      topic('geo-fieldwork-data', 'Paper 3 · Fieldwork data presentation, analysis and evaluation (3.3.2)', 'geography-course-fieldwork-analysis-conclusions', { paper: 3 }),
      topic('geo-map-skills', 'Paper 3 · Map skills: OS grid references, scale, direction and relief (3.4.1)', 'geography-course-map-skills-os-grid-references', { paper: 3, skills: true }),
      topic('geo-graph-data-skills', 'Paper 3 · Graph, numerical and statistical data skills (3.4.2-3.4.4)', 'geography-course-graph-skills-construct-interpret', { paper: 3, skills: true }),
      topic('geo-photo-gis', 'Paper 3 · Photograph, field sketch, GIS and qualitative skills (3.4.1, 3.4.5)', 'geography-course-photograph-field-sketch-skills', { paper: 3, skills: true }),
      topic('geo-9-mark', 'Paper 3 · Command words and 9-mark case study answers (3.4.6)', 'geography-course-command-words-9-mark-case-study-questions', { paper: 3, skills: true }),
      topic('geo-exam-papers', 'Paper 3 · Paper 1, Paper 2 and Paper 3 exam skills (3.4.6)', 'geography-course-geography-paper3-exam-skills', { paper: 3, skills: true })
    ],
    'maths': [
      topic('m4-number', '4MA1H Number: arithmetic, fractions, indices, surds and sets', 'maths4ma1-surds-and-rationalising', { maths4ma1: true, section: 'number', rich: true }),
      topic('m4-ratio', '4MA1H Ratio, proportion, percentages, bounds and standard form', 'maths4ma1-compound-interest-depreciation', { maths4ma1: true, section: 'ratio' }),
      topic('m4-algebra', '4MA1H Algebra: manipulation, equations, simultaneous and quadratics', 'maths4ma1-simultaneous-linear-quadratic', { maths4ma1: true, section: 'algebra', rich: true }),
      topic('m4-sequences', '4MA1H Sequences and functions: nth term, composite and inverse functions', 'maths4ma1-inverse-functions', { maths4ma1: true, section: 'sequences', rich: true }),
      topic('m4-graphs', '4MA1H Graphs: straight lines, curves, trig graphs and transformations', 'maths4ma1-graph-transformations', { maths4ma1: true, section: 'graphs', rich: true }),
      topic('m4-geometry', '4MA1H Geometry and trigonometry: circle theorems, sine/cosine rules, 3D trig', 'maths4ma1-3d-pythagoras-and-trigonometry', { maths4ma1: true, section: 'geometry', rich: true }),
      topic('m4-vectors', '4MA1H Vectors: column vectors, geometric vectors and proof', 'maths4ma1-geometric-vectors-proof', { maths4ma1: true, section: 'vectors', rich: true }),
      topic('m4-calculus', '4MA1H Calculus: differentiation, tangents, stationary points and optimisation', 'maths4ma1-differentiation-powers', { maths4ma1: true, section: 'calculus', rich: true }),
      topic('m4-probability', '4MA1H Probability and statistics: data, spread, tree diagrams and conditional probability', 'maths4ma1-conditional-probability-trees', { maths4ma1: true, section: 'probability', rich: true }),
      topic('fsmq-algebra', 'FSMQ: algebra, functions and proof (AL1–AL11)', 'fsmq-algebra-notation', { fsmq: true }),
      topic('fsmq-enumeration', 'FSMQ: sequences, binomial and probability (EN1–EN6)', 'fsmq-binomial-expansion', { fsmq: true }),
      topic('fsmq-coordinate', 'FSMQ: coordinate geometry and linear programming (CG1–CG8)', 'fsmq-distance-between-points', { fsmq: true }),
      topic('fsmq-trig', 'FSMQ: Pythagoras and trigonometry (PT1–PT6)', 'fsmq-trig-ratios-any-angle', { fsmq: true }),
      topic('fsmq-calculus', 'FSMQ: differentiation and integration (CA1–CA15)', 'fsmq-differentiate-powers', { fsmq: true }),
      topic('fsmq-numerical', 'FSMQ: numerical methods (NM1–NM9)', 'fsmq-change-of-sign', { fsmq: true }),
      topic('fsmq-exponentials', 'FSMQ: exponentials and logarithms (EL1–EL7)', 'fsmq-exponential-graph', { fsmq: true }),
      topic('ma-fractions', 'Maths: fractions, percentages and ratio', 'maths-fractions-gcse'),
      topic('ma-algebra', 'Maths: solving linear equations and inequalities', 'maths-linear-equations-gcse'),
      topic('ma-quadratics', 'Maths: quadratics, expanding and factorising', 'maths-quadratics-gcse'),
      topic('ma-simultaneous', 'Maths: simultaneous equations', 'maths-simultaneous-equations-gcse'),
      topic('ma-sequences', 'Maths: sequences and nth term', 'maths-sequences-gcse'),
      topic('ma-geometry', 'Maths: circles, Pythagoras and trigonometry', 'maths-pythagoras-gcse'),
      topic('ma-probability', 'Maths: probability', 'maths-probability-gcse')
    ],
    'computer-science': [
      topic('cs8525-algorithms', 'AQA 8525 Computing · Fundamentals of algorithms: decomposition, search and sort', 'cs8525-binary-search', { cs8525: true, section: 'algorithms', rich: true }),
      topic('cs8525-programming', 'AQA 8525 Computing · Programming in C#: selection, iteration, arrays, subroutines and testing', 'cs8525-robust-secure-programming', { cs8525: true, section: 'programming', rich: true }),
      topic('cs8525-data', 'AQA 8525 Computing · Data representation: binary, hex, images, sound and compression', 'cs8525-huffman-trees-codes', { cs8525: true, section: 'data', rich: true }),
      topic('cs8525-systems', 'AQA 8525 Computing · Computer systems: Boolean logic, translators, CPU and memory', 'cs8525-fetch-execute-cycle', { cs8525: true, section: 'systems', rich: true }),
      topic('cs8525-networks', 'AQA 8525 Computing · Networks: PAN/LAN/WAN, protocols, TCP/IP model and packets', 'cs8525-tcp-ip-model', { cs8525: true, section: 'networks', rich: true }),
      topic('cs8525-security', 'AQA 8525 Computing · Cyber security: social engineering, malware, threats and layered protection', 'cs8525-layered-security-exam-practice', { cs8525: true, section: 'security', rich: true }),
      topic('cs8525-databases', 'AQA 8525 Computing · Relational databases and SQL: keys, redundancy and SQL queries', 'cs8525-redundancy-inconsistency', { cs8525: true, section: 'databases', rich: true }),
      topic('cs8525-ethics', 'AQA 8525 Computing · Ethical, legal and environmental impacts: privacy, laws, devices and e-waste', 'cs8525-environmental-impacts-e-waste', { cs8525: true, section: 'ethics', rich: true }),
      topic('cs-loops', 'Python loops and trace tables', 'computing-python-loops-gcse'),
      topic('cs-binary', 'Binary, hexadecimal and data representation', 'computing-binary-gcse'),
      topic('cs-search', 'Linear and binary search', 'computing-search-algorithms-gcse'),
      topic('cs-selection', 'Selection: if, elif and else', 'cs-selection-conditionals-gcse'),
      topic('cs-functions', 'Functions, parameters and scope', 'cs-functions-gcse'),
      topic('cs-lists', 'Lists and indexing', 'cs-lists-gcse'),
      topic('cs-networks', 'Networks and protocols', 'cs-networks-gcse'),
      topic('cs-sql', 'Databases and SQL', 'cs-sql-databases-gcse')
    ],
    'design-technology': [
      topic('dt8552-core-technologies', 'AQA 8552 DT · Core technical principles: new and emerging technologies, energy generation and storage, modern and smart materials (3.1.1-3.1.3)', 'dt8552-energy-storage-systems', { dt8552: true, section: 'core', refs: ['3.1.1', '3.1.2', '3.1.3'], rich: true }),
      topic('dt8552-core-systems', 'AQA 8552 DT · Core technical principles: systems approach, mechanical devices and material properties (3.1.4-3.1.6)', 'dt8552-systems-input-process-output', { dt8552: true, section: 'core', refs: ['3.1.4', '3.1.5', '3.1.6'], rich: true }),
      topic('dt8552-specialist-selection', 'AQA 8552 DT · Specialist technical principles: selecting materials and components, forces and stresses, improving functionality (3.2.1-3.2.3)', 'dt8552-selection-factors', { dt8552: true, section: 'specialist', refs: ['3.2.1', '3.2.2', '3.2.3'], rich: true }),
      topic('dt8552-specialist-materials', 'AQA 8552 DT · Specialist technical principles: ecological and social footprint, sources and origins, using materials, stock forms (3.2.4-3.2.7)', 'dt8552-six-rs', { dt8552: true, section: 'specialist', refs: ['3.2.4', '3.2.5', '3.2.6', '3.2.7'], rich: true }),
      topic('dt8552-specialist-processes', 'AQA 8552 DT · Specialist technical principles: scales of production, specialist techniques and processes, surface treatments and finishes (3.2.8-3.2.10)', 'dt8552-one-off-batch', { dt8552: true, section: 'specialist', refs: ['3.2.8', '3.2.9', '3.2.10'], rich: true }),
      topic('dt8552-designing-research', 'AQA 8552 DT · Designing and making principles: investigation and data, environmental and social challenges, work of others (3.3.1-3.3.3)', 'dt8552-primary-secondary-data', { dt8552: true, section: 'designing', refs: ['3.3.1', '3.3.2', '3.3.3'], rich: true }),
      topic('dt8552-designing-ideas', 'AQA 8552 DT · Designing and making principles: design strategies, communicating ideas, prototype development (3.3.4-3.3.6)', 'dt8552-design-strategies', { dt8552: true, section: 'designing', refs: ['3.3.4', '3.3.5', '3.3.6'], rich: true }),
      topic('dt8552-designing-making', 'AQA 8552 DT · Designing and making principles: selecting materials, tolerances, material management, tools, processes and finishes (3.3.7-3.3.12)', 'dt8552-tolerances', { dt8552: true, section: 'designing', refs: ['3.3.7', '3.3.8', '3.3.9', '3.3.10', '3.3.11', '3.3.12'], rich: true }),
      topic('dt8552-nea', 'AQA 8552 DT · NEA unit with checkable milestones: research, specification, design ideas, development, making and evaluation (autonomous ball-collecting robot portfolio)', 'dt8552-robot-testing-and-evaluation', { dt8552: true, section: 'nea', refs: ['NEA'], rich: true }),
      topic('dt-process', 'Design process and user needs', null, { topic: 'GCSE Design and Technology design process user needs', resource: { type: 'generate', topic: 'GCSE Design and Technology design process' } }),
      topic('dt-materials', 'Materials: woods, metals, polymers and papers', null, { topic: 'GCSE Design and Technology materials', resource: { type: 'generate', topic: 'GCSE Design and Technology materials' } }),
      topic('dt-mechanisms', 'Mechanisms and motion', null, { topic: 'GCSE Design and Technology mechanisms', resource: { type: 'generate', topic: 'GCSE Design and Technology mechanisms' } }),
      topic('dt-structures', 'Structures and forces', null, { topic: 'GCSE Design and Technology structures', resource: { type: 'generate', topic: 'GCSE Design and Technology structures' } }),
      topic('dt-electronics', 'Electronic systems and components', null, { topic: 'GCSE Design and Technology electronic systems', resource: { type: 'generate', topic: 'GCSE Design and Technology electronic systems' } }),
      topic('dt-energy', 'Energy, sustainability and the environment', null, { topic: 'GCSE Design and Technology sustainability', resource: { type: 'generate', topic: 'GCSE Design and Technology sustainability' } }),
      topic('dt-making', 'Making: tools, processes and accuracy', null, { topic: 'GCSE Design and Technology making tools processes', resource: { type: 'generate', topic: 'GCSE Design and Technology making and tools' } }),
      topic('dt-evaluation', 'Testing, evaluation and specification', null, { topic: 'GCSE Design and Technology testing evaluation', resource: { type: 'generate', topic: 'GCSE Design and Technology testing and evaluation' } })
    ]
  };

  const IMO_EXTRA_TOPICS = ['imo-sl-extra-algebra', 'imo-sl-extra-combinatorics', 'imo-sl-extra-geometry', 'imo-sl-extra-number-theory'];
  const IMO_TOPICS = ['imo-sl-p1', 'imo-sl-extra-algebra', 'imo-ho-proofwriting', 'imo-sl-p2', 'imo-sl-extra-combinatorics', 'imo-ho-orders', 'imo-sl-p3', 'imo-sl-extra-geometry', 'imo-ho-crt', 'imo-sl-p4', 'imo-sl-extra-number-theory', 'imo-ho-ineq', 'imo-sl-p5', 'imo-ho-doublecount', 'imo-sl-p6', 'imo-ho-tiling', 'imo-nt-modular', 'imo-nt-congruences', 'imo-alg-amgm', 'imo-comb-pigeonhole', 'imo-geo-angles', 'imo-proof-induction', 'imo-nt-fermat-euler', 'imo-comb-invariants', 'imo-alg-quadratics', 'imo-proof-extremal', 'imo-comb-colouring', 'imo-geo-circles', 'imo-hard-number-theory', 'imo-hard-algebra', 'imo-hard-combinatorics', 'imo-proof-mixed'];
  const IMO_SHORTLIST = ['IMO shortlist P1 (Evan Chen / Yufei Zhao)', 'IMO shortlist P2 (Evan Chen / Yufei Zhao)', 'IMO shortlist P3 (Evan Chen / Yufei Zhao)', 'IMO shortlist P4 (Evan Chen / Yufei Zhao)', 'IMO shortlist P5 (Evan Chen / Yufei Zhao)', 'IMO shortlist P6 (Evan Chen / Yufei Zhao)'];
  const BIO_TOPICS = ['bio-alg-binary', 'bio-alg-number-theory', 'bio-alg-complexity', 'bio-ds-stacks-queues', 'bio-dp-intro', 'bio-graph-dfs-bfs', 'bio-greedy-intervals', 'bio-prob-strings', 'bio-hard-programming', 'bio-hard-algorithms'];
  const ICHO_PREP_AREAS = ['stoich', 'eq', 'kin', 'thermo', 'electro', 'org', 'spec', 'struct', 'anal', 'prac'];
  const ICHO_PREP_TOPICS = ICHO_PREP_AREAS.reduce(function (acc, area) {
    [1, 2, 3, 4].forEach(function (n) { acc.push('icho-prep-' + area + '-' + n); });
    return acc;
  }, []);
  const UKCHO_TOPICS = ['ukcho-r1-bronze', 'ukcho-r1-iodate', 'ukcho-r1-thermo', 'ukcho-r1-mri'];
  const ICHO_TOPICS = UKCHO_TOPICS.concat(ICHO_PREP_TOPICS, ['icho-stoich-moles', 'icho-stoich-titration', 'icho-thermo-hess', 'icho-eq-ice', 'icho-kin-first-order', 'icho-org-alkenes', 'icho-inorg-periodic', 'icho-hard-stoichiometry', 'icho-hard-organic']);
  const BBO_DEPTH_TOPICS = Array.from({ length: 16 }, function (_, i) { return 'bbo-depth-' + String(i + 1).padStart(2, '0'); });
  const BBO_SAMPLE_TOPICS = ['bbo-cell-membrane', 'bbo-cell-organelles', 'bbo-cell-transport', 'bbo-cell-genetics', 'bbo-biochem-plant', 'bbo-plant-hormones', 'bbo-plant-photosynthesis', 'bbo-plant-anatomy'];
  const BBO_TOPICS = BBO_DEPTH_TOPICS.concat(BBO_SAMPLE_TOPICS);
  // Replace any missing IChO hard id with a real one at runtime.
  const ICHO_FALLBACK = ['icho-hard-stoich', 'icho-hard-thermo', 'icho-hard-equilibria', 'icho-hard-kinetics', 'icho-hard-inorganic', 'icho-hard-organic'];

  function lessonTitle(id) { const l = Bank && Bank.getLesson ? Bank.getLesson(id) : null; return l ? l.title : id; }
  function validLesson(id) { return !!(Bank && Bank.getLesson && Bank.getLesson(id)); }
  function validPaper(id) { return !!(MockPapers && MockPapers.getPaper && MockPapers.getPaper(id)); }

  function candidateSlots(d, timetable) {
    const s = dayStart(d);
    const day = new Date(d).getDay();
    const school = schoolBlocksOn(d, timetable);
    const exams = examsOn(d);
    const holiday = isHoliday(d);
    const starts = holiday || day === 0 || day === 6
      ? [9 * 60, 9 * 60 + 40, 10 * 60 + 20, 11 * 60, 11 * 60 + 40, 14 * 60, 14 * 60 + 40, 15 * 60 + 20, 16 * 60, 18 * 60 + 40, 19 * 60 + 20, 20 * 60]
      : [9 * 60, 10 * 60, 11 * 60 + 20, 12 * 60 + 20, 14 * 60 + 40, 15 * 60 + 10, 16 * 60, 16 * 60 + 40, 18 * 60 + 40, 19 * 60 + 20, 20 * 60];
    const out = [];
    starts.forEach(function (m) {
      const st = s + m * 60000, en = st + 30 * 60000;
      if (en > s + 21 * 3600000) return;
      if (school.some(function (b) { return overlaps(st, en, b.start, b.end); })) return;
      if (exams.some(function (e) { return overlaps(st, en, e.at, e.endsAt); })) return;
      if (holiday) {
        if (m >= 12 * 60 && m < 14 * 60) return; // lunch
        if (m >= 17 * 60 && m < 18 * 60 + 40) return; // dinner
      } else if (day !== 0 && day !== 6) {
        if (school.length) {
          // School day: only free periods after 14:40 or after school. Do not use lunch.
          if (m >= 13 * 60 + 20 && m < 14 * 60 + 40) return;
          if (m < 14 * 60 + 40 || (m >= 17 * 60 && m < 18 * 60 + 40)) return;
        }
      }
      out.push({ start: st, end: en, minutes: 30, dateKey: keyOf(st) });
    });
    return out;
  }

  function allAvailableSlots(timetable, missed, blocked) {
    const out = [];
    for (let d = startDay(); d <= endDay(); d += DAY) {
      candidateSlots(d, timetable).forEach(function (sl) { out.push(Object.assign({ dayStart: d }, sl)); });
    }
    // Add extra holiday slots for revisit/reflow when a day is already full.
    return out.sort(function (a, b) { return a.start - b.start; });
  }

  // Round 15 olympiad checklists. These are extra checklist topics for the IMO proof track,
  // UKChO Round 1 and British Biology Olympiad; they do not change the 10 exam-subject weights.
  CHECKLISTS.imo = [
    topic('imo-sl-p1', 'IMO Shortlist P1 bank: 4 real problems (2023–2024)', 'imo-sl-p1'),
    topic('imo-sl-p2', 'IMO Shortlist P2 bank: 4 real problems (2023–2024)', 'imo-sl-p2'),
    topic('imo-sl-p3', 'IMO Shortlist P3 bank: 4 real problems (2023–2024)', 'imo-sl-p3'),
    topic('imo-sl-p4', 'IMO Shortlist P4 bank: 4 real problems (2023–2024)', 'imo-sl-p4'),
    topic('imo-sl-p5', 'IMO Shortlist P5 bank: 4 real problems (2023–2024)', 'imo-sl-p5'),
    topic('imo-sl-p6', 'IMO Shortlist P6 bank: 4 real problems (2023–2024)', 'imo-sl-p6'),
    topic('imo-ho-proofwriting', 'Proof writing (Evan Chen handout)', 'imo-ho-proofwriting'),
    topic('imo-ho-orders', 'Orders modulo a prime (Evan Chen handout)', 'imo-ho-orders'),
    topic('imo-ho-crt', 'Chinese Remainder Theorem (Evan Chen handout)', 'imo-ho-crt'),
    topic('imo-ho-ineq', 'Olympiad inequalities (Evan Chen handout)', 'imo-ho-ineq'),
    topic('imo-ho-doublecount', 'Counting in two ways (Yufei Zhao handout)', 'imo-ho-doublecount'),
    topic('imo-ho-tiling', 'Tiling: colouring and weights (Yufei Zhao handout)', 'imo-ho-tiling')
  ];
  IMO_EXTRA_TOPICS.forEach(function (id) {
    CHECKLISTS.imo.push(topic(id, 'Real IMO Shortlist 2020–2022: ' + lessonTitle(id), id));
  });
  CHECKLISTS.icho = [
    topic('ukcho-r1-bronze', 'UKChO Round 1: bronze, electronic configuration and unit cells (real 2024 Q1)', 'ukcho-r1-bronze'),
    topic('ukcho-r1-iodate', 'UKChO Round 1: iodate salts, redox and titration (real 2024 Q2)', 'ukcho-r1-iodate'),
    topic('ukcho-r1-thermo', 'UKChO Round 1: enthalpy and ring strain (real 2024 Q3)', 'ukcho-r1-thermo'),
    topic('ukcho-r1-mri', 'UKChO Round 1: gadopiclenol and MRI relaxation (real 2024 Q4)', 'ukcho-r1-mri')
  ];
  CHECKLISTS.bbo = [
    topic('bbo-cell-membrane', 'BBO: cell membranes, proteins and ATP (real sample Q1–Q4)', 'bbo-cell-membrane'),
    topic('bbo-cell-organelles', 'BBO: organelles, respiration and endocytosis (real sample Q5–Q8)', 'bbo-cell-organelles'),
    topic('bbo-cell-transport', 'BBO: DNA, fermentation and transport (real sample Q9–Q12)', 'bbo-cell-transport'),
    topic('bbo-cell-genetics', 'BBO: antibiotics, redox, osmosis and genes (real sample Q13–Q16)', 'bbo-cell-genetics'),
    topic('bbo-biochem-plant', 'BBO: energetics, nucleic acids and plant groups (real sample Q17–Q20)', 'bbo-biochem-plant'),
    topic('bbo-plant-hormones', 'BBO: plant hormones and storage organs (real sample Q21–Q24)', 'bbo-plant-hormones'),
    topic('bbo-plant-photosynthesis', 'BBO: pollen, DCPIP, phytochrome and C4 (real sample Q25–Q28)', 'bbo-plant-photosynthesis'),
    topic('bbo-plant-anatomy', 'BBO: plant tissues, ferns and kidney filtration (real sample Q29–Q32)', 'bbo-plant-anatomy')
  ];
  ICHO_PREP_TOPICS.forEach(function (id) {
    CHECKLISTS.icho.push(topic(id, 'IChO prep (OnTask original IChO-style): ' + lessonTitle(id), id));
  });
  BBO_DEPTH_TOPICS.forEach(function (id) {
    CHECKLISTS.bbo.push(topic(id, 'BBO depth (real sample Qs, reasoning): ' + lessonTitle(id), id));
  });

  function checklistsForSubject(subject) {
    // Summer-only Physics points (specific heat capacity, gas law equations, transformers)
    // are listed on the checklist with a summer tag but are not scheduled before the January trial.
    return (CHECKLISTS[subject] || []).filter(function (t) { return !t.excluded && !t.summer; });
  }
  function allChecklists() { return CHECKLISTS; }
  function examForSubject(subject) { return EXAM_DATES.filter(function (e) { return e.subject === subject; }); }
  function nextExam(subject, t) { return examForSubject(subject).filter(function (e) { return examDate(e) > t; }).sort(function (a, b) { return examDate(a) - examDate(b); })[0] || null; }

  function blockId(kind, start, subject, n) { return kind + '-' + keyOf(start) + '-' + fmtTime(start).replace(':', '') + '-' + subject + '-' + (n || 1); }
  function makeExamBlock(sl, subject, topicItem, n, revisit) {
    let resource = topicItem.resource;
    if (resource.type === 'lesson' && !validLesson(resource.lessonId)) {
      resource = { type: 'generate', topic: topicItem.topic || topicItem.title };
    }
    const label = resource.type === 'lesson'
      ? 'OnTask lesson: ' + lessonTitle(resource.lessonId) + ' (' + resource.lessonId + ')'
      : 'OnTask generated lesson: ' + (resource.topic || topicItem.title) + ' · school list: ' + topicItem.title;
    return {
      id: blockId('exam', sl.start, subject, n), kind: 'exam', subject: subject, subjectLabel: SUBJECT_LABELS[subject] || subject,
      start: sl.start, end: sl.end, minutes: sl.minutes, dateKey: sl.dateKey, day: new Date(sl.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
      topicId: topicItem.id, title: topicItem.title, resource: resource, resourceLabel: label, revisit: !!revisit,
      core: topicItem.core !== false, bold: !!topicItem.bold, trial: topicItem.trial !== false, summer: !!topicItem.summer, examWindow: topicItem.examWindow || '',
      checklistNote: (topicItem.dt8552 ? ('AQA GCSE Design and Technology 8552/8555 · Paper 1 written paper + NEA · autonomous ball-collecting robot examples · January trial list: Thu 14 Jan 2027 13:30' + (topicItem.rich ? ' · Rich teaching' : '')) : (topicItem.cs8525 ? ('AQA GCSE Computer Science 8525 (school: AQA Computing 8525A) · Paper 1 / Paper 2 · C# examples · January trial list' + (topicItem.rich ? ' · Rich teaching' : '')) : (topicItem.fsmq ? 'FSMQ Additional Maths 6993 · OCR' : (topicItem.maths4ma1 ? ('Edexcel IGCSE Mathematics A (4MA1) Higher · Paper 1H / 2H · calculator allowed · January trial list' + (topicItem.rich ? ' · Rich teaching' : '')) : (subject === 'chemistry' ? (topicItem.bold ? 'Extension / bold point (also needed for Core if non-bold list)' : 'Core paper only (non-bold) · Extension may include bold points') : (subject === 'physics' ? (topicItem.summer ? 'Summer exams only — not in the January trial' : 'January trial list') : (subject === 'biology' ? ('Edexcel IGCSE Biology 4BI1 · January trial list' + (topicItem.triple ? ' · Triple Award only (B)' : '') + (topicItem.practical ? ' · Core practical' : '')) : (subject === 'geography' ? ('AQA GCSE Geography 8035 · Paper ' + (topicItem.paper || 1) + ' · January trial list' + (topicItem.caseStudy ? ' · Case study' : '') + (topicItem.skills ? ' · Geographical skills' : '')) : (subject === 'english-language' || subject === 'english-literature' ? ((subject === 'english-language' ? 'Edexcel IGCSE English Language A 4EA1' : 'Edexcel IGCSE English Literature 4ET1') + ' · Paper ' + (topicItem.paper || 1) + ' · January trial list' + (topicItem.anthology ? ' · Anthology text' : '')) : '')))))))))
    };
  }
  function makeSpecialBlock(sl, kind, subject, title, resource, note) {
    return {
      id: blockId(kind, sl.start, subject, 1), kind: kind, subject: subject, subjectLabel: SUBJECT_LABELS[kind] || subject,
      start: sl.start, end: sl.end, minutes: sl.minutes, dateKey: sl.dateKey, day: new Date(sl.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
      topicId: kind + '-' + keyOf(sl.start), title: title, resource: resource, resourceLabel: title, note: note || '', revisit: false
    };
  }

  // ----- Round 3: competition caps, answer evidence and adaptive plan -----
  const COMP_CAPS = {
    imoDailyMinutes: 15,
    bioBlockMinutes: 20, bioBlocksPerWeek: 2, bioBefore: dateMs(2027, 0, 6, 0, 0),
    ukchoWeekendMinutes: 30, ukchoFocusStart: dateMs(2027, 0, 15, 0, 0), ukchoFocusEnd: dateMs(2027, 0, 21, 23, 59),
    bboBlockMinutes: 20, bboBlocksPerWeek: 3, bboStart: dateMs(2027, 0, 8, 0, 0), bboEnd: dateMs(2027, 0, 21, 23, 59)
  };
  const SUBJECT_ALIASES = {
    'physics': 'physics', 'chemistry': 'chemistry', 'biology': 'biology', 'maths': 'maths', 'mathematics': 'maths', 'maths + fsmq': 'maths', 'maths and fsmq': 'maths',
    'maths a 4ma1h': 'maths', 'maths a': 'maths', '4ma1': 'maths', '4ma1h': 'maths', 'edexcel igcse maths': 'maths', 'edexcel igcse mathematics a': 'maths', 'igcse mathematics a': 'maths', 'igcse maths a': 'maths', 'mathematics a': 'maths',
    'fsmq': 'maths', 'fsmq additional maths': 'maths', 'additional maths': 'maths', 'additional mathematics': 'maths', 'ocr fsmq': 'maths', 'ocr 6993': 'maths',
    'computer science': 'computer-science', 'computer-science': 'computer-science', 'computing': 'computer-science', 'computing 8525a': 'computer-science', 'aqa computing 8525a': 'computer-science', 'aqa computing': 'computer-science', 'aqa computer science': 'computer-science', '8525': 'computer-science', '8525a': 'computer-science', 'design and technology': 'design-technology', 'design-technology': 'design-technology', 'dt': 'design-technology', 'aqa dt': 'design-technology', 'aqa design and technology': 'design-technology', 'aqa design and technology 8552': 'design-technology', 'gcse design and technology': 'design-technology', '8552': 'design-technology', '8555': 'design-technology', '8552/8555': 'design-technology', 'dt 8552': 'design-technology', 'aqa design and technology 8552/8555': 'design-technology', 'aqa dt 8552': 'design-technology',
    'english language': 'english-language', 'english-language': 'english-language', 'english literature': 'english-literature', 'english-literature': 'english-literature',
    'spanish': 'spanish', 'geography': 'geography'
  };
  function normSubject(v) { const k = String(v == null ? '' : v).trim().toLowerCase(); return SUBJECT_ALIASES[k] || (WEIGHTS[k] ? k : ''); }
  function dayLabel(ms) { return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
  function weekKey(ms) {
    const d = new Date(ms); const mon = dayStart(ms) - ((d.getDay() + 6) % 7) * DAY;
    return keyOf(mon);
  }
  function meaningfulWords(text) {
    var words = String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(/\s+/).filter(function (w) { return w.length >= 3 && !['the', 'and', 'for', 'with', 'from', 'gcse', 'igcse', 'level', 'section', 'topic', 'lesson', 'paper', 'question', 'round'].includes(w); });
    return Array.from(new Set(words));
  }
  function bestChecklistItem(subject, text) {
    const list = (CHECKLISTS[subject] || []).filter(function (it) { return !it.excluded; });
    if (!list.length) return null;
    const words = meaningfulWords(text); if (!words.length) return list[0];
    let best = null, bestScore = 0;
    list.forEach(function (it) {
      const hay = ' ' + meaningfulWords([it.id, it.title, it.topic].join(' ')).join(' ') + ' ';
      let score = 0;
      words.forEach(function (w) { if (hay.indexOf(' ' + w + ' ') >= 0) score += w.length >= 5 ? 2 : 1; else if (w.length >= 5 && Array.from(new Set(meaningfulWords(it.title + ' ' + it.topic))).some(function (h) { return h.indexOf(w) >= 0 || w.indexOf(h) >= 0; })) score += 1; });
      if (score > bestScore) { bestScore = score; best = it; }
    });
    return bestScore > 0 ? best : null;
  }
  function classifyLesson(lesson) {
    const l = lesson || {};
    const track = String(l.track || '').toLowerCase();
    if (track === 'imo' || track === 'icho' || track === 'bio' || track === 'bbo') {
      return { subject: track, topicId: null, topicTitle: l.title || track, lessonId: l.id || '', lessonTitle: l.title || '' };
    }
    if (l.category === 'fsmq' || l.subject === 'FSMQ Additional Maths') {
      const item = (CHECKLISTS.maths || []).find(function (it) { return it.fsmq && it.id === 'fsmq-' + String(l.section || ''); });
      return { subject: 'maths', topicId: item ? item.id : null, topicTitle: item ? item.title : (l.title || ''), lessonId: l.id || '', lessonTitle: l.title || '' };
    }
    if (l.mathsCourse) {
      const item = (CHECKLISTS.maths || []).find(function (it) { return it.maths4ma1 && it.section === String(l.section || ''); });
      return { subject: 'maths', topicId: item ? item.id : null, topicTitle: item ? item.title : (l.title || ''), lessonId: l.id || '', lessonTitle: l.title || '' };
    }
    if (l.csCourse) {
      const item = (CHECKLISTS['computer-science'] || []).find(function (it) { return it.cs8525 && it.section === String(l.section || ''); });
      return { subject: 'computer-science', topicId: item ? item.id : null, topicTitle: item ? item.title : (l.title || ''), lessonId: l.id || '', lessonTitle: l.title || '' };
    }
    if (l.dtCourse) {
      let item = (CHECKLISTS['design-technology'] || []).find(function (it) { return it.dt8552 && Array.isArray(it.refs) && it.refs.indexOf(String(l.specPoint || '')) >= 0; });
      if (!item) item = (CHECKLISTS['design-technology'] || []).find(function (it) { return it.dt8552 && it.section === String(l.section || ''); });
      return { subject: 'design-technology', topicId: item ? item.id : null, topicTitle: item ? item.title : (l.title || ''), lessonId: l.id || '', lessonTitle: l.title || '' };
    }
    let hit = null, hitSubject = '';
    const candidates = [];
    Object.keys(CHECKLISTS).forEach(function (subj) {
      (CHECKLISTS[subj] || []).forEach(function (it) { if (it.lessonId && it.lessonId === l.id && !it.excluded) candidates.push({ subj: subj, item: it }); });
    });
    if (candidates.length) {
      const words = meaningfulWords([l.title, l.topicKey, l.keywords].join(' '));
      let bestScore = -1;
      candidates.forEach(function (c) {
        const hay = ' ' + meaningfulWords([c.item.title, c.item.topic, c.item.id].join(' ')).join(' ') + ' ';
        let score = 0; words.forEach(function (w) { if (hay.indexOf(' ' + w + ' ') >= 0) score += w.length >= 5 ? 2 : 1; else if (w.length >= 5 && meaningfulWords([c.item.title, c.item.topic].join(' ')).some(function (h) { return h.indexOf(w) >= 0 || w.indexOf(h) >= 0; })) score += 1; });
        if (score > bestScore) { bestScore = score; hit = c.item; hitSubject = c.subj; }
      });
    }
    const subject = hitSubject || normSubject(l.subject) || '';
    if (!hit && subject && CHECKLISTS[subject]) hit = bestChecklistItem(subject, [l.title, l.topicKey, l.subject, l.keywords].join(' '));
    return { subject: subject, topicId: hit ? hit.id : null, topicTitle: hit ? hit.title : (l.title || ''), lessonId: l.id || '', lessonTitle: l.title || '' };
  }
  function classifyPaperQuestion(paper, q) {
    const track = String((paper && paper.track) || '').toLowerCase();
    const subject = track === 'imo' ? 'imo' : track === 'icho' ? 'icho' : track === 'bio' ? 'bio' : '';
    return { subject: subject, topicId: null, topicTitle: (q && (q.topicTitle || q.topic)) || (paper && paper.title) || 'Mock paper question', lessonId: (q && q.lessonId) || '', lessonTitle: (q && (q.topicTitle || q.topic)) || '' };
  }
  function classifyWhiteboard(record, lesson) {
    if (lesson) return classifyLesson(lesson);
    const r = record || {};
    if (r.kind === 'mock' && r.track) return { subject: String(r.track).toLowerCase(), topicId: null, topicTitle: r.title || 'Whiteboard answer', lessonId: '', lessonTitle: r.title || '' };
    const subject = normSubject(r.subject) || '';
    let hit = null;
    if (subject && CHECKLISTS[subject]) hit = bestChecklistItem(subject, [r.title, r.prompt, r.questionRef].join(' '));
    return { subject: subject, topicId: hit ? hit.id : null, topicTitle: hit ? hit.title : (r.title || 'Whiteboard answer'), lessonId: r.lessonId || '', lessonTitle: r.title || '' };
  }
  function cleanEvidenceList(list) {
    return (Array.isArray(list) ? list : []).map(function (e, i) {
      if (!e || typeof e !== 'object') return null;
      const subject = String(e.subject || '').toLowerCase();
      if (!subject) return null;
      const at = Number(e.at) || 0;
      return {
        id: String(e.id || ('ev' + i + '-' + at)), at: at, dateKey: keyOf(at || startDay()), source: String(e.source || 'answer'),
        subject: subject, topicId: e.topicId ? String(e.topicId) : '', lessonId: e.lessonId ? String(e.lessonId) : '',
        topicTitle: String(e.topicTitle || e.title || e.topic || 'Topic').slice(0, 200), lessonTitle: String(e.lessonTitle || '').slice(0, 200),
        correct: !!e.correct, retry: !!e.retry, awarded: Math.max(0, Number(e.awarded) || 0), maxMarks: Math.max(0, Number(e.maxMarks) || 0),
        missedPoints: (Array.isArray(e.missedPoints) ? e.missedPoints : []).map(function (x) { return String(x).slice(0, 200); }).filter(Boolean).slice(0, 12),
        questionRef: String(e.questionRef || '').slice(0, 160), note: String(e.note || '').slice(0, 200)
      };
    }).filter(Boolean).sort(function (a, b) { return a.at - b.at; }).slice(-600);
  }
  function evidenceRecord(input) {
    const x = input || {};
    const at = Number(x.at) || startDay();
    return cleanEvidenceList([Object.assign({}, x, { at: at, id: x.id || ('ev-' + at + '-' + String(Math.abs(at) % 100000)) })])[0] || null;
  }
  function topicKeyOf(subject, e) { return subject + '|' + (e.topicId || e.lessonId || e.topicTitle || ''); }

  // Compute the dynamic topic record from real answer evidence only.
  function topicEvidence(evidence) {
    const list = cleanEvidenceList(evidence).filter(function (e) { return e.retry !== true; });
    const groups = {};
    list.forEach(function (e) { if (!WEIGHTS[e.subject]) return; const k = topicKeyOf(e.subject, e); (groups[k] = groups[k] || []).push(e); });
    const weak = [], secureKeys = {}, all = {};
    Object.keys(groups).forEach(function (k) {
      const evs = groups[k].slice().sort(function (a, b) { return a.at - b.at; });
      const recent = evs.slice(-4);
      const latest = recent[recent.length - 1];
      let streak = 0;
      for (let i = recent.length - 1; i >= 0 && recent[i].correct; i--) streak += 1;
      const info = { key: k, subject: latest.subject, topicId: latest.topicId, lessonId: latest.lessonId, topicTitle: latest.topicTitle, latest: latest, recent: recent, right: recent.filter(function (e) { return e.correct; }).length, wrong: recent.filter(function (e) { return !e.correct; }).length, rightStreak: streak };
      all[k] = info;
      if (streak >= 2) secureKeys[k] = true;
      if (!latest.correct) weak.push(info);
    });
    weak.sort(function (a, b) { return b.latest.at - a.latest.at || b.wrong - a.wrong || a.topicTitle.localeCompare(b.topicTitle); });
    return { weak: weak, secureKeys: secureKeys, all: all };
  }
  function adjustedWeights(evidence, baseWeights) {
    const base = Object.assign({}, baseWeights || WEIGHTS);
    const weights = Object.assign({}, base);
    const list = cleanEvidenceList(evidence).filter(function (e) { return e.retry !== true && WEIGHTS[e.subject]; });
    const stats = {};
    Object.keys(base).forEach(function (s) { stats[s] = { right: 0, wrong: 0, accuracy: null, total: 0, latestAt: 0, recent: [] }; });
    list.forEach(function (e) { const st = stats[e.subject]; if (!st) return; st.recent.push(e); });
    Object.keys(stats).forEach(function (s) {
      const recent = stats[s].recent.slice(-6);
      const right = recent.filter(function (e) { return e.correct; }).length;
      const wrong = recent.length - right;
      stats[s].right = right; stats[s].wrong = wrong; stats[s].total = recent.length;
      stats[s].accuracy = recent.length ? Math.round(100 * right / recent.length) : null;
      stats[s].latestAt = recent.length ? recent[recent.length - 1].at : 0;
    });
    const weakSubjects = Object.keys(base).filter(function (s) { const st = stats[s]; return st.total > 0 && st.wrong > 0 && st.accuracy <= 60; })
      .sort(function (a, b) { return stats[a].accuracy - stats[b].accuracy || stats[b].wrong - stats[a].wrong || stats[b].latestAt - stats[a].latestAt; });
    const strong = Object.keys(base).filter(function (s) { return !weakSubjects.includes(s) && stats[s].total >= 2 && stats[s].right >= 2 && stats[s].accuracy >= 75; })
      .sort(function (a, b) { return stats[b].accuracy - stats[a].accuracy || stats[b].right - stats[a].right || base[b] - base[a]; });
    // Donors are the strongest subjects; with no strong evidence yet, use the largest untouched weights.
    const donors = strong.length ? strong : Object.keys(base).filter(function (s) { return !weakSubjects.includes(s) && stats[s].wrong === 0; }).sort(function (a, b) { return base[b] - base[a]; });
    const shifts = {}; Object.keys(base).forEach(function (s) { shifts[s] = 0; });
    const weakTargets = [3, 2];
    const donorTargets = [3, 2];
    let totalShift = 0;
    weakSubjects.slice(0, 2).forEach(function (ws, wi) {
      const target = weakTargets[wi];
      let want = target;
      for (let di = 0; di < donorTargets.length && want > 0 && totalShift < 5; di++) {
        const ds = donors[di]; if (!ds) break;
        let room = Math.min(want, donorTargets[di] - (shifts[ds] < 0 ? -shifts[ds] : 0), 5 - totalShift, weights[ds] - 1);
        if (room <= 0) continue;
        shifts[ws] += room; shifts[ds] -= room; weights[ws] += room; weights[ds] -= room; want -= room; totalShift += room;
      }
    });
    const reasons = {};
    Object.keys(base).forEach(function (s) {
      if (shifts[s] > 0) reasons[s] = '+' + shifts[s] + ' points: more time until your answers improve';
      else if (shifts[s] < 0) reasons[s] = shifts[s] + (stats[s].right > 0 ? ' points: less time after correct answers' : ' points: less time until the weakest subject improves');
    });
    return { weights: weights, base: base, shifts: shifts, reasons: reasons, stats: stats, weakSubjects: weakSubjects.slice(0, 2), donors: donors.slice(0, 2) };
  }

  function makeExamBlock(sl, subject, topicItem, n, revisit) {
    let resource = topicItem.resource;
    if (resource.type === 'lesson' && !validLesson(resource.lessonId)) {
      resource = { type: 'generate', topic: topicItem.topic || topicItem.title };
    }
    const label = resource.type === 'lesson'
      ? 'OnTask lesson: ' + lessonTitle(resource.lessonId) + ' (' + resource.lessonId + ')'
      : 'OnTask generated lesson: ' + (resource.topic || topicItem.title) + ' · school list: ' + topicItem.title;
    return {
      id: blockId('exam', sl.start, subject, n), kind: 'exam', subject: subject, subjectLabel: SUBJECT_LABELS[subject] || subject,
      start: sl.start, end: sl.end, minutes: sl.minutes, dateKey: sl.dateKey, day: new Date(sl.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
      topicId: topicItem.id, title: topicItem.title, resource: resource, resourceLabel: label, revisit: !!revisit,
      core: topicItem.core !== false, bold: !!topicItem.bold, trial: topicItem.trial !== false, summer: !!topicItem.summer, examWindow: topicItem.examWindow || '',
      checklistNote: (topicItem.dt8552 ? ('AQA GCSE Design and Technology 8552/8555 · Paper 1 written paper + NEA · autonomous ball-collecting robot examples · January trial list: Thu 14 Jan 2027 13:30' + (topicItem.rich ? ' · Rich teaching' : '')) : (topicItem.cs8525 ? ('AQA GCSE Computer Science 8525 (school: AQA Computing 8525A) · Paper 1 / Paper 2 · C# examples · January trial list' + (topicItem.rich ? ' · Rich teaching' : '')) : (topicItem.fsmq ? 'FSMQ Additional Maths 6993 · OCR' : (topicItem.maths4ma1 ? ('Edexcel IGCSE Mathematics A (4MA1) Higher · Paper 1H / 2H · calculator allowed · January trial list' + (topicItem.rich ? ' · Rich teaching' : '')) : (subject === 'chemistry' ? (topicItem.bold ? 'Extension / bold point (also needed for Core if non-bold list)' : 'Core paper only (non-bold) · Extension may include bold points') : (subject === 'physics' ? (topicItem.summer ? 'Summer exams only — not in the January trial' : 'January trial list') : (subject === 'biology' ? ('Edexcel IGCSE Biology 4BI1 · January trial list' + (topicItem.triple ? ' · Triple Award only (B)' : '') + (topicItem.practical ? ' · Core practical' : '')) : (subject === 'geography' ? ('AQA GCSE Geography 8035 · Paper ' + (topicItem.paper || 1) + ' · January trial list' + (topicItem.caseStudy ? ' · Case study' : '') + (topicItem.skills ? ' · Geographical skills' : '')) : (subject === 'english-language' || subject === 'english-literature' ? ((subject === 'english-language' ? 'Edexcel IGCSE English Language A 4EA1' : 'Edexcel IGCSE English Literature 4ET1') + ' · Paper ' + (topicItem.paper || 1) + ' · January trial list' + (topicItem.anthology ? ' · Anthology text' : '')) : '')))))))))
    };
  }
  function makeSpecialBlock(sl, kind, subject, title, resource, note) {
    return {
      id: blockId(kind, sl.start, subject, 1), kind: kind, subject: subject, subjectLabel: SUBJECT_LABELS[kind] || SUBJECT_LABELS[subject] || subject,
      start: sl.start, end: sl.end, minutes: sl.minutes, dateKey: sl.dateKey, day: new Date(sl.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
      topicId: kind + '-' + keyOf(sl.start), title: title, resource: resource, resourceLabel: title, note: note || '', revisit: false
    };
  }
  function makeReviewBlock(sl, subject, entry, latest, reason, revisit) {
    const topicTitle = entry.topicTitle || entry.lessonTitle || 'Weak topic';
    const isRevisit = !!revisit;
    const topic = isRevisit ? topicTitle + ' — new practice question' : topicTitle + ' — re-teach and practice';
    return {
      id: blockId('review', sl.start, subject, isRevisit ? 2 : 1), kind: 'review', subject: subject, subjectLabel: SUBJECT_LABELS[subject] || subject,
      start: sl.start, end: sl.end, minutes: sl.minutes, dateKey: sl.dateKey, day: new Date(sl.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
      topicId: entry.topicId || entry.lessonId || ('review-' + subject), title: (isRevisit ? 'New question: ' : 'Weak topic: ') + topicTitle,
      resource: { type: 'generate', topic: topic }, resourceLabel: 'OnTask generated lesson: ' + topic, revisit: isRevisit, newQuestion: isRevisit,
      reason: reason, evidenceAt: latest ? latest.at : 0
    };
  }
  function newQuestionReason(latest, prefix) {
    if (!latest) return prefix;
    const what = latest.source === 'checklist' ? 'you marked this not secure on ' : 'you missed this on ';
    return prefix + what + dayLabel(latest.at);
  }

  function buildPlan(opts) {
    const o = opts || {};
    const timetable = o.timetable || DEFAULT_TIMETABLE;
    const checked = o.checked || {};
    const missed = o.missed || {};
    const completed = o.completed || {};
    const mastery = o.mastery || {};
    const now = o.now == null ? startDay() : o.now;
    const evidence = cleanEvidenceList(o.evidence || []);
    const planStart = startDay(), planEnd = endDay();
    const slots = allAvailableSlots(timetable).filter(function (sl) { return sl.start >= planStart && sl.start <= planEnd; });
    const used = {};
    const blocks = [];
    const extraExamSlots = [];
    let seq = 0;

    // Real answer evidence + older mastery/mock weak topics.
    const topicState = topicEvidence(evidence);
    const weakEntries = topicState.weak.slice();
    const weakKeys = {}; weakEntries.forEach(function (w) { weakKeys[w.subject + '|' + (w.topicId || w.lessonId || w.topicTitle)] = true; });
    const weakLessonIds = {};
    Object.keys(mastery).forEach(function (id) {
      if (!mastery[id] || mastery[id].status === 'ready') return;
      weakLessonIds[id] = true;
      let found = null, subj = '';
      Object.keys(CHECKLISTS).some(function (s) { return (CHECKLISTS[s] || []).some(function (it) { if (it.lessonId === id && !it.excluded) { found = it; subj = s; return true; } return false; }); });
      if (!found) { let l = null; try { l = Bank.getLesson ? Bank.getLesson(id) : null; } catch (e) {} const c = classifyLesson(l || { id: id, title: id }); subj = c.subject; found = subj && CHECKLISTS[subj] ? (CHECKLISTS[subj].find(function (it) { return it.lessonId === id && !it.excluded; }) || null) : null; if (!found) return; }
      const key = subj + '|' + found.id;
      if (weakKeys[key]) return;
      weakKeys[key] = true;
      weakEntries.push({ key: key, subject: subj, topicId: found.id, lessonId: id, topicTitle: found.title, latest: null, recent: [], right: 0, wrong: 1, rightStreak: 0, handbook: true });
    });
    (o.mockWeak || []).forEach(function (w) {
      if (!w || !w.lessonId) return;
      let found = null, subj = '';
      Object.keys(CHECKLISTS).some(function (s) { return (CHECKLISTS[s] || []).some(function (it) { if (it.lessonId === w.lessonId && !it.excluded) { found = it; subj = s; return true; } return false; }); });
      if (!found) return;
      const key = subj + '|' + found.id;
      if (weakKeys[key]) return;
      weakKeys[key] = true;
      weakEntries.push({ key: key, subject: subj, topicId: found.id, lessonId: w.lessonId, topicTitle: found.title, latest: null, recent: [], right: 0, wrong: 1, rightStreak: 0, handbook: true });
    });

    // Competition weak topics from real mock/whiteboard/lesson answers (used inside caps).
    const compWeak = { imo: [], bio: [], icho: [], bbo: [] };
    const compGroups = {};
    evidence.filter(function (e) { return e.retry !== true && compWeak[e.subject]; }).forEach(function (e) {
      const k = e.subject + '|' + (e.lessonId || e.topicTitle);
      (compGroups[k] = compGroups[k] || []).push(e);
    });
    Object.keys(compGroups).forEach(function (k) {
      const evs = compGroups[k].sort(function (a, b) { return a.at - b.at; });
      const latest = evs[evs.length - 1];
      if (latest && !latest.correct) compWeak[latest.subject].push({ subject: latest.subject, lessonId: latest.lessonId, topicTitle: latest.topicTitle, latest: latest });
    });
    Object.keys(compWeak).forEach(function (sub) { compWeak[sub].sort(function (a, b) { return b.latest.at - a.latest.at; }); });
    const compWeakUsed = {};
    function nextCompWeak(subject, at) {
      const list = compWeak[subject] || [];
      for (let i = 0; i < list.length; i++) {
        const w = list[i], k = subject + '|' + (w.lessonId || w.topicTitle);
        if (compWeakUsed[k]) continue;
        if (!w.latest || at < dayStart(w.latest.at) + DAY) continue;
        if (w.lessonId && !validLesson(w.lessonId)) continue;
        compWeakUsed[k] = true;
        return w;
      }
      return null;
    }
    function markCompWeak(b, w) {
      if (!b || !w) return;
      b.movedUp = true; b.reason = newQuestionReason(w.latest, 'moved up: '); b.weakTopic = true; b.evidenceAt = w.latest.at;
    }

    const adj = adjustedWeights(evidence, WEIGHTS);
    const weights = adj.weights;
    const secureKeys = topicState.secureKeys;

    const slotsByDay = {};
    slots.forEach(function (sl) { (slotsByDay[sl.dateKey] = slotsByDay[sl.dateKey] || []).push(sl); });
    const days = Object.keys(slotsByDay).sort();

    function slotFree(sl) { return sl && !used[sl.start] && !missed[sl.dateKey + '|' + fmtTime(sl.start)] && !missed[sl.start]; }
    function takeSlot(dayKey, o2) {
      const opt = o2 || {};
      const arr = slotsByDay[dayKey] || [];
      const order = opt.latest ? arr.slice().reverse() : arr;
      for (let i = 0; i < order.length; i++) {
        const sl = order[i];
        if (!slotFree(sl)) continue;
        if (opt.preferEvening && new Date(sl.start).getHours() < 18) continue;
        if (opt.minutes && opt.minutes < sl.minutes) {
          used[sl.start] = true; sl.id = blockId('slot', sl.start, 'x', 1);
          const part = opt.latest
            ? Object.assign({}, sl, { start: sl.end - opt.minutes * 60000, end: sl.end, minutes: opt.minutes })
            : Object.assign({}, sl, { end: sl.start + opt.minutes * 60000, minutes: opt.minutes });
          const rest = opt.latest
            ? Object.assign({}, sl, { start: sl.start, end: part.start, minutes: sl.minutes - opt.minutes })
            : Object.assign({}, sl, { start: part.end, end: sl.end, minutes: sl.minutes - opt.minutes });
          rest.extra = true;
          if (rest.minutes > 0) extraExamSlots.push(rest);
          return part;
        }
        used[sl.start] = true; sl.id = blockId('slot', sl.start, 'x', 1);
        return sl;
      }
      return null;
    }
    function earliestFreeOnDay(dayKey) {
      const arr = slotsByDay[dayKey] || [];
      for (let i = 0; i < arr.length; i++) if (slotFree(arr[i])) { used[arr[i].start] = true; return Object.assign({}, arr[i]); }
      return null;
    }
    function firstFreeDayFrom(fromMs, predicate) {
      for (let d = dayStart(fromMs); d <= planEnd; d += DAY) {
        const dk = keyOf(d);
        if (predicate && !predicate(dk, d)) continue;
        const arr = slotsByDay[dk] || [];
        if (arr.some(slotFree)) return dk;
      }
      return '';
    }

    // 1. Weak topics move to the top of the next day (or first free slot for older weak topics).
    weakEntries.forEach(function (w) {
      let targetKey = '';
      if (w.latest) {
        const nextDay = dayStart(w.latest.at) + DAY;
        const from = Math.max(nextDay, planStart);
        targetKey = firstFreeDayFrom(from, function (dk, d) { return d <= dayStart(w.latest.at) + 3 * DAY; });
      } else {
        targetKey = firstFreeDayFrom(planStart);
      }
      if (!targetKey) return;
      const sl = earliestFreeOnDay(targetKey);
      if (!sl) return;
      const reason = w.latest ? newQuestionReason(w.latest, 'moved up: ') : 'moved up: weak topic from earlier answers';
      let block;
      if (w.topicId && CHECKLISTS[w.subject]) {
        const item = (CHECKLISTS[w.subject] || []).find(function (it) { return it.id === w.topicId; });
        if (item) block = makeExamBlock(sl, w.subject, item, 98, false);
      }
      if (!block) block = makeReviewBlock(sl, w.subject, w, w.latest, reason, false);
      block.movedUp = true; block.reason = reason; block.evidenceAt = w.latest ? w.latest.at : 0;
      blocks.push(block);
      w.firstBlock = block;
    });

    // 4. Weak topics return within 3 days with a new question (first block -> revisit).
    weakEntries.forEach(function (w) {
      const first = w.firstBlock;
      if (!first) return;
      const from = dayStart(first.start) + DAY;
      let slot = null;
      for (let d = from; d <= Math.min(dayStart(first.start) + 3 * DAY, planEnd) && !slot; d += DAY) {
        const dk = keyOf(d);
        const arr = slotsByDay[dk] || [];
        for (let i = 0; i < arr.length; i++) {
          if (slotFree(arr[i])) { used[arr[i].start] = true; slot = Object.assign({}, arr[i]); break; }
        }
      }
      if (!slot) return;
      const reason = w.latest ? (w.latest.source === 'checklist' ? 'returns within 3 days with a new question: you marked this not secure on ' + dayLabel(w.latest.at) : 'returns within 3 days with a new question: you missed this on ' + dayLabel(w.latest.at)) : 'returns within 3 days with a new question: weak topic from earlier answers';
      let rb;
      if (w.topicId && CHECKLISTS[w.subject]) {
        const item = (CHECKLISTS[w.subject] || []).find(function (it) { return it.id === w.topicId; });
        if (item) {
          rb = makeExamBlock(slot, w.subject, item, 99, true);
          rb.title = 'New question: ' + item.title;
          rb.resource = { type: 'generate', topic: item.title + ' — new practice question' };
          rb.resourceLabel = 'OnTask generated lesson: ' + item.title + ' — new practice question';
          rb.newQuestion = true;
        }
      }
      if (!rb) rb = makeReviewBlock(slot, w.subject, w, w.latest, reason, true);
      rb.revisit = true; rb.newQuestion = true; rb.reason = reason; rb.evidenceAt = w.latest ? w.latest.at : 0;
      blocks.push(rb);
    });


    // 2. Competition caps.
    // IMO: at most 15 minutes a day; dropped on every exam day.
    let imoIndex = 0;
    const weakNow = {};
    topicState.weak.forEach(function (w) { if (w.lessonId) weakNow[w.lessonId] = true; });
    days.forEach(function (dk) {
      const d = new Date(dk + 'T00:00:00');
      if (examsOn(d).length) return;
      const sl = takeSlot(dk, { minutes: COMP_CAPS.imoDailyMinutes, latest: true });
      if (!sl) return;
      const weakComp = nextCompWeak('imo', sl.start);
      const id = weakComp ? weakComp.lessonId : IMO_TOPICS[imoIndex % IMO_TOPICS.length];
      const shortlist = (!weakComp && /^imo-sl-p[1-6]$/.test(id)) ? ('real IMO Shortlist P' + id.slice(-1) + ' bank') : '';
      const title = weakComp ? 'IMO weak topic: ' + lessonTitle(id) + ' (' + id + ')' : (shortlist ? 'IMO training: ' + shortlist + ' · OnTask lesson ' + id : 'IMO training: ' + lessonTitle(id) + ' (' + id + ')');
      const resource = { type: 'lesson', lessonId: id };
      const label = shortlist ? 'OnTask lesson ' + lessonTitle(id) + ' (' + id + ') · source: ' + shortlist : 'OnTask lesson: ' + lessonTitle(id) + ' (' + id + ')';
      const b = makeSpecialBlock(sl, 'imo', 'imo', title, resource, label);
      b.cap = 'IMO at most 15 min a day; dropped on exam days';
      markCompWeak(b, weakComp);
      blocks.push(b);
      imoIndex += 1;
    });

    // BIO: at most two 20 minute blocks a week before 6 Jan, none after the BIO paper.
    const bioWeeks = {};
    days.forEach(function (dk) {
      const ms = dateMs(Number(dk.slice(0, 4)), Number(dk.slice(5, 7)) - 1, Number(dk.slice(8, 10)), 0, 0);
      if (ms >= COMP_CAPS.bioBefore) return;
      const wk = weekKey(ms);
      (bioWeeks[wk] = bioWeeks[wk] || []).push(dk);
    });
    let bioIndex = 0;
    Object.keys(bioWeeks).sort().forEach(function (wk) {
      const list = bioWeeks[wk];
      const picks = list.length <= 2 ? list.slice() : [list[0], list[Math.floor(list.length / 2)]];
      let count = 0;
      const tryDays = picks.concat(list.filter(function (d) { return picks.indexOf(d) < 0; }));
      for (let i = 0; i < tryDays.length && count < COMP_CAPS.bioBlocksPerWeek; i++) {
        const sl = takeSlot(tryDays[i], { minutes: COMP_CAPS.bioBlockMinutes, latest: true });
        if (!sl) continue;
        const weakComp = nextCompWeak('bio', sl.start);
        const id = weakComp ? weakComp.lessonId : BIO_TOPICS[bioIndex % BIO_TOPICS.length];
        const section = ['Section A', 'Section B', 'Section C'][bioIndex % 3];
        const b = makeSpecialBlock(sl, 'bio', 'bio', (weakComp ? 'BIO weak topic: ' : 'BIO Round 1: ' + section + ' past paper + ') + lessonTitle(id) + ' (' + id + ')', { type: 'lesson', lessonId: id }, 'BIO past paper ' + section + ' and OnTask lesson ' + id);
        b.cap = 'BIO: max 2 × 20 min a week before 6 Jan; none on or after 6 Jan';
        markCompWeak(b, weakComp);
        blocks.push(b);
        bioIndex += 1; count += 1;
      }
    });

    // UKChO: one short 30 min block each weekend before 15 Jan; full focus 15-21 Jan.
    let ichoIndex = 0;
    function addIcho(sl) {
      const weakComp = nextCompWeak('icho', sl.start);
      const id = weakComp ? weakComp.lessonId : (validLesson(UKCHO_TOPICS[ichoIndex % UKCHO_TOPICS.length]) ? UKCHO_TOPICS[ichoIndex % UKCHO_TOPICS.length] : ICHO_FALLBACK[ichoIndex % ICHO_FALLBACK.length]);
      const source = /^ukcho-r1-/.test(id) ? 'RSC UKChO 2024 Round 1 past paper + mark scheme' : 'UKChO Foundations book / past paper';
      const b = makeSpecialBlock(sl, 'icho', 'icho', (weakComp ? 'UKChO weak topic: ' : 'UKChO Round 1: ' + source + ' + ') + lessonTitle(id) + ' (' + id + ')', { type: 'lesson', lessonId: id }, source + ' · OnTask lesson ' + id);
      b.cap = sl.start >= COMP_CAPS.ukchoFocusStart ? 'UKChO full focus 15-21 Jan' : 'UKChO: one 30 min block each weekend before 15 Jan';
      markCompWeak(b, weakComp);
      blocks.push(b); ichoIndex += 1;
    }
    const weekendDone = {};
    days.forEach(function (dk) {
      const ms = dateMs(Number(dk.slice(0, 4)), Number(dk.slice(5, 7)) - 1, Number(dk.slice(8, 10)), 0, 0);
      if (ms >= COMP_CAPS.ukchoFocusStart) return;
      const d = new Date(ms), dow = d.getDay();
      if (dow !== 0 && dow !== 6) return;
      const wk = weekKey(ms);
      if (weekendDone[wk]) return;
      let sl = takeSlot(dk, { minutes: COMP_CAPS.ukchoWeekendMinutes, latest: true });
      if (!sl) {
        const otherMs = dow === 6 ? ms + DAY : ms - DAY;
        const other = (otherMs >= startDay() && otherMs < COMP_CAPS.ukchoFocusStart) ? keyOf(otherMs) : '';
        if (other) sl = takeSlot(other, { minutes: COMP_CAPS.ukchoWeekendMinutes, latest: true });
      }
      if (!sl) return;
      weekendDone[wk] = true;
      addIcho(sl);
    });
    // Full focus: every free slot from 15 Jan to 21 Jan (plus IMO leftover half-slots on those days).
    days.forEach(function (dk) {
      if (dk < '2027-01-15' || dk > '2027-01-21') return;
      const arr = slotsByDay[dk] || [];
      arr.forEach(function (sl) {
        if (!slotFree(sl)) return;
        used[sl.start] = true; sl.id = blockId('slot', sl.start, 'x', 1);
        addIcho(Object.assign({}, sl));
      });
    });
    for (let i = 0; i < extraExamSlots.length; i++) {
      const sl = extraExamSlots[i];
      if (sl && sl.dateKey >= '2027-01-15' && sl.dateKey <= '2027-01-21') {
        addIcho(Object.assign({}, sl));
        extraExamSlots[i] = null;
      }
    }
    // Keep one real UKChO mock paper during full focus, inside the cap window.
    if (validPaper('icho-mock-1')) {
      const dk = '2027-01-16';
      const arr = slotsByDay[dk] || [];
      for (let i = 0; i < arr.length; i++) {
        const sl = arr[i];
        if (!slotFree(sl)) continue;
        const paper = MockPapers.getPaper('icho-mock-1');
        used[sl.start] = true;
        const b = makeSpecialBlock(sl, 'mock', 'icho', 'Mock paper: ' + paper.paperCode + ' — ' + paper.title, { type: 'paper', paperId: paper.id }, 'OnTask mock paper ' + paper.paperCode + ' (' + paper.id + ')');
        b.cap = 'UKChO full focus 15-21 Jan';
        blocks.push(b);
        break;
      }
    }

    // British Biology Olympiad 2027 (15–25 Jan): short 20 min blocks in January, 8–21 Jan.
    // This is a separate competition from BIO Informatics Round 1 on 6 Jan.
    const bboWeeks = {};
    days.forEach(function (dk) {
      const ms = dateMs(Number(dk.slice(0, 4)), Number(dk.slice(5, 7)) - 1, Number(dk.slice(8, 10)), 0, 0);
      if (ms < COMP_CAPS.bboStart || ms > COMP_CAPS.bboEnd) return;
      if (examsOn(new Date(ms)).length) return;
      const wk = weekKey(ms);
      (bboWeeks[wk] = bboWeeks[wk] || []).push(dk);
    });
    let bboIndex = 0;
    Object.keys(bboWeeks).sort().forEach(function (wk) {
      const list = bboWeeks[wk];
      const tryDays = list.concat(list);
      let count = 0;
      for (let i = 0; i < tryDays.length && count < COMP_CAPS.bboBlocksPerWeek; i++) {
        const sl = takeSlot(tryDays[i], { minutes: COMP_CAPS.bboBlockMinutes, latest: true });
        if (!sl) continue;
        const id = BBO_TOPICS[bboIndex % BBO_TOPICS.length];
        const b = makeSpecialBlock(sl, 'bbo', 'bbo', 'BBO 2027: ' + lessonTitle(id) + ' (' + id + ')', { type: 'lesson', lessonId: id }, 'Real BBO sample paper questions + OnTask BBO lesson ' + id + ' · BBO runs 15–25 Jan 2027');
        b.cap = 'BBO: max 3 × 20 min a week, 8–21 Jan, before the 15–25 Jan window';
        blocks.push(b);
        bboIndex += 1; count += 1;
      }
    });

    // 3. All other free time goes to the 10 trial subjects, using the dynamic weights.
    const examSlots = [];
    days.forEach(function (dk) {
      (slotsByDay[dk] || []).forEach(function (sl) {
        if (slotFree(sl)) { used[sl.start] = true; examSlots.push(Object.assign({}, sl)); }
      });
    });
    extraExamSlots.forEach(function (sl) { if (sl) examSlots.push(Object.assign({}, sl)); });
    examSlots.sort(function (a, b) { return a.start - b.start; });

    const activeSubjects = Object.keys(WEIGHTS);
    const minsBySubject = {}; activeSubjects.forEach(function (s) { minsBySubject[s] = 0; });
    function topicListFor(subject) {
      return checklistsForSubject(subject).filter(function (it) {
        const key = subject + '|' + it.id;
        return !checked[key] && !secureKeys[key];
      });
    }
    function pickWeighted(sl, remainingIndex) {
      const t = sl.start;
      let available = activeSubjects.filter(function (s) { return !!nextExam(s, t) && topicListFor(s).length > 0; });
      if (!available.length) return null;
      // If a subject is running out of slots before its exam while it still has checklist
      // topics with no block yet, give those topics priority over repeats. This keeps
      // whole-course coverage (for example all 42 English Literature topics) even when a
      // new course adds topics late in the plan.
      function unvisited(s) { return Math.max(0, topicListFor(s).length - (perSubjectTopic[s] || 0)); }
      const urgent = [];
      const totalBaseW = available.reduce(function (sum, s) { return sum + (Number(weights[s]) || 0); }, 0) || 1;
      available.forEach(function (s) {
        if (unvisited(s) <= 0) return;
        const ex = nextExam(s, t);
        const examAt = ex ? examDate(ex) : Infinity;
        let left = 0;
        for (let i = remainingIndex; i < examSlots.length; i++) if (examSlots[i].start < examAt) left++;
        // Only step in when the slots left before the exam are getting tight for
        // the unvisited checklist topics (about two slots per topic).
        if (unvisited(s) * 4 >= left) urgent.push({ s: s, slack: left - unvisited(s) * 4, unvisited: unvisited(s) });
      });
      if (urgent.length) {
        urgent.sort(function (a, b) { return a.slack - b.slack || b.unvisited - a.unvisited; });
        available = [urgent[0].s];
      }
      const totalW = available.reduce(function (sum, s) { return sum + (Number(weights[s]) || 0); }, 0) || 1;
      const totalMin = available.reduce(function (sum, s) { return sum + minsBySubject[s]; }, 0);
      let best = null, bestDef = -Infinity;
      available.forEach(function (s) {
        const target = (totalMin + sl.minutes) * (Number(weights[s]) || 0) / totalW;
        const def = target - minsBySubject[s];
        if (def > bestDef) { bestDef = def; best = s; }
      });
      if (best) minsBySubject[best] += sl.minutes;
      return best;
    }
    const perSubjectTopic = {};
    const weakItemsByKey = {};
    weakEntries.forEach(function (w) { if (w.topicId) weakItemsByKey[w.subject + '|' + w.topicId] = w; });
    examSlots.forEach(function (sl, slotIndex) {
      const subj = pickWeighted(sl, slotIndex);
      if (!subj) return;
      const list = topicListFor(subj);
      if (!list.length) return;
      const weak = list.filter(function (it) { return !!weakItemsByKey[subj + '|' + it.id]; });
      const ordered = list.slice();
      const idx = perSubjectTopic[subj] || 0;
      const chosen = ordered[idx % ordered.length];
      perSubjectTopic[subj] = idx + 1;
      const b = makeExamBlock(sl, subj, chosen, idx, false);
      if (weak.indexOf(chosen) >= 0) {
        const w = weakItemsByKey[subj + '|' + chosen.id];
        b.reason = w && w.latest ? 'weak topic: you missed this on ' + dayLabel(w.latest.at) : 'weak topic from earlier answers';
        b.evidenceAt = w && w.latest ? w.latest.at : 0;
      }
      blocks.push(b);
    });

    blocks.sort(function (a, b) { return a.start - b.start || a.kind.localeCompare(b.kind); });

    // Missed blocks reflow without breaking any competition cap.
    const reflowed = reflowBlocks(blocks, Object.assign({}, o, { timetable: timetable, completed: completed, missed: missed }));
    const finalBlocks = reflowed.blocks;
    finalBlocks.sort(function (a, b) { return a.start - b.start; });
    const capSummary = {
      imo: { maxMinutesPerDay: COMP_CAPS.imoDailyMinutes, blocks: 0, minutes: 0, maxDayMinutes: 0 },
      bio: { maxMinutes: COMP_CAPS.bioBlockMinutes, maxBlocksPerWeek: COMP_CAPS.bioBlocksPerWeek, blocks: 0, weeks: {} },
      bbo: { maxMinutes: COMP_CAPS.bboBlockMinutes, maxBlocksPerWeek: COMP_CAPS.bboBlocksPerWeek, blocks: 0, weeks: {} },
      ukcho: { weekendMinutes: COMP_CAPS.ukchoWeekendMinutes, focusStart: keyOf(COMP_CAPS.ukchoFocusStart), focusEnd: '2027-01-21', before: 0, focus: 0 }
    };
    const imoByDay = {};
    finalBlocks.forEach(function (b) {
      const minutes = Math.round((b.end - b.start) / 60000);
      if (b.kind === 'imo') { capSummary.imo.blocks += 1; capSummary.imo.minutes += minutes; imoByDay[b.dateKey] = (imoByDay[b.dateKey] || 0) + minutes; }
      else if (b.kind === 'bio') { capSummary.bio.blocks += 1; const wk = weekKey(b.start); capSummary.bio.weeks[wk] = (capSummary.bio.weeks[wk] || 0) + 1; }
      else if (b.kind === 'bbo') { capSummary.bbo.blocks += 1; const wk = weekKey(b.start); capSummary.bbo.weeks[wk] = (capSummary.bbo.weeks[wk] || 0) + 1; }
      else if (b.kind === 'icho' || (b.kind === 'mock' && b.subject === 'icho')) { if (b.start >= COMP_CAPS.ukchoFocusStart && b.start <= COMP_CAPS.ukchoFocusEnd) capSummary.ukcho.focus += 1; else capSummary.ukcho.before += 1; }
    });
    capSummary.imo.maxDayMinutes = Object.keys(imoByDay).reduce(function (m, k) { return Math.max(m, imoByDay[k]); }, 0);
    return {
      rangeStart: planStart, rangeEnd: planEnd, blocks: finalBlocks,
      weekLetterToday: weekLetter(new Date(now)),
      generatedAt: o.generatedAt || now,
      weights: WEIGHTS, adjustedWeights: weights, weightShifts: adj.shifts, weightReasons: adj.reasons, weightStats: adj.stats,
      weakSubjects: adj.weakSubjects, secureTopics: Object.keys(secureKeys), weakTopics: weakEntries.map(function (w) { return { subject: w.subject, topicId: w.topicId, topicTitle: w.topicTitle, latestAt: w.latest ? w.latest.at : 0, source: w.latest ? w.latest.source : 'mastery' }; }).concat(Object.keys(compWeak).reduce(function (arr, sub) { return arr.concat(compWeak[sub].map(function (w) { return { subject: sub, topicId: '', lessonId: w.lessonId, topicTitle: w.topicTitle, latestAt: w.latest ? w.latest.at : 0, source: w.latest ? w.latest.source : 'answer' }; })); }, [])),
      capSummary: capSummary, caps: COMP_CAPS,
      olympiadRoadmap: buildOlympiadRoadmap(evidence, now),
      evidence: evidence.slice(-60), timetable: timetable, checked: checked, completed: completed, missed: missed
    };
  }

  // Round 15: long-term olympiad roadmap from January 2027 to before BMO2 (25 Jan 2028).
  // 112 one-hour sessions = 112 planned hours, all tied to a real sourced lesson and a checklist topic.
  function buildOlympiadRoadmap(evidence, now) {
    const ev = cleanEvidenceList(evidence || []);
    const reviewQueue = [], seenReview = {};
    ev.forEach(function (e) {
      if (e.correct !== false) return;
      if (!e.missedPoints || !e.missedPoints.length) return;
      const subj = e.subject || '';
      if (!(subj === 'imo' || subj === 'icho' || subj === 'bbo' || /^imo-|^ukcho-|^bbo-/.test(e.lessonId || ''))) return;
      const key = (e.lessonId || e.topicTitle || 'review') + '|' + e.missedPoints.join('|');
      if (seenReview[key]) return;
      seenReview[key] = true;
      reviewQueue.push({ lessonId: e.lessonId || '', topicTitle: e.topicTitle || e.lessonTitle || 'Proof review', missedPoints: e.missedPoints.slice(), at: e.at || 0, source: e.source || 'answer', checklistSubject: subj || 'imo' });
    });
    reviewQueue.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    const sessions = [];
    const add = function (at, lessonId, tag) {
      const subj = /^ukcho-/.test(lessonId) || /^icho-/.test(lessonId) ? 'icho' : /^bbo-/.test(lessonId) ? 'bbo' : 'imo';
      sessions.push({
        at: at, dateKey: keyOf(at), minutes: 60, weekMinutes: 60, kind: 'olympiad-roadmap',
        lessonId: lessonId, lessonTitle: lessonTitle(lessonId), checklistSubject: subj, checklistId: lessonId,
        title: lessonTitle(lessonId) + ' (' + lessonId + ')', resource: { type: 'lesson', lessonId: lessonId },
        reason: tag || (subj === 'imo' ? 'IMO 2028 proof track before BMO2' : subj === 'icho' ? (/^icho-prep-/.test(lessonId) ? 'IChO preparation track after UKChO Round 1' : 'UKChO Round 1 before 21 Jan 2027') : 'British Biology Olympiad January 2027'),
        spacedReview: false, reviewItems: []
      });
    };
    const d = function (y, m, day, h) { return dateMs(y, m, day, h == null ? 18 : h, 0); };
    const jan = [
      [d(2027,0,2), 'bbo-cell-membrane', 'BBO Jan 2027: real sample Q1–Q4'],
      [d(2027,0,3), 'bbo-cell-organelles', 'BBO Jan 2027: real sample Q5–Q8'],
      [d(2027,0,4), 'ukcho-r1-bronze', 'UKChO Round 1 (21 Jan): real 2024 Q1'],
      [d(2027,0,5), 'bbo-cell-transport', 'BBO Jan 2027: real sample Q9–Q12'],
      [d(2027,0,6), 'bbo-cell-genetics', 'BBO Jan 2027: real sample Q13–Q16'],
      [d(2027,0,7), 'ukcho-r1-iodate', 'UKChO Round 1: real 2024 Q2'],
      [d(2027,0,8), 'bbo-biochem-plant', 'BBO Jan 2027: real sample Q17–Q20'],
      [d(2027,0,9), 'bbo-plant-hormones', 'BBO Jan 2027: real sample Q21–Q24'],
      [d(2027,0,10), 'bbo-plant-photosynthesis', 'BBO Jan 2027: real sample Q25–Q28'],
      [d(2027,0,11), 'ukcho-r1-thermo', 'UKChO Round 1: real 2024 Q3'],
      [d(2027,0,12), 'bbo-plant-anatomy', 'BBO Jan 2027: real sample Q29–Q32'],
      [d(2027,0,13), 'imo-ho-proofwriting', 'IMO proof writing: Evan Chen handout'],
      [d(2027,0,14), 'ukcho-r1-bronze', 'UKChO Round 1 final focus: real 2024 Q1 bronze and unit cells'],
      [d(2027,0,16), 'ukcho-r1-thermo', 'UKChO Round 1 final focus: real 2024 Q3 enthalpy'],
      [d(2027,0,19), 'ukcho-r1-mri', 'UKChO Round 1 final focus: real 2024 Q4 MRI'],
      [d(2027,0,20), 'ukcho-r1-thermo', 'UKChO final review: real 2024 Q3 enthalpy']
    ];
    jan.forEach(function (x) { add(x[0], x[1], x[2]); });
    // Sensible post-January weights: IMO 3/6, IChO 2/6, BBO 1/6 of the long build.
    const imoCycle = ['imo-sl-p1', 'icho-prep-stoich-2', 'imo-ho-orders', 'bbo-depth-02', 'imo-sl-p2', 'icho-prep-eq-2', 'imo-sl-extra-algebra', 'imo-ho-crt', 'icho-prep-kin-1', 'bbo-depth-03', 'imo-sl-p3', 'icho-prep-thermo-1'];
    let idx = 0;
    // 48 weeks from Mon 1 Feb 2027, two 1-hour sessions per week (Mon and Wed 18:00), 96 hours.
    const febStart = dateMs(2027, 1, 1, 18, 0);
    for (let w = 0; w < 48; w++) {
      for (let j = 0; j < 2; j++) {
        const at = febStart + (w * 7 + j * 2) * DAY;
        if (at >= dateMs(2028, 0, 25, 9, 0)) break;
        const id = imoCycle[idx % imoCycle.length];
        const isReview = (w % 4 === 3 && j === 1);
        add(at, id, isReview ? 'Spaced review week: retry a previous proof band and your missed rubric rows' : 'IMO 2028 proof track before BMO2 (25 Jan 2028)');
        const s = sessions[sessions.length - 1];
        if (isReview) { s.spacedReview = true; s.reviewItems = [imoCycle[(idx + 4) % imoCycle.length], imoCycle[(idx + 10) % imoCycle.length]]; }
        idx += 1;
      }
    }
    sessions.sort(function (a, b) { return a.at - b.at; });
    if (reviewQueue.length) {
      let first = null;
      for (let i = 0; i < sessions.length; i++) { if (sessions[i].at >= (now || sessions[0].at)) { first = sessions[i]; break; } }
      if (first) { first.spacedReview = true; first.reviewItems = [reviewQueue[0].lessonId || reviewQueue[0].topicTitle]; first.reviewQueue = reviewQueue; }
    }
    const totalMinutes = sessions.reduce(function (sum, x) { return sum + x.minutes; }, 0);
    return {
      sessions: sessions, totalSessions: sessions.length, totalMinutes: totalMinutes, totalHours: Math.round(totalMinutes / 60),
      plannedHours: Math.round(totalMinutes / 60), startsOn: sessions.length ? sessions[0].dateKey : '', endsOn: sessions.length ? sessions[sessions.length - 1].dateKey : '',
      bmo2Checkpoint: '2028-01-25', bmo2At: dateMs(2028, 0, 25, 9, 0),
      allBeforeBmo2: sessions.every(function (s) { return s.at < dateMs(2028, 0, 25, 9, 0); }),
      reviewQueue: reviewQueue,
      sourceNote: '112 one-hour real olympiad sessions (112 planned hours): real IMO Shortlist banks (2023–2024) and Evan Chen / Yufei Zhao handouts, real UKChO 2024 Round 1 parts (RSC) and real BBO sample-paper questions (official UKBC answer key). Missing a proof rubric row saves it here and schedules a spaced review.'
    };
  }

  function reflowBlocks(blocks, opts) {
    const timetable = (opts && opts.timetable) || DEFAULT_TIMETABLE;
    const completed = (opts && opts.completed) || {};
    const missedMap = (opts && opts.missed) || {};
    const out = blocks.filter(function (b) { return !completed[b.id] && !missedMap[b.id]; });
    const used = {};
    blocks.forEach(function (b) { used[b.id] = true; used[b.start] = true; });
    const extra = [];
    function capAllows(b, sl) {
      const d = new Date(sl.start), dk = sl.dateKey;
      const sched = out.concat(extra);
      if (b.kind === 'imo') {
        if (examsOn(d).length) return false;
        const mins = sched.filter(function (x) { return x.kind === 'imo' && x.dateKey === dk; }).reduce(function (sum, x) { return sum + (x.end - x.start) / 60000; }, 0);
        return mins + (b.minutes || COMP_CAPS.imoDailyMinutes) <= COMP_CAPS.imoDailyMinutes;
      }
      if (b.kind === 'bio') {
        if (sl.start >= COMP_CAPS.bioBefore) return false;
        const wk = weekKey(sl.start);
        const count = sched.filter(function (x) { return x.kind === 'bio' && weekKey(x.start) === wk; }).length;
        return count < COMP_CAPS.bioBlocksPerWeek && (b.minutes || COMP_CAPS.bioBlockMinutes) <= COMP_CAPS.bioBlockMinutes;
      }
      if (b.kind === 'bbo') {
        if (sl.start < COMP_CAPS.bboStart || sl.start > COMP_CAPS.bboEnd) return false;
        if (examsOn(d).length) return false;
        const wk = weekKey(sl.start);
        const count = sched.filter(function (x) { return x.kind === 'bbo' && weekKey(x.start) === wk; }).length;
        return count < COMP_CAPS.bboBlocksPerWeek && (b.minutes || COMP_CAPS.bboBlockMinutes) <= COMP_CAPS.bboBlockMinutes;
      }
      if (b.kind === 'icho' || (b.kind === 'mock' && b.subject === 'icho')) {
        if (sl.start >= COMP_CAPS.ukchoFocusStart && sl.start <= COMP_CAPS.ukchoFocusEnd) return true;
        if (sl.start >= COMP_CAPS.ukchoFocusStart) return false;
        const dow = d.getDay();
        if (dow !== 0 && dow !== 6) return false;
        const wk = weekKey(sl.start);
        const count = sched.filter(function (x) { return (x.kind === 'icho' || (x.kind === 'mock' && x.subject === 'icho')) && weekKey(x.start) === wk; }).length;
        return count < 1 && (b.minutes || COMP_CAPS.ukchoWeekendMinutes) <= COMP_CAPS.ukchoWeekendMinutes;
      }
      if (b.kind === 'mock' && b.subject === 'imo') return false;
      if (b.kind === 'exam' && b.subject && WEIGHTS[b.subject] && !nextExam(b.subject, sl.start)) return false;
      return true;
    }
    blocks.forEach(function (b, i) {
      if (completed[b.id]) return;
      const miss = missedMap[b.id];
      if (!miss) return;
      // Reschedule the missed block into the next free slot within 3 days (or next available after 3 days if none).
      const first = dayStart(b.start);
      let slot = null;
      for (let d = first + DAY; d <= Math.min(first + 3 * DAY, endDay()) && !slot; d += DAY) {
        const cands = candidateSlots(new Date(d), timetable).filter(function (sl) { return !used[sl.start] && capAllows(b, sl); });
        slot = cands[0] || null;
      }
      if (!slot) {
        for (let d = first + 4 * DAY; d <= endDay() && !slot; d += DAY) {
          const c = candidateSlots(new Date(d), timetable).find(function (sl) { return !used[sl.start] && capAllows(b, sl); });
          if (c) slot = c;
        }
      }
      let replaced = -1;
      if (!slot && (b.kind === 'exam' || b.kind === 'review')) {
        // The plan uses all free time. Swap a same-subject study block within 3 days so the missed topic is not lost.
        for (let j = 0; j < out.length; j++) {
          const x = out[j];
          if (x === b || x.subject !== b.subject || x.revisit || x.movedUp) continue;
          if (x.start <= b.start || x.start > first + 3 * DAY + 16 * 3600000) continue;
          if (completed[x.id] || missedMap[x.id]) continue;
          if (!slot || x.start < slot.start) { slot = { start: x.start, end: x.end, dateKey: x.dateKey }; replaced = j; }
        }
        if (replaced >= 0 && slot) out.splice(replaced, 1);
      }
      if (!slot) return;
      used[slot.start] = true;
      const nb = Object.assign({}, b, {
        id: b.id + '-r' + (i + 1), start: slot.start, end: slot.end, dateKey: slot.dateKey,
        day: new Date(slot.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
        reflowedFrom: b.id, missedAt: b.start,
        reason: b.reason ? b.reason : 'moved here: you missed the block on ' + dayLabel(b.start)
      });
      extra.push(nb);
    });
    return { blocks: out.concat(extra), reflowedCount: extra.length };
  }

  function reflowPlan(plan, opts) {
    const o = opts || {};
    const res = reflowBlocks((plan && plan.blocks) || [], { timetable: (plan && plan.timetable) || DEFAULT_TIMETABLE, completed: o.completed || {}, missed: o.missed || {} });
    const blocks = res.blocks.sort(function (a, b) { return a.start - b.start; });
    return Object.assign({}, plan || {}, { blocks: blocks, reflowedCount: res.reflowedCount });
  }

  function summariseWeights(plan) {
    const totals = {};
    let all = 0;
    (plan.blocks || []).forEach(function (b) {
      if (b.kind !== 'exam') return;
      totals[b.subject] = (totals[b.subject] || 0) + b.minutes;
      all += b.minutes;
    });
    const out = { totalMinutes: all, examMinutes: all, bySubject: {} };
    const adjusted = (plan && plan.adjustedWeights) || WEIGHTS;
    Object.keys(WEIGHTS).forEach(function (s) {
      const mins = totals[s] || 0;
      out.bySubject[s] = { minutes: mins, share: all ? Math.round(1000 * mins / all) / 10 : 0, target: adjusted[s], baseTarget: WEIGHTS[s], label: SUBJECT_LABELS[s], reason: (plan && plan.weightReasons && plan.weightReasons[s]) || '' };
    });
    return out;
  }

  function todayCard(plan, now) {
    const t = now == null ? Date.now() : now;
    const dk = keyOf(t);
    const todayBlocks = (plan.blocks || []).filter(function (b) { return b.dateKey === dk && !(plan.completed && plan.completed[b.id]); });
    const upcoming = (plan.blocks || []).filter(function (b) { return b.end > t && !(plan.completed && plan.completed[b.id]); }).sort(function (a, b) { return a.start - b.start; });
    const next = todayBlocks.find(function (b) { return b.end > t; }) || upcoming[0] || null;
    const exams = EXAM_DATES.map(function (e) { const at = examDate(e); return Object.assign({}, e, { at: at, daysUntil: Math.ceil((dayStart(at) - dayStart(t)) / DAY), passed: at < t }); });
    const comps = COMPETITIONS.map(function (c) { const at = dateMs(c.y, c.m, c.d, c.h, c.min); return Object.assign({}, c, { at: at, daysUntil: Math.ceil((dayStart(at) - dayStart(t)) / DAY), passed: at < t }); });
    return { dateKey: dk, todayBlocks: todayBlocks, next: next, exams: exams, competitions: comps };
  }
  function countdowns(now) { return todayCard({ blocks: [] }, now); }

  return {
    WEIGHTS: WEIGHTS, SUBJECT_LABELS: SUBJECT_LABELS, EXAM_DATES: EXAM_DATES, COMPETITIONS: COMPETITIONS, CHECKLISTS: CHECKLISTS,
    COMP_CAPS: COMP_CAPS, adjustedWeights: adjustedWeights, topicEvidence: topicEvidence, evidenceRecord: evidenceRecord, cleanEvidenceList: cleanEvidenceList,
    classifyLesson: classifyLesson, classifyPaperQuestion: classifyPaperQuestion, classifyWhiteboard: classifyWhiteboard, normSubject: normSubject, weekKey: weekKey, dayLabel: dayLabel,
    DEFAULT_TIMETABLE: DEFAULT_TIMETABLE, SLOT_TIMES: SLOT_TIMES, cloneTimetable: cloneTimetable, weekLetter: weekLetter,
    isHoliday: isHoliday, examsOn: examsOn, competitionsOn: competitionsOn, schoolBlocksOn: schoolBlocksOn,
    buildPlan: buildPlan, reflowPlan: reflowPlan, summariseWeights: summariseWeights, buildOlympiadRoadmap: buildOlympiadRoadmap, todayCard: todayCard, countdowns: countdowns,
    startDay: startDay, endDay: endDay, keyOf: keyOf, dateMs: dateMs, examDate: examDate, fmtTime: fmtTime,
    checklistsForSubject: checklistsForSubject, checklists: CHECKLISTS, validLesson: validLesson, validPaper: validPaper,
    allAvailableSlots: function (tt) { return allAvailableSlots(tt || DEFAULT_TIMETABLE); }
  };
});
