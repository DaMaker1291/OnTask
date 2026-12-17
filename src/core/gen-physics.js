/* Procedural Physics generators: new numbers each time with units, tolerance and worked steps. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gen-util'));
  else root.OnTaskGenPhysics = factory(root.OnTaskGenUtil);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (U) {
  'use strict';
  const make = U.makeLesson, num = U.num;
  const NOTE = 'Generated physics practice with new numbers each time. Units, tolerance and worked steps are checked by the app. Check the exact method for topics outside this generator with your textbook or Freebuff.';
  function s(title, teach, example, prompt, answer, o) { return { title: title, teach: teach, example: example, question: num(prompt, answer, o) }; }
  function L(key, title, keywords, d) {
    return { key: key, subject: 'physics', title: title, keywords: keywords, build: function (rng, ctx) {
      return make({ title: title.replace('practice', '') + 'for ' + ctx.topicLabel, subject: 'Physics', category: 'physics', level: ctx.level, generator: 'physics:' + key, accuracyNote: NOTE, keywords: ['physics', ctx.topicLabel.toLowerCase()], summary: 'Fresh ' + key + ' practice with worked steps and unit checks.', steps: d.steps(rng, ctx), recap: d.recap, final: d.final(rng, ctx) });
    } };
  }
  return [
    L('ohm', 'Ohm\'s law practice', ['ohm', 'ohms law', "ohm's law", 'voltage', 'current', 'resistance', 'v=ir', 'v = ir'], {
      steps: function (rng) {
        const R = U.pick(rng, [2, 3, 4, 5, 6, 8, 10, 12, 20]), I = U.int(rng, 1, 6), V = I * R;
        const I2 = U.int(rng, 2, 8), R2 = U.pick(rng, [2, 3, 4, 5, 6, 10]), V2 = I2 * R2, V3 = U.int(rng, 2, 6) * 6, I3 = U.pick(rng, [2, 3, 4, 6]);
        return [
          s('Voltage from current and resistance', 'Ohm\'s law says voltage = current × resistance (V = I × R). Voltage is in volts (V), current in amps (A) and resistance in ohms (Ω).', 'I = ' + I + ' A and R = ' + R + ' Ω, so V = ' + I + ' × ' + R + ' = ' + V + ' V.', 'A resistor of ' + R + ' Ω carries a current of ' + I + ' A. Work out the voltage across it in volts.', V, { unit: 'V', tolerance: 0.01, why: 'V = I × R = ' + I + ' × ' + R + ' = ' + V + ' V.', reteach: 'Multiply current by resistance: ' + I + ' × ' + R + '.', hint: 'Use V = I × R.' }),
          s('Current from voltage and resistance', 'Rearrange V = I × R to find current: I = V ÷ R. Substitute the voltage and resistance.', 'V = ' + V2 + ' V and R = ' + R2 + ' Ω, so I = ' + V2 + ' ÷ ' + R2 + ' = ' + I2 + ' A.', 'A ' + R2 + ' Ω resistor has a voltage of ' + V2 + ' V across it. Work out the current in amps.', I2, { unit: 'A', tolerance: 0.01, why: 'I = V ÷ R = ' + V2 + ' ÷ ' + R2 + ' = ' + I2 + ' A.', reteach: 'Rearrange Ohm\'s law: current = voltage ÷ resistance.', hint: 'I = V / R.' }),
          s('Resistance from voltage and current', 'Rearrange V = I × R to find resistance: R = V ÷ I. Substitute the voltage and current.', 'V = ' + V3 + ' V and I = ' + I3 + ' A, so R = ' + V3 + ' ÷ ' + I3 + ' = ' + (V3 / I3) + ' Ω.', 'A current of ' + I3 + ' A flows when the voltage is ' + V3 + ' V. Work out the resistance in ohms.', V3 / I3, { unit: 'Ω', tolerance: 0.01, why: 'R = V ÷ I = ' + V3 + ' ÷ ' + I3 + ' = ' + (V3 / I3) + ' Ω.', reteach: 'Divide voltage by current to get resistance.', hint: 'R = V / I.' })
        ];
      },
      recap: ['Ohm\'s law: V = I × R.', 'Current = voltage ÷ resistance and resistance = voltage ÷ current.', 'Use volts, amps and ohms consistently.'],
      final: function (rng) { const R = U.pick(rng, [2, 3, 4, 5, 6, 8, 10]), I = U.int(rng, 1, 6); return num('Final check: a current of ' + I + ' A flows through a ' + R + ' Ω resistor. Work out the voltage in volts.', I * R, { unit: 'V', tolerance: 0.01, why: 'V = I × R = ' + I + ' × ' + R + ' = ' + (I * R) + ' V.', reteach: 'Multiply current by resistance.', hint: 'V = I × R.' }); }
    }),
    L('motion', 'Speed and acceleration practice', ['speed', 'acceleration', 'motion', 'distance', 'suvat', 'velocity', 'motion graphs'], {
      steps: function (rng) {
        const t = U.int(rng, 2, 6), v = U.int(rng, 2, 12), d = v * t, t2 = U.int(rng, 2, 8), v2 = U.int(rng, 2, 15), d2 = v2 * t2;
        const u = U.int(rng, 0, 5), a = U.int(rng, 2, 5), t3 = U.int(rng, 2, 5), v3 = u + a * t3;
        return [
          s('Speed = distance ÷ time', 'Speed tells you how far something travels each second. Speed = distance ÷ time. The unit is metres per second (m/s) when distance is in metres and time in seconds.', 'Distance ' + d + ' m in ' + t + ' s: speed = ' + d + ' ÷ ' + t + ' = ' + v + ' m/s.', 'A runner travels ' + d + ' m in ' + t + ' s. Work out the average speed in m/s.', v, { unit: 'm/s', tolerance: 0.01, why: 'Speed = distance ÷ time = ' + d + ' ÷ ' + t + ' = ' + v + ' m/s.', reteach: 'Divide the distance by the time: ' + d + ' ÷ ' + t + '.', hint: 'Speed = distance ÷ time.' }),
          s('Distance = speed × time', 'Rearrange speed = distance ÷ time to get distance = speed × time.', 'Speed ' + v2 + ' m/s for ' + t2 + ' s: distance = ' + v2 + ' × ' + t2 + ' = ' + d2 + ' m.', 'A cyclist rides at ' + v2 + ' m/s for ' + t2 + ' s. How far do they travel in metres?', d2, { unit: 'm', tolerance: 0.01, why: 'Distance = speed × time = ' + v2 + ' × ' + t2 + ' = ' + d2 + ' m.', reteach: 'Multiply speed by time: ' + v2 + ' × ' + t2 + '.', hint: 'Distance = speed × time.' }),
          s('Acceleration', 'Acceleration is change in velocity ÷ time: a = (v − u) ÷ t. Velocity is in m/s, time in s, so acceleration is in m/s².', 'Starting at u = ' + u + ' m/s, finishing at v = ' + v3 + ' m/s in ' + t3 + ' s: a = (' + v3 + ' − ' + u + ') ÷ ' + t3 + ' = ' + a + ' m/s².', 'A car speeds up from ' + u + ' m/s to ' + v3 + ' m/s in ' + t3 + ' s. Work out its acceleration in m/s².', a, { unit: 'm/s²', tolerance: 0.01, why: 'a = (v − u) ÷ t = (' + v3 + ' − ' + u + ') ÷ ' + t3 + ' = ' + a + ' m/s².', reteach: 'Subtract the starting velocity from the final velocity, then divide by the time.', hint: 'a = change in velocity ÷ time.' })
        ];
      },
      recap: ['Speed = distance ÷ time.', 'Distance = speed × time.', 'Acceleration = (final velocity − initial velocity) ÷ time.'],
      final: function (rng) { const t = U.int(rng, 2, 6), v = U.int(rng, 2, 12); return num('Final check: a cyclist travels ' + (v * t) + ' m in ' + t + ' s. Work out the average speed in m/s.', v, { unit: 'm/s', tolerance: 0.01, why: 'Speed = ' + (v * t) + ' ÷ ' + t + ' = ' + v + ' m/s.', reteach: 'Divide distance by time.', hint: 'Speed = distance ÷ time.' }); }
    }),
    L('forces', 'Forces, mass and weight practice', ['force', 'forces', 'f=ma', 'newton', 'weight', 'mass', 'acceleration force', 'resultant force'], {
      steps: function (rng) {
        const m = U.int(rng, 2, 12), a = U.int(rng, 2, 6), F = m * a, m2 = U.int(rng, 1, 10), g = 10, W = m2 * g;
        const m3 = U.int(rng, 2, 8), a3 = U.int(rng, 2, 5), F3 = m3 * a3;
        return [
          s('Force = mass × acceleration', 'Newton\'s second law says resultant force = mass × acceleration (F = m × a). Mass is in kilograms (kg), acceleration in m/s² and force in newtons (N).', 'm = ' + m + ' kg and a = ' + a + ' m/s²: F = ' + m + ' × ' + a + ' = ' + F + ' N.', 'A mass of ' + m + ' kg accelerates at ' + a + ' m/s². Work out the resultant force in newtons.', F, { unit: 'N', tolerance: 0.01, why: 'F = m × a = ' + m + ' × ' + a + ' = ' + F + ' N.', reteach: 'Multiply mass by acceleration.', hint: 'F = m × a.' }),
          s('Weight = mass × gravitational field strength', 'Weight is the force of gravity on a mass: W = m × g. On Earth g = 10 N/kg in this question.', 'm = ' + m2 + ' kg and g = 10 N/kg: W = ' + m2 + ' × 10 = ' + W + ' N.', 'An object has a mass of ' + m2 + ' kg. Work out its weight on Earth in newtons. Use g = 10 N/kg.', W, { unit: 'N', tolerance: 0.01, why: 'W = m × g = ' + m2 + ' × 10 = ' + W + ' N.', reteach: 'Multiply the mass by 10 N/kg.', hint: 'W = m × g.' }),
          s('Resultant force with a known mass', 'Use the same equation F = m × a when you know mass and acceleration. Force and acceleration point in the same direction as the resultant force.', 'm = ' + m3 + ' kg and a = ' + a3 + ' m/s²: F = ' + m3 + ' × ' + a3 + ' = ' + F3 + ' N.', 'A trolley of mass ' + m3 + ' kg accelerates at ' + a3 + ' m/s². Work out the resultant force in newtons.', F3, { unit: 'N', tolerance: 0.01, why: 'F = m × a = ' + m3 + ' × ' + a3 + ' = ' + F3 + ' N.', reteach: 'Multiply mass by acceleration.', hint: 'F = m × a.' })
        ];
      },
      recap: ['F = m × a.', 'Weight W = m × g; on Earth g is about 9.8 N/kg, or 10 N/kg as stated.', 'Resultant force and acceleration act in the same direction.'],
      final: function (rng) { const m = U.int(rng, 2, 10), a = U.int(rng, 2, 5); return num('Final check: a box of mass ' + m + ' kg accelerates at ' + a + ' m/s². Work out the resultant force in newtons.', m * a, { unit: 'N', tolerance: 0.01, why: 'F = m × a = ' + m + ' × ' + a + ' = ' + (m * a) + ' N.', reteach: 'Multiply mass by acceleration.', hint: 'F = m × a.' }); }
    }),
    L('energy', 'Energy, work and efficiency practice', ['energy', 'kinetic energy', 'gpe', 'gravitational potential', 'efficiency', 'work done', 'joules'], {
      steps: function (rng) {
        const m = U.int(rng, 2, 10), v = U.int(rng, 2, 8), ke = U.round(0.5 * m * v * v, 2);
        const m2 = U.int(rng, 1, 8), h = U.int(rng, 1, 6), gpe = m2 * 10 * h;
        const total = U.pick(rng, [200, 250, 400, 500]), eff = U.pick(rng, [20, 25, 40, 50, 75]), useful = total * eff / 100;
        return [
          s('Kinetic energy', 'Kinetic energy is the energy of a moving object: KE = ½ × mass × speed². Energy is measured in joules (J).', 'm = ' + m + ' kg, v = ' + v + ' m/s: KE = ½ × ' + m + ' × ' + v + '² = ' + ke + ' J.', 'A ' + m + ' kg object moves at ' + v + ' m/s. Work out its kinetic energy in joules.', ke, { unit: 'J', tolerance: 0.05, why: 'KE = ½ × m × v² = ½ × ' + m + ' × ' + v + '² = ' + ke + ' J.', reteach: 'Square the speed, multiply by mass, then halve the answer.', hint: 'KE = ½ m v²; square the speed first.' }),
          s('Gravitational potential energy', 'Gravitational potential energy is GPE = m × g × h. Use g = 10 N/kg when told to.', 'm = ' + m2 + ' kg, h = ' + h + ' m, g = 10 N/kg: GPE = ' + m2 + ' × 10 × ' + h + ' = ' + gpe + ' J.', 'A ' + m2 + ' kg book is lifted ' + h + ' m. Work out the gain in gravitational potential energy in joules. Use g = 10 N/kg.', gpe, { unit: 'J', tolerance: 0.05, why: 'GPE = m × g × h = ' + m2 + ' × 10 × ' + h + ' = ' + gpe + ' J.', reteach: 'Multiply mass by 10 and then by the height.', hint: 'GPE = m g h.' }),
          s('Efficiency', 'Efficiency = useful energy output ÷ total energy input × 100%. It tells you what percentage of the input is useful.', 'Useful output ' + useful + ' J from total input ' + total + ' J: efficiency = ' + useful + ' ÷ ' + total + ' × 100 = ' + eff + '%.', 'A motor uses ' + total + ' J of energy and transfers ' + useful + ' J usefully. Work out its efficiency in percent.', eff, { unit: '%', tolerance: 0.1, why: 'Efficiency = useful ÷ total × 100 = ' + useful + ' ÷ ' + total + ' × 100 = ' + eff + '%.', reteach: 'Divide useful energy by total energy, then multiply by 100.', hint: 'Useful ÷ total × 100.' })
        ];
      },
      recap: ['KE = ½mv².', 'GPE = mgh; use g = 10 N/kg when stated.', 'Efficiency = useful output ÷ total input × 100%.'],
      final: function (rng) { const m = U.int(rng, 2, 10), v = U.int(rng, 2, 8); return num('Final check: a ' + m + ' kg object moves at ' + v + ' m/s. Work out its kinetic energy in joules.', U.round(0.5 * m * v * v, 2), { unit: 'J', tolerance: 0.05, why: 'KE = ½ × ' + m + ' × ' + v + '² = ' + U.round(0.5 * m * v * v, 2) + ' J.', reteach: 'Square the speed, multiply by mass, then halve.', hint: 'KE = ½mv².' }); }
    }),
    L('waves', 'Waves, frequency and period practice', ['wave', 'waves', 'frequency', 'wavelength', 'wave speed', 'period', 'hertz'], {
      steps: function (rng) {
        const f = U.int(rng, 2, 10), lam = U.pick(rng, [0.5, 1, 1.5, 2, 2.5, 3, 4]), v = U.round(f * lam, 2);
        const f2 = U.pick(rng, [2, 4, 5, 8, 10]), lam2 = U.pick(rng, [0.5, 1, 2]), v2 = f2 * lam2;
        const f3 = U.pick(rng, [2, 4, 5, 10]), T = U.round(1 / f3, 3);
        return [
          s('Wave speed', 'Wave speed = frequency × wavelength (v = f × λ). Frequency is in hertz (Hz), wavelength in metres (m) and speed in m/s.', 'f = ' + f + ' Hz and λ = ' + lam + ' m: v = ' + f + ' × ' + lam + ' = ' + v + ' m/s.', 'A wave has frequency ' + f + ' Hz and wavelength ' + lam + ' m. Work out its speed in m/s.', v, { unit: 'm/s', tolerance: 0.01, why: 'v = f × λ = ' + f + ' × ' + lam + ' = ' + v + ' m/s.', reteach: 'Multiply frequency by wavelength.', hint: 'v = f × λ.' }),
          s('Frequency from speed and wavelength', 'Rearrange v = f × λ to get f = v ÷ λ.', 'v = ' + v2 + ' m/s and λ = ' + lam2 + ' m: f = ' + v2 + ' ÷ ' + lam2 + ' = ' + f2 + ' Hz.', 'A wave travels at ' + v2 + ' m/s with wavelength ' + lam2 + ' m. Work out its frequency in hertz.', f2, { unit: 'Hz', tolerance: 0.01, why: 'f = v ÷ λ = ' + v2 + ' ÷ ' + lam2 + ' = ' + f2 + ' Hz.', reteach: 'Divide wave speed by wavelength.', hint: 'f = v / λ.' }),
          s('Period from frequency', 'The period T is the time for one complete wave: T = 1 ÷ frequency. Period is in seconds (s).', 'f = ' + f3 + ' Hz, so T = 1 ÷ ' + f3 + ' = ' + T + ' s.', 'A wave has a frequency of ' + f3 + ' Hz. Work out its period in seconds.', T, { unit: 's', tolerance: 0.002, why: 'T = 1 ÷ f = 1 ÷ ' + f3 + ' = ' + T + ' s.', reteach: 'Divide 1 by the frequency.', hint: 'T = 1 / f.' })
        ];
      },
      recap: ['v = f × λ.', 'f = v ÷ λ and λ = v ÷ f.', 'Period T = 1 ÷ f.'],
      final: function (rng) { const f = U.int(rng, 2, 10), lam = U.pick(rng, [0.5, 1, 2, 3]); return num('Final check: a wave has frequency ' + f + ' Hz and wavelength ' + lam + ' m. Work out its speed in m/s.', U.round(f * lam, 2), { unit: 'm/s', tolerance: 0.01, why: 'v = f × λ = ' + f + ' × ' + lam + ' = ' + U.round(f * lam, 2) + ' m/s.', reteach: 'Multiply frequency by wavelength.', hint: 'v = f × λ.' }); }
    }),
    L('density', 'Density and pressure practice', ['density', 'pressure', 'mass volume', 'force area', 'pascal'], {
      steps: function (rng) {
        const V = U.int(rng, 2, 10), rho = U.int(rng, 2, 8), m = rho * V;
        const m2 = U.int(rng, 2, 12) * 4, rho2 = U.pick(rng, [2, 3, 4, 5, 6]), V2 = m2 / rho2;
        const A = U.int(rng, 2, 10), P = U.int(rng, 2, 20) * 10, F = P * A;
        return [
          s('Density', 'Density = mass ÷ volume (ρ = m ÷ V). It tells you how much mass is packed into each unit of volume, such as g/cm³ or kg/m³.', 'm = ' + m + ' g in V = ' + V + ' cm³: density = ' + m + ' ÷ ' + V + ' = ' + rho + ' g/cm³.', 'A solid has mass ' + m + ' g and volume ' + V + ' cm³. Work out its density in g/cm³.', rho, { unit: 'g/cm³', tolerance: 0.01, why: 'Density = mass ÷ volume = ' + m + ' ÷ ' + V + ' = ' + rho + ' g/cm³.', reteach: 'Divide mass by volume.', hint: 'ρ = m / V.' }),
          s('Volume from mass and density', 'Rearrange ρ = m ÷ V to get V = m ÷ ρ.', 'm = ' + m2 + ' g and ρ = ' + rho2 + ' g/cm³: V = ' + m2 + ' ÷ ' + rho2 + ' = ' + V2 + ' cm³.', 'A material of density ' + rho2 + ' g/cm³ has mass ' + m2 + ' g. Work out its volume in cm³.', V2, { unit: 'cm³', tolerance: 0.01, why: 'V = m ÷ ρ = ' + m2 + ' ÷ ' + rho2 + ' = ' + V2 + ' cm³.', reteach: 'Divide mass by density.', hint: 'V = m / ρ.' }),
          s('Pressure', 'Pressure = force ÷ area (P = F ÷ A). Force is in newtons (N) and area in square metres (m²), so pressure is in pascals (Pa).', 'F = ' + F + ' N over A = ' + A + ' m²: P = ' + F + ' ÷ ' + A + ' = ' + P + ' Pa.', 'A force of ' + F + ' N acts on an area of ' + A + ' m². Work out the pressure in pascals.', P, { unit: 'Pa', tolerance: 0.01, why: 'P = F ÷ A = ' + F + ' ÷ ' + A + ' = ' + P + ' Pa.', reteach: 'Divide force by area.', hint: 'P = F / A.' })
        ];
      },
      recap: ['Density = mass ÷ volume.', 'Volume = mass ÷ density.', 'Pressure = force ÷ area, measured in pascals.'],
      final: function (rng) { const V = U.int(rng, 2, 10), rho = U.int(rng, 2, 8); return num('Final check: a block has mass ' + (rho * V) + ' g and volume ' + V + ' cm³. Work out its density in g/cm³.', rho, { unit: 'g/cm³', tolerance: 0.01, why: 'Density = ' + (rho * V) + ' ÷ ' + V + ' = ' + rho + ' g/cm³.', reteach: 'Divide mass by volume.', hint: 'ρ = m / V.' }); }
    }),
    L('half-life', 'Radioactive half-life practice', ['half life', 'half-life', 'radioactive', 'radioactivity', 'decay', 'isotope'], {
      steps: function (rng) {
        const N0 = U.pick(rng, [160, 320, 480, 640, 800]), n = U.int(rng, 1, 4), rem = N0 / Math.pow(2, n);
        const N1 = U.pick(rng, [160, 320, 640, 800]), N2 = U.pick(rng, [160, 320, 640]), N3 = U.pick(rng, [160, 320, 640, 800]);
        return [
          s('One half-life', 'Radioactive decay is random, but the half-life is the time for half of the unstable nuclei to decay. After one half-life, half the original nuclei remain.', 'Start with ' + N1 + ' nuclei. After one half-life, ' + N1 + ' ÷ 2 = ' + (N1 / 2) + ' remain.', 'A sample starts with ' + N1 + ' radioactive nuclei. How many remain after one half-life?', N1 / 2, { tolerance: 0.01, why: 'Half remain after one half-life: ' + N1 + ' ÷ 2 = ' + (N1 / 2) + '.', reteach: 'Halve the starting number.', hint: 'Divide by 2.' }),
          s('Several half-lives', 'Each half-life halves the number remaining. After n half-lives, multiply the starting number by (½)ⁿ.', 'Start with ' + N2 + ' nuclei. After two half-lives: ' + N2 + ' ÷ 2 ÷ 2 = ' + (N2 / 4) + '.', 'A sample starts with ' + N2 + ' radioactive nuclei. How many remain after two half-lives?', N2 / 4, { tolerance: 0.01, why: 'After two half-lives divide by 4: ' + N2 + ' ÷ 4 = ' + (N2 / 4) + '.', reteach: 'Halve the number, then halve it again.', hint: 'Two halvings.' }),
          s('Using the half-life count', 'Count the number of half-lives that have passed, then halve the sample that many times.', 'Start with ' + N0 + ' nuclei. After ' + n + ' half-lives: ' + N0 + ' × (½)^' + n + ' = ' + rem + '.', 'A sample starts with ' + N0 + ' radioactive nuclei. How many remain after ' + n + ' half-lives?', rem, { tolerance: 0.01, why: N0 + ' × (½)^' + n + ' = ' + rem + '.', reteach: 'Halve ' + N0 + ' ' + n + ' times.', hint: 'Divide by 2, ' + n + ' times.' })
        ];
      },
      recap: ['After one half-life, half the radioactive nuclei remain.', 'After n half-lives, multiply the starting amount by (½)ⁿ.', 'Half-life is a time, not a fixed rate of decay per second.'],
      final: function (rng) { const N = U.pick(rng, [160, 320, 640]), n = U.int(rng, 2, 3); return num('Final check: a sample starts with ' + N + ' radioactive nuclei. How many remain after ' + n + ' half-lives?', N / Math.pow(2, n), { tolerance: 0.01, why: N + ' × (½)^' + n + ' = ' + (N / Math.pow(2, n)) + '.', reteach: 'Halve the starting number ' + n + ' times.', hint: 'Divide by 2 ' + n + ' times.' }); }
    }),
    L('momentum', 'Momentum practice', ['momentum', 'p=mv', 'conservation of momentum', 'impulse'], {
      steps: function (rng) {
        const m = U.int(rng, 2, 10), v = U.int(rng, 2, 12), p = m * v;
        const m2 = U.int(rng, 2, 6), v2 = U.int(rng, 2, 6), p2 = m2 * v2, m3 = U.pick(rng, [2, 3, 4, 5, 6]), v3 = U.pick(rng, [2, 3, 4, 6, 8]);
        return [
          s('Momentum = mass × velocity', 'Momentum is p = m × v. Mass is in kilograms and velocity in m/s, so momentum is in kilogram metres per second (kg m/s).', 'm = ' + m + ' kg, v = ' + v + ' m/s: p = ' + m + ' × ' + v + ' = ' + p + ' kg m/s.', 'A ' + m + ' kg trolley moves at ' + v + ' m/s. Work out its momentum in kg m/s.', p, { unit: 'kg m/s', tolerance: 0.01, why: 'p = m × v = ' + m + ' × ' + v + ' = ' + p + ' kg m/s.', reteach: 'Multiply mass by velocity.', hint: 'p = m v.' }),
          s('Velocity from momentum', 'Rearrange p = m × v to get v = p ÷ m.', 'p = ' + p2 + ' kg m/s and m = ' + m2 + ' kg: v = ' + p2 + ' ÷ ' + m2 + ' = ' + v2 + ' m/s.', 'An object of mass ' + m2 + ' kg has momentum ' + p2 + ' kg m/s. Work out its velocity in m/s.', v2, { unit: 'm/s', tolerance: 0.01, why: 'v = p ÷ m = ' + p2 + ' ÷ ' + m2 + ' = ' + v2 + ' m/s.', reteach: 'Divide momentum by mass.', hint: 'v = p / m.' }),
          s('Momentum of a moving object', 'Use the same equation for any moving object. Momentum has a direction: opposite directions have opposite signs.', 'm = ' + m3 + ' kg and v = ' + v3 + ' m/s: p = ' + m3 + ' × ' + v3 + ' = ' + (m3 * v3) + ' kg m/s.', 'A ' + m3 + ' kg ball moves at ' + v3 + ' m/s. Work out its momentum in kg m/s.', m3 * v3, { unit: 'kg m/s', tolerance: 0.01, why: 'p = m × v = ' + m3 + ' × ' + v3 + ' = ' + (m3 * v3) + ' kg m/s.', reteach: 'Multiply mass by velocity.', hint: 'p = m v.' })
        ];
      },
      recap: ['Momentum p = m × v, measured in kg m/s.', 'Velocity = momentum ÷ mass.', 'Momentum has direction; use signs for opposite directions.'],
      final: function (rng) { const m = U.int(rng, 2, 10), v = U.int(rng, 2, 12); return num('Final check: a ' + m + ' kg trolley moves at ' + v + ' m/s. Work out its momentum in kg m/s.', m * v, { unit: 'kg m/s', tolerance: 0.01, why: 'p = m × v = ' + m + ' × ' + v + ' = ' + (m * v) + ' kg m/s.', reteach: 'Multiply mass by velocity.', hint: 'p = m v.' }); }
    }),
    L('electric-power', 'Electrical power and energy practice', ['electrical power', 'power', 'p=vi', 'p = vi', 'energy transferred', 'charge', 'coulomb'], {
      steps: function (rng) {
        const V = U.pick(rng, [12, 24, 230]), I = U.int(rng, 2, 10), P = V * I;
        const P2 = U.pick(rng, [100, 250, 500, 1000, 2000]), t = U.pick(rng, [60, 120, 300]), E = P2 * t;
        const I3 = U.int(rng, 2, 6), t3 = U.int(rng, 5, 20), Q = I3 * t3;
        return [
          s('Electrical power', 'Electrical power is P = V × I. Voltage is in volts (V), current in amps (A) and power in watts (W).', 'V = ' + V + ' V and I = ' + I + ' A: P = ' + V + ' × ' + I + ' = ' + P + ' W.', 'A device connected to ' + V + ' V draws ' + I + ' A. Work out its power in watts.', P, { unit: 'W', tolerance: 0.01, why: 'P = V × I = ' + V + ' × ' + I + ' = ' + P + ' W.', reteach: 'Multiply voltage by current.', hint: 'P = V I.' }),
          s('Energy transferred', 'Energy transferred = power × time (E = P × t). Power is in watts and time in seconds, so energy is in joules (J).', 'P = ' + P2 + ' W for t = ' + t + ' s: E = ' + P2 + ' × ' + t + ' = ' + E + ' J.', 'A ' + P2 + ' W heater runs for ' + t + ' s. Work out the energy transferred in joules.', E, { unit: 'J', tolerance: 0.01, why: 'E = P × t = ' + P2 + ' × ' + t + ' = ' + E + ' J.', reteach: 'Multiply power by time in seconds.', hint: 'E = P t.' }),
          s('Charge', 'Charge = current × time (Q = I × t). Current is in amps, time in seconds, so charge is in coulombs (C).', 'I = ' + I3 + ' A for t = ' + t3 + ' s: Q = ' + I3 + ' × ' + t3 + ' = ' + Q + ' C.', 'A current of ' + I3 + ' A flows for ' + t3 + ' s. Work out the charge transferred in coulombs.', Q, { unit: 'C', tolerance: 0.01, why: 'Q = I × t = ' + I3 + ' × ' + t3 + ' = ' + Q + ' C.', reteach: 'Multiply current by time.', hint: 'Q = I t.' })
        ];
      },
      recap: ['Electrical power P = V × I.', 'Energy transferred E = P × t, with time in seconds.', 'Charge Q = I × t.'],
      final: function (rng) { const V = U.pick(rng, [12, 24, 230]), I = U.int(rng, 2, 10); return num('Final check: a device on ' + V + ' V draws ' + I + ' A. Work out its power in watts.', V * I, { unit: 'W', tolerance: 0.01, why: 'P = V × I = ' + V + ' × ' + I + ' = ' + (V * I) + ' W.', reteach: 'Multiply voltage by current.', hint: 'P = V I.' }); }
    }),
    L('moments', 'Moments and seesaws practice', ['moment', 'moments', 'seesaw', 'lever', 'turning effect', 'principle of moments'], {
      steps: function (rng) {
        const F = U.int(rng, 5, 40), d = U.pick(rng, [0.2, 0.5, 1, 1.5, 2]), M = U.round(F * d, 2);
        const F2 = U.pick(rng, [10, 20, 25, 50]), d2 = U.pick(rng, [0.2, 0.4, 0.5, 1, 2]), M2 = U.round(F2 * d2, 2);
        const F3 = U.int(rng, 10, 40), d3 = U.pick(rng, [0.5, 1, 1.5, 2]); const M3 = U.round(F3 * d3, 4);
        return [
          s('Moment = force × distance', 'A moment is the turning effect of a force: moment = force × perpendicular distance from the pivot. Force is in newtons and distance in metres, so the unit is newton metres (N m).', 'F = ' + F + ' N at ' + d + ' m: moment = ' + F + ' × ' + d + ' = ' + M + ' N m.', 'A force of ' + F + ' N acts ' + d + ' m from a pivot. Work out the moment in N m.', M, { unit: 'N m', tolerance: 0.05, why: 'Moment = F × d = ' + F + ' × ' + d + ' = ' + M + ' N m.', reteach: 'Multiply the force by the perpendicular distance from the pivot.', hint: 'Moment = force × distance.' }),
          s('Moment of a known force', 'Use the same equation for any force and perpendicular distance. Keep the distance measured from the pivot at right angles to the force.', 'F = ' + F2 + ' N at ' + d2 + ' m: moment = ' + F2 + ' × ' + d2 + ' = ' + M2 + ' N m.', 'A force of ' + F2 + ' N acts at right angles ' + d2 + ' m from a pivot. Work out the moment in N m.', M2, { unit: 'N m', tolerance: 0.05, why: 'Moment = ' + F2 + ' × ' + d2 + ' = ' + M2 + ' N m.', reteach: 'Multiply force by distance from the pivot.', hint: 'Moment = F × d.' }),
          s('Balanced moments', 'When a lever balances, total clockwise moment = total anticlockwise moment. Use this to check or find a moment.', 'A ' + F3 + ' N force at ' + d3 + ' m has moment ' + M3 + ' N m. On a balanced seesaw the moment on the other side is equal.', 'A balanced lever has a ' + F3 + ' N force ' + d3 + ' m from the pivot on one side. Work out the balancing moment on the other side in N m.', M3, { unit: 'N m', tolerance: 0.05, why: 'For balance, clockwise moment = anticlockwise moment = ' + F3 + ' × ' + d3 + ' = ' + M3 + ' N m.', reteach: 'The balancing moment must be equal, so calculate force × distance.', hint: 'Balanced moments are equal.' })
        ];
      },
      recap: ['Moment = force × perpendicular distance from the pivot.', 'The unit of a moment is the newton metre (N m).', 'A balanced lever has equal clockwise and anticlockwise moments.'],
      final: function (rng) { const F = U.int(rng, 5, 40), d = U.pick(rng, [0.5, 1, 1.5, 2]); return num('Final check: a force of ' + F + ' N acts ' + d + ' m from a pivot. Work out the moment in N m.', U.round(F * d, 2), { unit: 'N m', tolerance: 0.05, why: 'Moment = ' + F + ' × ' + d + ' = ' + U.round(F * d, 2) + ' N m.', reteach: 'Multiply force by distance from the pivot.', hint: 'Moment = F × d.' }); }
    })
  ];
});
