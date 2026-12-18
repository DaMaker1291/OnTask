/* OnTask built-in lesson bank: Edexcel IGCSE English Language A (4EA1) and English Literature (4ET1) full courses (Round 9). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./eng-data-lang-p1-reading'),
      require('./eng-data-lang-p1-transactional'),
      require('./eng-data-lang-p2-anthology'),
      require('./eng-data-lang-p2-imaginative'),
      require('./eng-data-lang-p3-exam'),
      require('./eng-data-lit-macbeth'),
      require('./eng-data-lit-inspector'),
      require('./eng-data-lit-klara'),
      require('./eng-data-lit-poetry'),
      require('./eng-data-lit-exam')
    ]);
  } else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var kit = root.OnTaskEngKit;
    if (!kit) throw new Error('English course needs eng-kit.js loaded first');
    var list = factory(root.OnTaskEngParts || [], kit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts, kitIn) {
  'use strict';
  var kit = kitIn || (typeof require === 'function' ? require('./eng-kit') : null);
  if (!kit) throw new Error('English course needs the shared kit');
  var lessons = kit.buildLessons(parts);
  var seen = {};
  lessons.forEach(function (l) {
    if (seen[l.id]) throw new Error('Duplicate English lesson id: ' + l.id);
    seen[l.id] = true;
  });
  if (lessons.length < 100) throw new Error('English course needs at least 100 lessons, got ' + lessons.length);
  return lessons;
});
