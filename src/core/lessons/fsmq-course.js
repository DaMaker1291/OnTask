/* OnTask built-in lesson bank: OCR FSMQ Additional Maths (6993) full course (Round 6). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./fsmq-data-algebra-a'),
      require('./fsmq-data-algebra-b'),
      require('./fsmq-data-enumeration'),
      require('./fsmq-data-coordinate'),
      require('./fsmq-data-trig'),
      require('./fsmq-data-calculus'),
      require('./fsmq-data-nm-el')
    ]);
  } else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var kit = root.OnTaskFsmqKit;
    if (!kit) throw new Error('FSMQ course needs fsmq-kit.js loaded first');
    var list = factory(root.OnTaskFsmqParts || [], kit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts, kitIn) {
  'use strict';
  var kit = kitIn || (typeof require === 'function' ? require('./fsmq-kit') : null);
  if (!kit) throw new Error('FSMQ course needs the shared kit');
  var lessons = kit.buildLessons(parts);
  var seen = {};
  lessons.forEach(function (l) {
    if (seen[l.id]) throw new Error('Duplicate FSMQ course id: ' + l.id);
    seen[l.id] = true;
  });
  if (lessons.length < 100) throw new Error('FSMQ course needs at least 100 lessons, got ' + lessons.length);
  return lessons;
});
