/*
 * OnTask adaptive spaced-review scheduler.
 * Good moves one step along 1, 3, 7, 16, 35 and 60 days.
 * Hard stays at the previous spacing (12 hours at the start), Easy skips a step.
 * Again returns in 10 minutes and drops a step. Labels use plain words.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskSrs = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const MINUTE = 60 * 1000;
  const DAY = 24 * 60 * MINUTE;
  const INTERVALS_DAYS = [1, 3, 7, 16, 35, 60];
  const AGAIN_MINUTES = 10;
  const RATINGS = ['again', 'hard', 'good', 'easy'];

  function startOfDay(ms) {
    const d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }
  function addDaysAt(ms, days) { return ms + days * DAY; }
  function maxStage() { return INTERVALS_DAYS.length - 1; }

  function nextStage(stage, rating) {
    const s = Math.max(0, Math.min(maxStage(), Number.isFinite(stage) ? stage : 0));
    if (rating === 'again') return Math.max(0, s - 1);
    if (rating === 'hard') return s;
    if (rating === 'good') return Math.min(maxStage(), s + 1);
    if (rating === 'easy') return Math.min(maxStage(), s + 2);
    throw new Error('Unknown rating: ' + rating);
  }

  function schedule(card, rating, now) {
    if (!RATINGS.includes(rating)) throw new Error('Unknown rating: ' + rating);
    const stage = Math.max(0, Math.min(maxStage(), Number.isFinite(card.stage) ? card.stage : 0));
    const t = Number.isFinite(now) ? now : Date.now();
    let dueAt;
    let newStage;
    let intervalDays = 0;
    if (rating === 'again') {
      newStage = Math.max(0, stage - 1);
      dueAt = t + AGAIN_MINUTES * MINUTE;
    } else if (rating === 'hard') {
      // Keep the same stage, but come back sooner than Good: half a day at the start, then the previous step.
      newStage = stage;
      intervalDays = stage === 0 ? 0.5 : INTERVALS_DAYS[stage - 1];
      dueAt = t + intervalDays * DAY;
    } else if (rating === 'good') {
      intervalDays = INTERVALS_DAYS[stage];
      dueAt = t + intervalDays * DAY;
      newStage = Math.min(maxStage(), stage + 1);
    } else {
      const easyStage = Math.min(maxStage(), stage + 1);
      intervalDays = INTERVALS_DAYS[easyStage];
      dueAt = t + intervalDays * DAY;
      newStage = Math.min(maxStage(), stage + 2);
    }
    return { stage: newStage, dueAt, intervalDays, intervalMinutes: rating === 'again' ? AGAIN_MINUTES : null };
  }

  function preview(card, rating, now) {
    const r = schedule(card, rating, now || Date.now());
    if (r.intervalDays === 0.5) return '12 hours';
    return r.intervalDays ? r.intervalDays + (r.intervalDays === 1 ? ' day' : ' days') : AGAIN_MINUTES + ' min';
  }
  function previewLabel(card, rating) { return preview(card, rating, Date.now()); }

  // Plain words for a due date: "due now", "in 10 min", "today", "tomorrow", "next on Friday", "on 24 Dec".
  function plainLabel(dueAt, now) {
    const t = Number.isFinite(now) ? now : Date.now();
    if (!dueAt || dueAt <= t) return 'due now';
    const diff = dueAt - t;
    if (diff < 60 * MINUTE) return 'in ' + Math.max(1, Math.round(diff / MINUTE)) + ' min';
    const d0 = startOfDay(t), d1 = startOfDay(dueAt);
    const days = Math.round((d1 - d0) / DAY);
    if (days === 0) return 'today';
    if (days === 1) return 'tomorrow';
    if (days > 1 && days < 7) return 'next on ' + new Date(dueAt).toLocaleDateString('en-GB', { weekday: 'long' });
    return 'on ' + new Date(dueAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }
  function previewPlain(card, rating, now) {
    const t = now || Date.now();
    const r = schedule(card, rating, t);
    const stage = Number.isFinite(card && card.stage) ? Math.max(0, Math.min(maxStage(), card.stage)) : 0;
    // Hard at the first step is 12 hours. A day word would match Good in the afternoon or evening.
    if (rating === 'hard' && stage === 0) return 'in 12 hours';
    return plainLabel(r.dueAt, t);
  }

  function isDue(card, now) { return !card.dueAt || card.dueAt <= now; }

  return { MINUTE, DAY, INTERVALS_DAYS, AGAIN_MINUTES, RATINGS, schedule, preview, previewLabel, previewPlain, plainLabel, isDue, startOfDay, addDaysAt };
});
