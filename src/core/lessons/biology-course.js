/* OnTask built-in lesson bank: Edexcel IGCSE Biology (4BI1) January trial course (Round 7). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./bio-data-s1'),
      require('./bio-data-cells'),
      require('./bio-data-nutrition'),
      require('./bio-data-resp-gas-transport'),
      require('./bio-data-human-transport'),
      require('./bio-data-reproduction'),
      require('./bio-data-inheritance'),
      require('./bio-data-ecology'),
      require('./bio-data-resources')
    ]);
  } else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var kit = root.OnTaskBioKit;
    if (!kit) throw new Error('Biology course needs bio-kit.js loaded first');
    var list = factory(root.OnTaskBioParts || [], kit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts, kitIn) {
  'use strict';
  var kit = kitIn || (typeof require === 'function' ? require('./bio-kit') : null);
  if (!kit) throw new Error('Biology course needs the shared kit');
  var lessons = kit.buildLessons(parts);
  var seen = {};
  lessons.forEach(function (l) {
    if (seen[l.id]) throw new Error('Duplicate Biology lesson id: ' + l.id);
    seen[l.id] = true;
  });
  if (lessons.length < 100) throw new Error('Biology course needs at least 100 lessons, got ' + lessons.length);
  return lessons;
});
