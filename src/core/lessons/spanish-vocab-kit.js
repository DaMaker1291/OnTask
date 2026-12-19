/* Builds one OnTask Spanish vocabulary course lesson per Quizlet deck (Round 14). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../vocab-deck'), require('./spanish-vocab-data'));
  else root.OnTaskSpanishVocabKit = factory(root.OnTaskVocabDeck, root.OnTaskSpanishVocabDecks);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Deck, rawDecks) {
  'use strict';
  if (!Deck) throw new Error('Spanish vocabulary kit needs vocab-deck.js loaded first');

  function buildLessons() {
    var decks = Array.isArray(rawDecks) ? rawDecks : [];
    var lessons = decks.map(function (raw) {
      var deck = Deck.normalizeDeck(raw);
      if (!deck || !deck.terms.length) throw new Error('Bad Spanish vocabulary deck: ' + (raw && raw.id));
      var preview = Deck.buildQuestions(deck, Deck.usableTerms(deck).slice(0, 20), deck.id + '|preview');
      var usable = Deck.usableTerms(deck);
      var sample = usable.slice(0, 3).map(function (t) { return t.es + ' (' + t.en + ')'; }).join(', ');
      var examples = usable.slice(0, 3).map(function (t) { return t.ex + ' — ' + t.exEn; });
      var teach = 'Deck “' + deck.title + '” has ' + deck.terms.length + ' Quizlet terms. Learn each Spanish phrase with its English meaning, read the worked example sentence aloud, then answer 20 mixed recall questions: Spanish to English, English to Spanish and fill the gap. Wrong answers return in a new question until you reach mastery (at least 80% and the last 3 right). Your deck progress is saved and due words come back in later sessions.';
      if (sample) teach += ' Start with: ' + sample + '.';
      return {
        id: deck.id, title: deck.title, subject: 'Spanish', category: 'spanish', level: 'GCSE', levelLabel: 'GCSE 9-1',
        topicKey: ('spanish vocabulary quizlet ' + deck.title).toLowerCase(), keywords: ['spanish vocabulary', 'quizlet', 'edexcel igcse spanish', 'minimum core vocabulary', deck.shortTitle, deck.key],
        summary: 'Spanish vocabulary deck from Quizlet: ' + deck.title + ' · ' + deck.terms.length + ' terms · 20-question mixed recall sessions with spaced retrieval.',
        estimatedMin: 30, minQuestions: 20, drill: true, unit: 'spanish-vocab-' + deck.section, unitTitle: 'Spanish vocabulary decks (Quizlet)',
        section: 'spanish-vocab', sectionTitle: 'Spanish vocabulary (Quizlet decks)',
        vocabDeck: deck, vocabCourse: true, quizletId: deck.quizletId, quizletUrl: deck.quizletUrl, deckTitle: deck.title,
        deckTermCount: deck.terms.length, deckShortTitle: deck.shortTitle, deckSection: deck.section,
        teach: teach, examples: examples,
        recap: { points: ['Say each Spanish phrase aloud with its English meaning.', 'Use the worked example sentence to remember the word in context.', 'Wrong answers return until mastery; due words come back in later sessions.'] },
        glossary: usable.slice(0, 8).map(function (t) { return { term: t.es, definition: t.en }; }),
        steps: preview.steps, finalCheck: preview.finalQuestion
      };
    });
    lessons.meta = {
      id: 'spanish-vocab-decks', title: 'Spanish vocabulary decks (Quizlet)', board: 'Edexcel IGCSE Spanish 4SP1',
      trialLabel: 'January trial', trialNote: 'Spanish trial: Tue 12 Jan 2027 09:00', total: lessons.length,
      termCount: lessons.reduce(function (n, l) { return n + l.deckTermCount; }, 0)
    };
    lessons.sections = [
      { id: 'core', title: 'Core decks: minimum core vocabulary, WOW phrases, environment and time' },
      { id: 'theme-e', title: 'Theme E: special occasions, hobbies, shopping, health and food' },
      { id: 'theme-d', title: 'Theme D: weather, climate, travel and transport' },
      { id: 'theme-c', title: 'Theme C: house, routines, role models, family and childhood' },
      { id: 'theme-b', title: 'Theme B: school life, rules, trips, work and future plans' }
    ];
    return lessons;
  }

  return { buildLessons: buildLessons };
});
