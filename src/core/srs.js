/*
 * OnTask spaced-review scheduler.
 * Intervals are 1, 3, 7 and 16 days, then 35 days. A missed card returns in 10 minutes.
 * Shared by the main process and tests.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskSrs = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const MINUTE = 60 * 1000;
  const DAY = 24 * 60 * MINUTE;
  const INTERVALS_DAYS = [1, 3, 7, 16, 35];
  const AGAIN_MINUTES = 10;
  const RATINGS = ['again', 'hard', 'good', 'easy'];

  function startOfDay(ms) {
    const d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function addDaysAt(ms, days) {
    // Reviews land at the same time of day they were asked for, never in the past.
    return ms + days * DAY;
  }

  function nextStage(stage, rating) {
    const s = Math.max(0, Math.min(INTERVALS_DAYS.length - 1, Number.isFinite(stage) ? stage : 0));
    if (rating === 'again') return Math.max(0, s - 1);
    if (rating === 'hard') return s;
    if (rating === 'good') return Math.min(INTERVALS_DAYS.length - 1, s + 1);
    if (rating === 'easy') return Math.min(INTERVALS_DAYS.length - 1, s + 2);
    throw new Error('Unknown rating: ' + rating);
  }

  function schedule(card, rating, now) {
    if (!RATINGS.includes(rating)) throw new Error('Unknown rating: ' + rating);
    const stage = Math.max(0, Number.isFinite(card.stage) ? card.stage : 0);
    let dueAt;
    let newStage;
    let intervalDays = 0;
    if (rating === 'again') {
      // Go back one step, but come back today for another try.
      newStage = Math.max(0, stage - 1);
      dueAt = now + AGAIN_MINUTES * MINUTE;
    } else if (rating === 'hard') {
      // Keep the same step and see it again at that step's spacing.
      newStage = stage;
      intervalDays = INTERVALS_DAYS[Math.min(stage, INTERVALS_DAYS.length - 1)];
      dueAt = now + intervalDays * DAY;
    } else if (rating === 'good') {
      intervalDays = INTERVALS_DAYS[Math.min(stage, INTERVALS_DAYS.length - 1)];
      dueAt = now + intervalDays * DAY;
      newStage = Math.min(INTERVALS_DAYS.length - 1, stage + 1);
    } else {
      // easy: skip one step, but use a sensible upper bound
      const easyStage = Math.min(INTERVALS_DAYS.length - 1, stage + 1);
      intervalDays = INTERVALS_DAYS[easyStage];
      dueAt = now + intervalDays * DAY;
      newStage = Math.min(INTERVALS_DAYS.length - 1, stage + 2);
    }
    return { stage: newStage, dueAt, intervalDays, intervalMinutes: rating === 'again' ? AGAIN_MINUTES : null };
  }

  function preview(card, rating, now) {
    const r = schedule(card, rating, now || Date.now());
    return r.intervalDays ? r.intervalDays + (r.intervalDays === 1 ? ' day' : ' days') : AGAIN_MINUTES + ' min';
  }

  function previewLabel(card, rating) {
    const r = schedule(card, rating, Date.now());
    return r.intervalDays ? r.intervalDays + (r.intervalDays === 1 ? ' day' : ' days') : AGAIN_MINUTES + ' min';
  }

  function isDue(card, now) {
    return !card.dueAt || card.dueAt <= now;
  }

  return { MINUTE, DAY, INTERVALS_DAYS, AGAIN_MINUTES, RATINGS, schedule, preview, previewLabel, isDue, startOfDay, addDaysAt };
});
