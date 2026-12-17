/* Procedural Biology generators: magnification, genetics, exchange surfaces, sampling and physiology. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gen-util'));
  else root.OnTaskGenBio = factory(root.OnTaskGenUtil);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (U) {
  'use strict';
  const make = U.makeLesson, num = U.num;
  const NOTE = 'Generated biology practice with new numbers each time. Units, tolerance and worked steps are checked by the app. Check the exact method for topics outside this generator with your textbook or Freebuff.';
  function s(title, teach, example, prompt, answer, o) { return { title: title, teach: teach, example: example, question: num(prompt, answer, o) }; }
  function L(key, title, keywords, d) {
    return { key: key, subject: 'biology', title: title, keywords: keywords, build: function (rng, ctx) {
      return make({ title: title.replace(' practice', '') + ': ' + ctx.topicLabel, subject: 'Biology', category: 'biology', level: ctx.level, generator: 'biology:' + key, accuracyNote: NOTE, keywords: ['biology', ctx.topicLabel.toLowerCase()], summary: 'Fresh ' + key + ' practice with worked steps and unit checks.', steps: d.steps(rng, ctx), recap: d.recap, final: d.final(rng, ctx) });
    } };
  }
  return [
    L('magnification', 'Microscopy magnification practice', ['magnification', 'microscope', 'image size', 'actual size', 'cells', 'micrometre'], {
      steps: function (rng) {
        const actual = U.pick(rng, [0.02, 0.05, 0.1]), image = U.pick(rng, [5, 10, 15, 20]);
        const mag = U.round(image / actual, 2);
        const actual2 = U.pick(rng, [0.02, 0.05, 0.1]), mag2 = U.pick(rng, [100, 200, 400, 500]), image2 = U.round(actual2 * mag2, 2);
        const image3 = U.pick(rng, [10, 12, 16, 20]), mag3 = U.pick(rng, [200, 400, 500]), actual3 = U.round(image3 / mag3, 4);
        const af = U.pick(rng, [0.02, 0.05, 0.1]), imf = U.pick(rng, [8, 12, 16, 24]);
        return [
          s('Magnification', 'Magnification = image size ÷ actual size. Both sizes must be in the same unit. Magnification has no unit.', 'Image ' + image + ' mm, actual ' + actual + ' mm: magnification = ' + image + ' ÷ ' + actual + ' = ' + mag + '×.', 'A microscope image is ' + image + ' mm and the actual object is ' + actual + ' mm. Work out the magnification.', mag, { tolerance: 0.01, why: 'Magnification = image ÷ actual = ' + image + ' ÷ ' + actual + ' = ' + mag + '×.', reteach: 'Divide the image size by the actual size, making sure both are in mm.', hint: 'Magnification = image ÷ actual.' }),
          s('Image size', 'Rearrange magnification = image ÷ actual to get image size = actual size × magnification.', 'Actual ' + actual2 + ' mm × ' + mag2 + '× = image ' + image2 + ' mm.', 'An object is ' + actual2 + ' mm wide and viewed at ' + mag2 + '× magnification. Work out the image size in mm.', image2, { unit: 'mm', tolerance: 0.02, why: 'Image = actual × magnification = ' + actual2 + ' × ' + mag2 + ' = ' + image2 + ' mm.', reteach: 'Multiply the actual size by the magnification.', hint: 'Image = actual × magnification.' }),
          s('Actual size', 'Rearrange magnification = image ÷ actual to get actual size = image size ÷ magnification.', 'Image ' + image3 + ' mm ÷ ' + mag3 + '× = actual ' + actual3 + ' mm.', 'An image is ' + image3 + ' mm long at ' + mag3 + '× magnification. Work out the actual size in mm. Give your answer to 4 decimal places.', actual3, { unit: 'mm', tolerance: 0.002, why: 'Actual = image ÷ magnification = ' + image3 + ' ÷ ' + mag3 + ' = ' + actual3 + ' mm.', reteach: 'Divide the image size by the magnification.', hint: 'Actual = image ÷ magnification.' })
        ];
      },
      recap: ['Magnification = image size ÷ actual size.', 'Image size = actual size × magnification.', 'Actual size = image size ÷ magnification; sizes must be in the same unit.'],
      final: function (rng) { const actual = U.pick(rng, [0.02, 0.05, 0.1]), image = U.pick(rng, [5, 10, 15]); return num('Final check: an image is ' + image + ' mm and the actual object is ' + actual + ' mm. Work out the magnification.', U.round(image / actual, 2), { tolerance: 0.01, why: 'Magnification = ' + image + ' ÷ ' + actual + ' = ' + U.round(image / actual, 2) + '×.', reteach: 'Divide image size by actual size.', hint: 'Magnification = image ÷ actual.' }); }
    }),
    L('punnett', 'Monohybrid genetics probability practice', ['punnett', 'punnett square', 'monohybrid', 'genetic cross', 'probability offspring', 'dominant allele', 'recessive allele', 'inheritance'], {
      steps: function (rng) {
        const crosses = [
          { p: 'Aa × Aa', reces: 0.25, dom: 0.75, het: 0.5, desc: 'two heterozygous parents (Aa × Aa)' },
          { p: 'Aa × aa', reces: 0.5, dom: 0.5, het: 0.5, desc: 'a heterozygous parent and a homozygous recessive parent (Aa × aa)' },
          { p: 'Aa × AA', reces: 0, dom: 1, het: 0.5, desc: 'a heterozygous parent and a homozygous dominant parent (Aa × AA)' }
        ];
        const c1 = U.pick(rng, crosses), c2 = U.pick(rng, crosses), c3 = U.pick(rng, crosses), cf = U.pick(rng, crosses);
        return [
          s('Recessive phenotype probability', 'A Punnett square shows how alleles combine. For two heterozygous parents Aa × Aa, the offspring genotypes are AA, Aa, Aa and aa: one quarter show the recessive phenotype.', 'For Aa × Aa, the recessive phenotype (aa) has probability 1/4 = 0.25.', 'Two heterozygous parents ' + c1.p + ' have offspring. What is the probability an offspring shows the recessive phenotype? Give your answer as a decimal.', c1.reces, { tolerance: 0.001, why: 'A Punnett square for Aa × Aa gives AA, Aa, Aa, aa. One of four is aa, so the probability is 0.25.', reteach: 'Draw the Punnett square with A and a across the top and side, then count the aa boxes out of 4.', hint: 'Aa × Aa gives one aa out of four.' }),
          s('Heterozygous probability', 'Count how many of the four boxes in the Punnett square are heterozygous (Aa). For ' + c2.p + ', write the gametes and combine them.', 'For ' + c2.p + ', the heterozygous probability is ' + c2.het + '.', 'In a cross ' + c2.p + ', what is the probability an offspring is heterozygous? Give your answer as a decimal.', c2.het, { tolerance: 0.001, why: 'Count the Aa boxes in the Punnett square for ' + c2.p + ' out of 4: the probability is ' + c2.het + '.', reteach: 'Complete the Punnett square and count boxes with one dominant and one recessive allele (Aa).', hint: 'Count the Aa boxes out of 4.' }),
          s('Dominant phenotype probability', 'The dominant phenotype appears whenever at least one dominant allele (A) is present. Count those boxes in the Punnett square out of 4.', 'For ' + c3.p + ', the dominant phenotype probability is ' + c3.dom + '.', 'In a cross ' + c3.p + ', what is the probability an offspring shows the dominant phenotype? Give your answer as a decimal.', c3.dom, { tolerance: 0.001, why: 'Boxes with at least one A show the dominant phenotype: ' + c3.dom + ' of the offspring.', reteach: 'Count every box that has at least one capital A, out of 4.', hint: 'Count boxes with at least one dominant allele.' })
        ];
      },
      recap: ['A Punnett square lists all allele combinations from two parents.', 'Aa × Aa gives 1/4 recessive, 3/4 dominant and 1/2 heterozygous.', 'The dominant phenotype appears when at least one dominant allele is present.'],
      final: function (rng) { const c = U.pick(rng, [{ p: 'Aa × Aa', reces: 0.25, q: 'recessive phenotype' }, { p: 'Aa × aa', reces: 0.5, q: 'recessive phenotype' }, { p: 'Aa × Aa', dom: 0.75, q: 'dominant phenotype' }]); if (c.dom != null) return num('Final check: in a cross ' + c.p + ', what is the probability an offspring shows the dominant phenotype? Give a decimal.', c.dom, { tolerance: 0.001, why: 'Three of the four boxes for Aa × Aa have at least one A, so 0.75.', reteach: 'Complete the square and count boxes with at least one A out of 4.', hint: 'Count boxes with a capital A.' }); return num('Final check: in a cross ' + c.p + ', what is the probability an offspring shows the ' + c.q + '? Give a decimal.', c.reces, { tolerance: 0.001, why: 'Count the matching boxes out of 4 in the Punnett square for ' + c.p + '.', reteach: 'Draw the Punnett square and count the boxes showing the trait.', hint: 'Count matching boxes out of 4.' }); }
    }),
    L('surface-area', 'Surface area to volume ratio practice', ['surface area', 'surface area to volume', 'sa:v', 'sa vol', 'exchange surface', 'cube'], {
      steps: function (rng) {
        const s1 = U.int(rng, 2, 6), sa = 6 * s1 * s1, vol = s1 * s1 * s1, ratio = U.round(sa / vol, 2);
        const s2 = U.int(rng, 2, 5), sa2 = 6 * s2 * s2, vol2 = s2 * s2 * s2;
        const s3 = U.int(rng, 2, 6), ratio3 = U.round(6 / s3, 2), sf = U.int(rng, 2, 6);
        return [
          s('Surface area of a cube', 'A cube has 6 square faces, each with area side². Total surface area = 6 × side².', 'Side ' + s1 + ' µm: surface area = 6 × ' + s1 + '² = ' + sa + ' µm².', 'A cube-shaped cell has side ' + s1 + ' µm. Work out its surface area in µm².', sa, { unit: 'µm²', tolerance: 0.01, why: 'Surface area = 6 × ' + s1 + '² = ' + sa + ' µm².', reteach: 'Square the side, multiply by 6 faces.', hint: 'SA = 6s².' }),
          s('Volume of a cube', 'Volume of a cube = side³ = side × side × side.', 'Side ' + s2 + ' µm: volume = ' + s2 + '³ = ' + vol2 + ' µm³.', 'A cube-shaped cell has side ' + s2 + ' µm. Work out its volume in µm³.', vol2, { unit: 'µm³', tolerance: 0.01, why: 'Volume = ' + s2 + '³ = ' + vol2 + ' µm³.', reteach: 'Multiply the side by itself three times.', hint: 'V = s³.' }),
          s('Surface area to volume ratio', 'The surface area to volume ratio is surface area ÷ volume. For a cube this simplifies to 6 ÷ side. A larger cell has a smaller ratio.', 'Side ' + s3 + ' µm: SA = ' + (6 * s3 * s3) + ' µm², V = ' + (s3 * s3 * s3) + ' µm³, ratio = ' + ratio3 + ' µm⁻¹.', 'Work out the surface area to volume ratio of a cube-shaped cell with side ' + s3 + ' µm. Give your answer in µm⁻¹ to 2 decimal places.', ratio3, { unit: 'µm⁻¹', tolerance: 0.02, why: 'Surface area = 6 × ' + s3 + '², volume = ' + s3 + '³. Ratio = surface area ÷ volume = ' + ratio3 + ' µm⁻¹.', reteach: 'Calculate surface area and volume, then divide surface area by volume.', hint: 'Ratio = SA ÷ V.' })
        ];
      },
      recap: ['Cube surface area = 6 × side².', 'Cube volume = side³.', 'SA:V ratio = surface area ÷ volume; smaller cells have a larger ratio.'],
      final: function (rng) { const s1 = U.int(rng, 2, 6); return num('Final check: work out the surface area to volume ratio of a cube-shaped cell with side ' + s1 + ' µm. Give your answer to 2 decimal places.', U.round(6 / s1, 2), { unit: 'µm⁻¹', tolerance: 0.02, why: 'For a cube, SA:V = 6 ÷ ' + s1 + ' = ' + U.round(6 / s1, 2) + ' µm⁻¹.', reteach: 'Calculate 6 × side² and side³, then divide surface area by volume.', hint: 'Ratio = 6 / side.' }); }
    }),
    L('quadrat', 'Quadrat sampling practice', ['quadrat', 'quadrats', 'sampling', 'population estimate', 'ecology', 'fieldwork', 'belt transect'], {
      steps: function (rng) {
        const counts = Array.from({ length: 4 }, function () { return U.int(rng, 2, 9); });
        const mean = U.round(counts.reduce(function (a, b) { return a + b; }, 0) / 4, 2);
        const qArea = U.pick(rng, [0.5, 1, 2]), totalArea = U.pick(rng, [50, 100, 200]), fit = U.round(totalArea / qArea, 2);
        const mean2 = U.pick(rng, [3, 4, 5, 6, 8]), qArea2 = U.pick(rng, [0.5, 1, 2]), totalArea2 = U.pick(rng, [50, 100, 200]), estimate = U.round(mean2 * (totalArea2 / qArea2), 2);
        return [
          s('Mean count per quadrat', 'A quadrat is a square frame used to sample organisms. The mean count per quadrat is the total count divided by the number of quadrats.', 'Counts ' + counts.join(', ') + ' have total ' + counts.reduce(function (a, b) { return a + b; }, 0) + ', so mean = ' + mean + '.', 'Quadrat counts are ' + counts.join(', ') + '. Work out the mean count per quadrat.', mean, { tolerance: 0.02, why: 'Total = ' + counts.reduce(function (a, b) { return a + b; }, 0) + '. Mean = total ÷ 4 = ' + mean + '.', reteach: 'Add the counts and divide by the number of quadrats (4).', hint: 'Add, then divide by 4.' }),
          s('How many quadrats fit', 'To estimate a population, find how many quadrat areas fit into the whole area: number of quadrats = total area ÷ quadrat area.', 'Total area ' + totalArea + ' m², quadrat area ' + qArea + ' m²: quadrats that fit = ' + totalArea + ' ÷ ' + qArea + ' = ' + fit + '.', 'A field is ' + totalArea + ' m² and each quadrat covers ' + qArea + ' m². How many quadrats would fit into the field?', fit, { tolerance: 0.01, why: 'Number of quadrats = total area ÷ quadrat area = ' + totalArea + ' ÷ ' + qArea + ' = ' + fit + '.', reteach: 'Divide the total area by the quadrat area.', hint: 'Total area ÷ quadrat area.' }),
          s('Estimate the population', 'Estimated population = mean count per quadrat × number of quadrats that fit in the area. This assumes the sample is representative.', 'Mean ' + mean2 + ' per quadrat × (' + totalArea2 + ' ÷ ' + qArea2 + ') quadrats = ' + estimate + '.', 'The mean count is ' + mean2 + ' per quadrat. The total area is ' + totalArea2 + ' m² and each quadrat is ' + qArea2 + ' m². Estimate the population.', estimate, { tolerance: 0.1, why: 'Quadrats that fit = ' + totalArea2 + ' ÷ ' + qArea2 + ' = ' + (totalArea2 / qArea2) + '. Estimate = ' + mean2 + ' × ' + (totalArea2 / qArea2) + ' = ' + estimate + '.', reteach: 'Multiply the mean count by the number of quadrat areas in the field.', hint: 'Estimated population = mean × (total area ÷ quadrat area).' })
        ];
      },
      recap: ['Mean count = total count ÷ number of quadrats.', 'Number of quadrats = total area ÷ quadrat area.', 'Population estimate = mean × number of quadrats.'],
      final: function (rng) { const mean = U.pick(rng, [3, 4, 5, 6]), qArea = U.pick(rng, [0.5, 1, 2]), total = U.pick(rng, [50, 100]); return num('Final check: the mean count is ' + mean + ' per quadrat, each quadrat is ' + qArea + ' m² and the field is ' + total + ' m². Estimate the population.', U.round(mean * (total / qArea), 2), { tolerance: 0.1, why: 'Estimate = ' + mean + ' × (' + total + ' ÷ ' + qArea + ') = ' + U.round(mean * (total / qArea), 2) + '.', reteach: 'Multiply the mean by the number of quadrats that fit.', hint: 'Mean × (total area ÷ quadrat area).' }); }
    }),
    L('cardiac-output', 'Cardiac output practice', ['cardiac output', 'stroke volume', 'heart rate', 'cardiac', 'circulation'], {
      steps: function (rng) {
        const sv = U.pick(rng, [60, 70, 80, 90, 100]), hr = U.pick(rng, [60, 70, 80, 90, 100]), co = sv * hr;
        const hr2 = U.pick(rng, [60, 75, 80, 100]), sv2 = U.pick(rng, [60, 70, 80, 90]), co2 = sv2 * hr2;
        const sv3 = U.pick(rng, [60, 80, 100]), hr3 = U.pick(rng, [60, 70, 80, 90, 100]), co3 = sv3 * hr3;
        const svf = U.pick(rng, [60, 70, 80, 90]), hrf = U.pick(rng, [60, 70, 80, 100]);
        return [
          s('Cardiac output', 'Cardiac output = stroke volume × heart rate. If stroke volume is in cm³ and heart rate in beats per minute, cardiac output is in cm³/min.', 'SV = ' + sv + ' cm³, HR = ' + hr + ' bpm: cardiac output = ' + sv + ' × ' + hr + ' = ' + co + ' cm³/min.', 'Stroke volume is ' + sv + ' cm³ and heart rate is ' + hr + ' beats per minute. Work out cardiac output in cm³/min.', co, { unit: 'cm³/min', tolerance: 0.5, why: 'Cardiac output = stroke volume × heart rate = ' + sv + ' × ' + hr + ' = ' + co + ' cm³/min.', reteach: 'Multiply stroke volume by heart rate.', hint: 'Cardiac output = SV × HR.' }),
          s('Stroke volume', 'Rearrange cardiac output = stroke volume × heart rate to get stroke volume = cardiac output ÷ heart rate.', 'Cardiac output ' + co2 + ' cm³/min ÷ ' + hr2 + ' bpm = ' + sv2 + ' cm³.', 'Cardiac output is ' + co2 + ' cm³/min and heart rate is ' + hr2 + ' bpm. Work out stroke volume in cm³.', sv2, { unit: 'cm³', tolerance: 0.5, why: 'Stroke volume = cardiac output ÷ heart rate = ' + co2 + ' ÷ ' + hr2 + ' = ' + sv2 + ' cm³.', reteach: 'Divide cardiac output by heart rate.', hint: 'SV = CO ÷ HR.' }),
          s('Changing units', 'To convert cm³/min to dm³/min, divide by 1000 because 1 dm³ = 1000 cm³.', sv3 + ' cm³ × ' + hr3 + ' bpm = ' + co3 + ' cm³/min = ' + U.round(co3 / 1000, 2) + ' dm³/min.', 'Stroke volume is ' + sv3 + ' cm³ and heart rate is ' + hr3 + ' bpm. Work out cardiac output in dm³/min.', U.round(co3 / 1000, 2), { unit: 'dm³/min', tolerance: 0.05, why: 'Cardiac output = ' + sv3 + ' × ' + hr3 + ' = ' + co3 + ' cm³/min. Divide by 1000 = ' + U.round(co3 / 1000, 2) + ' dm³/min.', reteach: 'Multiply SV by HR to get cm³/min, then divide by 1000.', hint: 'Convert cm³/min to dm³/min by dividing by 1000.' })
        ];
      },
      recap: ['Cardiac output = stroke volume × heart rate.', 'Stroke volume = cardiac output ÷ heart rate.', '1 dm³ = 1000 cm³.'],
      final: function (rng) { const sv = U.pick(rng, [60, 70, 80, 90]), hr = U.pick(rng, [60, 70, 80, 100]), co = sv * hr; return num('Final check: stroke volume is ' + sv + ' cm³ and heart rate is ' + hr + ' bpm. Work out cardiac output in cm³/min.', co, { unit: 'cm³/min', tolerance: 0.5, why: 'CO = ' + sv + ' × ' + hr + ' = ' + co + ' cm³/min.', reteach: 'Multiply stroke volume by heart rate.', hint: 'CO = SV × HR.' }); }
    }),
    L('enzyme-rate', 'Enzyme reaction rate practice', ['enzyme', 'enzyme rate', 'rate of reaction biology', 'product formed', 'time taken', 'catalase'], {
      steps: function (rng) {
        const t = U.pick(rng, [5, 10, 20, 30]), rate = U.int(rng, 1, 6), amount = rate * t;
        const t2 = U.pick(rng, [5, 10, 20]), rate2 = U.pick(rng, [0.5, 1, 2, 3, 4]), amount2 = rate2 * t2;
        const rate3 = U.pick(rng, [1, 2, 3, 4]), t3 = U.int(rng, 4, 15), amount3 = rate3 * t3;
        return [
          s('Rate of an enzyme reaction', 'Rate of reaction = amount of product formed ÷ time taken. If product is measured in grams and time in seconds, the rate is in g/s.', amount + ' g formed in ' + t + ' s: rate = ' + amount + ' ÷ ' + t + ' = ' + rate + ' g/s.', 'An enzyme produces ' + amount + ' g of product in ' + t + ' s. Work out the rate in g/s.', rate, { unit: 'g/s', tolerance: 0.01, why: 'Rate = ' + amount + ' ÷ ' + t + ' = ' + rate + ' g/s.', reteach: 'Divide the product mass by the time in seconds.', hint: 'Rate = amount ÷ time.' }),
          s('Product from rate and time', 'Rearrange rate = amount ÷ time to get amount = rate × time.', 'Rate ' + rate2 + ' g/s × ' + t2 + ' s = ' + amount2 + ' g.', 'An enzyme reaction runs at ' + rate2 + ' g/s for ' + t2 + ' s. Work out the mass of product formed in grams.', amount2, { unit: 'g', tolerance: 0.01, why: 'Amount = rate × time = ' + rate2 + ' × ' + t2 + ' = ' + amount2 + ' g.', reteach: 'Multiply the rate by the time.', hint: 'Amount = rate × time.' }),
          s('Time from rate and product', 'Rearrange rate = amount ÷ time to get time = amount ÷ rate.', 'To form ' + amount3 + ' g at ' + rate3 + ' g/s: time = ' + amount3 + ' ÷ ' + rate3 + ' = ' + t3 + ' s.', 'At a rate of ' + rate3 + ' g/s, how long does it take to form ' + amount3 + ' g of product? Give your answer in seconds.', t3, { unit: 's', tolerance: 0.01, why: 'Time = amount ÷ rate = ' + amount3 + ' ÷ ' + rate3 + ' = ' + t3 + ' s.', reteach: 'Divide the amount of product by the rate.', hint: 'Time = amount ÷ rate.' })
        ];
      },
      recap: ['Rate = amount of product ÷ time.', 'Amount = rate × time and time = amount ÷ rate.', 'Enzymes speed up reactions, but rate calculations use the same relationship.'],
      final: function (rng) { const t = U.pick(rng, [5, 10, 20]), rate = U.int(rng, 1, 6); return num('Final check: ' + (rate * t) + ' g of product forms in ' + t + ' s. Work out the rate in g/s.', rate, { unit: 'g/s', tolerance: 0.01, why: 'Rate = ' + (rate * t) + ' ÷ ' + t + ' = ' + rate + ' g/s.', reteach: 'Divide product mass by time.', hint: 'Rate = amount ÷ time.' }); }
    }),
    L('percentage-change', 'Percentage change in experiments practice', ['percentage change', 'mass change', 'osmosis', 'potato', 'change in mass'], {
      steps: function (rng) {
        const init = U.pick(rng, [10, 20, 25, 40, 50]), pct = U.pick(rng, [10, 20, 25, 50]), finalMass = U.round(init * (1 + pct / 100), 2);
        const init2 = U.pick(rng, [20, 40, 50, 80]), pct2 = U.pick(rng, [10, 20, 25, 40]), final2 = U.round(init2 * (1 - pct2 / 100), 2);
        const init3 = U.pick(rng, [10, 20, 25, 40]), pct3 = U.pick(rng, [10, 20, 25, 50]), final3 = U.round(init3 * (1 + pct3 / 100), 2);
        const initF = U.pick(rng, [20, 40, 50, 100]), pctF = U.pick(rng, [10, 20, 25]);
        return [
          s('Percentage increase', 'Percentage change = (final value − initial value) ÷ initial value × 100%. A positive answer is an increase; a negative answer is a decrease.', 'Initial ' + init + ' g, final ' + finalMass + ' g: change = ' + finalMass + ' − ' + init + ' = +' + (finalMass - init) + ' g. % change = ' + (finalMass - init) + ' ÷ ' + init + ' × 100 = +' + pct + '%.', 'A potato cylinder has mass ' + init + ' g before and ' + finalMass + ' g after being in water. Work out the percentage change in mass.', pct, { unit: '%', tolerance: 0.1, why: '% change = (final − initial) ÷ initial × 100 = (' + finalMass + ' − ' + init + ') ÷ ' + init + ' × 100 = +' + pct + '%.', reteach: 'Find the change (final − initial), divide by the starting mass, then multiply by 100.', hint: '(final − initial) ÷ initial × 100.' }),
          s('Percentage decrease', 'For a decrease, the final value is smaller, so the change is negative. A negative percentage change means the mass has fallen.', 'Initial ' + init2 + ' g, final ' + final2 + ' g: change = ' + final2 + ' − ' + init2 + ' = ' + (final2 - init2) + ' g. % change = ' + (final2 - init2) + ' ÷ ' + init2 + ' × 100 = ' + (-pct2) + '%.', 'A potato cylinder has mass ' + init2 + ' g before and ' + final2 + ' g after being in a strong salt solution. Work out the percentage change in mass.', -pct2, { unit: '%', tolerance: 0.1, why: '% change = (' + final2 + ' − ' + init2 + ') ÷ ' + init2 + ' × 100 = ' + (-pct2) + '%.', reteach: 'Subtract initial from final (it will be negative), divide by initial, multiply by 100.', hint: 'The mass fell, so the answer is negative.' }),
          s('Final mass from percentage change', 'Rearrange percentage change = (final − initial) ÷ initial × 100 to get final = initial × (1 + percentage change ÷ 100).', 'Initial ' + init3 + ' g with a +' + pct3 + '% change: final = ' + init3 + ' × ' + U.round(1 + pct3 / 100, 2) + ' = ' + final3 + ' g.', 'A potato cylinder starts at ' + init3 + ' g and gains ' + pct3 + '% of its mass. Work out its final mass in grams.', final3, { unit: 'g', tolerance: 0.05, why: 'Final = ' + init3 + ' × (1 + ' + pct3 + '/100) = ' + init3 + ' × ' + U.round(1 + pct3 / 100, 2) + ' = ' + final3 + ' g.', reteach: 'Multiply the initial mass by the multiplier (1 + percentage ÷ 100).', hint: 'Initial × (1 + % ÷ 100).' })
        ];
      },
      recap: ['Percentage change = (final − initial) ÷ initial × 100%.', 'A positive answer is an increase; a negative answer is a decrease.', 'Final mass = initial × (1 + percentage change ÷ 100).'],
      final: function (rng) { const init = U.pick(rng, [20, 40, 50]), pct = U.pick(rng, [10, 20, 25]); return num('Final check: a cylinder starts at ' + init + ' g and ends at ' + U.round(init * (1 + pct / 100), 2) + ' g. Work out the percentage change.', pct, { unit: '%', tolerance: 0.1, why: '% change = (' + U.round(init * (1 + pct / 100), 2) + ' − ' + init + ') ÷ ' + init + ' × 100 = +' + pct + '%.', reteach: 'Find the change, divide by initial mass, multiply by 100.', hint: '(final − initial) ÷ initial × 100.' }); }
    }),
    L('energy-transfer', 'Energy transfer in food chains practice', ['food chain', 'trophic level', 'energy transfer', 'energy in food chain', '10% rule', 'pyramid of biomass'], {
      steps: function (rng) {
        const E = U.pick(rng, [5000, 10000, 20000, 50000]), next = E * 0.1, lost = E - next, second = E * 0.01;
        const E2 = U.pick(rng, [2000, 4000, 8000, 16000]), next2 = E2 * 0.1;
        const E3 = U.pick(rng, [10000, 20000, 50000]), second3 = E3 * 0.01;
        return [
          s('Energy to the next trophic level', 'In this question, assume 10% of the energy at one trophic level is transferred to the next. Energy transferred = energy at the level × 10 ÷ 100.', 'Producer energy ' + E + ' kJ: energy to primary consumers = ' + E + ' × 0.10 = ' + next + ' kJ.', 'Producers contain ' + E + ' kJ of energy. Using a 10% transfer efficiency, how much energy passes to the primary consumers? Give your answer in kJ.', next, { unit: 'kJ', tolerance: 0.05, why: 'Energy transferred = 10% of ' + E + ' kJ = ' + next + ' kJ.', reteach: 'Find 10% of the energy by dividing by 10.', hint: '10% means multiply by 0.10.' }),
          s('Energy lost between levels', 'Most energy is lost between trophic levels through respiration, movement, heat and waste. If 10% is transferred, then 90% is not transferred to the next level.', 'Producer energy ' + E + ' kJ: transferred = ' + next + ' kJ, so lost = ' + E + ' − ' + next + ' = ' + (E - next) + ' kJ.', 'Producers contain ' + E + ' kJ. If 10% is transferred to the next level, how much energy is lost from the food chain in kJ?', lost, { unit: 'kJ', tolerance: 0.5, why: 'Transferred = 10% of ' + E + ' = ' + next + ' kJ. Lost = ' + E + ' − ' + next + ' = ' + lost + ' kJ.', reteach: 'Find 10% transferred, then subtract it from the original energy.', hint: 'Loss is 90% of the energy.' }),
          s('Energy at the second consumer', 'Each transfer keeps 10%, so two transfers keep 10% × 10% = 1% of the original energy.', 'Producer energy ' + E3 + ' kJ: secondary consumers receive ' + E3 + ' × 0.01 = ' + second3 + ' kJ.', 'Producers contain ' + E3 + ' kJ. Using 10% transfer at each step, how much energy reaches the secondary consumers? Give your answer in kJ.', second3, { unit: 'kJ', tolerance: 0.5, why: 'Two transfers: ' + E3 + ' × 0.10 × 0.10 = ' + second3 + ' kJ.', reteach: 'Multiply by 0.10 twice, or find 1% of the producer energy.', hint: 'Two transfers = 10% of 10%.' })
        ];
      },
      recap: ['In this model, 10% of energy passes to the next trophic level.', 'Energy not transferred is lost through respiration, heat and waste.', 'Two transfers keep 1% of the original energy.'],
      final: function (rng) { const E = U.pick(rng, [3000, 6000, 12000]); return num('Final check: producers contain ' + E + ' kJ. Using 10% transfer efficiency, how much reaches primary consumers in kJ?', E * 0.1, { unit: 'kJ', tolerance: 0.05, why: E + ' × 0.10 = ' + (E * 0.1) + ' kJ.', reteach: 'Multiply the energy by 0.10.', hint: '10% means × 0.1.' }); }
    }),
    L('water-potential', 'Water potential practice', ['water potential', 'solute potential', 'pressure potential', 'psi', 'plant transport', 'osmosis potential'], {
      steps: function (rng) {
        const ws = U.pick(rng, [-600, -500, -400, -300]), wp = U.pick(rng, [0, 100, 200]); const total = ws + wp;
        const ws2 = U.pick(rng, [-800, -600, -500]), wp2 = U.pick(rng, [100, 200, 300]); const total2 = ws2 + wp2;
        const wp3 = U.pick(rng, [50, 100, 200]), total3 = U.pick(rng, [-500, -400, -300]), ws3 = total3 - wp3;
        return [
          s('Water potential equation', 'Water potential (Ψw) = solute potential (Ψs) + pressure potential (Ψp). Water moves from higher (less negative) to lower (more negative) water potential. Values are in kPa.', 'Ψs = ' + ws + ' kPa and Ψp = ' + wp + ' kPa: Ψw = ' + ws + ' + ' + wp + ' = ' + total + ' kPa.', 'A cell has solute potential ' + ws + ' kPa and pressure potential ' + wp + ' kPa. Work out its water potential in kPa.', total, { unit: 'kPa', tolerance: 0.01, why: 'Ψw = Ψs + Ψp = ' + ws + ' + ' + wp + ' = ' + total + ' kPa.', reteach: 'Add the solute potential and the pressure potential, keeping the negative sign.', hint: 'Ψw = Ψs + Ψp.' }),
          s('Adding potentials', 'Solute potential is usually negative and pressure potential is usually positive. Add them carefully, watching the signs.', 'Ψs = ' + ws2 + ' kPa and Ψp = ' + wp2 + ' kPa: Ψw = ' + ws2 + ' + ' + wp2 + ' = ' + total2 + ' kPa.', 'A plant cell has solute potential ' + ws2 + ' kPa and pressure potential ' + wp2 + ' kPa. Work out its water potential in kPa.', total2, { unit: 'kPa', tolerance: 0.01, why: 'Ψw = ' + ws2 + ' + ' + wp2 + ' = ' + total2 + ' kPa.', reteach: 'Add the negative solute potential to the positive pressure potential.', hint: 'Add the two numbers with their signs.' }),
          s('Finding solute potential', 'Rearrange Ψw = Ψs + Ψp to get Ψs = Ψw − Ψp.', 'Ψw = ' + total3 + ' kPa and Ψp = ' + wp3 + ' kPa: Ψs = ' + total3 + ' − ' + wp3 + ' = ' + ws3 + ' kPa.', 'A cell has water potential ' + total3 + ' kPa and pressure potential ' + wp3 + ' kPa. Work out its solute potential in kPa.', ws3, { unit: 'kPa', tolerance: 0.01, why: 'Ψs = Ψw − Ψp = ' + total3 + ' − ' + wp3 + ' = ' + ws3 + ' kPa.', reteach: 'Subtract pressure potential from water potential.', hint: 'Ψs = Ψw − Ψp.' })
        ];
      },
      recap: ['Ψw = Ψs + Ψp.', 'Water moves from higher (less negative) to lower (more negative) water potential.', 'Solute potential is negative; pressure potential is positive in a turgid plant cell.'],
      final: function (rng) { const ws = U.pick(rng, [-700, -500, -400]), wp = U.pick(rng, [50, 100, 200]); return num('Final check: a cell has Ψs = ' + ws + ' kPa and Ψp = ' + wp + ' kPa. Work out Ψw in kPa.', ws + wp, { unit: 'kPa', tolerance: 0.01, why: 'Ψw = ' + ws + ' + ' + wp + ' = ' + (ws + wp) + ' kPa.', reteach: 'Add solute potential and pressure potential.', hint: 'Ψw = Ψs + Ψp.' }); }
    }),
    L('bacterial-growth', 'Bacterial growth and division practice', ['bacteria', 'binary fission', 'bacterial growth', 'cell division', 'population growth', 'doubling'], {
      steps: function (rng) {
        const n0 = U.pick(rng, [50, 100, 200, 500]), div = U.int(rng, 2, 5), count = n0 * Math.pow(2, div);
        const n1 = U.pick(rng, [100, 200, 400]), d1 = U.int(rng, 2, 4), c1 = n1 * Math.pow(2, d1);
        const n2 = U.pick(rng, [100, 200]), d2 = U.int(rng, 2, 4), c2 = n2 * Math.pow(2, d2);
        const nf = U.pick(rng, [50, 100, 200]), df = U.int(rng, 2, 5);
        return [
          s('Cell numbers after division', 'Bacteria divide by binary fission: one cell becomes two. After n divisions, the number of cells = starting number × 2ⁿ.', 'Start with ' + n1 + ' cells. After ' + d1 + ' divisions: ' + n1 + ' × 2^' + d1 + ' = ' + c1 + ' cells.', 'A culture starts with ' + n1 + ' bacteria. How many bacteria are present after ' + d1 + ' divisions?', c1, { unit: 'cells', tolerance: 0.5, why: 'Cells = ' + n1 + ' × 2^' + d1 + ' = ' + c1 + '.', reteach: 'Multiply the starting number by 2, ' + d1 + ' times (2^' + d1 + ' = ' + Math.pow(2, d1) + ').', hint: 'Multiply by 2^' + d1 + '.' }),
          s('Using powers of two', 'Each division doubles the number, so multiply by 2ⁿ for n divisions.', 'Start with ' + n2 + ' cells. After ' + d2 + ' divisions: ' + n2 + ' × 2^' + d2 + ' = ' + c2 + ' cells.', 'A culture starts with ' + n2 + ' bacteria. How many bacteria are present after ' + d2 + ' divisions?', c2, { unit: 'cells', tolerance: 0.5, why: 'Cells = ' + n2 + ' × 2^' + d2 + ' = ' + c2 + '.', reteach: 'Double the starting number ' + d2 + ' times.', hint: 'Multiply by 2^' + d2 + '.' }),
          s('More divisions', 'Keep applying the same rule. With large numbers, work out 2ⁿ first and then multiply by the starting number.', 'Start with ' + n0 + ' cells. After ' + div + ' divisions: ' + n0 + ' × 2^' + div + ' = ' + count + ' cells.', 'A culture starts with ' + n0 + ' bacteria. How many bacteria are present after ' + div + ' divisions?', count, { unit: 'cells', tolerance: 0.5, why: 'Cells = ' + n0 + ' × 2^' + div + ' = ' + count + '.', reteach: 'Work out 2^' + div + ' = ' + Math.pow(2, div) + ', then multiply by ' + n0 + '.', hint: 'Compute 2^' + div + ' then multiply.' })
        ];
      },
      recap: ['Bacteria divide by binary fission, doubling each division.', 'Final number = starting number × 2ⁿ after n divisions.', 'Work out 2ⁿ, then multiply by the starting number.'],
      final: function (rng) { const n = U.pick(rng, [50, 100, 200]), d = U.int(rng, 2, 5); return num('Final check: a culture starts with ' + n + ' bacteria. How many are present after ' + d + ' divisions?', n * Math.pow(2, d), { unit: 'cells', tolerance: 0.5, why: n + ' × 2^' + d + ' = ' + (n * Math.pow(2, d)) + ' cells.', reteach: 'Multiply the starting number by 2^' + d + '.', hint: 'Multiply by 2^' + d + '.' }); }
    })
  ];
});
