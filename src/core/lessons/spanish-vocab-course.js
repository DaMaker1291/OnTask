/* OnTask built-in Spanish vocabulary course: Quizlet decks (Round 14). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(root);
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  var kit = (typeof module === 'object' && module.exports) ? require('./spanish-vocab-kit.js') : root.OnTaskSpanishVocabKit;
  if (!kit) throw new Error('Spanish vocabulary course needs spanish-vocab-kit.js loaded first');
  return kit.buildLessons();
});
