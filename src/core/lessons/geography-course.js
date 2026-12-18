/* OnTask built-in lesson bank: AQA GCSE Geography (8035) full course (Round 8). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./geo-data-p1-hazards'),
      require('./geo-data-p1-living'),
      require('./geo-data-p1-landscapes'),
      require('./geo-data-p2-urban'),
      require('./geo-data-p2-economic'),
      require('./geo-data-p2-resources'),
      require('./geo-data-p3-skills')
    ]);
  } else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var kit = root.OnTaskGeoKit;
    if (!kit) throw new Error('Geography course needs geo-kit.js loaded first');
    var list = factory(root.OnTaskGeoParts || [], kit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts, kitIn) {
  'use strict';
  var kit = kitIn || (typeof require === 'function' ? require('./geo-kit') : null);
  if (!kit) throw new Error('Geography course needs the shared kit');
  var lessons = kit.buildLessons(parts);
  var seen = {};
  lessons.forEach(function (l) {
    if (seen[l.id]) throw new Error('Duplicate Geography lesson id: ' + l.id);
    seen[l.id] = true;
  });
  if (lessons.length < 100) throw new Error('Geography course needs at least 100 lessons, got ' + lessons.length);
  return lessons;
});
