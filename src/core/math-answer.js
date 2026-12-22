/*
 * OnTask maths answer reader (Round 19).
 * Turns typed LaTeX or plain maths into a small expression tree, renders a
 * numeric value, and checks whether two forms are mathematically equivalent.
 * Examples: 3\sqrt{2} = sqrt(18), \frac{5}{6} = 5/6, x < -3 = -3 > x.
 * Pure rules, no network, no sound.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskMathAnswer = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const FUNCTIONS = { sqrt: 1, sin: 1, cos: 1, tan: 1, ln: 1, log: 1, abs: 1 };
  const CONSTANTS = { pi: Math.PI };

  function replaceScripts(s) {
    const sup = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
    return s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (m) {
      return '^(' + m.split('').map(function (c) { return sup[c] || c; }).join('') + ')';
    });
  }

  function latexToPlain(raw) {
    let s = String(raw == null ? '' : raw).trim();
    s = s.replace(/\u2212/g, '-').replace(/[\u2013\u2014]/g, '-').replace(/[×✕·⋅∙∗]/g, '*').replace(/÷/g, '/');
s = s.replace(/λ/g, 'lambda');
    s = s.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=').replace(/±/g, '+-');
    s = s.replace(/π/g, 'pi').replace(/θ/g, 'theta').replace(/°/g, '');
    s = replaceScripts(s);
    s = s.replace(/\\left|\\right/g, '').replace(/\\(?:,|;|!|:|quad|qquad)/g, ' ').replace(/\\ /g, ' ');
    // Innermost fractions and square roots first, so nested forms also work.
    for (let pass = 0; pass < 8; pass++) {
      const before = s;
      s = s.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
      s = s.replace(/\\dfrac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, 'sqrt($1)');
      s = s.replace(/\\text\s*\{([^{}]*)\}/g, '$1');
      if (s === before) break;
    }
    s = s.replace(/\\sqrt\s*([0-9A-Za-z])/g, 'sqrt($1)');
    s = s.replace(/√\s*\{([^{}]*)\}/g, 'sqrt($1)');
    s = s.replace(/√/g, 'sqrt');
    s = s.replace(/\\times/g, '*').replace(/\\cdot/g, '*').replace(/\\div/g, '/');
    s = s.replace(/\\leq?/g, '<=').replace(/\\geq?/g, '>=').replace(/\\ne(?:q)?/g, '!=');
    s = s.replace(/\\pm/g, '+-').replace(/\\mp/g, '-+').replace(/\\infty/g, 'Infinity');
    s = s.replace(/\\pi/g, 'pi').replace(/\\theta/g, 'theta').replace(/\\lambda/g, 'lambda');
    s = s.replace(/\\(?:degree|circ)/g, '');
    s = s.replace(/\\(sin|cos|tan|log|ln|sqrt)/g, '$1');
    s = s.replace(/\\[,;:!]/g, ' ');
    s = s.replace(/\\([A-Za-z]+)/g, '$1');
    s = s.replace(/\{/g, '(').replace(/\}/g, ')');
    s = s.replace(/\*\*/g, '^');
    return s.replace(/\s+/g, ' ').trim();
  }

  /* Turn written maths into plain text for mark-scheme key-point matching. */
  function normalizeWords(raw) {
    let s = latexToPlain(raw);
    s = s.replace(/sqrt\s*\(([^()]*)\)/g, function (m, a) { return 'sqrt(' + a + ')'; });
    s = s.replace(/sqrt\s*([0-9A-Za-z])/g, 'sqrt($1)');
    // A conservative spelling of surd forms used by the mark schemes.
    s = s.replace(/sqrt\s*\(([^()]*)\)/g, 'sqrt($1)');
    return s;
  }

  function tokenize(plain) {
    const out = [];
    const re = /\s*(<=|>=|!=|==|[+\-*/^()<>=,]|Infinity|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\.\d+|[A-Za-z]+)/g;
    let m;
    while ((m = re.exec(plain))) {
      const tok = m[1];
      if (tok === ',') continue;
      // Split a joined product like I^2R, mc^2 or IVt into single letters before
      // parsing, so an exponent binds only to the last letter (mc^2 = m * c^2).
      if (/^[A-Za-z]+$/.test(tok) && tok.length > 1) {
        const low = tok.toLowerCase();
        if (FUNCTIONS[low] || CONSTANTS[low] != null || /^(?:theta|lambda|omega|alpha|beta|rho|mu|phi)$/.test(low) || low === 'infinity') {
          out.push(tok);
        } else {
          for (let i = 0; i < tok.length; i++) out.push(tok.charAt(i).toLowerCase());
        }
      } else {
        out.push(tok);
      }
    }
    return out;
  }

  function parse(raw) {
    const plain = latexToPlain(raw);
    if (!plain) return null;
    const tokens = tokenize(plain);
    if (!tokens.length) return null;
    let pos = 0;
    function peek() { return tokens[pos]; }
    function take() { return tokens[pos++]; }
    function isNumber(tok) { return /^(?:\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\.\d+|Infinity)$/.test(tok || ''); }
    function isIdentifier(tok) { return /^[A-Za-z]+$/.test(tok || ''); }
    function startsPrimary(tok) {
      if (tok == null) return false;
      return tok === '(' || isNumber(tok) || isIdentifier(tok);
    }
    function parseExpr() {
      let node = parseTerm();
      if (!node) return null;
      while (peek() === '+' || peek() === '-') {
        const op = take();
        const rhs = parseTerm();
        if (!rhs) return null;
        node = { t: 'bin', op: op, a: node, b: rhs };
      }
      return node;
    }
    function parseTerm() {
      let node = parseUnary();
      if (!node) return null;
      while (true) {
        const tok = peek();
        if (tok === '*' || tok === '/') {
          const op = take();
          const rhs = parseUnary();
          if (!rhs) return null;
          node = { t: 'bin', op: op, a: node, b: rhs };
        } else if (startsPrimary(tok) && tok !== '(') {
          // implicit multiplication: 3sqrt(2), 2pi, 3x
          const rhs = parseUnary();
          if (!rhs) return null;
          node = { t: 'bin', op: '*', a: node, b: rhs };
        } else if (tok === '(') {
          // implicit multiplication before a bracket: 2(x+1)
          const rhs = parseUnary();
          if (!rhs) return null;
          node = { t: 'bin', op: '*', a: node, b: rhs };
        } else break;
      }
      return node;
    }
    function parseUnary() {
      const tok = peek();
      if (tok === '+' || tok === '-') {
        take();
        const node = parseUnary();
        if (!node) return null;
        return tok === '-' ? { t: 'neg', a: node } : node;
      }
      return parsePower();
    }
    function parsePower() {
      const base = parsePrimary();
      if (!base) return null;
      if (peek() === '^') {
        take();
        const exp = parseUnary();
        if (!exp) return null;
        return { t: 'pow', a: base, b: exp };
      }
      return base;
    }
    function parsePrimary() {
      const tok = peek();
      if (tok == null) return null;
      if (tok === '(') {
        take();
        const node = parseExpr();
        if (peek() !== ')') return null;
        take();
        return node;
      }
      if (isNumber(tok)) { take(); return { t: 'num', v: Number(tok) }; }
      if (isIdentifier(tok)) {
        take();
        const low = tok.toLowerCase();
        if (FUNCTIONS[low]) {
          let fnPower = null;
          if (peek() === '^') {
            take();
            fnPower = parseUnary();
            if (!fnPower) return null;
          }
          let arg;
          if (peek() === '(') {
            take();
            arg = parseExpr();
            if (peek() !== ')') return null;
            take();
          } else {
            arg = parseUnary();
          }
          if (!arg) return null;
          const fnNode = { t: 'fn', name: low, a: arg };
          return fnPower ? { t: 'pow', a: fnNode, b: fnPower } : fnNode;
        }
        if (CONSTANTS[low] != null) return { t: 'num', v: CONSTANTS[low] };
        // A run like xy means x times y; known Greek names like theta and lambda stay one name.
        if (low.length > 1 && !/^(?:theta|lambda|omega|alpha|beta|rho|mu|phi)$/.test(low)) {
          let node = { t: 'var', name: low.charAt(0).toLowerCase() };
          for (let i = 1; i < low.length; i++) node = { t: 'bin', op: '*', a: node, b: { t: 'var', name: low.charAt(i).toLowerCase() } };
          return node;
        }
        return { t: 'var', name: low };
      }
      return null;
    }
    const ast = parseExpr();
    if (!ast || pos !== tokens.length) return null;
    return { ast: ast, tokens: tokens };
  }

  function varsOf(ast, set) {
    set = set || {};
    if (!ast) return set;
    if (ast.t === 'var') set[ast.name] = true;
    else if (ast.t === 'bin') { varsOf(ast.a, set); varsOf(ast.b, set); }
    else if (ast.t === 'neg') varsOf(ast.a, set);
    else if (ast.t === 'pow') { varsOf(ast.a, set); varsOf(ast.b, set); }
    else if (ast.t === 'fn') varsOf(ast.a, set);
    return set;
  }

  function evalAst(ast, env) {
    if (!ast) return NaN;
    try {
      if (ast.t === 'num') return ast.v;
      if (ast.t === 'var') return env && Object.prototype.hasOwnProperty.call(env, ast.name) ? env[ast.name] : NaN;
      if (ast.t === 'neg') return -evalAst(ast.a, env);
      if (ast.t === 'bin') {
        const a = evalAst(ast.a, env), b = evalAst(ast.b, env);
        if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
        if (ast.op === '+') return a + b;
        if (ast.op === '-') return a - b;
        if (ast.op === '*') return a * b;
        if (ast.op === '/') return b === 0 ? NaN : a / b;
      }
      if (ast.t === 'pow') {
        const a = evalAst(ast.a, env), b = evalAst(ast.b, env);
        if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
        const v = Math.pow(a, b);
        return Number.isFinite(v) ? v : NaN;
      }
      if (ast.t === 'fn') {
        const a = evalAst(ast.a, env);
        if (!Number.isFinite(a)) return NaN;
        if (ast.name === 'sqrt') return a < 0 ? NaN : Math.sqrt(a);
        if (ast.name === 'sin') return Math.sin(a);
        if (ast.name === 'cos') return Math.cos(a);
        if (ast.name === 'tan') return Math.tan(a);
        if (ast.name === 'ln') return a <= 0 ? NaN : Math.log(a);
        if (ast.name === 'log') return a <= 0 ? NaN : Math.log10(a);
        if (ast.name === 'abs') return Math.abs(a);
      }
      return NaN;
    } catch (e) { return NaN; }
  }

  function close(a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    return Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
  }

  function numericValue(raw) {
    const p = typeof raw === 'string' || typeof raw === 'number' ? parse(raw) : raw;
    if (!p || !p.ast) return NaN;
    const vars = Object.keys(varsOf(p.ast, {}));
    if (vars.length) return NaN;
    return evalAst(p.ast, {});
  }

  function splitRelation(tokens) {
    let depth = 0;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === '(') depth++;
      else if (t === ')') depth--;
      else if (depth === 0 && ['=', '==', '<', '>', '<=', '>=', '!='].includes(t)) {
        return { left: tokens.slice(0, i), op: t === '==' ? '=' : t, right: tokens.slice(i + 1) };
      }
    }
    return null;
  }

  function parseTokens(tokens) {
    const text = tokens.join(' ');
    return parse(text);
  }

  function compareExpressions(pa, pb) {
    if (!pa || !pb || !pa.ast || !pb.ast) return false;
    const va = varsOf(pa.ast, {}), vb = varsOf(pb.ast, {});
    const names = Object.keys(Object.assign({}, va, vb)).sort();
    if (!names.length) return close(evalAst(pa.ast, {}), evalAst(pb.ast, {}));
    const samples = [0.37, 1.23, -2.1, 4.6, -0.8, 2.9, -3.7, 7.1];
    let valid = 0;
    for (let i = 0; i < samples.length; i++) {
      const env = {};
      names.forEach(function (n, j) { env[n] = samples[(i + j * 3) % samples.length]; });
      const a = evalAst(pa.ast, env), b = evalAst(pb.ast, env);
      if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
      valid++;
      if (!close(a, b)) return false;
    }
    return valid >= Math.max(2, Math.min(4, samples.length - 2));
  }

  function diffAt(pa, pb, x, useLeftMinusRight) {
    const env = { x: x, y: 0 };
    if (useLeftMinusRight) return evalAst(pa.ast, env) - evalAst(pb.ast, env);
    return evalAst(pb.ast, env) - evalAst(pa.ast, env);
  }

  function rootsOnGrid(fn) {
    const roots = [];
    const N = 1200;
    let prevX = -50, prevY = fn(prevX);
    for (let i = 1; i <= N; i++) {
      const x = -50 + i * 100 / N;
      const y = fn(x);
      if (Number.isFinite(y) && Math.abs(y) < 1e-7) roots.push(x);
      if (Number.isFinite(prevY) && Number.isFinite(y) && prevY * y < 0) {
        let lo = prevX, hi = x, flo = prevY;
        for (let k = 0; k < 60; k++) {
          const mid = (lo + hi) / 2, fm = fn(mid);
          if (!Number.isFinite(fm)) break;
          if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; }
        }
        roots.push((lo + hi) / 2);
      }
      prevX = x; prevY = y;
    }
    const uniq = [];
    roots.forEach(function (r) { if (!uniq.some(function (u) { return Math.abs(u - r) < 1e-4; })) uniq.push(r); });
    return uniq;
  }

  function equationEquivalent(pa, opA, pb, opB) {
    const names = Object.keys(Object.assign({}, varsOf(pa.ast, {}), varsOf(pb.ast, {})));
    if (!names.length) {
      const a = evalAst(pa.ast, {}), b = evalAst(pb.ast, {});
      if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
      if (opA === '=') return close(a, b);
      return false;
    }
    if (names.length === 1 && names[0] === 'x') {
      // An equation with a relation is compared by its solution set.
      function fnFor(paX, pbX, flip) {
        return function (x) {
          const env = { x: x, y: 0 };
          const a = evalAst(paX.ast, env), b = evalAst(pbX.ast, env);
          if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
          return flip ? b - a : a - b;
        };
      }
      const fA = fnFor(pa, pb, false), fB = fnFor(pa, pb, false);
      // fA and fB are the same function for a single relation; compare roots of both sides.
      const gA = function (x) { const env = { x: x }; const a = evalAst(pa.ast, env), b = evalAst(pb.ast, env); return (Number.isFinite(a) && Number.isFinite(b)) ? a - b : NaN; };
      const gB = function (x) { const env = { x: x }; const a = evalAst(pb.ast, env), b = evalAst(pa.ast, env); return (Number.isFinite(a) && Number.isFinite(b)) ? a - b : NaN; };
      // pa/pb are the two relations. Equation roots for left-right = 0.
      const rootsA = rootsOnGrid(function (x) { return gA(x); });
      const rootsB = rootsOnGrid(function (x) { return gB(x); });
      if (rootsA.length === 0 && rootsB.length === 0) {
        // Both could be identities. Check whether each difference is zero at sample points.
        let idA = true, idB = true;
        [0.3, 1.7, -2.2, 4.4].forEach(function (x) { if (!close(gA(x), 0)) idA = false; if (!close(gB(x), 0)) idB = false; });
        return idA && idB;
      }
      if (rootsA.length !== rootsB.length) return false;
      rootsA.sort(function (a, b) { return a - b; });
      rootsB.sort(function (a, b) { return a - b; });
      for (let i = 0; i < rootsA.length; i++) if (Math.abs(rootsA[i] - rootsB[i]) > 1e-3) return false;
      return true;
    }
    return false;
  }

  function relationEquivalent(sa, sb) {
    const pa = parseTokens(sa.left), pb = parseTokens(sa.right);
    const qa = parseTokens(sb.left), qb = parseTokens(sb.right);
    if (!pa || !pb || !qa || !qb) return false;
    if (sa.op === '=' && sb.op === '=') {
      // Compare both equations via roots when both have exactly one unknown x.
      const va = varsOf(pa.ast, {}), vb = varsOf(pb.ast, {});
      const ua = varsOf(qa.ast, {}), ub = varsOf(qb.ast, {});
      const names = Object.keys(Object.assign({}, va, vb, ua, ub));
      if (names.length === 1 && names[0] === 'x') {
        const r1 = rootsOnGrid(function (x) { const a = evalAst(pa.ast, { x: x }), b = evalAst(pb.ast, { x: x }); return (Number.isFinite(a) && Number.isFinite(b)) ? a - b : NaN; });
        const r2 = rootsOnGrid(function (x) { const a = evalAst(qa.ast, { x: x }), b = evalAst(qb.ast, { x: x }); return (Number.isFinite(a) && Number.isFinite(b)) ? a - b : NaN; });
        if (!r1.length || !r2.length) {
          // Try identities (for example 2(x+1)=2x+2).
          let id1 = true, id2 = true;
          [0.3, 1.7, -2.2, 4.4].forEach(function (x) {
            const a1 = evalAst(pa.ast, { x: x }) - evalAst(pb.ast, { x: x });
            const a2 = evalAst(qa.ast, { x: x }) - evalAst(qb.ast, { x: x });
            if (!close(a1, 0)) id1 = false;
            if (!close(a2, 0)) id2 = false;
          });
          return id1 && id2;
        }
        if (r1.length !== r2.length) return false;
        r1.sort(function (a, b) { return a - b; }); r2.sort(function (a, b) { return a - b; });
        for (let i = 0; i < r1.length; i++) if (Math.abs(r1[i] - r2[i]) > 1e-3) return false;
        return true;
      }
      // Several variables: accept the same equation with commuted factors or sign flip.
      if (compareRelationsGeneric(sa, sb)) return true;
      // Fall back to checking both sides after cross-moving for simple cases.
      return compareExpressions(pa, qa) && compareExpressions(pb, qb);
    }
    // Inequalities (and not-equal): compare truth values on a grid in one variable.
    const names = Object.keys(Object.assign({}, varsOf(pa.ast, {}), varsOf(pb.ast, {}), varsOf(qa.ast, {}), varsOf(qb.ast, {})));
    if (names.length === 1 && names[0] === 'x') {
      function truth(left, op, right, x) {
        const a = evalAst(left.ast, { x: x }), b = evalAst(right.ast, { x: x });
        if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
        if (op === '<') return a < b;
        if (op === '>') return a > b;
        if (op === '<=') return a <= b;
        if (op === '>=') return a >= b;
        if (op === '!=') return !close(a, b);
        return false;
      }
      let compared = 0;
      for (let i = 0; i <= 80; i++) {
        const x = -20 + i * 0.5;
        const t1 = truth(pa, sa.op, pb, x), t2 = truth(qa, sb.op, qb, x);
        if (t1 == null || t2 == null) continue;
        compared++;
        if (t1 !== t2) return false;
      }
      return compared >= 30;
    }
    return false;
  }

  // Round 27: school formula answers. Treat a spaced x or X between two
  // factors as multiplication (P = I^2 X R), accept units after an answer,
  // and compare equations with several variables independent of factor order.
  const UNIT_WORDS = {
    w: 1, watt: 1, watts: 1, j: 1, joule: 1, joules: 1, n: 1, newton: 1, newtons: 1,
    v: 1, volt: 1, volts: 1, a: 1, amp: 1, amps: 1, ampere: 1, amperes: 1,
    ohm: 1, ohms: 1, 'Ω': 1, c: 1, coulomb: 1, coulombs: 1, hz: 1, hertz: 1,
    s: 1, sec: 1, second: 1, seconds: 1, m: 1, metre: 1, metres: 1, meter: 1, meters: 1,
    kg: 1, g: 1, pa: 1, pascal: 1, pascals: 1, ev: 1, kwh: 1, mol: 1, l: 1, litre: 1, litres: 1,
    mm: 1, cm: 1, km: 1, nm: 1, 'µ': 1
  };
  function unitWord(tok) { return !!UNIT_WORDS[String(tok || '').toLowerCase()]; }
  function isUnitPhrase(text) {
    let t = String(text || '').trim();
    if (!t) return false;
    t = t.replace(/^in\s+/i, '').replace(/^[\(\[]|[\)\]]$/g, '').replace(/[.,;]+$/g, '').trim();
    if (!t) return false;
    const parts = t.split(/[\s\/\*·^]+/).filter(Boolean);
    if (!parts.length || parts.length > 5) return false;
    let words = 0;
    for (const part of parts) {
      if (/^-?\d+$/.test(part)) continue;
      if (part.toLowerCase() === 'per') continue;
      if (!unitWord(part)) return false;
      words += 1;
    }
    return words > 0;
  }
  function stripTrailingUnitText(plain) {
    let s = String(plain || '').trim();
    if (!s) return s;
    // A unit in brackets at the end, such as "P = I^2 R (W)" or "(watts)".
    const par = /\s*[\(\[]\s*([^()\[\]]{1,24})\s*[\)\]]\s*$/.exec(s);
    if (par && isUnitPhrase(par[1])) {
      const cut = s.slice(0, par.index).trim();
      if (cut && !/(?:[+\-*\/^=]|<|>|<=|>=|!=)\s*$/.test(cut)) s = cut;
    }
    // One trailing unit phrase, such as " W", " watts", " in volts" or " m/s".
    const m = /\s+(?:in\s+)?((?:[A-Za-zΩµ°]+(?:\s*[\^*·\/]\s*(?:-?\d+|[A-Za-zΩµ°]+))*))\s*\.?$/.exec(s);
    if (m && isUnitPhrase(m[1])) {
      const cut = s.slice(0, m.index).trim();
      if (cut && !/(?:[+\-*\/^=]|<|>|<=|>=|!=)\s*$/.test(cut)) s = cut;
    }
    return s;
  }
  function isOperandEnd(tok) {
    // A closing bracket ends an operand, so X after I² (written I^(2)) is still multiplication.
    return tok != null && !/^(?:<=|>=|!=|==|[+\-*\/^(<>=,])$/.test(tok);
  }
  function isOperandStart(tok) {
    return tok != null && !/^(?:<=|>=|!=|==|[+\-*\/^)<>=,])$/.test(tok);
  }
  function timesXTokens(tokens) {
    const out = tokens.slice();
    for (let i = 1; i < out.length - 1; i++) {
      if (String(out[i]).toLowerCase() === 'x' && isOperandEnd(out[i - 1]) && isOperandStart(out[i + 1])) out[i] = '*';
    }
    return out;
  }
  function tokenKey(tokens) { return tokens.join('\u0001'); }
  function formulaVariants(raw) {
    const plain = latexToPlain(raw);
    if (!plain) return [];
    const seen = {};
    const out = [];
    function add(tokens) {
      if (!tokens || !tokens.length) return;
      const key = tokenKey(tokens);
      if (seen[key]) return;
      seen[key] = true;
      out.push(tokens);
    }
    const base = tokenize(plain);
    add(base);
    add(timesXTokens(base));
    const canHaveUnit = /[=<>!]|[+\-*\/^·×]/.test(plain);
    const stripped = canHaveUnit ? stripTrailingUnitText(plain) : plain;
    if (stripped && stripped !== plain) {
      const st = tokenize(stripped);
      add(st);
      add(timesXTokens(st));
    }
    return out;
  }
  function compareRelationsGeneric(ra, rb) {
    const pa = parseTokens(ra.left), pb = parseTokens(ra.right);
    const qa = parseTokens(rb.left), qb = parseTokens(rb.right);
    if (!pa || !pb || !qa || !qb) return false;
    const names = Object.keys(Object.assign({}, varsOf(pa.ast, {}), varsOf(pb.ast, {}), varsOf(qa.ast, {}), varsOf(qb.ast, {}))).sort();
    const diffA = { t: 'bin', op: '-', a: pa.ast, b: pb.ast };
    const diffB = { t: 'bin', op: '-', a: qa.ast, b: qb.ast };
    if (!names.length) {
      const da = evalAst(diffA, {}), db = evalAst(diffB, {});
      return Number.isFinite(da) && Number.isFinite(db) && close(da, 0) && close(db, 0);
    }
    const pairs = [];
    for (let i = 0; i < 24; i++) {
      const env = {};
      names.forEach(function (n, j) {
        let v = (((i * 5 + j * 7 + 3) % 13) - 6) * 0.37 + (i % 3 - 1) * 0.19 + j * 0.23;
        if (Math.abs(v) < 0.08) v = 0.41 + j * 0.17;
        env[n] = v;
      });
      const a = evalAst(diffA, env), b = evalAst(diffB, env);
      if (!Number.isFinite(a) && !Number.isFinite(b)) continue;
      if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
      pairs.push([a, b]);
    }
    if (pairs.length < 6) return false;
    let idx = -1;
    for (let i = 0; i < pairs.length; i++) {
      if (Math.abs(pairs[i][0]) > 1e-6) { idx = i; break; }
    }
    if (idx < 0) return pairs.every(function (p) { return Math.abs(p[1]) <= 1e-6; });
    const k = pairs[idx][1] / pairs[idx][0];
    if (!Number.isFinite(k) || Math.abs(k) < 1e-9) return false;
    for (const p of pairs) {
      if (Math.abs(p[0]) > 1e-6) {
        if (!close(p[1], k * p[0])) return false;
      } else if (Math.abs(p[1]) > 1e-6) return false;
    }
    return true;
  }

  function equivalent(a, b) {
    const sa = String(a == null ? '' : a).trim();
    const sb = String(b == null ? '' : b).trim();
    if (!sa || !sb) return false;
    if (sa.toLowerCase().replace(/\s+/g, '') === sb.toLowerCase().replace(/\s+/g, '')) return true;
    const va = formulaVariants(sa), vb = formulaVariants(sb);
    for (const ta of va) {
      const ra = splitRelation(ta);
      for (const tb of vb) {
        const rb = splitRelation(tb);
        if (!!ra !== !!rb) continue;
        if (ra && rb) {
          if (ra.op === '=' && rb.op === '=' && compareRelationsGeneric(ra, rb)) return true;
          if (relationEquivalent(ra, rb)) return true;
        } else if (!ra && !rb) {
          const pa = parseTokens(ta), pb = parseTokens(tb);
          if (pa && pb && compareExpressions(pa, pb)) return true;
        }
      }
    }
    return false;
  }

  function formulaMismatchNote(answer, expected) {
    const sa = String(answer == null ? '' : answer).trim();
    const se = String(expected == null ? '' : expected).trim();
    if (!sa || !se) return '';
    const aa = sa.split('='), ee = se.split('=');
    if (aa.length !== 2 || ee.length !== 2) return '';
    if (!/[a-zA-Z]/.test(aa[0] + aa[1]) || !/[a-zA-Z]/.test(ee[0] + ee[1])) return '';
    return 'Your equation "' + sa + '" is not algebraically the same as the mark-scheme equation "' + se + '". Check the indices, the signs and whether the terms are multiplied or divided. The correct relationship is ' + se + '.';
  }

  return { latexToPlain: latexToPlain, normalizeWords: normalizeWords, parse: parse, numericValue: numericValue, equivalent: equivalent, formulaMismatchNote: formulaMismatchNote };
});
