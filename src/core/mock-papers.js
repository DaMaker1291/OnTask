/*
 * OnTask Round 8 mock papers: paper lookup, exact objective marking with
 * tolerance and units, written key-point checklist marking, weak-topic
 * analysis and the nearest paper date. Pure logic, no network.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./mock-data-imo'), require('./mock-data-icho'), require('./mock-data-bio')
    ], require('./lesson'), require('./srs'));
  } else {
    root.OnTaskMockPapers = factory(root.OnTaskMockData || [], root.OnTaskLesson, root.OnTaskSrs);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (dataParts, Lesson, srs) {
  'use strict';
  const PAPERS = [];
  (Array.isArray(dataParts) ? dataParts : []).forEach(function (part) {
    if (Array.isArray(part)) part.forEach(function (p) { PAPERS.push(p); });
    else if (part && part.id) PAPERS.push(part);
  });
  const BY_ID = {};
  PAPERS.forEach(function (p) { BY_ID[p.id] = p; });
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  function cleanText(v) {
    return String(v == null ? '' : v).toLowerCase()
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]/g, function (c) { return SUP[c] || c; })
      .replace(/[⁻−–—]/g, '-').replace(/⁺/g, '+').replace(/[×✕]/g, 'x').replace(/[√]/g, 'sqrt')
      .replace(/⇌/g, '<=>').replace(/→/g, '->').replace(/[Δδ]/g, 'delta ').replace(/[≤]/g, '<=')
      .replace(/[≥]/g, '>=').replace(/°/g, '').replace(/\u00a0/g, ' ');
  }
  function normWritten(v) {
    return cleanText(v).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, ' ').trim();
  }
  const NEG_WORD_RE = /\b(?:no|not|never|neither|nor|without|cannot|can not|can't|could not|couldn't|did not|didn't|do not|don't|does not|doesn't|failed to|fail to|fails to|unable to|isn't|wasn't|aren't|weren't|won't|would not|wouldn't|should not|shouldn't|have not|haven't|has not|hasn't|had not|hadn't)\b/gi;
  function patternAllowsDenial(pat) {
    NEG_WORD_RE.lastIndex = 0;
    const yes = NEG_WORD_RE.test(String(pat || ''));
    NEG_WORD_RE.lastIndex = 0;
    return yes;
  }
  function denialText(text) {
    return String(text || '')
      .replace(/\[\s*no\s*\]/g, ' ')
      .replace(/\b(?:two|2)\s+no\b/g, ' ')
      .replace(/\b(?:order|orders)\s+in\s+no\b/g, ' ')
      .replace(/\bno2\b/g, ' ');
  }
  function regexAsserted(clause, pat) {
    let re;
    try { re = new RegExp(pat, 'i'); } catch (e) { return false; }
    const m = re.exec(clause);
    if (!m) return false;
    if (patternAllowsDenial(pat)) return true;
    const prefix = denialText(clause.slice(0, m.index + m[0].length));
    NEG_WORD_RE.lastIndex = 0;
    const denied = NEG_WORD_RE.test(prefix);
    NEG_WORD_RE.lastIndex = 0;
    return !denied;
  }
  function normUnit(v) {
    return cleanText(v).replace(/\^/g, '').replace(/[\s·⋅]/g, '').replace(/[()]/g, '').trim();
  }
  function unitPresent(raw, unit, aliases) {
    if (!unit) return true;
    const text = normUnit(raw);
    const list = (Array.isArray(aliases) && aliases.length ? aliases : [unit]).concat([unit]);
    return list.some(function (u) { const nu = normUnit(u); return nu && text.indexOf(nu) >= 0; });
  }
  function expectedAnswer(question) {
    if (!question) return '';
    if (question.kind === 'written') return question.model || '';
    const q = question.question || {};
    const nq = Lesson.normalizeQuestion(q, 'mock');
    if (nq.type === 'numeric') {
      const base = nq.display ? String(nq.display).trim() : String(nq.answer);
      if (!nq.unit) return base;
      return unitPresent(base, nq.unit, q.unitAliases) ? base : base + ' ' + nq.unit;
    }
    return Lesson.displayAnswer(nq);
  }
  function markObjective(question, raw) {
    const qRaw = (question && question.question) || {};
    const nq = Lesson.normalizeQuestion(qRaw, 'mock');
    const total = Number(question && question.marks) || 1;
    const res = Lesson.markAnswer(nq, raw == null ? '' : String(raw));
    let correct = !!res.correct;
    let unitOk = true;
    if (nq.type === 'numeric' && nq.unit) unitOk = unitPresent(raw, nq.unit, qRaw.unitAliases);
    if (!unitOk) correct = false;
    let summary = correct ? 'Correct.' : (res.result && res.result.summary) || 'Not quite.';
    if (!correct && res.correct && !unitOk) summary = 'The number is right, but the unit is missing or wrong. Include ' + nq.unit + '.';
    const doubt = !!(Lesson && Lesson.showsDoubt && Lesson.showsDoubt(raw));
    return {
      awarded: correct ? total : 0, total: total, correct: correct, unitOk: unitOk,
      expected: expectedAnswer(question), given: String(raw == null ? '' : raw).slice(0, 4000),
      summary: summary, why: nq.why || '', reteach: nq.reteach || '', points: [],
      teachPoints: correct ? [] : [{ label: 'Correct answer', tip: nq.reteach || ('The answer is ' + expectedAnswer(question) + '.') }],
      markingUnsure: doubt, markingNote: doubt ? 'Some words say you are not sure. OnTask only credits clear statements that state the idea.' : ''
    };
  }
  function markWritten(question, raw) {
    const total = Number(question && question.marks) || 1;
    const cleaned = normWritten(raw);
    const clauses = (Lesson && Lesson.assertedRawClauses) ? Lesson.assertedRawClauses(cleaned).map(function (c) { return normWritten(c.raw); }).filter(Boolean) : [cleaned];
    const kp = Array.isArray(question && question.keyPoints) ? question.keyPoints : [];
    let awarded = 0;
    const points = kp.map(function (k) {
      const marks = Number(k.marks) || 1;
      let hit = false;
      if (cleaned) {
        hit = (Array.isArray(k.any) ? k.any : [k.any]).some(function (pat) {
          if (!pat) return false;
          if (Lesson && Lesson.assertedRawClauses) return clauses.some(function (c) { return regexAsserted(c, pat); }) || regexAsserted(cleaned, pat);
          try { return new RegExp(pat, 'i').test(cleaned); } catch (e) { return cleaned.indexOf(normWritten(pat)) >= 0; }
        });
      }
      if (hit) awarded += marks;
      return { label: k.label || 'Key point', earned: !!hit, marks: marks };
    });
    const missed = points.filter(function (p) { return !p.earned; });
    const missedLabels = missed.map(function (p) { return p.label; });
    const doubt = !!(Lesson && Lesson.showsDoubt && Lesson.showsDoubt(raw));
    return {
      awarded: awarded, total: total, correct: awarded >= total && cleaned.length > 0, unitOk: true,
      expected: question.model || '', given: String(raw == null ? '' : raw).slice(0, 8000),
      summary: cleaned ? 'You earned ' + awarded + ' of ' + total + ' marks. ' + (missed.length ? 'Missed: ' + missedLabels.join('; ') + '.' : 'Every key point was earned.') : 'Write an answer first.',
      why: question.why || '', reteach: question.reteach || '', points: points,
      pointsHit: points.filter(function (p) { return p.earned; }).map(function (p) { return p.label; }),
      pointsMissed: missedLabels,
      teachPoints: (Lesson && Lesson.teachPointsFor) ? Lesson.teachPointsFor({ keyPoints: kp, model: question.model || '', reteach: question.reteach || '' }, missedLabels) : [],
      markingUnsure: doubt, markingNote: doubt ? 'Some words say you are not sure. OnTask only credits clear statements that state the idea.' : ''
    };
  }
  function markQuestion(question, raw) {
    return question && question.kind === 'written' ? markWritten(question, raw) : markObjective(question, raw);
  }
  function totalMarks(paper) {
    return (paper && Array.isArray(paper.questions) ? paper.questions : []).reduce(function (sum, q) { return sum + (Number(q.marks) || 0); }, 0);
  }
  function paperMeta(paper) {
    return {
      id: paper.id, track: paper.track, title: paper.title, paperCode: paper.paperCode, format: paper.format,
      durationMin: paper.durationMin, date: paper.date, instructions: paper.instructions,
      questionCount: paper.questions.length, marksTotal: totalMarks(paper)
    };
  }
  function getPaper(id) { return BY_ID[id] || null; }
  function papersFor(track) { return PAPERS.filter(function (p) { return p.track === track; }); }
  function allPapers() { return PAPERS.slice(); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dateKeyOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDate(key) { const p = String(key || '').split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
  function nextDateFor(paper, now) {
    const t = now == null ? Date.now() : now;
    const today = new Date(t); today.setHours(0, 0, 0, 0);
    const d = parseDate(paper.date);
    while (d.getTime() < today.getTime()) d.setFullYear(d.getFullYear() + 1);
    return d;
  }
  function nearestPaper(trackId, now) {
    const t = now == null ? Date.now() : now;
    const today = new Date(t); today.setHours(0, 0, 0, 0);
    const list = (trackId ? papersFor(trackId) : PAPERS).map(function (p) {
      const d = nextDateFor(p, t);
      return { paper: p, date: d, dateKey: dateKeyOf(d), daysUntil: Math.round((d.getTime() - today.getTime()) / 86400000) };
    }).sort(function (a, b) { return a.date - b.date || a.paper.id.localeCompare(b.paper.id); });
    return list[0] || null;
  }
  function summaryFor(attempt) {
    const m = (attempt && attempt.mock) || {};
    const results = Array.isArray(m.results) ? m.results : [];
    return {
      score: Number(m.score) || 0, maxMarks: Number(m.maxMarks) || 0, percent: Number(m.percent) || 0,
      timeTakenSeconds: Number(m.timeTakenSeconds) || 0, timeLimitSeconds: Number(m.timeLimitSeconds) || 0,
      weakTopics: Array.isArray(m.weakTopics) ? m.weakTopics : [], results: results
    };
  }
  function weakTopicsFor(attempts) {
    const map = {};
    (Array.isArray(attempts) ? attempts : []).forEach(function (a) {
      const m = a && a.mock ? a.mock : {};
      (Array.isArray(m.weakTopics) ? m.weakTopics : []).forEach(function (w) {
        const key = (w.topic || '') + '|' + (w.lessonId || '');
        if (!map[key]) map[key] = { topic: w.topic || '', topicTitle: w.topicTitle || w.topic || '', lessonId: w.lessonId || '', track: a.track || w.track || '', lost: 0, total: 0, attempts: 0 };
        map[key].lost += Number(w.lost) || 0;
        map[key].total += Number(w.total) || 0;
        map[key].attempts += 1;
      });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.lost - a.lost || a.topicTitle.localeCompare(b.topicTitle); });
  }
  function weakTopicsFromResults(results) {
    const map = {};
    (Array.isArray(results) ? results : []).forEach(function (r) {
      const total = Number(r.total) || 0, awarded = Number(r.awarded) || 0;
      const lost = Math.max(0, total - awarded);
      if (lost <= 0) return;
      const key = r.topic || r.topicTitle || 'other';
      if (!map[key]) map[key] = { topic: r.topic || '', topicTitle: r.topicTitle || r.topic || 'Topic', lessonId: r.lessonId || '', lost: 0, total: 0, questions: 0 };
      map[key].lost += lost; map[key].total += total; map[key].questions += 1;
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.lost - a.lost || a.topicTitle.localeCompare(b.topicTitle); });
  }

  return {
    PAPERS: PAPERS, BY_ID: BY_ID, allPapers: allPapers, getPaper: getPaper, papersFor: papersFor, paperMeta: paperMeta,
    totalMarks: totalMarks, expectedAnswer: expectedAnswer, markQuestion: markQuestion, markObjective: markObjective, markWritten: markWritten,
    unitPresent: unitPresent, normWritten: normWritten, normUnit: normUnit,
    nearestPaper: nearestPaper, nextDateFor: nextDateFor, dateKeyOf: dateKeyOf,
    summaryFor: summaryFor, weakTopicsFor: weakTopicsFor, weakTopicsFromResults: weakTopicsFromResults
  };
});
