/* OnTask built-in lesson bank: Edexcel IGCSE Mathematics A (4MA1) Higher tier full course (Round 11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./maths4ma1-data-number'),
      require('./maths4ma1-data-ratio'),
      require('./maths4ma1-data-algebra'),
      require('./maths4ma1-data-sequences'),
      require('./maths4ma1-data-graphs'),
      require('./maths4ma1-data-geometry-core'),
      require('./maths4ma1-data-geometry-trig'),
      require('./maths4ma1-data-vectors'),
      require('./maths4ma1-data-calculus'),
      require('./maths4ma1-data-prob-stats-a'),
      require('./maths4ma1-data-prob-stats-b')
    ]);
  } else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var kit = root.OnTaskMaths4ma1Kit;
    if (!kit) throw new Error('Maths 4MA1 course needs maths4ma1-kit.js loaded first');
    var list = factory(root.OnTaskMaths4ma1Parts || [], kit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts, kitIn) {
  'use strict';
  var kit = kitIn || (typeof require === 'function' ? require('./maths4ma1-kit') : null);
  if (!kit) throw new Error('Maths 4MA1 course needs the shared kit');
  var lessons = kit.buildLessons(parts);
  var seen = {};
  lessons.forEach(function (l) {
    if (seen[l.id]) throw new Error('Duplicate Maths 4MA1 lesson id: ' + l.id);
    seen[l.id] = true;
  });
  if (lessons.length < 100) throw new Error('Maths 4MA1 course needs at least 100 lessons, got ' + lessons.length);
  return lessons;
});
