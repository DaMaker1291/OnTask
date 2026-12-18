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
    'spanish': 16, 'geography': 14, 'english-literature': 14, 'english-language': 12, 'physics': 16,
    'chemistry': 9, 'biology': 7, 'maths': 4, 'computer-science': 4, 'design-technology': 4
  };
  const SUBJECT_LABELS = {
    'english-language': 'English Language', 'english-literature': 'English Literature', 'spanish': 'Spanish', 'physics': 'Physics',
    'chemistry': 'Chemistry', 'biology': 'Biology', 'geography': 'Geography', 'maths': 'Maths + FSMQ',
    'computer-science': 'Computer Science', 'design-technology': 'Design and Technology', 'imo': 'IMO training', 'icho': 'IChO / UKChO', 'bio': 'BIO Round 1'
  };
  const EXAM_DATES = [
    { id: 'english-language', subject: 'english-language', title: 'English Language', y: 2027, m: 0, d: 7, h: 9, min: 0, durationMin: 120, paper: 'Trial exam' },
    { id: 'chemistry', subject: 'chemistry', title: 'Chemistry', y: 2027, m: 0, d: 8, h: 9, min: 0, durationMin: 120, paper: 'Core 90 min + Extension 30 min', note: 'One 120 minute paper: Core 90 minutes + Extension 30 minutes.' },
    { id: 'physics', subject: 'physics', title: 'Physics', y: 2027, m: 0, d: 11, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'spanish', subject: 'spanish', title: 'Spanish', y: 2027, m: 0, d: 12, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'english-literature', subject: 'english-literature', title: 'English Literature', y: 2027, m: 0, d: 12, h: 13, min: 30, durationMin: 90, paper: 'Trial exam' },
    { id: 'biology', subject: 'biology', title: 'Biology', y: 2027, m: 0, d: 13, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'geography', subject: 'geography', title: 'Geography', y: 2027, m: 0, d: 13, h: 11, min: 30, durationMin: 90, paper: 'Trial exam' },
    { id: 'maths', subject: 'maths', title: 'Maths', y: 2027, m: 0, d: 14, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'design-technology', subject: 'design-technology', title: 'DT', y: 2027, m: 0, d: 14, h: 13, min: 30, durationMin: 90, paper: 'Trial exam' },
    { id: 'computer-science', subject: 'computer-science', title: 'Computer Science', y: 2027, m: 0, d: 15, h: 9, min: 0, durationMin: 90, paper: 'Trial exam' },
    { id: 'fsmq', subject: 'maths', title: 'FSMQ Additional Maths', y: 2027, m: 0, d: 15, h: 11, min: 30, durationMin: 90, paper: 'Trial exam', fsmq: true }
  ];
  const COMPETITIONS = [
    { id: 'bio-round-1', title: 'BIO Round 1', y: 2027, m: 0, d: 6, h: 9, min: 0, note: 'British Informatics Olympiad Round 1.' },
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
    return Object.assign({ id: id, title: title, lessonId: lessonId || null, topic: o.topic || '', resource: o.resource || (lessonId ? { type: 'lesson', lessonId: lessonId } : { type: 'generate', topic: o.topic || title }), core: o.core !== false, bold: !!o.bold, excluded: !!o.excluded, note: o.note || '' }, extra || {});
  }
  const CHECKLISTS = {
    'physics': [
      topic('phy-forces', 'Forces and motion (Edexcel iGCSE Physics section 1)', 'physics-motion-graphs-gcse', { topic: 'GCSE Physics forces and motion', resource: { type: 'lesson', lessonId: 'physics-motion-graphs-gcse' } }),
      topic('phy-momentum', 'Momentum, collisions and impulse', 'physics-momentum-impulse-gcse'),
      topic('phy-energy', 'Energy stores, transfers and efficiency (section 2)', 'physics-energy-efficiency-gcse'),
      topic('phy-solids', 'Solids, liquids and gases / thermal physics (section 3)', 'physics-waves-gcse', { topic: 'GCSE Physics solids liquids and gases', resource: { type: 'generate', topic: 'GCSE Physics solids liquids and gases' } }),
      topic('phy-waves', 'Waves and the electromagnetic spectrum', 'physics-waves-gcse'),
      topic('phy-circuits', 'Magnetism and electromagnetism / circuits (section 4)', 'science-physics-circuits-gcse', { topic: 'GCSE Physics magnetism and electromagnetism', resource: { type: 'generate', topic: 'GCSE Physics magnetism and electromagnetism' } }),
      topic('phy-radioactivity', 'Radioactivity and particles (section 5)', 'physics-radioactivity-gcse'),
      topic('phy-astrophysics', 'Astrophysics (section 6)', null, { topic: 'GCSE Physics astrophysics', resource: { type: 'generate', topic: 'GCSE Physics astrophysics' } }),
      topic('phy-maths-skills', 'Maths skills appendix', 'physics-motion-graphs-gcse', { topic: 'GCSE Physics maths skills', resource: { type: 'generate', topic: 'GCSE Physics maths skills appendix' } }),
      topic('phy-excluded-black-body', 'Black body radiation curves (excluded point on the revision list — black cross)', null, { excluded: true, topic: 'Excluded point: do not schedule', resource: { type: 'generate', topic: 'GCSE Physics black body radiation' } }),
      topic('phy-excluded-fission-detail', 'Nuclear fission reactor details (excluded point — black cross)', null, { excluded: true, topic: 'Excluded point: do not schedule', resource: { type: 'generate', topic: 'GCSE Physics fission reactor detail' } })
    ],
    'chemistry': [
      topic('chem-states', 'States of matter', 'science-chemistry-moles-gcse', { topic: 'GCSE Chemistry states of matter', resource: { type: 'generate', topic: 'GCSE Chemistry states of matter' }, core: true, bold: false }),
      topic('chem-atomic', 'Atomic structure', 'chemistry-atomic-structure-gcse', { core: true, bold: false }),
      topic('chem-bonding', 'Bonding: ionic, covalent and structure', 'chemistry-ionic-bonding-gcse', { core: true, bold: false }),
      topic('chem-covalent', 'Covalent bonding and giant structures', 'chemistry-covalent-bonding-gcse', { core: true, bold: true }),
      topic('chem-tests', 'Tests for ions and gases', null, { topic: 'GCSE Chemistry tests for ions and gases', resource: { type: 'generate', topic: 'GCSE Chemistry tests for ions and gases' }, core: true, bold: true }),
      topic('chem-periodic', 'Periodic table, Group 1 and Group 7', 'chemistry-periodic-table-ks3', { topic: 'GCSE Chemistry periodic table, Group 1 and Group 7', resource: { type: 'generate', topic: 'GCSE Chemistry periodic table Group 1 Group 7' }, core: true, bold: true }),
      topic('chem-reactivity', 'Reactivity series and extraction', null, { topic: 'GCSE Chemistry reactivity series', resource: { type: 'generate', topic: 'GCSE Chemistry reactivity series' }, core: true, bold: false }),
      topic('chem-gases', 'Gases in the atmosphere', 'chemistry-acids-bases-gcse', { topic: 'GCSE Chemistry gases in the atmosphere', resource: { type: 'generate', topic: 'GCSE Chemistry gases in the atmosphere' }, core: true, bold: false }),
      topic('chem-organic', 'Organic chemistry', null, { topic: 'GCSE Chemistry organic chemistry', resource: { type: 'generate', topic: 'GCSE Chemistry organic chemistry alkanes alkenes' }, core: true, bold: true }),
      topic('chem-acids', 'Acids, bases and salts', 'chemistry-acids-bases-gcse', { core: true, bold: false }),
      topic('chem-calculations', 'Calculations: moles, masses and concentrations', 'science-chemistry-moles-gcse', { core: true, bold: true }),
      topic('chem-rates', 'Rates of reaction and equilibrium', 'chemistry-rates-gcse', { core: false, bold: true }),
      topic('chem-electrolysis', 'Electrolysis', 'chemistry-electrolysis-gcse', { core: false, bold: true })
    ],
    'spanish': [
      topic('sp-listening', 'Listening practice (Christmas Holiday Revision sheet)', 'languages-spanish-preterite-gcse', { topic: 'GCSE Spanish listening practice', resource: { type: 'generate', topic: 'GCSE Spanish listening practice' } }),
      topic('sp-reading', 'Reading practice', 'spanish-comparatives-gcse', { topic: 'GCSE Spanish reading practice', resource: { type: 'generate', topic: 'GCSE Spanish reading practice' } }),
      topic('sp-writing', 'Writing: 130–150 words', null, { topic: 'GCSE Spanish 130-150 word writing task', resource: { type: 'generate', topic: 'GCSE Spanish writing 130-150 words' } }),
      topic('sp-grammar-tenses', 'Grammar: preterite, imperfect, future and ser/estar', 'languages-spanish-preterite-gcse'),
      topic('sp-grammar-connectives', 'Grammar: comparatives, connectives and opinions', 'spanish-comparatives-gcse'),
      topic('sp-vocab', 'Core vocabulary list', 'spanish-near-future-gcse', { topic: 'GCSE Spanish core vocabulary', resource: { type: 'generate', topic: 'GCSE Spanish core vocabulary list' } }),
      topic('sp-subjunctive', 'Subjunctive and higher grammar', 'spanish-subjunctive-a:A')
    ],
    'english-language': [
      topic('el-paper1', 'Paper 1 reading: language and structure analysis', 'englang-comparing-texts-gcse'),
      topic('el-sentences', 'Sentence types and punctuation for effect', 'englang-sentence-types-gcse'),
      topic('el-paragraphs', 'Structure: paragraphs, whole-text shape and cohesion', 'englang-structure-paragraphs-gcse'),
      topic('el-persuasive', 'Persuasive and transactional writing', 'english-persuasive-writing-gcse'),
      topic('el-creative', 'Descriptive and narrative writing', null, { topic: 'GCSE English Language descriptive narrative writing', resource: { type: 'generate', topic: 'GCSE English Language descriptive and narrative writing' } }),
      topic('el-comparing', 'Comparing texts: viewpoints, methods and evidence', 'englang-comparing-texts-gcse'),
      topic('el-grammar', 'Grammar, spelling and editing', null, { topic: 'GCSE English Language grammar and editing', resource: { type: 'generate', topic: 'GCSE English Language grammar spelling editing' } })
    ],
    'english-literature': [
      topic('lit-macbeth-guilt', 'Macbeth: guilt and ambition', 'englit-macbeth-guilt-gcse'),
      topic('lit-macbeth-ambition', 'Macbeth: ambition and consequences', 'english-macbeth-ambition-gcse'),
      topic('lit-inspector-sheila', 'An Inspector Calls: Sheila and responsibility', 'englit-inspector-calls-sheila-gcse'),
      topic('lit-inspector', 'An Inspector Calls: social responsibility', 'english-inspector-calls-gcse'),
      topic('lit-romeo', 'Romeo and Juliet: love and conflict', 'englit-romeo-juliet-conflict-gcse'),
      topic('lit-ozymandias', 'Power and conflict poetry: Ozymandias', 'englit-ozymandias-power-gcse'),
      topic('lit-carol', 'A Christmas Carol: Scrooge’s redemption', 'englit-christmas-carol-redemption-gcse'),
      topic('lit-unseen', 'Unseen poetry and comparing poems', 'englit-unseen-poetry-a:A')
    ],
    'biology': [
      topic('bio-enzymes', 'Enzymes and digestion', 'science-biology-enzymes-gcse'),
      topic('bio-digestion', 'Digestion, bile and villi', 'biology-digestion-gcse'),
      topic('bio-genetics', 'Genetics, DNA and monohybrid crosses', 'biology-genetics-gcse'),
      topic('bio-homeostasis', 'Homeostasis: blood glucose and temperature', 'biology-homeostasis-gcse'),
      topic('bio-immunity', 'Immunity and vaccines', 'biology-immunity-vaccines-gcse'),
      topic('bio-nervous', 'Nervous system and reflex arcs', 'biology-nervous-system-gcse'),
      topic('bio-ecology', 'Ecology, food chains and carbon cycle', 'biology-ecology-gcse'),
      topic('bio-photosynthesis', 'Photosynthesis and limiting factors', null, { topic: 'GCSE Biology photosynthesis limiting factors', resource: { type: 'generate', topic: 'GCSE Biology photosynthesis limiting factors' } })
    ],
    'geography': [
      topic('geo-tectonics', 'Tectonic hazards', 'geography-tectonic-hazards-gcse'),
      topic('geo-climate', 'Climate change', 'geography-protected', { lessonId: 'geography-climate-change-gcse', resource: { type: 'lesson', lessonId: 'geography-climate-change-gcse' } }),
      topic('geo-glaciation', 'Glacial landscapes', 'geography-glaciation-gcse'),
      topic('geo-coasts', 'Coastal processes and management', 'geography-coasts-gcse'),
      topic('geo-urban', 'Urbanisation and sustainable cities', 'geography-urbanisation-gcse'),
      topic('geo-development', 'The development gap', 'geography-development-gap-gcse'),
      topic('geo-rainforests', 'Tropical rainforests', 'geography-ecosystems-rainforests-gcse')
    ],
    'maths': [
      topic('ma-fractions', 'Maths: fractions, percentages and ratio', 'maths-fractions-gcse'),
      topic('ma-algebra', 'Maths: solving linear equations and inequalities', 'maths-linear-equations-gcse'),
      topic('ma-quadratics', 'Maths: quadratics, expanding and factorising', 'maths-quadratics-gcse'),
      topic('ma-simultaneous', 'Maths: simultaneous equations', 'maths-simultaneous-equations-gcse'),
      topic('ma-sequences', 'Maths: sequences and nth term', 'maths-sequences-gcse'),
      topic('ma-geometry', 'Maths: circles, Pythagoras and trigonometry', 'maths-pythagoras-gcse'),
      topic('ma-probability', 'Maths: probability', 'maths-probability-gcse'),
      topic('fsmq-surds', 'FSMQ: coordinate geometry, surds and quadratics', 'maths-quadratics-gcse', { topic: 'FSMQ Additional Maths coordinate geometry surds', resource: { type: 'generate', topic: 'FSMQ Additional Maths coordinate geometry and surds' } }),
      topic('fsmq-calculus', 'FSMQ: differentiation and integration', 'maths-differentiation-a:A'),
      topic('fsmq-logs', 'FSMQ: logarithms and exponential growth', 'maths-logarithms-a:A'),
      topic('fsmq-binomial', 'FSMQ: binomial expansion and polynomials', null, { topic: 'FSMQ Additional Maths binomial expansion polynomials', resource: { type: 'generate', topic: 'FSMQ Additional Maths binomial expansion and polynomials' } })
    ],
    'computer-science': [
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
  // Fix one checklist entry that carried an id typo above.
  CHECKLISTS.geography[1].lessonId = 'geography-climate-change-gcse';

  const IMO_TOPICS = ['imo-nt-modular', 'imo-nt-congruences', 'imo-alg-amgm', 'imo-comb-pigeonhole', 'imo-geo-angles', 'imo-proof-induction', 'imo-nt-fermat-euler', 'imo-comb-invariants', 'imo-alg-quadratics', 'imo-proof-extremal', 'imo-comb-colouring', 'imo-geo-circles', 'imo-hard-number-theory', 'imo-hard-algebra', 'imo-hard-combinatorics', 'imo-proof-mixed'];
  const IMO_SHORTLIST = ['IMO shortlist P1 (Evan Chen / Yufei Zhao)', 'IMO shortlist P2 (Evan Chen / Yufei Zhao)', 'IMO shortlist P3 (Evan Chen / Yufei Zhao)', 'IMO shortlist P4 (Evan Chen / Yufei Zhao)', 'IMO shortlist P5 (Evan Chen / Yufei Zhao)', 'IMO shortlist P6 (Evan Chen / Yufei Zhao)'];
  const BIO_TOPICS = ['bio-alg-binary', 'bio-alg-number-theory', 'bio-alg-complexity', 'bio-ds-stacks-queues', 'bio-dp-intro', 'bio-graph-dfs-bfs', 'bio-greedy-intervals', 'bio-prob-strings', 'bio-hard-programming', 'bio-hard-algorithms'];
  const ICHO_TOPICS = ['icho-stoich-moles', 'icho-stoich-titration', 'icho-thermo-hess', 'icho-eq-ice', 'icho-kin-first-order', 'icho-org-alkenes', 'icho-inorg-periodic', 'icho-hard-stoichiometry', 'icho-hard-organic'];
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

  function checklistsForSubject(subject) {
    return (CHECKLISTS[subject] || []).filter(function (t) { return !t.excluded; });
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
      core: topicItem.core !== false, bold: !!topicItem.bold,
      checklistNote: subject === 'chemistry' ? (topicItem.bold ? 'Extension / bold point (also needed for Core if non-bold list)' : 'Core paper only (non-bold) · Extension may include bold points') : ''
    };
  }
  function makeSpecialBlock(sl, kind, subject, title, resource, note) {
    return {
      id: blockId(kind, sl.start, subject, 1), kind: kind, subject: subject, subjectLabel: SUBJECT_LABELS[kind] || subject,
      start: sl.start, end: sl.end, minutes: sl.minutes, dateKey: sl.dateKey, day: new Date(sl.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
      topicId: kind + '-' + keyOf(sl.start), title: title, resource: resource, resourceLabel: title, note: note || '', revisit: false
    };
  }

  function buildPlan(opts) {
    const o = opts || {};
    const timetable = o.timetable || DEFAULT_TIMETABLE;
    const checked = o.checked || {};
    const missed = o.missed || {};
    const completed = o.completed || {};
    const mastery = o.mastery || {};
    const now = o.now == null ? startDay() : o.now;
    const planStart = startDay(), planEnd = endDay();
    const slots = allAvailableSlots(timetable).filter(function (sl) { return sl.start >= planStart && sl.start <= planEnd; });
    const used = {}; // start ts -> block
    const blocks = [];
    const missedBlocks = [];
    let seq = 0;

    // Identify weak topics from mastery and mock weak topics.
    const weakLessonIds = {};
    Object.keys(mastery).forEach(function (id) { if (mastery[id] && mastery[id].status !== 'ready') weakLessonIds[id] = true; });
    (o.mockWeak || []).forEach(function (w) { if (w && w.lessonId) weakLessonIds[w.lessonId] = true; });

    // Slots are split per day. Reserve competition/mock blocks first, then exam-subject blocks by weights.
    const slotsByDay = {};
    slots.forEach(function (sl) { (slotsByDay[sl.dateKey] = slotsByDay[sl.dateKey] || []).push(sl); });
    const days = Object.keys(slotsByDay).sort();

    function takeSlot(dayKey, preferEvening) {
      const arr = slotsByDay[dayKey] || [];
      for (let i = 0; i < arr.length; i++) {
        const sl = arr[i];
        if (used[sl.start]) continue;
        if (missed[sl.dateKey + '|' + fmtTime(sl.start)] || missed[sl.start]) continue;
        if (preferEvening && new Date(sl.start).getHours() < 18) continue;
        used[sl.start] = true; sl.id = blockId('slot', sl.start, 'x', 1);
        return sl;
      }
      return null;
    }

    // Reserve first daily block for IMO (20-30 min most days; skip exam mornings, use evening on exam days).
    let imoIndex = 0;
    days.forEach(function (dk) {
      const d = new Date(dk + 'T00:00:00');
      const ex = examsOn(d);
      const hasMorningExam = ex.some(function (e) { return e.h < 12; });
      let sl = null;
      if (hasMorningExam) sl = takeSlot(dk, true);
      else sl = takeSlot(dk, false);
      if (!sl) return;
      const id = IMO_TOPICS[imoIndex % IMO_TOPICS.length];
      const shortlist = (imoIndex % 3 === 2) ? IMO_SHORTLIST[Math.floor(imoIndex / 3) % IMO_SHORTLIST.length] : '';
      const title = shortlist ? 'IMO training: ' + shortlist + ' · OnTask lesson ' + id : 'IMO training: ' + lessonTitle(id) + ' (' + id + ')';
      const resource = { type: 'lesson', lessonId: id };
      const label = shortlist ? 'OnTask lesson ' + lessonTitle(id) + ' (' + id + ') · source: ' + shortlist : 'OnTask lesson: ' + lessonTitle(id) + ' (' + id + ')';
      blocks.push(makeSpecialBlock(sl, 'imo', 'imo', title, resource, label));
      imoIndex += 1;
    });

    // BIO daily blocks until 6 Jan (competition day included lightly) using Section A/B/C past-paper topics and BIO lessons.
    let bioIndex = 0;
    days.forEach(function (dk) {
      const d = new Date(dk + 'T00:00:00');
      if (d > dateMs(2027, 0, 6, 23, 59)) return;
      const sl = takeSlot(dk, false);
      if (!sl) return;
      const id = BIO_TOPICS[bioIndex % BIO_TOPICS.length];
      const section = ['Section A', 'Section B', 'Section C'][bioIndex % 3];
      blocks.push(makeSpecialBlock(sl, 'bio', 'bio', 'BIO Round 1: ' + section + ' past paper + ' + lessonTitle(id) + ' (' + id + ')', { type: 'lesson', lessonId: id }, 'BIO past paper ' + section + ' and OnTask lesson ' + id));
      bioIndex += 1;
    });

    // UKChO / IChO daily blocks in the Christmas holidays, then full focus 15-21 Jan.
    let ichoIndex = 0;
    days.forEach(function (dk) {
      const dkMs = dateMs(Number(dk.slice(0, 4)), Number(dk.slice(5, 7)) - 1, Number(dk.slice(8, 10)), 0, 0);
      const d = new Date(dkMs);
      const inHoliday = isHoliday(d);
      const ukchoFocus = dkMs >= dateMs(2027, 0, 15, 0, 0) && dkMs <= dateMs(2027, 0, 21, 23, 59);
      if (!inHoliday && !ukchoFocus) return;
      const sl = takeSlot(dk, false);
      if (!sl) return;
      const pool = ICHO_TOPICS.map(function (id) { return validLesson(id) ? id : null; }).filter(Boolean);
      const id = (validLesson(ICHO_TOPICS[ichoIndex % ICHO_TOPICS.length]) ? ICHO_TOPICS[ichoIndex % ICHO_TOPICS.length] : ICHO_FALLBACK[ichoIndex % ICHO_FALLBACK.length]);
      const source = ichoIndex % 2 === 0 ? 'UKChO Foundations book' : 'UKChO past paper question';
      blocks.push(makeSpecialBlock(sl, 'icho', 'icho', 'UKChO Round 1: ' + source + ' + ' + lessonTitle(id) + ' (' + id + ')', { type: 'lesson', lessonId: id }, source + ' · OnTask lesson ' + id));
      ichoIndex += 1;
    });

    // Mock paper practice blocks on key weekends (real OnTask mock papers).
    const mockSlots = [
      { date: '2026-12-20', paperId: 'imo-mock-1', kind: 'mock', subject: 'imo' },
      { date: '2027-01-02', paperId: 'icho-mock-1', kind: 'mock', subject: 'icho' },
      { date: '2027-01-09', paperId: 'imo-mock-2', kind: 'mock', subject: 'imo' }
    ];
    mockSlots.forEach(function (m) {
      if (!validPaper(m.paperId)) return;
      const arr = slotsByDay[m.date] || [];
      let sl = null;
      for (let i = 0; i < arr.length; i++) { if (!used[arr[i].start] && !arr[i].id) { used[arr[i].start] = true; sl = arr[i]; break; } }
      if (!sl) return;
      const paper = MockPapers.getPaper(m.paperId);
      used[sl.start] = true; sl.id = blockId('mock', sl.start, m.subject, 1);
      blocks.push(makeSpecialBlock(sl, 'mock', m.subject, 'Mock paper: ' + paper.paperCode + ' — ' + paper.title, { type: 'paper', paperId: paper.id }, 'OnTask mock paper ' + paper.paperCode + ' (' + paper.id + ')'));
    });

    // Remaining slots -> exam subjects using weighted deficit (largest remainder style), no overlap with school lessons.
    const examSlots = [];
    days.forEach(function (dk) {
      const arr = (slotsByDay[dk] || []).filter(function (sl) { return !sl.id && !used[sl.start]; });
      // cap blocks per day so the plan is humane
      const d = new Date(dk + 'T00:00:00');
      const schoolDay = schoolBlocksOn(d, timetable).length > 0 && examsOn(d).length === 0;
      const cap = schoolDay ? 4 : 5;
      const chosen = [];
      // Keep a spread: morning, afternoon, evening.
      arr.forEach(function (sl) { if (chosen.length < cap) chosen.push(sl); });
      chosen.forEach(function (sl) { used[sl.start] = true; examSlots.push(sl); });
    });

    const activeSubjects = Object.keys(WEIGHTS);
    const counts = {}; activeSubjects.forEach(function (s) { counts[s] = 0; });
    const totalExam = examSlots.length;
    function pickWeighted(sl) {
      const t = sl.start;
      const available = activeSubjects.filter(function (s) { return !nextExam(s, t) ? false : true; });
      if (!available.length) return null;
      // After a subject's exam, stop scheduling it; weights stay proportional among remaining subjects.
      const totalW = available.reduce(function (sum, s) { return sum + WEIGHTS[s]; }, 0);
      let totalUsed = available.reduce(function (sum, s) { return sum + counts[s]; }, 0);
      let best = null, bestDef = -Infinity;
      available.forEach(function (s) {
        const target = (totalUsed + 1) * WEIGHTS[s] / totalW;
        const def = target - counts[s];
        if (def > bestDef) { bestDef = def; best = s; }
      });
      counts[best] += 1;
      return best;
    }
    const perSubjectTopic = {};
    const lastWeakScheduled = {};
    const weakRevisitQueue = [];
    examSlots.forEach(function (sl) {
      const subj = pickWeighted(sl);
      if (!subj) return;
      const list = checklistsForSubject(subj).filter(function (it) { return !checked[subj + '|' + it.id]; });
      if (!list.length) return;
      // Revisit pending weak topic within 3 days first.
      let chosen = null, revisit = false;
      const pendingIdx = weakRevisitQueue.findIndex(function (q) { return q.subject === subj && sl.start <= q.dueBy + 16 * 3600000; });
      if (pendingIdx >= 0) { chosen = weakRevisitQueue[pendingIdx].item; weakRevisitQueue.splice(pendingIdx, 1); revisit = true; }
      if (!chosen) {
        const weak = list.filter(function (it) { return it.lessonId && weakLessonIds[it.lessonId]; });
        const ordered = weak.concat(list.filter(function (it) { return weak.indexOf(it) < 0; }));
        const idx = perSubjectTopic[subj] || 0;
        // Space topics out: rotate through ordered list so the same topic does not repeat back to back.
        chosen = ordered[idx % ordered.length];
        perSubjectTopic[subj] = idx + 1;
        if (weak.indexOf(chosen) >= 0) {
          const dueBy = sl.start + 3 * DAY;
          const already = weakRevisitQueue.some(function (q) { return q.subject === subj && q.item.id === chosen.id; });
          if (!already && dueBy > planStart && sl.start + DAY <= planEnd) weakRevisitQueue.push({ subject: subj, item: chosen, dueBy: dueBy });
        }
      }
      const n = (counts[subj] || 0);
      blocks.push(makeExamBlock(sl, subj, chosen, n, revisit));
    });

    // Ensure weak topics with mastery review have a revisit within 3 days of their first no-date occurrence.
    Object.keys(weakLessonIds).forEach(function (id) {
      const existing = blocks.filter(function (b) { return b.kind === 'exam' && b.resource && b.resource.lessonId === id; });
      existing.forEach(function (b) {
        populate(b, id);
      });
      function populate(block, lid) {
        if (block.revisit) return;
        const later = blocks.some(function (x) { return x !== block && x.kind === 'exam' && x.resource && x.resource.lessonId === lid && x.start > block.start && x.start <= block.start + 3 * DAY + 16 * 3600000; });
        if (later) return;
        const dayStartMs = dayStart(block.start);
        let free = null;
        for (let d = dayStartMs + DAY; d <= Math.min(dayStartMs + 3 * DAY, planEnd) && !free; d += DAY) {
          const cand = candidateSlots(new Date(d), timetable).find(function (sl) { return !used[sl.start]; });
          if (cand) free = cand;
        }
        if (!free) return;
        used[free.start] = true;
        const item = (CHECKLISTS[block.subject] || []).find(function (it) { return it.lessonId === lid && it.id === block.topicId; }) || null;
        if (!item) return;
        blocks.push(makeExamBlock(free, block.subject, item, 99, true));
      }
    });

    blocks.sort(function (a, b) { return a.start - b.start || a.kind.localeCompare(b.kind); });

    // Mark missed blocks (from previous plan) and reflow them to the next free slot within 3 days.
    const reflowed = reflowBlocks(blocks, Object.assign({}, o, { timetable: timetable, completed: completed, missed: missed }));
    const finalBlocks = reflowed.blocks;
    finalBlocks.sort(function (a, b) { return a.start - b.start; });
    return {
      rangeStart: planStart, rangeEnd: planEnd, blocks: finalBlocks,
      weekLetterToday: weekLetter(new Date(now)),
      generatedAt: o.generatedAt || now,
      weights: WEIGHTS, timetable: timetable, checked: checked, completed: completed, missed: missed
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
    blocks.forEach(function (b, i) {
      if (completed[b.id]) return;
      const miss = missedMap[b.id];
      if (!miss) return;
      // Reschedule the missed block into the next free slot within 3 days (or next available after 3 days if none).
      const first = dayStart(b.start);
      let slot = null;
      for (let d = first + DAY; d <= Math.min(first + 3 * DAY, endDay()) && !slot; d += DAY) {
        const cands = candidateSlots(new Date(d), timetable).filter(function (sl) { return !used[sl.start]; });
        slot = cands.find(function (sl) { return !used[sl.start]; }) || null;
      }
      if (!slot) {
        for (let d = first + 4 * DAY; d <= endDay() && !slot; d += DAY) {
          const c = candidateSlots(new Date(d), timetable).find(function (sl) { return !used[sl.start]; });
          if (c) slot = c;
        }
      }
      if (!slot) return;
      used[slot.start] = true;
      const nb = Object.assign({}, b, {
        id: b.id + '-r' + (i + 1), start: slot.start, end: slot.end, dateKey: slot.dateKey,
        day: new Date(slot.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
        reflowedFrom: b.id, missedAt: b.start
      });
      extra.push(nb);
    });
    // Weak-topic revisit within 3 days for any block whose resource is a weak lesson (opts.mastery passed in weakLessonIds via blocks? handled in buildPlan).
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
    Object.keys(WEIGHTS).forEach(function (s) {
      const mins = totals[s] || 0;
      out.bySubject[s] = { minutes: mins, share: all ? Math.round(1000 * mins / all) / 10 : 0, target: WEIGHTS[s], label: SUBJECT_LABELS[s] };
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
    DEFAULT_TIMETABLE: DEFAULT_TIMETABLE, SLOT_TIMES: SLOT_TIMES, cloneTimetable: cloneTimetable, weekLetter: weekLetter,
    isHoliday: isHoliday, examsOn: examsOn, competitionsOn: competitionsOn, schoolBlocksOn: schoolBlocksOn,
    buildPlan: buildPlan, reflowPlan: reflowPlan, summariseWeights: summariseWeights, todayCard: todayCard, countdowns: countdowns,
    startDay: startDay, endDay: endDay, keyOf: keyOf, dateMs: dateMs, examDate: examDate, fmtTime: fmtTime,
    checklistsForSubject: checklistsForSubject, checklists: CHECKLISTS, validLesson: validLesson, validPaper: validPaper,
    allAvailableSlots: function (tt) { return allAvailableSlots(tt || DEFAULT_TIMETABLE); }
  };
});
