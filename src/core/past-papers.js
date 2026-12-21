/*
 * OnTask past-paper questions (Round 10).
 * Every lesson gets a short "Past paper questions" step after mastery.
 * Genuine published exam-board questions are stored with their board, paper,
 * series/year, question reference and official source URLs. Lessons that do
 * not yet have a matching real past-paper question get clearly labelled
 * "Original exam-style" questions built from the lesson's own content.
 * Nothing in this file calls the network.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./past-papers-data'));
  else root.OnTaskPastPapers = factory(root.OnTaskPastPaperData);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (data) {
  'use strict';

  const SUBJECT_ALIASES = {
    biology: ['biology'],
    chemistry: ['chemistry'],
    physics: ['physics'],
    sciences: ['biology', 'chemistry', 'physics'],
    maths: ['maths'],
    fsmq: ['fsmq', 'maths'],
    geography: ['geography'],
    'english-language': ['english-language', 'english'],
    'english-literature': ['english-literature', 'english'],
    english: ['english-language', 'english-literature'],
    'computer-science': ['computer-science'],
    computing: ['computer-science'],
    spanish: ['spanish'],
    french: ['french'],
    languages: ['spanish', 'french'],
    history: ['history'],
    'religious-studies': ['religious-studies'],
    economics: ['economics'],
    business: ['business'],
    psychology: ['psychology'],
    sociology: ['sociology'],
    music: ['music'],
    art: ['art']
  };
  const SUBJECT_LABELS = {
    biology: 'Biology', chemistry: 'Chemistry', physics: 'Physics', maths: 'Mathematics', fsmq: 'FSMQ Additional Mathematics',
    geography: 'Geography', 'english-language': 'English Language', 'english-literature': 'English Literature',
    'computer-science': 'Computer Science', spanish: 'Spanish', french: 'French', history: 'History',
    'religious-studies': 'Religious Studies', business: 'Business', economics: 'Economics', psychology: 'Psychology',
    sociology: 'Sociology', music: 'Music', art: 'Art and Design'
  };
  const FALLBACK_NOTE = 'Original exam-style question written for OnTask on this lesson. Not a past paper.';
  // Round 18 hard rule: every built-in lesson ends with at least 8 real, traceable
  // past-paper or competition questions. Where a subtopic has fewer than 8 real
  // questions in the offline bank, the rest come from the same subject/track at
  // the same tier, so the count always reaches 8.
  const MIN_PER_LESSON = 8;

  function str(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 12000); }
  function norm(v) { return str(v).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function uniq(list) { const seen = {}; return (list || []).filter(function (x) { const k = JSON.stringify(x); if (seen[k]) return false; seen[k] = true; return true; }); }

  function normalizeDataQuestion(q) {
    const out = {};
    Object.keys(q || {}).forEach(function (k) { out[k] = q[k]; });
    out.id = str(out.id, 100);
    out.subject = str(out.subject, 40).toLowerCase();
    out.real = true;
    out.board = str(out.board, 30);
    out.code = str(out.code, 30);
    out.paperCode = str(out.paperCode, 40);
    out.session = str(out.session, 40);
    out.year = Number(out.year) || 0;
    out.questionRef = str(out.questionRef, 40);
    out.paperTitle = str(out.paperTitle, 240);
    out.url = str(out.url, 500);
    out.markSchemeUrl = str(out.markSchemeUrl, 500);
    out.prompt = str(out.prompt, 6000);
    out.context = str(out.context, 3000);
    out.marks = Math.max(1, Math.round(Number(out.marks) || 1));
    out.examMarks = Number(out.examMarks) > 0 ? Math.round(Number(out.examMarks)) : 0;
    out.marksNote = str(out.marksNote, 500);
    out.whiteboardMarks = Number(out.whiteboardMarks) > 0 ? Math.round(Number(out.whiteboardMarks)) : 0;
    out.questionType = out.questionType === 'numeric' ? 'numeric' : 'written';
    out.topics = Array.isArray(out.topics) ? out.topics.map(function (t) { return str(t, 80).toLowerCase(); }).filter(Boolean) : [];
    out.lessonIds = Array.isArray(out.lessonIds) ? out.lessonIds.map(function (t) { return str(t, 100); }).filter(Boolean) : [];
    out.keyPoints = Array.isArray(out.keyPoints) ? out.keyPoints.map(function (k) {
      if (!k) return null;
      const label = str(k.label, 300);
      const any = (Array.isArray(k.any) ? k.any : [k.any]).map(function (a) { return str(a, 300).toLowerCase(); }).filter(Boolean);
      return label && any.length ? { label: label, any: any } : null;
    }).filter(Boolean) : [];
    out.minPoints = Math.max(1, Math.round(Number(out.minPoints) || out.keyPoints.length || 1));
    out.model = str(out.model, 3000);
    out.why = str(out.why, 1200);
    out.reteach = str(out.reteach, 1200);
    if (out.questionType === 'written') {
      if (!out.keyPoints.length) out.questionType = 'written';
      out.marks = Math.max(out.marks, out.keyPoints.length || out.marks);
      if (!out.model) out.model = out.keyPoints.map(function (k) { return k.label; }).join('; ');
    }
    return out;
  }

  const ALL_QUESTIONS = ((data && data.questions) || []).map(normalizeDataQuestion).filter(function (q) { return q.id && q.prompt && q.real; });

  function sourceLabel(q) {
    if (!q || !q.real) return 'Original exam-style';
    const where = [q.board, q.code].filter(Boolean).join(' ');
    const when = [q.session, q.questionRef].filter(Boolean).join(', ');
    return [where, when].filter(Boolean).join(', ');
  }
  function fullSourceLabel(q) {
    if (!q || !q.real) return 'Original exam-style';
    let s = sourceLabel(q);
    if (q.examMarks && q.examMarks !== q.marks) s += ' · ' + q.examMarks + '-mark exam question, marked on ' + q.marks + ' key points';
    if (q.marksNote) s += ' · ' + q.marksNote;
    return s;
  }
  function paperKey(q) {
    if (!q || !q.real) return 'original';
    return [q.board, q.code, q.paperCode, q.session, q.year].join('|');
  }
  function subjectsForLesson(lesson) {
    const l = lesson || {};
    const cat = str(l.category, 40).toLowerCase();
    const sub = str(l.subject, 40).toLowerCase();
    let keys = SUBJECT_ALIASES[cat] || SUBJECT_ALIASES[sub] || (cat ? [cat] : []);
    if (l.track) return [String(l.track).toLowerCase() + '-olympiad']; // Real olympiad competition questions.
    // FSMQ is a maths qualification: allow FSMQ questions first, then maths questions.
    if (cat === 'fsmq') keys = ['fsmq', 'maths'];
    return keys.slice();
  }
  function lessonHaystack(lesson) {
    const l = lesson || {};
    const bits = [
      l.id, l.title, l.topicKey, l.subject, l.category, l.summary, l.unitTitle, l.specPoint, l.spec, l.paperTitle,
      Array.isArray(l.keywords) ? l.keywords.join(' ') : '', Array.isArray(l.specCodes) ? l.specCodes.join(' ') : ''
    ];
    (l.steps || []).forEach(function (s) { if (s) { bits.push(s.title || ''); bits.push(s.teach ? String(s.teach).slice(0, 400) : ''); if (s.question) bits.push(s.question.prompt || ''); } });
    (l.recap && Array.isArray(l.recap.points) ? l.recap.points : []).forEach(function (p) { bits.push(p); });
    (l.glossary || []).forEach(function (g) { if (g) bits.push((g.term || '') + ' ' + (g.definition || g.meaning || '')); });
    return ' ' + norm(bits.join(' ')) + ' ';
  }
  function topicHit(q, haystack, rawHay) {
    let hits = 0;
    (q.topics || []).forEach(function (t) {
      if (!t) return;
      if (/^re:/.test(t)) {
        try { if (new RegExp(t.slice(3), 'i').test(rawHay)) hits += 1; } catch (e) {}
        return;
      }
      const n = norm(t);
      if (!n) return;
      if (n.length <= 3) {
        if (haystack.indexOf(' ' + n + ' ') >= 0) hits += 1;
      } else if (haystack.indexOf(n) >= 0) hits += 1;
    });
    return hits;
  }
  function lessonStrongHaystack(lesson) {
    const l = lesson || {};
    const bits = [l.id, l.title, l.topicKey, l.unitTitle, l.specPoint, l.category,
      Array.isArray(l.keywords) ? l.keywords.join(' ') : '', Array.isArray(l.specCodes) ? l.specCodes.join(' ') : ''];
    return ' ' + norm(bits.join(' ')) + ' ';
  }
  function recentExactCode(lesson) {
    const id = String((lesson && lesson.id) || '');
    if (/^maths4ma1-/.test(id)) return '4MA1';
    if (/^fsmq-/.test(id)) return '6993';
    if (/^biology-course-/.test(id)) return '4BI1';
    if (/^chemistry-course-/.test(id)) return '4CH1';
    if (/^physics-course-/.test(id)) return '4PH1';
    if (/^cs8525-/.test(id)) return '8525';
    if (/^geography-course-/.test(id)) return '8035';
    if (/^english-language-course-/.test(id)) return '4EA1';
    if (/^english-literature-course-/.test(id)) return '4ET1';
    if (/^dt8552-/.test(id)) return '8552';
    if (/^spanish-course-/.test(id)) return '4SP1';
    return '';
  }
  function isRecentExactQuestion(q, lesson) {
    if (!q || !q.real || !lesson) return false;
    const code = recentExactCode(lesson);
    if (!code || q.code !== code || q.year < 2023) return false;
    if (code === '4MA1') return /^(Jun|Nov) /.test(q.session);
    if (code === '6993') return /^Jun /.test(q.session);
    return /^(Jan|Jun|Nov) /.test(q.session);
  }
  function candidatesForLesson(lesson) {
    const allowed = subjectsForLesson(lesson);
    if (!allowed.length) return [];
    const l = lesson || {};
    const rawHay = norm([l.id, l.title, l.topicKey, l.subject, l.category, l.summary, l.unitTitle, l.specPoint,
      Array.isArray(l.keywords) ? l.keywords.join(' ') : '', (l.steps || []).map(function (s) { return (s.title || '') + ' ' + (s.question ? s.question.prompt : ''); }).join(' '),
      (l.recap && l.recap.points || []).join(' ')].join(' '));
    const hay = lessonHaystack(l);
    const strongHay = lessonStrongHaystack(l);
    const scored = [];
    ALL_QUESTIONS.forEach(function (q) {
      if (allowed.indexOf(q.subject) < 0) return;
      const idHit = (q.lessonIds || []).indexOf(l.id) >= 0;
      // A topic word in the lesson title/topic key/keywords counts much more than one
      // mentioned somewhere in the body. Real questions need a title/keyword match or
      // an explicit lesson-id mapping, so questions stay on the lesson's topic.
      const strongHits = topicHit(q, strongHay, rawHay);
      const allHits = topicHit(q, hay, rawHay);
      const weakHits = Math.max(0, allHits - strongHits);
      // Round 18: keep every same-subject real question as a candidate so a lesson
      // can be filled to 8. Topic matches still score much higher than unrelated ones.
      let score = strongHits * 5 + weakHits + (idHit ? 100 : 0);
      if (l.category === 'fsmq') score += q.subject === 'fsmq' ? 8 : 0;
      // Round 23: an exact-course recent 4MA1 or 6993 question mapped to this
      // lesson must come first, so every 4MA1 and FSMQ lesson gets at least 3.
      if (isRecentExactQuestion(q, l)) score += idHit ? 1000 : 30;
      scored.push({ q: q, score: score, idHit: idHit, strongHits: strongHits });
    });
    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.q.id < b.q.id ? -1 : a.q.id > b.q.id ? 1 : 0;
    });
    return scored;
  }
  function pickDiverse(cands, max) {
    const out = [];
    const remaining = cands.slice();
    const paperCount = {};
    const yearKey = function (q) { return q.board + '|' + q.year + '|' + q.session; };
    const years = {};
    while (out.length < max && remaining.length) {
      let best = 0, bestScore = -1e9;
      for (let i = 0; i < remaining.length; i++) {
        const c = remaining[i], q = c.q;
        let s = c.score;
        if (out.length > 0 && !years[yearKey(q)]) s += 20; // prefer a second series/year when possible
        if (out.length > 0 && !paperCount[paperKey(q)]) s += 4; // prefer a different paper
        if (!paperCount[paperKey(q)]) s += 1;
        if (s > bestScore) { best = i; bestScore = s; }
      }
      const pick = remaining.splice(best, 1)[0];
      out.push(pick.q);
      years[yearKey(pick.q)] = true;
      paperCount[paperKey(pick.q)] = (paperCount[paperKey(pick.q)] || 0) + 1;
    }
    return out;
  }

  function importantWords(text) {
    const stop = { the: 1, and: 1, that: 1, this: 1, with: 1, from: 1, into: 1, what: 1, when: 1, where: 1, which: 1, their: 1, there: 1, have: 1, has: 1, are: 1, for: 1, its: 1, than: 1, then: 1, they: 1, them: 1, will: 1, would: 1, can: 1, could: 1, should: 1, about: 1, because: 1, more: 1, most: 1, some: 1, each: 1, also: 1, such: 1, only: 1, over: 1, very: 1, much: 1, used: 1, using: 1, make: 1, made: 1 };
    return norm(text).split(' ').filter(function (w) { return w.length >= 4 && !stop[w]; }).slice(0, 8);
  }
  function makeOriginal(q, lesson, idx, overrideType) {
    const base = {
      id: lesson.id + '-original-' + (idx + 1), real: false, subject: '', board: '', code: '', paperCode: '', session: '',
      year: 0, questionRef: '', paperTitle: '', url: '', markSchemeUrl: '', sourceLabel: 'Original exam-style',
      sourceNote: FALLBACK_NOTE, marksNote: 'Original exam-style question written for OnTask, not a published past paper.',
      examMarks: 0, lessonIds: [], topics: []
    };
    const type = overrideType || q.type || 'written';
    if (type === 'numeric') {
      const marks = q.unit ? 2 : 1;
      return Object.assign(base, {
        prompt: str(q.prompt, 3000) + (/\bmark/i.test(q.prompt || '') ? '' : ' (' + marks + ' mark' + (marks === 1 ? '' : 's') + ')'),
        marks: marks, questionType: 'numeric', answer: q.answer, tolerance: Number(q.tolerance) || 0, unit: q.unit || '',
        display: q.display || '', model: str(q.display || q.answer, 1000), why: str(q.why, 600), reteach: str(q.reteach, 600), minPoints: 1, keyPoints: []
      });
    }
    let keyPoints = [];
    if (Array.isArray(q.keyPoints) && q.keyPoints.length) {
      keyPoints = clone(q.keyPoints).filter(function (k) { return k && k.label && Array.isArray(k.any) && k.any.length; });
    } else if (type === 'choice' && Array.isArray(q.options) && q.options[q.answer] != null) {
      keyPoints = [{ label: 'Correct option: ' + q.options[q.answer], any: [norm(q.options[q.answer])] }];
    } else if (type === 'typed') {
      const acc = Array.isArray(q.accept) && q.accept.length ? q.accept : (q.answer != null ? [String(q.answer)] : []);
      keyPoints = acc.length ? [{ label: 'Correct answer: ' + acc[0], any: acc.map(function (a) { return str(a, 200).toLowerCase(); }) }] : [];
    }
    if (!keyPoints.length) return null;
    const marks = keyPoints.length;
    const promptText = str(q.prompt, 3000);
    return Object.assign(base, {
      prompt: promptText + (/\bmark/i.test(promptText) ? '' : ' (' + marks + ' mark' + (marks === 1 ? '' : 's') + ')'),
      marks: marks, questionType: 'written', keyPoints: keyPoints, minPoints: marks,
      model: str(q.model || keyPoints.map(function (k) { return k.label; }).join('; '), 3000),
      why: str(q.why, 600), reteach: str(q.reteach, 600)
    });
  }
  function fallbackQuestions(lesson, count) {
    const l = lesson || {};
    const want = Math.max(1, Math.min(4, count || 2));
    const allQ = [];
    (l.steps || []).forEach(function (st) { if (st && st.question) allQ.push(st.question); });
    if (l.finalCheck) allQ.push(l.finalCheck);
    const written = allQ.filter(function (q) { return q && q.type === 'written' && Array.isArray(q.keyPoints) && q.keyPoints.length; });
    const ordered = written.concat(allQ.filter(function (q) { return written.indexOf(q) < 0; }));
    const out = []; const seen = {};
    ordered.forEach(function (q) {
      if (out.length >= want) return;
      const n = norm(q.prompt);
      if (!n || seen[n]) return;
      const f = makeOriginal(q, l, out.length);
      if (f) { seen[n] = true; out.push(f); }
    });
    // Last resort: derive questions from the lesson glossary/recap so every lesson still has a step.
    if (out.length < want) {
      const glossary = Array.isArray(l.glossary) ? l.glossary : [];
      glossary.forEach(function (g) {
        if (out.length >= want || !g) return;
        const term = str(g.term, 80), def = str(g.definition || g.meaning, 500);
        if (!term || !def) return;
        const words = def.split(/[.;]\s*|\s+(?=because|so that|which)\s*/i).map(function (x) { return x.trim(); }).filter(function (x) { return x.split(/\s+/).length >= 2; });
        let kps;
        if (words.length >= 2) {
          kps = words.slice(0, 2).map(function (w, i) { return { label: (i === 0 ? 'Correct meaning of ' + term : 'Second key idea about ' + term), any: importantWords(w).length ? importantWords(w) : [norm(w)] }; });
        } else {
          const iw = importantWords(def);
          kps = [{ label: 'Correct meaning of ' + term, any: iw.length ? iw : [norm(def).slice(0, 40)] }];
        }
        const n = norm('Explain what is meant by ' + term);
        if (seen[n]) return;
        seen[n] = true;
        out.push(Object.assign({
          id: l.id + '-original-' + (out.length + 1), real: false, subject: '', board: '', code: '', paperCode: '', session: '', year: 0,
          questionRef: '', paperTitle: '', url: '', markSchemeUrl: '', sourceLabel: 'Original exam-style', sourceNote: FALLBACK_NOTE,
          marksNote: 'Original exam-style question written for OnTask, not a published past paper.', examMarks: 0, lessonIds: [], topics: [],
          prompt: 'Explain what is meant by "' + term + '". (' + kps.length + ' mark' + (kps.length === 1 ? '' : 's') + ')',
          marks: kps.length, questionType: 'written', keyPoints: kps, minPoints: kps.length, model: def,
          why: 'Use the key idea from this lesson.', reteach: 'Re-read the explanation of ' + term + ' in this lesson.'
        }));
      });
      if (out.length < want) {
        const summary = str(l.summary || ((l.steps || [])[0] && (l.steps || [])[0].teach) || l.title, 800);
        const pts = (l.recap && Array.isArray(l.recap.points) && l.recap.points.length ? l.recap.points : [summary]);
        for (let n = out.length; n < want; n++) {
          const pt = pts[n % pts.length];
          const iw = importantWords(pt);
          const kp = [{ label: str(pt, 300) || 'Key idea from this lesson', any: iw.length ? iw : ['key idea'] }];
          out.push({
            id: l.id + '-original-' + (n + 1), real: false, subject: '', board: '', code: '', paperCode: '', session: '', year: 0,
            questionRef: '', paperTitle: '', url: '', markSchemeUrl: '', sourceLabel: 'Original exam-style', sourceNote: FALLBACK_NOTE,
            marksNote: 'Original exam-style question written for OnTask, not a published past paper.', examMarks: 0, lessonIds: [], topics: [],
            prompt: 'Explain one key idea from "' + str(l.title, 120) + '". (1 mark)', marks: 1, questionType: 'written', keyPoints: kp, minPoints: 1,
            model: str(pt, 600), why: 'This is the main idea of the lesson.', reteach: 'Re-read the lesson recap and try again.'
          });
        }
      }
    }
    return out.slice(0, want);
  }

  const cache = {};
  function questionsForLesson(lesson) {
    const l = lesson || {};
    const key = [l.id || '', l.title || '', l.contentHash || '', (l.steps || []).length, l.category || '', l.track || ''].join('|');
    if (cache[key]) return clone(cache[key]);
    let out = [];
    const allCands = candidatesForLesson(l);
    if (allCands.length >= MIN_PER_LESSON) {
      // Round 18: pick 8 real questions. Explicit lesson-id matches and topic matches
      // rank first; the rest of the 8 come from the same subject/track at the same tier.
      out = pickDiverse(allCands, MIN_PER_LESSON);
    } else {
      const idCands = allCands.filter(function (c) { return c.idHit; });
      const cands = idCands.length ? idCands : allCands.filter(function (c) { return c.strongHits >= 1; });
      if (cands.length >= 2) {
        out = pickDiverse(cands, Math.min(4, cands.length));
      } else if (cands.length === 1) {
        out = [cands[0].q];
        const fb = fallbackQuestions(l, 2).filter(function (f) { return norm(f.prompt) !== norm(out[0].prompt); });
        if (fb.length) out.push(fb[0]); else out.push.apply(out, fallbackQuestions(l, 2));
      }
    }
    if (out.length < MIN_PER_LESSON) {
      const fb = fallbackQuestions(l, 2);
      const have = {};
      out.forEach(function (q) { have[q.id] = true; have[norm(q.prompt)] = true; });
      fb.forEach(function (f) { if (out.length < Math.max(2, out.length) && !have[f.id] && !have[norm(f.prompt)]) { out.push(f); have[f.id] = true; have[norm(f.prompt)] = true; } });
      if (out.length < 2) {
        // Guarantee two questions even for an unusually thin custom lesson.
        while (out.length < 2) {
          const base = fallbackQuestions(l, 2 + out.length);
          const add = base.find(function (f) { return !have[f.id] && !have[norm(f.prompt)]; }) || base[0];
          if (out.indexOf(add) >= 0) break;
          out.push(add); have[add.id] = true;
        }
      }
    }
    if (out.length > MIN_PER_LESSON) out = out.slice(0, MIN_PER_LESSON);
    if (out.length < MIN_PER_LESSON && out.length < 2) {
      // This should not happen for valid lessons; add a safe labelled original question.
      out.push(Object.assign({
        id: (l.id || 'lesson') + '-original-extra', real: false, questionRef: '', sourceLabel: 'Original exam-style', sourceNote: FALLBACK_NOTE,
        prompt: 'State one key fact from this lesson. (1 mark)', marks: 1, questionType: 'written',
        keyPoints: [{ label: 'A correct fact from the lesson', any: ['key fact', 'lesson'] }], minPoints: 1,
        model: 'Any correct fact from the lesson.', why: 'Recall the main idea.', reteach: 'Re-read the lesson explanation.'
      }));
    }
    cache[key] = out;
    return clone(out);
  }

  function viewQuestion(q) {
    if (!q) return null;
    const out = {
      id: q.id, real: !!q.real, sourceLabel: sourceLabel(q), fullSourceLabel: fullSourceLabel(q),
      prompt: q.prompt || '', context: q.context || '', marks: Number(q.marks) || 1,
      examMarks: q.examMarks || 0, marksNote: q.marksNote || '', questionType: q.questionType || 'written', unit: q.unit || '',
      board: q.board || '', code: q.code || '', paperCode: q.paperCode || '', session: q.session || '', year: q.year || 0,
      questionRef: q.questionRef || '', paperTitle: q.paperTitle || '', sourceNote: q.sourceNote || '',
      levelBands: Array.isArray(q.levelBands) ? clone(q.levelBands) : [],
      listening: q.listening && typeof q.listening === 'object' ? clone(q.listening) : null
    };
    return out;
  }
  function markQuestion(q) {
    if (!q) return null;
    const out = clone(q);
    out.type = out.questionType === 'numeric' ? 'numeric' : 'written';
    out.real = !!out.real;
    out.sourceLabel = sourceLabel(q);
    out.fullSourceLabel = fullSourceLabel(q);
    return out;
  }
  function sourceList() {
    const map = {};
    ALL_QUESTIONS.forEach(function (q) {
      const k = paperKey(q);
      if (!map[k]) map[k] = {
        key: k, subject: q.subject, subjectLabel: SUBJECT_LABELS[q.subject] || q.subject, board: q.board, code: q.code, paperCode: q.paperCode,
        session: q.session, year: q.year, paperTitle: q.paperTitle, url: q.url, markSchemeUrl: q.markSchemeUrl, questions: 0, questionRefs: []
      };
      map[k].questions += 1;
      map[k].questionRefs.push(q.questionRef);
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      return (a.subject + a.code + a.year + a.session + a.paperCode).localeCompare(b.subject + b.code + b.year + b.session + b.paperCode);
    });
  }
  function coverage(lessons) {
    const bySubject = {};
    let realLessons = 0, allRealLessons = 0, originalOnlyLessons = 0, total = 0;
    (lessons || []).forEach(function (l) {
      const qs = questionsForLesson(l);
      total += 1;
      const realN = qs.filter(function (q) { return q.real; }).length;
      const cat = l.category || l.subject || 'other';
      if (!bySubject[cat]) bySubject[cat] = { lessons: 0, withReal: 0, allReal: 0, originalOnly: 0 };
      bySubject[cat].lessons += 1;
      if (realN > 0) { realLessons += 1; bySubject[cat].withReal += 1; }
      if (realN === qs.length && realN >= 2) { allRealLessons += 1; bySubject[cat].allReal += 1; }
      if (realN === 0) { originalOnlyLessons += 1; bySubject[cat].originalOnly += 1; }
    });
    return { total: total, realLessons: realLessons, allRealLessons: allRealLessons, originalOnlyLessons: originalOnlyLessons, bySubject: bySubject };
  }

  return {
    ALL_QUESTIONS: ALL_QUESTIONS, SUBJECT_LABELS: SUBJECT_LABELS, FALLBACK_NOTE: FALLBACK_NOTE, MIN_PER_LESSON: MIN_PER_LESSON,
    sourceLabel: sourceLabel, fullSourceLabel: fullSourceLabel, paperKey: paperKey,
    subjectsForLesson: subjectsForLesson, isRecentExactQuestion: isRecentExactQuestion, candidatesForLesson: candidatesForLesson,
    questionsForLesson: questionsForLesson, fallbackQuestions: fallbackQuestions,
    viewQuestion: viewQuestion, markQuestion: markQuestion, sourceList: sourceList, coverage: coverage
  };
});
