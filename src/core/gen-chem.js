/* Procedural Chemistry generators: moles, concentration, yields, gases, pH and composition. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gen-util'));
  else root.OnTaskGenChem = factory(root.OnTaskGenUtil);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (U) {
  'use strict';
  const make = U.makeLesson, num = U.num;
  const NOTE = 'Generated chemistry practice with new numbers each time. Units, tolerance and worked steps are checked by the app. Check the exact method for topics outside this generator with your textbook or Freebuff.';
  function s(title, teach, example, prompt, answer, o) { return { title: title, teach: teach, example: example, question: num(prompt, answer, o) }; }
  function L(key, title, keywords, d) {
    return { key: key, subject: 'chemistry', title: title, keywords: keywords, build: function (rng, ctx) {
      return make({ title: title.replace(' practice', '') + ': ' + ctx.topicLabel, subject: 'Chemistry', category: 'chemistry', level: ctx.level, generator: 'chemistry:' + key, accuracyNote: NOTE, keywords: ['chemistry', ctx.topicLabel.toLowerCase()], summary: 'Fresh ' + key + ' practice with worked steps and unit checks.', steps: d.steps(rng, ctx), recap: d.recap, final: d.final(rng, ctx) });
    } };
  }
  const COMPOUNDS = [['H₂O', 18], ['CO₂', 44], ['NaCl', 58.5], ['O₂', 32], ['CH₄', 16], ['CaCO₃', 100]];
  const pH_CONC = [0.1, 0.01, 0.001, 0.0001];
  return [
    L('moles', 'Moles and mass practice', ['mole', 'moles', 'molar mass', 'relative formula mass', 'rfm', 'mass and moles', 'n=m/mr'], {
      steps: function (rng) {
        const M = U.int(rng, 2, 8) * 4, n = U.int(rng, 1, 5), m = n * M;
        const M2 = U.pick(rng, [18, 20, 40, 44, 50, 60]), n2 = U.pick(rng, [0.5, 1, 2, 3]), m2 = M2 * n2;
        const M3 = U.pick(rng, [20, 30, 40, 50, 60]), n3 = U.int(rng, 2, 5), m3 = M3 * n3;
        return [
          s('Moles from mass', 'The number of moles is n = m ÷ Mr, where m is mass in grams and Mr is relative formula mass in g/mol.', 'm = ' + m + ' g and Mr = ' + M + ' g/mol: n = ' + m + ' ÷ ' + M + ' = ' + n + ' mol.', 'Work out the number of moles in ' + m + ' g of a substance with Mr = ' + M + ' g/mol.', n, { unit: 'mol', tolerance: 0.01, why: 'n = m ÷ Mr = ' + m + ' ÷ ' + M + ' = ' + n + ' mol.', reteach: 'Divide the mass in grams by the relative formula mass.', hint: 'n = m / Mr.' }),
          s('Mass from moles', 'Rearrange n = m ÷ Mr to get m = n × Mr.', 'n = ' + n2 + ' mol and Mr = ' + M2 + ' g/mol: m = ' + n2 + ' × ' + M2 + ' = ' + m2 + ' g.', 'Work out the mass in grams of ' + n2 + ' mol of a substance with Mr = ' + M2 + ' g/mol.', m2, { unit: 'g', tolerance: 0.01, why: 'm = n × Mr = ' + n2 + ' × ' + M2 + ' = ' + m2 + ' g.', reteach: 'Multiply the number of moles by the relative formula mass.', hint: 'm = n × Mr.' }),
          s('Relative formula mass from mass and moles', 'Rearrange n = m ÷ Mr to get Mr = m ÷ n.', 'm = ' + m3 + ' g and n = ' + n3 + ' mol: Mr = ' + m3 + ' ÷ ' + n3 + ' = ' + M3 + ' g/mol.', 'A sample of ' + m3 + ' g contains ' + n3 + ' mol. Work out its relative formula mass in g/mol.', M3, { unit: 'g/mol', tolerance: 0.01, why: 'Mr = m ÷ n = ' + m3 + ' ÷ ' + n3 + ' = ' + M3 + ' g/mol.', reteach: 'Divide the mass by the number of moles.', hint: 'Mr = m / n.' })
        ];
      },
      recap: ['n = m ÷ Mr.', 'm = n × Mr.', 'Mr = m ÷ n.'],
      final: function (rng) { const M = U.pick(rng, [18, 44, 40, 60]), n = U.int(rng, 2, 5); return num('Final check: work out the mass in grams of ' + n + ' mol of a substance with Mr = ' + M + ' g/mol.', n * M, { unit: 'g', tolerance: 0.01, why: 'm = n × Mr = ' + n + ' × ' + M + ' = ' + (n * M) + ' g.', reteach: 'Multiply moles by Mr.', hint: 'm = n × Mr.' }); }
    }),
    L('concentration', 'Concentration practice', ['concentration', 'molarity', 'mol/dm3', 'mol dm-3', 'solution', 'solute'], {
      steps: function (rng) {
        const n = U.pick(rng, [0.5, 1, 2, 2.5, 3, 4]), V = U.pick(rng, [0.5, 1, 2, 4, 5]), c = U.round(n / V, 3);
        const c2 = U.pick(rng, [0.5, 1, 1.5, 2, 4]), V2 = U.pick(rng, [0.5, 1, 2, 4]), n2 = U.round(c2 * V2, 3);
        const n3 = U.pick(rng, [1, 2, 3, 4, 6]), c3 = U.pick(rng, [0.5, 1, 2, 3]), V3 = U.round(n3 / c3, 3);
        return [
          s('Concentration from moles and volume', 'Concentration = moles ÷ volume in dm³ (c = n ÷ V). The unit is mol/dm³.', 'n = ' + n + ' mol in V = ' + V + ' dm³: c = ' + n + ' ÷ ' + V + ' = ' + c + ' mol/dm³.', 'Work out the concentration when ' + n + ' mol of solute is dissolved in ' + V + ' dm³ of solution. Give the answer in mol/dm³.', c, { unit: 'mol/dm³', tolerance: 0.01, why: 'c = n ÷ V = ' + n + ' ÷ ' + V + ' = ' + c + ' mol/dm³.', reteach: 'Divide moles by volume in dm³.', hint: 'c = n / V.' }),
          s('Moles from concentration and volume', 'Rearrange c = n ÷ V to get n = c × V.', 'c = ' + c2 + ' mol/dm³ and V = ' + V2 + ' dm³: n = ' + c2 + ' × ' + V2 + ' = ' + n2 + ' mol.', 'A solution has concentration ' + c2 + ' mol/dm³ and volume ' + V2 + ' dm³. Work out the number of moles.', n2, { unit: 'mol', tolerance: 0.01, why: 'n = c × V = ' + c2 + ' × ' + V2 + ' = ' + n2 + ' mol.', reteach: 'Multiply concentration by volume.', hint: 'n = c × V.' }),
          s('Volume from moles and concentration', 'Rearrange c = n ÷ V to get V = n ÷ c.', 'n = ' + n3 + ' mol and c = ' + c3 + ' mol/dm³: V = ' + n3 + ' ÷ ' + c3 + ' = ' + V3 + ' dm³.', 'What volume in dm³ contains ' + n3 + ' mol of a ' + c3 + ' mol/dm³ solution?', V3, { unit: 'dm³', tolerance: 0.01, why: 'V = n ÷ c = ' + n3 + ' ÷ ' + c3 + ' = ' + V3 + ' dm³.', reteach: 'Divide moles by concentration.', hint: 'V = n / c.' })
        ];
      },
      recap: ['c = n ÷ V with volume in dm³.', 'n = c × V and V = n ÷ c.', '1 dm³ = 1000 cm³.'],
      final: function (rng) { const n = U.pick(rng, [0.5, 1, 2, 3]), V = U.pick(rng, [0.5, 1, 2, 4]); return num('Final check: ' + n + ' mol of solute is dissolved in ' + V + ' dm³. Work out the concentration in mol/dm³.', U.round(n / V, 3), { unit: 'mol/dm³', tolerance: 0.01, why: 'c = ' + n + ' ÷ ' + V + ' = ' + U.round(n / V, 3) + ' mol/dm³.', reteach: 'Divide moles by volume.', hint: 'c = n / V.' }); }
    }),
    L('avogadro', 'Avogadro and particle calculations', ['avogadro', 'particles', 'molecules', '6.02', 'number of particles', 'moles and particles'], {
      steps: function (rng) {
        const n = U.int(rng, 1, 5), p = U.round(n * 6.02, 2);
        const n2 = U.int(rng, 2, 4), p2 = U.round(n2 * 6.02, 2);
        const p3 = U.pick(rng, [3.01, 6.02, 12.04, 18.06]), n3 = U.round(p3 / 6.02, 2);
        const nf = U.pick(rng, [2, 3, 4, 5]);
        return [
          s('Particles in a number of moles', 'One mole of any substance contains 6.02 × 10²³ particles (Avogadro\'s constant). Multiply moles by 6.02 to get the number of particles in units of 10²³.', n + ' mol contains ' + n + ' × 6.02 × 10²³ = ' + p + ' × 10²³ particles.', 'How many particles are in ' + n + ' mol? Give your answer in units of 10²³.', p, { unit: '×10²³', tolerance: 0.02, why: 'Particles = moles × 6.02 × 10²³ = ' + n + ' × 6.02 × 10²³ = ' + p + ' × 10²³.', reteach: 'Multiply the number of moles by 6.02.', hint: 'Multiply by 6.02.' }),
          s('Moles from particles', 'Divide the number of particles in units of 10²³ by 6.02 to find moles.', p2 + ' × 10²³ particles ÷ 6.02 × 10²³ = ' + n2 + ' mol.', 'A sample contains ' + p2 + ' × 10²³ particles. How many moles is this?', n2, { unit: 'mol', tolerance: 0.02, why: 'Moles = ' + p2 + ' ÷ 6.02 = ' + n2 + ' mol.', reteach: 'Divide the particle count (in 10²³) by 6.02.', hint: 'Divide by 6.02.' }),
          s('Half a mole and other amounts', 'The same relationship works for decimals and fractions of a mole: moles = particles (in 10²³) ÷ 6.02.', p3 + ' × 10²³ particles ÷ 6.02 × 10²³ = ' + n3 + ' mol.', p3 + ' × 10²³ particles is how many moles?', n3, { unit: 'mol', tolerance: 0.02, why: 'Moles = ' + p3 + ' ÷ 6.02 = ' + n3 + ' mol.', reteach: 'Divide ' + p3 + ' by 6.02.', hint: 'Divide by 6.02.' })
        ];
      },
      recap: ['1 mol contains 6.02 × 10²³ particles.', 'Particles in 10²³ = moles × 6.02.', 'Moles = particles in 10²³ ÷ 6.02.'],
      final: function (rng) { const n = U.pick(rng, [2, 3, 4, 5]); return num('Final check: how many particles are in ' + n + ' mol? Give your answer in units of 10²³.', U.round(n * 6.02, 2), { unit: '×10²³', tolerance: 0.02, why: n + ' × 6.02 × 10²³ = ' + U.round(n * 6.02, 2) + ' × 10²³.', reteach: 'Multiply the moles by 6.02.', hint: 'Multiply by 6.02.' }); }
    }),
    L('rate', 'Rate of reaction practice', ['rate of reaction', 'rate', 'rates', 'mean rate', 'cm3/s', 'gas produced'], {
      steps: function (rng) {
        const t = U.pick(rng, [2, 4, 5, 10, 20]), rate = U.int(rng, 2, 8), amount = rate * t;
        const t2 = U.pick(rng, [5, 10, 20]), rate2 = U.int(rng, 1, 6), amount2 = rate2 * t2;
        const rate3 = U.pick(rng, [2, 4, 5, 10]), t3 = U.int(rng, 3, 12), amount3 = rate3 * t3;
        return [
          s('Rate from amount and time', 'The mean rate of reaction = amount of product formed ÷ time taken (or amount of reactant used ÷ time). For a gas, the unit is often cm³/s.', amount + ' cm³ of gas is produced in ' + t + ' s: rate = ' + amount + ' ÷ ' + t + ' = ' + rate + ' cm³/s.', 'In ' + t + ' s, ' + amount + ' cm³ of gas is produced. Work out the mean rate in cm³/s.', rate, { unit: 'cm³/s', tolerance: 0.01, why: 'Rate = amount ÷ time = ' + amount + ' ÷ ' + t + ' = ' + rate + ' cm³/s.', reteach: 'Divide the volume of gas by the time in seconds.', hint: 'Rate = amount / time.' }),
          s('Amount from rate and time', 'Rearrange rate = amount ÷ time to get amount = rate × time.', 'Rate ' + rate2 + ' cm³/s for ' + t2 + ' s: amount = ' + rate2 + ' × ' + t2 + ' = ' + amount2 + ' cm³.', 'Gas is produced at a steady rate of ' + rate2 + ' cm³/s for ' + t2 + ' s. How much gas is produced in cm³?', amount2, { unit: 'cm³', tolerance: 0.01, why: 'Amount = rate × time = ' + rate2 + ' × ' + t2 + ' = ' + amount2 + ' cm³.', reteach: 'Multiply rate by time.', hint: 'Amount = rate × time.' }),
          s('Time from rate and amount', 'Rearrange rate = amount ÷ time to get time = amount ÷ rate.', 'To produce ' + amount3 + ' cm³ at ' + rate3 + ' cm³/s: time = ' + amount3 + ' ÷ ' + rate3 + ' = ' + t3 + ' s.', 'At a rate of ' + rate3 + ' cm³/s, how long does it take to produce ' + amount3 + ' cm³ of gas? Give your answer in seconds.', t3, { unit: 's', tolerance: 0.01, why: 'Time = amount ÷ rate = ' + amount3 + ' ÷ ' + rate3 + ' = ' + t3 + ' s.', reteach: 'Divide the amount by the rate.', hint: 'Time = amount / rate.' })
        ];
      },
      recap: ['Mean rate = amount ÷ time.', 'Amount = rate × time and time = amount ÷ rate.', 'Gas rates are often measured in cm³/s.'],
      final: function (rng) { const t = U.pick(rng, [2, 4, 5, 10]), rate = U.int(rng, 2, 8); return num('Final check: ' + (rate * t) + ' cm³ of gas is produced in ' + t + ' s. Work out the mean rate in cm³/s.', rate, { unit: 'cm³/s', tolerance: 0.01, why: 'Rate = ' + (rate * t) + ' ÷ ' + t + ' = ' + rate + ' cm³/s.', reteach: 'Divide the gas volume by time.', hint: 'Rate = amount / time.' }); }
    }),
    L('gas-volume', 'Molar gas volume practice', ['gas volume', 'molar gas volume', 'rtp', '24 dm3', 'volume of gas', 'room temperature'], {
      steps: function (rng) {
        const n = U.pick(rng, [0.5, 1, 2, 3, 4]), V = n * 24, n2 = U.pick(rng, [0.5, 1, 2, 3]), V2 = n2 * 24, V3 = U.pick(rng, [12, 24, 48, 72]), n3 = V3 / 24;
        return [
          s('Volume of gas from moles', 'At room temperature and pressure (RTP), one mole of any gas occupies 24 dm³. Volume = moles × 24.', n + ' mol × 24 dm³/mol = ' + V + ' dm³.', 'What volume in dm³ does ' + n + ' mol of gas occupy at RTP?', V, { unit: 'dm³', tolerance: 0.01, why: 'V = n × 24 = ' + n + ' × 24 = ' + V + ' dm³.', reteach: 'Multiply the moles by 24 dm³/mol.', hint: 'V = n × 24.' }),
          s('Moles from gas volume', 'Rearrange V = n × 24 to get n = V ÷ 24.', n2 + ' mol of gas occupies ' + V2 + ' dm³ at RTP.', 'What amount in moles is ' + V2 + ' dm³ of gas at RTP?', n2, { unit: 'mol', tolerance: 0.01, why: 'n = V ÷ 24 = ' + V2 + ' ÷ 24 = ' + n2 + ' mol.', reteach: 'Divide the gas volume by 24.', hint: 'n = V / 24.' }),
          s('Using the gas volume relationship', 'Use the same conversion for any gas at RTP. The identity of the gas does not change the volume per mole.', V3 + ' dm³ ÷ 24 dm³/mol = ' + n3 + ' mol.', 'What volume in dm³ is occupied by ' + n3 + ' mol of carbon dioxide at RTP?', n3 * 24, { unit: 'dm³', tolerance: 0.01, why: 'V = ' + n3 + ' × 24 = ' + (n3 * 24) + ' dm³.', reteach: 'Multiply the moles by 24 dm³/mol.', hint: 'V = n × 24.' })
        ];
      },
      recap: ['At RTP, 1 mol of any gas occupies 24 dm³.', 'Volume = moles × 24.', 'Moles = volume ÷ 24.'],
      final: function (rng) { const n = U.pick(rng, [0.5, 1, 2, 3]); return num('Final check: what volume in dm³ does ' + n + ' mol of gas occupy at RTP?', n * 24, { unit: 'dm³', tolerance: 0.01, why: 'V = ' + n + ' × 24 = ' + (n * 24) + ' dm³.', reteach: 'Multiply moles by 24.', hint: 'V = n × 24.' }); }
    }),
    L('percentage-yield', 'Percentage yield practice', ['percentage yield', 'yield', 'actual yield', 'theoretical yield'], {
      steps: function (rng) {
        const theo = U.pick(rng, [20, 25, 40, 50, 80, 100]), pct = U.pick(rng, [60, 75, 80, 90]), actual = U.round(theo * pct / 100, 2);
        const theo2 = U.pick(rng, [25, 40, 50, 80, 100]), pct2 = U.pick(rng, [60, 75, 80]), actual2 = U.round(theo2 * pct2 / 100, 2);
        const actual3 = U.pick(rng, [12, 15, 20, 25]), pct3 = U.pick(rng, [50, 60, 80]), theo3 = U.round(actual3 * 100 / pct3, 2);
        return [
          s('Percentage yield', 'Percentage yield = actual yield ÷ theoretical yield × 100%. It compares the amount made with the maximum possible amount.', 'Actual ' + actual + ' g from theoretical ' + theo + ' g: yield = ' + actual + ' ÷ ' + theo + ' × 100 = ' + U.round(actual / theo * 100, 2) + '%.', 'The theoretical yield is ' + theo + ' g and the actual yield is ' + actual + ' g. Work out the percentage yield.', U.round(actual / theo * 100, 2), { unit: '%', tolerance: 0.2, why: 'Percentage yield = ' + actual + ' ÷ ' + theo + ' × 100 = ' + U.round(actual / theo * 100, 2) + '%.', reteach: 'Divide actual yield by theoretical yield, then multiply by 100.', hint: 'Actual ÷ theoretical × 100.' }),
          s('Actual yield from percentage yield', 'Rearrange percentage yield = actual ÷ theoretical × 100 to get actual = yield ÷ 100 × theoretical.', 'Yield ' + pct2 + '% of theoretical ' + theo2 + ' g: actual = ' + (pct2 / 100) + ' × ' + theo2 + ' = ' + actual2 + ' g.', 'A reaction has a theoretical yield of ' + theo2 + ' g and a percentage yield of ' + pct2 + '%. Work out the actual yield in grams.', actual2, { unit: 'g', tolerance: 0.05, why: 'Actual = ' + pct2 + ' ÷ 100 × ' + theo2 + ' = ' + actual2 + ' g.', reteach: 'Turn the percentage into a decimal and multiply by theoretical yield.', hint: 'Yield ÷ 100 × theoretical yield.' }),
          s('Theoretical yield from percentage yield', 'Rearrange to theoretical = actual ÷ percentage yield × 100.', 'Actual ' + actual3 + ' g at ' + pct3 + '% yield: theoretical = ' + actual3 + ' ÷ ' + pct3 + ' × 100 = ' + theo3 + ' g.', 'A reaction gives ' + actual3 + ' g of product at a ' + pct3 + '% yield. Work out the theoretical yield in grams.', theo3, { unit: 'g', tolerance: 0.05, why: 'Theoretical = actual ÷ yield × 100 = ' + actual3 + ' ÷ ' + pct3 + ' × 100 = ' + theo3 + ' g.', reteach: 'Divide actual yield by the percentage yield, then multiply by 100.', hint: 'Actual ÷ yield × 100.' })
        ];
      },
      recap: ['Percentage yield = actual ÷ theoretical × 100%.', 'Actual yield = percentage yield ÷ 100 × theoretical yield.', 'Theoretical yield = actual ÷ percentage yield × 100.'],
      final: function (rng) { const theo = U.pick(rng, [20, 40, 50, 80]), pct = U.pick(rng, [60, 75, 80]); return num('Final check: the theoretical yield is ' + theo + ' g and the actual yield is ' + (theo * pct / 100) + ' g. Work out the percentage yield.', pct, { unit: '%', tolerance: 0.2, why: 'Yield = ' + (theo * pct / 100) + ' ÷ ' + theo + ' × 100 = ' + pct + '%.', reteach: 'Divide actual by theoretical, then multiply by 100.', hint: 'Actual ÷ theoretical × 100.' }); }
    }),
    L('atom-economy', 'Atom economy practice', ['atom economy', 'atom economies', 'useful product', 'by-product', 'percentage atom economy'], {
      steps: function (rng) {
        const pairs = [[20, 50], [25, 50], [30, 60], [40, 80], [44, 80]];
        const p1 = U.pick(rng, pairs), use = p1[0], tot = p1[1], eff = U.round(use / tot * 100, 2);
        const p2 = U.pick(rng, pairs), tot2 = p2[1], eff2 = U.round(p2[0] / p2[1] * 100, 2), use2 = p2[0];
        const p3 = U.pick(rng, pairs), use3 = p3[0], eff3 = U.round(p3[0] / p3[1] * 100, 2), tot3 = p3[1];
        return [
          s('Atom economy', 'Atom economy = relative formula mass of useful product ÷ total relative formula mass of reactants × 100%. It measures how much of the reactants ends up in the useful product.', 'Useful product Mr = ' + use + ', total reactants Mr = ' + tot + ': atom economy = ' + use + ' ÷ ' + tot + ' × 100 = ' + eff + '%.', 'The useful product has Mr = ' + use + ' and the reactants have total Mr = ' + tot + '. Work out the atom economy.', eff, { unit: '%', tolerance: 0.2, why: 'Atom economy = ' + use + ' ÷ ' + tot + ' × 100 = ' + eff + '%.', reteach: 'Divide the useful product Mr by the total reactant Mr, then multiply by 100.', hint: 'Useful ÷ total × 100.' }),
          s('Mass of useful product from atom economy', 'Rearrange to useful product Mr = atom economy ÷ 100 × total reactant Mr.', 'Atom economy ' + eff2 + '% with total reactants Mr ' + tot2 + ': useful Mr = ' + (eff2 / 100) + ' × ' + tot2 + ' = ' + use2 + '.', 'A reaction has an atom economy of ' + eff2 + '% and total reactants Mr = ' + tot2 + '. Work out the useful product Mr.', use2, { tolerance: 0.05, why: 'Useful Mr = ' + eff2 + ' ÷ 100 × ' + tot2 + ' = ' + use2 + '.', reteach: 'Turn the percentage into a decimal and multiply by total reactant Mr.', hint: 'Atom economy ÷ 100 × total Mr.' }),
          s('Total reactants from atom economy', 'Rearrange to total reactants Mr = useful product Mr ÷ atom economy × 100.', 'Useful Mr ' + use3 + ' at ' + eff3 + '% atom economy: total reactants Mr = ' + use3 + ' ÷ ' + eff3 + ' × 100 = ' + tot3 + '.', 'A reaction has useful product Mr = ' + use3 + ' and atom economy ' + eff3 + '%. Work out total reactants Mr.', tot3, { tolerance: 0.05, why: 'Total Mr = ' + use3 + ' ÷ ' + eff3 + ' × 100 = ' + tot3 + '.', reteach: 'Divide useful Mr by atom economy and multiply by 100.', hint: 'Useful Mr ÷ atom economy × 100.' })
        ];
      },
      recap: ['Atom economy = useful product Mr ÷ total reactant Mr × 100%.', 'Higher atom economy means less waste.', 'Useful Mr = atom economy ÷ 100 × total Mr.'],
      final: function (rng) { const p = U.pick(rng, [[20, 50], [25, 50], [30, 60], [40, 80], [44, 80]]), use = p[0], tot = p[1], eff = U.round(use / tot * 100, 2); return num('Final check: useful product Mr = ' + use + ' and total reactants Mr = ' + tot + '. Work out the atom economy.', eff, { unit: '%', tolerance: 0.2, why: 'Atom economy = ' + use + ' ÷ ' + tot + ' × 100 = ' + eff + '%.', reteach: 'Divide useful Mr by total Mr, then multiply by 100.', hint: 'Useful ÷ total × 100.' }); }
    }),
    L('dilution', 'Dilution calculations practice', ['dilution', 'dilute', 'c1v1', 'c1v1=c2v2', 'mixing solutions'], {
      steps: function (rng) {
        const c1 = U.pick(rng, [0.5, 1, 2, 4]), V1 = U.pick(rng, [50, 100, 200]), V2 = U.pick(rng, [100, 200, 400, 500]);
        const c2 = U.round(c1 * V1 / V2, 4), c1b = U.pick(rng, [1, 2, 4]), V2b = U.pick(rng, [100, 200, 500]), V1b = U.pick(rng, [50, 100]), c2b = U.round(c1b * V1b / V2b, 4);
        const c1c = U.pick(rng, [2, 4, 6]), V1c = U.pick(rng, [50, 100, 200]), c2c = U.pick(rng, [0.5, 1, 2]), V2c = U.round(c1c * V1c / c2c, 2);
        const f = U.pick(rng, [[2, 100, 200], [4, 50, 200], [1, 200, 500], [6, 100, 300]]);
        return [
          s('Dilution equation', 'For dilution, moles of solute stay constant: c₁V₁ = c₂V₂. Concentrations must use the same unit and volumes the same unit. Rearrange to find the new concentration: c₂ = c₁V₁ ÷ V₂.', c1 + ' mol/dm³ × ' + V1 + ' cm³ = c₂ × ' + V2 + ' cm³, so c₂ = ' + c2 + ' mol/dm³.', 'A ' + c1 + ' mol/dm³ solution of volume ' + V1 + ' cm³ is diluted to ' + V2 + ' cm³. Work out the new concentration in mol/dm³.', c2, { unit: 'mol/dm³', tolerance: 0.01, why: 'c₂ = c₁V₁ ÷ V₂ = ' + c1 + ' × ' + V1 + ' ÷ ' + V2 + ' = ' + c2 + ' mol/dm³.', reteach: 'Multiply the original concentration by the original volume, then divide by the new volume.', hint: 'c₂ = c₁V₁ / V₂.' }),
          s('Finding the new concentration', 'Use c₁V₁ = c₂V₂ with any consistent volume units, such as cm³ on both sides.', c1b + ' × ' + V1b + ' = c₂ × ' + V2b + ' gives c₂ = ' + c2b + ' mol/dm³.', 'A ' + c1b + ' mol/dm³ solution of volume ' + V1b + ' cm³ is made up to ' + V2b + ' cm³. Work out the new concentration in mol/dm³.', c2b, { unit: 'mol/dm³', tolerance: 0.01, why: 'c₂ = ' + c1b + ' × ' + V1b + ' ÷ ' + V2b + ' = ' + c2b + ' mol/dm³.', reteach: 'Original concentration × original volume ÷ final volume.', hint: 'c₂ = c₁V₁ / V₂.' }),
          s('Finding the final volume', 'Rearrange c₁V₁ = c₂V₂ to get V₂ = c₁V₁ ÷ c₂.', c1c + ' × ' + V1c + ' = ' + c2c + ' × V₂ gives V₂ = ' + V2c + ' cm³.', 'What final volume in cm³ is needed to dilute ' + V1c + ' cm³ of ' + c1c + ' mol/dm³ solution to ' + c2c + ' mol/dm³?', V2c, { unit: 'cm³', tolerance: 0.1, why: 'V₂ = c₁V₁ ÷ c₂ = ' + c1c + ' × ' + V1c + ' ÷ ' + c2c + ' = ' + V2c + ' cm³.', reteach: 'Multiply original concentration by original volume, then divide by the target concentration.', hint: 'V₂ = c₁V₁ / c₂.' })
        ];
      },
      recap: ['For dilution, c₁V₁ = c₂V₂.', 'c₂ = c₁V₁ ÷ V₂ and V₂ = c₁V₁ ÷ c₂.', 'Use the same volume unit on both sides.'],
      final: function (rng) { const c1 = U.pick(rng, [2, 4, 6]), V1 = U.pick(rng, [50, 100]), V2 = U.pick(rng, [200, 500]); return num('Final check: ' + V1 + ' cm³ of ' + c1 + ' mol/dm³ solution is diluted to ' + V2 + ' cm³. Work out the new concentration in mol/dm³.', U.round(c1 * V1 / V2, 4), { unit: 'mol/dm³', tolerance: 0.01, why: 'c₂ = ' + c1 + ' × ' + V1 + ' ÷ ' + V2 + ' = ' + U.round(c1 * V1 / V2, 4) + ' mol/dm³.', reteach: 'Multiply concentration by original volume and divide by final volume.', hint: 'c₂ = c₁V₁ / V₂.' }); }
    }),
    L('ph', 'pH and hydrogen ion concentration practice', ['ph', 'hydrogen ion', 'h+ concentration', 'acidity', 'alkali', 'logarithm ph'], {
      steps: function (rng) {
        const c = U.pick(rng, pH_CONC), ph = U.round(-Math.log10(c), 2);
        const c2 = U.pick(rng, pH_CONC), ph2 = U.round(-Math.log10(c2), 2);
        const ph3 = U.pick(rng, [1, 2, 3, 4]), c3 = U.round(Math.pow(10, -ph3), 6);
        return [
          s('pH from hydrogen ion concentration', 'pH = −log₁₀[H⁺], where [H⁺] is the concentration of hydrogen ions in mol/dm³. A higher [H⁺] gives a lower pH.', '[H⁺] = ' + c + ' mol/dm³ gives pH = −log₁₀(' + c + ') = ' + ph + '.', 'A solution has [H⁺] = ' + c + ' mol/dm³. Work out its pH.', ph, { tolerance: 0.02, why: 'pH = −log₁₀(' + c + ') = ' + ph + '.', reteach: 'Take log base 10 of the concentration and change the sign.', hint: 'pH = −log₁₀[H⁺].' }),
          s('Using logarithms', 'Each tenfold change in [H⁺] changes pH by 1. Use pH = −log₁₀[H⁺] and check your calculator is in log base 10.', '[H⁺] = ' + c2 + ' mol/dm³ gives pH = ' + ph2 + '.', 'A solution has [H⁺] = ' + c2 + ' mol/dm³. Work out its pH.', ph2, { tolerance: 0.02, why: 'pH = −log₁₀(' + c2 + ') = ' + ph2 + '.', reteach: 'log₁₀ of ' + c2 + ' is a negative number; remove the minus sign for pH.', hint: 'Take −log₁₀ of the concentration.' }),
          s('Concentration from pH', 'Rearrange pH = −log₁₀[H⁺] to get [H⁺] = 10^(−pH).', 'pH = ' + ph3 + ' gives [H⁺] = 10^(−' + ph3 + ') = ' + c3 + ' mol/dm³.', 'A solution has pH ' + ph3 + '. Work out [H⁺] in mol/dm³.', c3, { tolerance: 0.0001, why: '[H⁺] = 10^(−' + ph3 + ') = ' + c3 + ' mol/dm³.', reteach: 'Raise 10 to the power of minus the pH.', hint: '[H⁺] = 10^(−pH).' })
        ];
      },
      recap: ['pH = −log₁₀[H⁺].', '[H⁺] is measured in mol/dm³.', '[H⁺] = 10^(−pH).'],
      final: function (rng) { const c = U.pick(rng, pH_CONC); return num('Final check: a solution has [H⁺] = ' + c + ' mol/dm³. Work out its pH.', U.round(-Math.log10(c), 2), { tolerance: 0.02, why: 'pH = −log₁₀(' + c + ') = ' + U.round(-Math.log10(c), 2) + '.', reteach: 'Take minus log base 10 of the concentration.', hint: 'pH = −log₁₀[H⁺].' }); }
    }),
    L('percentage-composition', 'Percentage by mass practice', ['percentage by mass', 'percentage composition', 'percent by mass', 'mass percentage', 'percentage composition by mass'], {
      steps: function (rng) {
        const sets = [
          { name: 'water (H₂O)', mr: 18, el: 'hydrogen (H)', ar: 2 }, { name: 'water (H₂O)', mr: 18, el: 'oxygen (O)', ar: 16 },
          { name: 'carbon dioxide (CO₂)', mr: 44, el: 'carbon (C)', ar: 12 }, { name: 'carbon dioxide (CO₂)', mr: 44, el: 'oxygen (O)', ar: 32 },
          { name: 'methane (CH₄)', mr: 16, el: 'hydrogen (H)', ar: 4 }, { name: 'calcium carbonate (CaCO₃)', mr: 100, el: 'calcium (Ca)', ar: 40 }
        ];
        const pick = function (skip) { let x = U.pick(rng, sets); let guard = 0; while (skip && x.name === skip.name && guard++ < 10) x = U.pick(rng, sets); return x; };
        const a = pick(null), b = pick(a), c = pick(b), f = pick(c);
        const pct = function (set) { return U.round(set.ar / set.mr * 100, 2); };
        return [
          s('Percentage by mass', 'Percentage by mass of an element = (total Ar of that element in the formula ÷ Mr of compound) × 100%.', a.name + ': % ' + a.el + ' = ' + a.ar + ' ÷ ' + a.mr + ' × 100 = ' + pct(a) + '%.', 'Work out the percentage by mass of ' + a.el + ' in ' + a.name + '. Give your answer to 2 decimal places.', pct(a), { unit: '%', tolerance: 0.2, why: 'Total Ar = ' + a.ar + ', Mr = ' + a.mr + '. Percentage = ' + a.ar + ' ÷ ' + a.mr + ' × 100 = ' + pct(a) + '%.', reteach: 'Divide the element\'s total mass in the formula by the Mr of the compound, then multiply by 100.', hint: 'Element mass ÷ Mr × 100.' }),
          s('Another element', 'Use the total mass of the named element in one formula unit, including any subscript, divided by Mr.', b.name + ': % ' + b.el + ' = ' + b.ar + ' ÷ ' + b.mr + ' × 100 = ' + pct(b) + '%.', 'Work out the percentage by mass of ' + b.el + ' in ' + b.name + ' to 2 decimal places.', pct(b), { unit: '%', tolerance: 0.2, why: 'Total Ar = ' + b.ar + ', Mr = ' + b.mr + '. ' + b.ar + ' ÷ ' + b.mr + ' × 100 = ' + pct(b) + '%.', reteach: 'Find the element\'s total mass in the formula, divide by Mr and multiply by 100.', hint: 'Use total mass of the element in the formula.' }),
          s('Check the method', 'The same method works for any compound. Make sure you count every atom of the element in the formula.', c.name + ': % ' + c.el + ' = ' + c.ar + ' ÷ ' + c.mr + ' × 100 = ' + pct(c) + '%.', 'Work out the percentage by mass of ' + c.el + ' in ' + c.name + ' to 2 decimal places.', pct(c), { unit: '%', tolerance: 0.2, why: 'Total element mass = ' + c.ar + ', Mr = ' + c.mr + '. ' + c.ar + ' ÷ ' + c.mr + ' × 100 = ' + pct(c) + '%.', reteach: 'Divide the total mass of ' + c.el + ' by ' + c.mr + ' and multiply by 100.', hint: 'Element mass ÷ Mr × 100.' })
        ];
      },
      recap: ['Percentage by mass = total element mass in formula ÷ Mr × 100%.', 'Count every atom of the element shown in the formula.', 'The percentages of all elements add up to 100%.'],
      final: function (rng) { const sets = [{ name: 'water (H₂O)', mr: 18, el: 'hydrogen (H)', ar: 2 }, { name: 'carbon dioxide (CO₂)', mr: 44, el: 'carbon (C)', ar: 12 }, { name: 'calcium carbonate (CaCO₃)', mr: 100, el: 'calcium (Ca)', ar: 40 }]; const a = U.pick(rng, sets); return num('Final check: work out the percentage by mass of ' + a.el + ' in ' + a.name + ' to 2 decimal places.', U.round(a.ar / a.mr * 100, 2), { unit: '%', tolerance: 0.2, why: a.ar + ' ÷ ' + a.mr + ' × 100 = ' + U.round(a.ar / a.mr * 100, 2) + '%.', reteach: 'Divide element mass by Mr and multiply by 100.', hint: 'Element mass ÷ Mr × 100.' }); }
    })
  ];
});
