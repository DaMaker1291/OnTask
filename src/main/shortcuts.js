'use strict';
/*
 * Keyboard escape guards for locked sessions (used by main.js on before-input-event).
 * Pure functions so the rules can be tested without Electron.
 */
const BLOCKED_KEYS = ['q', 'h', 'm', 'w', 'n', 'tab', '`', 'f11'];

function shouldBlockShortcut(input, lockMode, isMac) {
  const locked = !!lockMode;
  if (!locked || !input) return false;
  const key = String(input.key || '').toLowerCase();
  const type = String(input.type || 'keyDown');
  if (type !== 'keyDown') return false;
  const primary = isMac === false ? !!input.control : !!input.meta;
  // Cmd+Q, Cmd+H, Cmd+M, Cmd+W, Cmd+N, Cmd+Tab, Cmd+` and Cmd+Option+Esc are swallowed while locked.
  if (primary && BLOCKED_KEYS.includes(key)) return true;
  if (primary && input.alt && key === 'escape') return true;
  // F11 full-screen toggle on non-Mac builds.
  if (!isMac && key === 'f11') return true;
  return false;
}

const LESSON_ESCAPE_KEYS = BLOCKED_KEYS.concat(['escape']);

module.exports = { BLOCKED_KEYS, LESSON_ESCAPE_KEYS, shouldBlockShortcut };
