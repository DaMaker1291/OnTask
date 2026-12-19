/* AQA GCSE Design and Technology 8552/8555 course, Round 13. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(root);
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  var kit = (typeof module === 'object' && module.exports) ? require('./dt8552-kit.js') : root.OnTaskDt8552Kit;
  if (!kit) throw new Error('DT 8552 course needs dt8552-kit.js loaded first');
  var CORE = (typeof module === 'object' && module.exports) ? require('./dt8552-data-core.js') : root.OnTaskDt8552Core;
  var SPEC_A = (typeof module === 'object' && module.exports) ? require('./dt8552-data-specialist-a.js') : root.OnTaskDt8552SpecA;
  var SPEC_B = (typeof module === 'object' && module.exports) ? require('./dt8552-data-specialist-b.js') : root.OnTaskDt8552SpecB;
  var DES_A = (typeof module === 'object' && module.exports) ? require('./dt8552-data-designing-a.js') : root.OnTaskDt8552DesignA;
  var DES_B = (typeof module === 'object' && module.exports) ? require('./dt8552-data-designing-b.js') : root.OnTaskDt8552DesignB;
  var NEA = (typeof module === 'object' && module.exports) ? require('./dt8552-data-nea.js') : root.OnTaskDt8552Nea;

  var parts = [
    { id: 'core', title: 'Core technical principles (8552 3.1)', lessons: CORE },
    { id: 'specialist', title: 'Specialist technical principles (8552 3.2)', lessons: SPEC_A.concat(SPEC_B) },
    { id: 'designing', title: 'Designing and making principles (8552 3.3)', lessons: DES_A.concat(DES_B) },
    { id: 'nea', title: 'NEA: autonomous ball-collecting robot', lessons: NEA }
  ];
  var lessons = kit.buildLessons(parts.map(function (p) { return p.lessons; }));
  var seen = {};
  lessons.forEach(function (l) { if (seen[l.id]) throw new Error('Duplicate DT 8552 lesson id: ' + l.id); seen[l.id] = true; });
  if (lessons.length < 100) throw new Error('DT 8552 course needs at least 100 lessons, got ' + lessons.length);
  lessons.meta = {
    id: 'aqa-dt-8552', code: '8552/8555', title: 'AQA GCSE Design and Technology 8552/8555',
    shortTitle: 'AQA DT 8552', board: 'AQA', qualification: 'GCSE Design and Technology (8552/8555)',
    trialDate: '2027-01-14T13:30:00', trialDateLabel: 'Thu 14 Jan 2027, 13:30',
    trialNote: 'Whole published AQA 8552 specification for the January trial. Paper 1 is 2 hours, 100 marks, 50% of the GCSE; the NEA is 50% and our guided project is the autonomous ball-collecting robot.',
    papers: { 1: 'Paper 1 · 8552', 2: 'NEA · 8552' },
    total: lessons.length
  };
  lessons.sections = parts.map(function (p) { return { id: p.id, title: p.title, count: p.lessons.length }; });
  return lessons;
});
