/* OnTask built-in lesson bank: AQA GCSE Computer Science 8525 full course (Round 12). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./cs8525-data-algorithms'),
      require('./cs8525-data-programming-core'),
      require('./cs8525-data-programming-advanced'),
      require('./cs8525-data-data-a'),
      require('./cs8525-data-data-b'),
      require('./cs8525-data-systems'),
      require('./cs8525-data-networks'),
      require('./cs8525-data-security'),
      require('./cs8525-data-databases'),
      require('./cs8525-data-ethics')
    ]);
  } else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var kit = root.OnTaskCs8525Kit;
    if (!kit) throw new Error('CS 8525 course needs cs8525-kit.js loaded first');
    var list = factory(root.OnTaskCs8525Parts || [], kit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts, kitIn) {
  'use strict';
  var kit = kitIn || (typeof require === 'function' ? require('./cs8525-kit') : null);
  if (!kit) throw new Error('CS 8525 course needs the shared kit');
  var lessons = kit.buildLessons(parts);
  var seen = {};
  lessons.forEach(function (l) {
    if (seen[l.id]) throw new Error('Duplicate CS 8525 lesson id: ' + l.id);
    seen[l.id] = true;
  });
  if (lessons.length < 100) throw new Error('CS 8525 course needs at least 100 lessons, got ' + lessons.length);
  return lessons;
});
