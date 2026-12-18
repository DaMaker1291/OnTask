'use strict';
/* Word/token accuracy for the OCR test report. Keeps numbers and maths symbols. */
function tokens(text) {
  return String(text || '').toLowerCase()
    .replace(/[.,;:!?"()[\]{}]/g, ' ')
    .replace(/([=\/^+\-])/g, ' $1 ')
    .replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
}
function wordAccuracy(expected, recognised) {
  const a = tokens(expected), b = tokens(recognised);
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  const edits = dp[a.length][b.length];
  return { accuracy: Math.max(0, 1 - edits / Math.max(1, a.length)), edits: edits, expectedTokens: a.length, expectedCount: a.length, recognisedCount: b.length };
}
function meanAccuracy(values) { return values.length ? values.reduce(function (x, y) { return x + y; }, 0) / values.length : 0; }
module.exports = { tokens: tokens, wordAccuracy: wordAccuracy, meanAccuracy: meanAccuracy };
