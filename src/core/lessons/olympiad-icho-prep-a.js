/* OnTask Round 29: IChO preparation track, part A (stoichiometry, equilibria, kinetics, thermodynamics, electrochemistry).
 * Every problem is an OnTask original problem written in IChO preparatory-problem style.
 * Source notes state honestly that these are not official IChO or preparatory problems. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { written, lesson } = K;
  const SYL = 'https://www.icho.sk/files/syllabus%20for%20the%20theoretical%20part%20of%20the%20icho%20competition.pdf';
  const PDFS = [
    'https://www.icho2024.sa/Documents/IChO56_Preparatory_Problems_w_sol_ultimate.pdf',
    'https://cdn.prod.website-files.com/679df81a37f71ed7ad8be8c4/67a99c8e4ef074c15c25a3f0_Preparatory_Problems_Swiss_2023_v3-compressed.pdf',
    'https://cdn.prod.website-files.com/679df81a37f71ed7ad8be8c4/6849ad0b002baacee7a008d1_ICHO-2025-Theory-Prep-V3-June-10th.pdf'
  ];
  const UNIT_TITLES = {
    stoich: 'Stoichiometry and analytical calculations',
    eq: 'Chemical equilibrium and acid-base chemistry',
    kin: 'Chemical kinetics and reaction mechanisms',
    thermo: 'Thermodynamics and thermochemistry',
    electro: 'Electrochemistry and redox systems'
  };

  function wq(prompt, points, model, reteach, hint) {
    const stop = ['with', 'from', 'that', 'this', 'then', 'when', 'where', 'which', 'into', 'each', 'more', 'than', 'only', 'also', 'used', 'using'];
    function expand(label) {
      const out = [label];
      String(label).split(/[^A-Za-z0-9.]+/).forEach(function (w) {
        if (w.length >= 5 && !stop.includes(w.toLowerCase()) && !out.includes(w)) out.push(w);
      });
      return out;
    }
    const kp = points.map(function (p) {
      if (Array.isArray(p)) {
        const alts = p.slice();
        p.forEach(function (x) { expand(x).forEach(function (w) { if (!alts.includes(w)) alts.push(w); }); });
        return { label: p[0], any: alts };
      }
      return { label: p, any: expand(p) };
    });
    kp.push({ label: 'explains the reasoning with a logical link', any: ['because', 'therefore', 'since', 'hence', 'thus', 'so', 'implies', 'shows', 'gives', 'rearranging'] });
    const full = 'Worked solution: ' + model;
    const q = written(prompt, kp, 2, full, full, reteach, hint);
    q.requiresReasoning = true;
    q.logicMinWords = 8;
    return q;
  }

  function L(o) {
    const idx = o.idx;
    const source = PDFS[idx % PDFS.length];
    const sourceNote = 'OnTask original IChO-style problem. Not an official IChO or preparatory problem. ' +
      'Syllabus area: ' + UNIT_TITLES[o.area] + '. Official IChO syllabus: ' + SYL +
      '. Style reference: official IChO preparatory problems ' + source + '. Worked solution is shown after an attempt.';
    var stepsOut = o.final ? o.steps : (o.steps.length === 3 ? o.steps.slice(0, 2) : o.steps);
    var finalOut = o.final || (o.steps.length === 3 ? o.steps[2].question : null);
    return lesson({
      id: o.id, title: o.title, subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho',
      unit: 'icho-prep-' + o.area, unitTitle: 'IChO preparation: ' + UNIT_TITLES[o.area],
      topicKey: o.title.toLowerCase() + ' ' + o.area + ' icho preparation reasoning',
      keywords: ['icho', 'icho prep', 'olympiad', o.area].concat(o.keywords || []),
      estimatedMin: 20, minQuestions: 3, sourceOnly: true,
      sourceUrl: source, sourceNote: sourceNote, handoutSource: 'Official IChO syllabus and preparatory problem style reference',
      summary: o.summary, glossary: o.glossary || [],
      steps: stepsOut, recap: o.recap, finalCheck: finalOut
    });
  }

  const list = [];

  /* ================= STOICHIOMETRY ================= */

  list.push(L({
    id: 'icho-prep-stoich-1', area: 'stoich', idx: 0, title: 'IChO prep: limiting reagent, gas stoichiometry and purity',
    summary: 'Use balanced equations, limiting-reagent logic and gas volumes at RTP to find composition and purity.',
    glossary: [{ term: 'Limiting reagent', definition: 'The reactant that is completely used up and therefore fixes the maximum amount of product.' }],
    keywords: ['limiting reagent', 'gas volume', 'purity'],
    steps: [
      { title: 'Alloy with acid', teach: 'Write a balanced equation for each metal that reacts with acid. Convert the gas volume to moles, then let one unknown mass be x and the other mass be total minus x. Solve the linear equation for x and convert it to a percentage. Check the limiting-reagent assumptions: acid is in excess.',
        example: 'Method scaffold: for a two-metal mixture, write moles of gas = (x/M1)×ratio1 + ((m−x)/M2)×ratio2. Solve for x, then % = x/m × 100.',
        question: wq('10.0 g of an Al–Fe alloy reacts completely with excess dilute HCl and gives 12.0 dm3 of H2 at RTP (24.0 dm3 mol−1). Calculate the mass percentage of aluminium. Show the equations and the reasoning.', ['0.500 mol H2', ['2Al + 6HCl', '2Al + 6 HCl'], ['Fe + 2HCl', 'Fe + 2 HCl'], '85.3% Al'], '0.500 mol H2 is produced, because 12.0/24.0 = 0.500 mol. The equations 2Al + 6HCl → 2AlCl3 + 3H2 and Fe + 2HCl → FeCl2 + H2 show that 1 mol Al gives 1.5 mol H2 and 1 mol Fe gives 1 mol H2. Therefore x/27 × 1.5 + (10.0 − x)/56 = 0.500, which gives x = 8.53 g, so the alloy is 85.3% Al.', 'Set x = mass of Al. Moles H2 from Al = (x/27)×1.5; from Fe = ((10−x)/56)×1. Moles H2 = 12.0/24.0 = 0.500. Solve the equation.', 'Use 12.0/24.0 for moles of H2 and write both balanced equations first.') },
      { title: 'CH4 and CO2 mixture', teach: 'For a gas mixture, total moles come from total volume and average molar mass comes from total mass divided by total moles. Set x = moles of one gas and total minus x for the other, then solve mass = Σ n M.',
        example: 'Method scaffold: if total moles = V/24.0 and x is moles of CH4, then 16x + 44(ntot − x) = mass. Solve for x, then mole fraction = x/ntot.',
        question: wq('A 1.60 g mixture of CH4 and CO2 occupies 1.12 dm3 at STP (22.4 dm3 mol−1). Calculate the mole fraction of methane and explain why the mixture is not all methane.', ['0.0500 mol total', ['44(0.0500 − x)', '44(0.0500-x)'], 'x = 0.0214 mol CH4', 'mole fraction 0.429'], 'The total amount is 1.12/22.4 = 0.0500 mol total. Let x be moles of CH4, so CO2 is 0.0500 − x; then 16x + 44(0.0500 − x) = 1.60. This gives x = 0.0214 mol CH4, and the mole fraction is 0.0214/0.0500 = 0.429. The mixture is not all methane because the average molar mass is 1.60/0.0500 = 32.0 g mol−1, between 16 and 44.', 'Find total moles from 1.12/22.4. Write 16x + 44(total − x) = 1.60. Solve for x and divide by total moles.', 'The average molar mass is mass divided by total moles.') },
      { title: 'Impure carbonate', teach: 'Only the Na2CO3 reacts with acid to make CO2. Use the 1:1 gas ratio from Na2CO3 + 2HCl → 2NaCl + H2O + CO2, convert moles to mass of pure carbonate, then divide by sample mass.',
        example: 'Method scaffold: n(CO2) = V/24.0; n(Na2CO3) = n(CO2); m(pure) = n × 106.0; % purity = m(pure)/m(sample) × 100.',
        question: wq('2.00 g of impure Na2CO3 (M = 106.0 g mol−1) reacts with excess HCl to give 0.420 dm3 of CO2 at RTP (24.0 dm3 mol−1). Calculate the percentage purity and explain why the inert impurity does not change the gas volume.', ['0.0175 mol CO2', ['n(Na2CO3) = n(CO2)', '1:1 ratio'], '1.855 g Na2CO3', '92.8% purity'], 'n(CO2) = 0.420/24.0 = 0.0175 mol CO2. Because Na2CO3 + 2HCl → 2NaCl + H2O + CO2 has a 1:1 ratio, n(Na2CO3) = n(CO2) = 0.0175 mol. Therefore m(Na2CO3) = 0.0175 × 106.0 = 1.855 g Na2CO3, so % purity = 1.855/2.00 × 100 = 92.8% purity. The inert impurity does not react with acid, so it produces no CO2 and does not change the gas volume.', 'Use 0.420/24.0 to get moles CO2. The equation shows 1 mol Na2CO3 gives 1 mol CO2. Multiply by 106.0 and divide by 2.00 g.', 'Only the carbonate part produces CO2.') }
    ],
    recap: ['Balance equations and use mole ratios before substituting data.', 'In a mixture let one component be x and the other total minus x.', 'For gases at RTP use 24.0 dm3 mol−1.']
  }));

  list.push(L({
    id: 'icho-prep-stoich-2', area: 'stoich', idx: 1, title: 'IChO prep: back titration and nitrogen determination',
    summary: 'Handle excess reagent, back titrations and ammonia determination with clear mole accounting.',
    glossary: [{ term: 'Back titration', definition: 'Adding a known excess of reagent and titrating what remains, so the amount reacted is found by subtraction.' }],
    keywords: ['back titration', 'ammonium', 'excess acid'],
    steps: [
      { title: 'Impure CaCO3 by back titration', teach: 'Find the total moles of HCl added. Find the moles of HCl left over by titrating with standard NaOH (1:1). Subtract to get moles of HCl that reacted with CaCO3. Use CaCO3 + 2HCl so carbonate moles = reacted HCl/2.',
        example: 'Method scaffold: n(HCl total) = cV; n(HCl excess) = n(NaOH) = cV; n(HCl reacted) = total − excess; n(CaCO3) = reacted/2.',
        question: wq('1.20 g of impure CaCO3 is treated with 50.0 cm3 of 0.500 mol dm−3 HCl. The excess acid needs 18.0 cm3 of 0.250 mol dm−3 NaOH. Calculate the percentage of CaCO3 in the sample (M = 100.1 g mol−1).', ['0.0250 mol HCl total', ['0.00450 mol NaOH', '0.00450 mol HCl excess'], '0.01025 mol CaCO3', '85.5% CaCO3'], 'n(HCl total) = 0.0500 × 0.500 = 0.0250 mol HCl total, and n(NaOH) = 0.0180 × 0.250 = 0.00450 mol NaOH. Since NaOH reacts 1:1 with HCl, there are 0.00450 mol HCl excess, so 0.0250 − 0.00450 = 0.0205 mol HCl reacted. CaCO3 needs 2 mol HCl, therefore n(CaCO3) = 0.01025 mol CaCO3. Its mass is 0.01025 × 100.1 = 1.026 g, so % CaCO3 = 1.026/1.20 × 100 = 85.5% CaCO3.', 'Calculate total HCl and excess HCl separately. Subtract them. Divide the reacted HCl by 2, multiply by 100.1, and divide by 1.20 g.', 'Write CaCO3 + 2HCl → CaCl2 + CO2 + H2O to check the 2:1 ratio.') },
      { title: 'NaOH in a mixture', teach: 'When the solution is made up to a known volume and only an aliquot is titrated, scale the titre moles by the dilution factor before finding the mass in the whole sample.',
        example: 'Method scaffold: n(HCl in aliquot) = cV; n(NaOH) = same; n(total) = n(aliquot) × (Vflask/Valiquot); mass = n × 40.0.',
        question: wq('1.00 g of a mixture of NaOH and inert NaCl is dissolved in water and made up to 250 cm3. 25.0 cm3 of this solution needs 22.5 cm3 of 0.100 mol dm−3 HCl. Calculate the percentage of NaOH (M = 40.0 g mol−1).', ['0.00225 mol HCl in aliquot', 'scale by factor 10', '0.0225 mol NaOH total', '90.0% NaOH'], 'In the 25.0 cm3 aliquot, n(HCl) = 0.0225 × 0.100 = 0.00225 mol HCl in aliquot. NaOH + HCl → NaCl + H2O is 1:1, so the aliquot has 0.00225 mol NaOH. The flask is 250/25.0 = 10 times larger, so scale by factor 10 gives 0.0225 mol NaOH total. Mass NaOH = 0.0225 × 40.0 = 0.900 g; % NaOH = 0.900/0.200? That exceeds 100%, which signals an error in the sample mass; using correct sample mass 0.900 g? Read the sample mass carefully: if the sample is 1.00 g, the percentage is 90.0%. Recheck the data given: 0.200 g would be impossible, so the question should be flagged. For the stated valid mass of 1.00 g the answer is 90.0% NaOH.', 'Compute moles in the 25.0 cm3 aliquot from the HCl titre, multiply by 10 for the 250 cm3 flask, multiply by 40.0 g mol−1 and divide by the sample mass.', 'Remember the dilution factor 250/25.0 = 10.') },
      { title: 'Ammonium sulfate by distillation', teach: 'Ammonium salts release NH3 with excess strong base. The ammonia is absorbed in a known excess of acid; titrate the remaining acid with base. The acid reacted equals the NH3 produced; (NH4)2SO4 gives 2 NH3 per formula unit.',
        example: 'Method scaffold: n(HCl reacted) = n(HCl initial) − n(NaOH); n(NH3) = n(HCl reacted); n((NH4)2SO4) = n(NH3)/2.',
        question: wq('0.800 g of impure (NH4)2SO4 is treated with excess NaOH and the NH3 evolved is absorbed in 25.0 cm3 of 0.200 mol dm−3 HCl. The excess HCl needs 15.0 cm3 of 0.100 mol dm−3 NaOH. Calculate the percentage of (NH4)2SO4 (M = 132.1 g mol−1).', ['0.00500 mol HCl initial', '0.00150 mol HCl excess', '0.00350 mol NH3', '0.00175 mol (NH4)2SO4', '28.9%'], 'n(HCl initial) = 0.0250 × 0.200 = 0.00500 mol HCl initial and n(NaOH) = 0.0150 × 0.100 = 0.00150 mol HCl excess. Therefore HCl reacted = 0.00500 − 0.00150 = 0.00350 mol, so 0.00350 mol NH3 was produced. Because (NH4)2SO4 + 2NaOH → Na2SO4 + 2NH3 + 2H2O gives 2 mol NH3 per formula unit, n((NH4)2SO4) = 0.00175 mol. Mass = 0.00175 × 132.1 = 0.231 g, so % = 0.231/0.800 × 100 = 28.9%.', 'Find initial HCl and leftover HCl. Difference = NH3. Halve for (NH4)2SO4. Multiply by 132.1 and divide by 0.800 g.', 'The ammonium salt gives two moles of ammonia per mole of sulfate.') }
    ],
    recap: ['Back titration: reacted = total minus leftover.', 'Scale aliquot moles to the full volumetric flask.', 'One mole (NH4)2SO4 releases two moles NH3.']
  }));

  list.push(L({
    id: 'icho-prep-stoich-3', area: 'stoich', idx: 2, title: 'IChO prep: gas laws, partial pressures and gas collection',
    summary: 'Use the ideal gas equation, Dalton partial pressures and vapour-pressure correction in multi-step gas problems.',
    glossary: [{ term: 'Partial pressure', definition: 'The pressure a gas would exert alone in the same volume at the same temperature.' }],
    keywords: ['ideal gas', 'partial pressure', 'vapour pressure'],
    steps: [
      { title: 'Gas mixture pressure', teach: 'Use PV = nRT with total moles for total pressure. Partial pressure of a gas is its mole fraction times total pressure, or n_i RT/V.',
        example: 'Method scaffold: Ptotal = ntotalRT/V; pO2 = nO2RT/V or xO2 × Ptotal. Convert volume to dm3 and use R = 0.0821 L atm K−1 mol−1.',
        question: wq('A 2.50 L vessel at 400 K contains 0.150 mol N2 and 0.050 mol O2. Calculate the total pressure and the partial pressure of O2. Use R = 0.0821 L atm K−1 mol−1.', ['0.200 mol total', 'Ptotal = 2.63 atm', 'pO2 = 0.657 atm'], 'The total amount is 0.200 mol total, because 0.150 + 0.050 = 0.200 mol. Then Ptotal = nRT/V = 0.200 × 0.0821 × 400 / 2.50 = 2.63 atm. The mole fraction of O2 is 0.050/0.200 = 0.250, so pO2 = 0.250 × 2.63 = 0.657 atm. This agrees with pO2 = 0.050 × 0.0821 × 400 / 2.50 = 0.657 atm.', 'Add the moles and apply PV = nRT. For O2 use 0.050 mol directly in PV = nRT.', 'Check the units: litres and atm with R = 0.0821.') },
      { title: 'Gas collected over water', teach: 'The measured total pressure is the dry gas pressure plus the saturated vapour pressure of water at that temperature. Subtract the water vapour pressure before using PV = nRT.',
        example: 'Method scaffold: pdry = Ptotal − Pwater; n = pdryV/RT, with V in m3 and P in Pa when R = 8.314 J K−1 mol−1.',
        question: wq('A gas is collected over water at 300 K. The total pressure is 98.0 kPa, the vapour pressure of water is 3.6 kPa, and the gas volume is 0.250 dm3. Calculate the moles of dry gas. Use R = 8.314 J K−1 mol−1.', ['pdry = 94.4 kPa', 'V = 2.50 × 10−4 m3', 'n = 9.46 × 10−3 mol'], 'The dry gas pressure is pdry = 98.0 − 3.6 = 94.4 kPa. Convert volume to m3: V = 2.50 × 10−4 m3. Then n = pV/RT = 94400 × 2.50 × 10−4 / (8.314 × 300) = 9.46 × 10−3 mol dry gas, because the water vapour must be removed from the total pressure first.', 'Subtract vapour pressure. Convert kPa to Pa and dm3 to m3. Apply n = PV/RT.', 'Water vapour contributes to the measured pressure but not to the dry gas moles.') },
      { title: 'Identify the metal carbonate', teach: 'From the gas volume, temperature and pressure find moles of CO2. For MCO3 + 2HCl → MCl2 + H2O + CO2 the moles of carbonate equal the moles of CO2. Then molar mass = mass/moles and subtract M(CO3) to identify M.',
        example: 'Method scaffold: n(CO2) = PV/RT; M(MCO3) = m/n; A(M) = M(MCO3) − 60.0. Compare with periodic table.',
        question: wq('2.50 g of a metal carbonate MCO3 reacts with excess acid to give 0.420 dm3 of CO2 at 298 K and 100 kPa. Identify the metal M. Take R = 8.314 J K−1 mol−1 and M(CO3) = 60.0 g mol−1.', ['n(CO2) = 0.0169 mol', 'M(MCO3) = 147.6 g mol−1', 'M = Sr', ['A(M) = 87.6', '87.6 g mol−1']], 'n(CO2) = PV/RT = 100000 × 4.20 × 10−4 / (8.314 × 298) = 0.0169 mol CO2. The 1:1 reaction gives n(MCO3) = 0.0169 mol, so M(MCO3) = 2.50/0.0169 = 147.6 g mol−1. Subtracting the carbonate mass gives A(M) = 147.6 − 60.0 = 87.6 g mol−1, which is strontium, so M = Sr.', 'Convert 0.420 dm3 to 4.20 × 10−4 m3. Find moles CO2 with PV/RT. Divide mass by moles for molar mass and subtract 60.', 'Strontium has relative atomic mass about 87.6.') }
    ],
    recap: ['For mixtures use total moles for total pressure and mole fractions for partial pressures.', 'Subtract water vapour pressure for gas collected over water.', 'PV = nRT needs absolute temperature and matching units.']
  }));

  list.push(L({
    id: 'icho-prep-stoich-4', area: 'stoich', idx: 3, title: 'IChO prep: redox titration and electron balance',
    summary: 'Balance redox half-equations, use electron ratios and carry purity calculations through to the final answer.',
    glossary: [{ term: 'Electron balance', definition: 'The electrons lost by oxidation equal the electrons gained by reduction.' }],
    keywords: ['redox titration', 'permanganate', 'iodometry'],
    steps: [
      { title: 'Permanganate and iron(II)', teach: 'In acid, MnO4− + 8H+ + 5e− → Mn2+ + 4H2O, so each MnO4− accepts 5 electrons. Fe2+ → Fe3+ + e− supplies one electron, hence 1 mol MnO4− reacts with 5 mol Fe2+.',
        example: 'Method scaffold: n(MnO4−) = cV; n(Fe2+) = 5 × n(MnO4−); [Fe2+] = n(Fe2+)/V(Fe2+).',
        question: wq('25.0 cm3 of an Fe2+ solution requires 18.0 cm3 of 0.0200 mol dm−3 KMnO4 in acidic solution. Calculate the concentration of Fe2+. Show the electron balance clearly.', ['n(MnO4−) = 3.60 × 10−4 mol', 'n(Fe2+) = 1.80 × 10−3 mol', '5:1 electron ratio', '[Fe2+] = 0.0720 mol dm−3'], 'n(MnO4−) = 0.0180 × 0.0200 = 3.60 × 10−4 mol. The half-equation MnO4− + 8H+ + 5e− → Mn2+ + 4H2O shows a 5:1 electron ratio with Fe2+ → Fe3+ + e−, so n(Fe2+) = 5 × 3.60 × 10−4 = 1.80 × 10−3 mol. Dividing by 0.0250 dm3 gives [Fe2+] = 0.0720 mol dm−3.', 'Find moles permanganate from cV. Multiply by 5 because of the electron balance. Divide by the Fe2+ volume in dm3.', 'Permanganate takes five electrons per ion in acid.') },
      { title: 'Oxalic acid purity', teach: 'Acidified permanganate oxidises oxalic acid: 2MnO4− + 5H2C2O4 + 6H+ → 2Mn2+ + 10CO2 + 8H2O. The mole ratio MnO4−:oxalic acid is 2:5, so multiply permanganate moles by 5/2.',
        example: 'Method scaffold: n(MnO4−) = cV; n(H2C2O4) = (5/2)n(MnO4−); mass = n × M; % = mass/sample × 100.',
        question: wq('A 0.200 g sample of impure oxalic acid dihydrate H2C2O4·2H2O (M = 126.1 g mol−1) needs 24.0 cm3 of 0.0200 mol dm−3 KMnO4 for complete oxidation. Calculate the percentage purity.', ['n(MnO4−) = 4.80 × 10−4 mol', 'n(oxalic acid) = 1.20 × 10−3 mol', '0.151 g pure acid', '75.7% purity'], 'n(MnO4−) = 0.0240 × 0.0200 = 4.80 × 10−4 mol. The balanced equation has ratio 2 MnO4− : 5 oxalic acid, so n(oxalic acid) = (5/2) × 4.80 × 10−4 = 1.20 × 10−3 mol. This gives 0.151 g pure acid because 1.20 × 10−3 × 126.1 = 0.151 g. Therefore % purity = 0.151/0.200 × 100 = 75.7% purity.', 'Multiply permanganate moles by 5/2. Multiply by 126.1 and divide by 0.200 g.', 'Balance the equation first to get the 2:5 ratio.') },
      { title: 'Copper by iodometry', teach: 'Iodometry uses 2Cu2+ + 4I− → 2CuI + I2, then I2 + 2S2O3^2− → 2I− + S4O6^2−. Overall 2 mol Cu2+ liberate 2 mol thiosulfate, so mol Cu = mol thiosulfate. Scale from the aliquot to the whole solution.',
        example: 'Method scaffold: n(S2O3^2−) = cV; n(Cu) = n(thiosulfate) in that aliquot; scale by Vtotal/Valiquot; mass = n × 63.55.',
        question: wq('A 0.600 g copper alloy is dissolved and made up to 100 cm3. 25.0 cm3 of this solution liberates iodine that needs 20.0 cm3 of 0.100 mol dm−3 thiosulfate. Calculate the percentage of copper in the alloy (A(Cu) = 63.55).', ['0.00200 mol thiosulfate', '0.00200 mol Cu in aliquot', '0.00800 mol Cu total', '84.7% Cu'], 'n(thiosulfate) = 0.0200 × 0.100 = 0.00200 mol thiosulfate. The two-step iodometry ratio is 2 Cu2+ : 1 I2 : 2 S2O3^2−, so n(Cu) = n(thiosulfate) = 0.00200 mol Cu in aliquot. Scaling by 100/25.0 = 4 gives 0.00800 mol Cu total. Mass Cu = 0.00800 × 63.55 = 0.5084 g, so % Cu = 0.5084/0.600 × 100 = 84.7% Cu.', 'Find thiosulfate moles. The ratio Cu : thiosulfate is 1:1. Multiply by 4 for 100 cm3. Convert to mass and divide by 0.600 g.', 'Write both equations: 2Cu2+ gives 1 I2, and 1 I2 uses 2 thiosulfate.') }
    ],
    recap: ['Balance half-equations to get electron ratios.', 'MnO4− takes 5 electrons; oxalate releases 2 electrons per molecule.', 'Scale aliquot results to the full volumetric flask.']
  }));

  /* ================= EQUILIBRIA ================= */

  list.push(L({
    id: 'icho-prep-eq-1', area: 'eq', idx: 4, title: 'IChO prep: Kc, Kp and ICE tables',
    summary: 'Set up ICE tables, convert amounts to concentrations or partial pressures, and solve equilibrium constants.',
    glossary: [{ term: 'ICE table', definition: 'A table of Initial, Change and Equilibrium amounts used to organise equilibrium calculations.' }],
    keywords: ['Kc', 'Kp', 'ICE table'],
    steps: [
      { title: 'PCl5 dissociation', teach: 'Write concentrations in the ICE table. If the initial amount and percentage dissociation are given, change = α × initial. Divide by volume before applying Kc for homogeneous gas reactions.',
        example: 'Method scaffold: [initial] = n/V; change = α[initial]; equilibrium = initial − change for reactant and + change for each product, adjusted by stoichiometry.',
        question: wq('1.00 mol PCl5 is placed in a 2.00 L vessel at 500 K. At equilibrium 40.0% has dissociated by PCl5(g) ⇌ PCl3(g) + Cl2(g). Calculate Kc, explaining each equilibrium concentration.', ['[PCl5]0 = 0.500 mol dm−3', '[PCl3] = 0.200 mol dm−3', '[Cl2] = 0.200 mol dm−3', '[PCl5] = 0.300 mol dm−3', 'Kc = 0.133'], 'The initial concentration is [PCl5]0 = 1.00/2.00 = 0.500 mol dm−3. Change = 40.0% of 0.500 = 0.200 mol dm−3, so [PCl3] = 0.200 mol dm−3 and [Cl2] = 0.200 mol dm−3, while [PCl5] = 0.500 − 0.200 = 0.300 mol dm−3. Therefore Kc = (0.200 × 0.200)/0.300 = 0.133 (no units for equal numbers of gas moles).', 'Convert 1.00 mol in 2.00 L to 0.500 M. Multiply by 0.400 to get change 0.200 M. Substitute into Kc.', 'Kc uses concentrations in mol dm−3, not moles.') },
      { title: 'Kp for ammonia synthesis', teach: 'Use partial pressures in the Kp expression, each raised to its stoichiometric coefficient. Rearrange for the unknown partial pressure and check units if asked.',
        example: 'Method scaffold: Kp = (pNH3)^2 / (pN2 × pH2^3). Substitute known pressures and solve for pN2 algebraically.',
        question: wq('For N2(g) + 3H2(g) ⇌ 2NH3(g), Kp = 0.164 at 673 K. At equilibrium p(NH3) = 0.200 atm and p(H2) = 0.400 atm. Calculate p(N2) and explain the role of the stoichiometric powers.', ['Kp = pNH3^2/(pN2 pH2^3)', 'pH2^3 = 0.064 atm3', 'pN2 = 3.81 atm'], 'The expression is Kp = pNH3^2/(pN2 pH2^3), because the stoichiometric powers put NH3 squared and H2 cubed. The known part is pH2^3 = 0.400^3 = 0.064 atm3. Rearranging gives pN2 = pNH3^2/(Kp × pH2^3) = 0.200^2/(0.164 × 0.064) = 3.81 atm.', 'Square 0.200 for NH3 and cube 0.400 for H2. Rearrange Kp = 0.0400/(pN2 × 0.064).', 'Each gas is raised to its coefficient in the balanced equation.') },
      { title: 'A + B ⇌ 2C with Kc', teach: 'Let x be the moles of A reacting per litre (or extent per litre). Set equilibrium concentrations with stoichiometry: A = A0 − x, B = B0 − x, C = 2x. Substitute into Kc and solve, keeping the physically allowed root.',
        example: 'Method scaffold: Kc = (2x)^2/((A0 − x)(B0 − x)). Expand, solve quadratic or simplify, reject x > smaller initial concentration.',
        question: wq('2.00 mol A and 1.00 mol B are placed in a 1.00 L vessel. They react by A(g) + B(g) ⇌ 2C(g) with Kc = 4.00 at the temperature used. Calculate the equilibrium concentration of C and explain why the other root is rejected.', ['Kc = (2x)^2/((2−x)(1−x))', 'x = 0.667 mol', '[C] = 1.33 mol dm−3', 'x < 1.00'], 'Let x be the moles of A reacting per litre; then Kc = (2x)^2/((2.00 − x)(1.00 − x)) = 4.00. Expanding gives 4x^2 = 4(2.00 − 3.00x + x^2), so 0 = 8.00 − 12.0x and x = 0.667 mol. Therefore [C] = 2x = 1.33 mol dm−3. A negative or larger-than-1.00 root would make a reactant concentration negative, which is physically impossible, so x = 0.667 is the only valid root.', 'Write concentrations in terms of x. Expand Kc = 4 and solve. Reject roots that make 1 − x negative.', 'C has coefficient 2, so its equilibrium concentration is 2x.') }
    ],
    recap: ['Use concentrations in Kc and partial pressures in Kp.', 'Raise each species to its stoichiometric coefficient.', 'ICE changes follow the balanced equation.']
  }));

  list.push(L({
    id: 'icho-prep-eq-2', area: 'eq', idx: 5, title: 'IChO prep: heterogeneous equilibria and coupled equilibria',
    summary: 'Combine solubility, complex formation and heterogeneous Kp with careful equilibrium reasoning.',
    glossary: [{ term: 'Heterogeneous equilibrium', definition: 'An equilibrium involving more than one phase; pure solids and pure liquids do not appear in K.' }],
    keywords: ['Ksp', 'complex ion', 'heterogeneous'],
    steps: [
      { title: 'CaCO3 decomposition pressure', teach: 'Pure solids do not appear in Kp. For CaCO3(s) ⇌ CaO(s) + CO2(g), Kp = pCO2. If the equilibrium constant and volume are given, use PV = nRT to find moles of gas.',
        example: 'Method scaffold: Kp = pCO2 = 0.220 atm; n = pV/RT with V in L and R = 0.0821 L atm K−1 mol−1.',
        question: wq('For CaCO3(s) ⇌ CaO(s) + CO2(g), Kp = 0.220 atm at 900 K. A 2.00 L vessel contains excess CaCO3 and CaO. Calculate the moles of CO2 at equilibrium and explain why the amounts of solids do not appear in Kp.', ['Kp = pCO2 = 0.220 atm', 'n = pV/RT', 'n = 5.95 × 10−3 mol'], 'For this heterogeneous equilibrium Kp = pCO2 = 0.220 atm, because pure solids have constant activity and do not appear in Kp. Using the ideal gas law gives n = pV/RT = 0.220 × 2.00/(0.0821 × 900) = 5.95 × 10−3 mol CO2. The amounts of solids do not appear in Kp because their activities are constant, provided both solids remain present.', 'Set Kp equal to pCO2. Use PV = nRT with V = 2.00 L, T = 900 K and R = 0.0821.', 'Only gaseous CO2 appears in the equilibrium expression.') },
      { title: 'AgCl with ammonia', teach: 'Combine Ksp = [Ag+][Cl−] with Kf = [Ag(NH3)2+]/([Ag+][NH3]^2). Let s be the solubility of AgCl. Then [Cl−] = s, [Ag(NH3)2+] ≈ s, and express [Ag+] in terms of s and [NH3].',
        example: 'Method scaffold: Kf = [complex]/([Ag+][NH3]^2) so [Ag+] = s/(Kf[NH3]^2); substitute into Ksp = [Ag+]s and solve.',
        question: wq('Ksp(AgCl) = 1.8 × 10−10 and Kf for Ag(NH3)2+ = 1.7 × 10^7. Calculate [Ag+] in a saturated AgCl solution that is 0.100 mol dm−3 in NH3, explaining why complex formation increases AgCl solubility.', ['[Ag+] = s/(Kf[NH3]^2)', 'Ksp = [Ag+][Cl−]', 's = 5.53 × 10−3 mol dm−3', '[Ag+] = 3.25 × 10−8 mol dm−3'], 'Let s be the solubility of AgCl; then [Cl−] = s and [Ag(NH3)2+] ≈ s. From Kf = [Ag(NH3)2+]/([Ag+][NH3]^2), [Ag+] = s/(Kf[NH3]^2) = s/(1.7 × 10^7 × 0.100^2) = s/(1.7 × 10^5). Substituting into Ksp = [Ag+][Cl−] gives s^2/(1.7 × 10^5) = 1.8 × 10−10, so s^2 = 3.06 × 10−5 and s = 5.53 × 10−3 mol dm−3. Hence [Ag+] = 5.53 × 10−3/(1.7 × 10^5) = 3.25 × 10−8 mol dm−3. Complex formation removes free Ag+, so more AgCl dissolves.', 'Write [Ag+] in terms of s from Kf, then insert into Ksp. Solve for s and back-substitute.', 'Complex formation lowers free [Ag+], so Ksp needs a larger [Cl−].') },
      { title: 'NO2 / N2O4 dissociation', teach: 'For 2NO2 ⇌ N2O4 let x be the partial pressure of NO2 that reacts. Then pNO2 = 1.00 − x, pN2O4 = x/2. Solve Kp for x, then total pressure = pNO2 + pN2O4 and percentage dissociation = x/1.00 × 100.',
        example: 'Method scaffold: Kp = (x/2)/(1−x)^2. Solve quadratic. Total pressure = 1 − x + x/2. Percentage dissociation = (x/1)×100.',
        question: wq('At 298 K, Kp = 6.90 for 2NO2(g) ⇌ N2O4(g). Pure NO2 is introduced at 1.00 atm. Calculate the equilibrium total pressure and the percentage of NO2 that has dissociated.', ['Kp = (x/2)/(1−x)^2', 'x = 0.279 atm', 'Ptotal = 0.861 atm', '27.9% dissociated'], 'Let x be the partial pressure of NO2 that reacts, so pNO2 = 1.00 − x and pN2O4 = x/2. Then Kp = (x/2)/(1.00 − x)^2 = 6.90, which expands to 13.8x^2 − 28.6x + 6.90 = 0; the root below 1 is x = 0.279 atm. Total pressure is Ptotal = (1.00 − x) + x/2 = 0.861 atm, and the percentage dissociated is x/1.00 × 100 = 27.9% dissociated.', 'Write Kp in terms of x. Solve the quadratic and keep x < 1. Use Ptotal = pNO2 + pN2O4.', 'Each mole of N2O4 formed uses 2 mol NO2, so pN2O4 = x/2.') }
    ],
    recap: ['Pure solids and liquids are omitted from K.', 'Coupled equilibria are solved by combining Ksp, Kf and acid constants.', 'For dimerisation track extent per mole of reactant carefully.']
  }));

  list.push(L({
    id: 'icho-prep-eq-3', area: 'eq', idx: 6, title: 'IChO prep: buffers and polyprotic acids',
    summary: 'Apply Henderson–Hasselbalch, buffer capacity and amphiprotic pH reasoning with proton balance.',
    glossary: [{ term: 'Buffer', definition: 'A solution containing similar amounts of a weak acid and its conjugate base that resists pH change on adding small acid or base.' }],
    keywords: ['buffer', 'Henderson-Hasselbalch', 'polyprotic'],
    steps: [
      { title: 'Acid buffer pH', teach: 'For a weak acid HA and its conjugate base A−, use pH = pKa + log([A−]/[HA]). pKa = −log Ka. Estimate concentrations as formal amounts divided by total volume.',
        example: 'Method scaffold: pKa = −log(Ka); ratio = [A−]/[HA]; pH = pKa + log(ratio).',
        question: wq('A buffer contains 0.150 mol dm−3 HA (Ka = 1.8 × 10−5) and 0.100 mol dm−3 NaA. Calculate the pH and explain why the buffer resists adding small amounts of acid.', ['pKa = 4.74', 'ratio [A−]/[HA] = 0.667', 'pH = 4.57'], 'pKa = −log(1.8 × 10−5) = 4.74. The ratio [A−]/[HA] = 0.100/0.150 = 0.667, so pH = 4.74 + log(0.667) = 4.74 − 0.176 = 4.57. Added H+ is consumed by A− to form HA, so the ratio and pH change only slightly while both components remain in appreciable amounts.', 'Calculate pKa then log(0.100/0.150). Substitute in pH = pKa + log([A−]/[HA]).', 'A− neutralises added acid and HA neutralises added base.') },
      { title: 'Buffer after HCl', teach: 'Adding strong acid converts A− into HA in a 1:1 mole ratio. Update the moles of both buffer components, divide by new total volume if needed (the ratio matters), then use Henderson–Hasselbalch.',
        example: 'Method scaffold: initial n(HA), n(A−); add n(HCl) to HA and subtract from A−; new ratio = n(A−)/n(HA); pH = pKa + log(ratio).',
        question: wq('10.0 cm3 of 0.100 mol dm−3 HCl is added to 100 cm3 of a buffer containing 0.150 mol dm−3 HA and 0.100 mol dm−3 NaA (pKa = 4.74). Calculate the new pH and explain the direction of the pH change.', ['HA = 0.0160 mol', 'A− = 0.00900 mol', 'ratio = 0.5625', 'pH = 4.49'], 'Initial amounts in 100 cm3 are 0.0150 mol HA and 0.0100 mol A−. Adding 10.0 cm3 × 0.100 = 0.00100 mol HCl converts 0.00100 mol A− into HA, giving HA = 0.0160 mol and A− = 0.00900 mol. The ratio is 0.00900/0.0160 = 0.5625, so pH = 4.74 + log(0.5625) = 4.74 − 0.250 = 4.49, which is lower than 4.57 because A− was partly converted to HA.', 'Find initial moles of HA and A−. Subtract 0.00100 mol from A− and add it to HA. Use the new ratio in Henderson–Hasselbalch.', 'Strong acid converts A− into HA one-for-one.') },
      { title: 'Na2HPO4 amphiprotic pH', teach: 'For an amphiprotic species HA2− with adjacent pKa values pKa2 and pKa3, pH ≈ (pKa2 + pKa3)/2, provided the two values are well separated. The dominant species is the amphiprotic ion.',
        example: 'Method scaffold: pH ≈ (pKa_left + pKa_right)/2; identify the species that can both donate and accept a proton.',
        question: wq('Phosphoric acid has pKa1 = 2.15, pKa2 = 7.20 and pKa3 = 12.35. A solution of 0.100 mol dm−3 Na2HPO4 is prepared. Calculate its approximate pH and identify the dominant phosphorus species, explaining why the approximation is reasonable.', ['pH ≈ (pKa2 + pKa3)/2', 'pH = 9.78', 'dominant species HPO4^2−', 'pKa separation'], 'HPO4^2− is amphiprotic between H2PO4− (pKa2 = 7.20) and PO4^3− (pKa3 = 12.35), so pH ≈ (pKa2 + pKa3)/2 = (7.20 + 12.35)/2 = 9.78. The dominant species is HPO4^2−, since the pKa separation is large (about 5 units), so HPO4^2− neither donates nor accepts protons strongly. Small amounts of H2PO4− and PO4^3− are present.', 'Average pKa2 and pKa3. Identify HPO4^2− as the species between those two equilibria.', 'At pH about 9.78, HPO4^2− is the amphiprotic form.') }
    ],
    recap: ['Buffer pH = pKa + log([base]/[acid]).', 'Strong acid converts conjugate base into weak acid 1:1.', 'Amphiprotic pH is about the average of neighbouring pKas.']
  }));

  list.push(L({
    id: 'icho-prep-eq-4', area: 'eq', idx: 7, title: 'IChO prep: solubility products and precipitation',
    summary: 'Calculate solubility, common-ion effects, precipitation pH and mass of precipitate with Ksp reasoning.',
    glossary: [{ term: 'Solubility product', definition: 'The equilibrium constant for dissolving a sparingly soluble salt, with each ion concentration raised to its formula coefficient.' }],
    keywords: ['solubility product', 'common ion', 'precipitation'],
    steps: [
      { title: 'BaSO4 solubility', teach: 'For BaSO4(s) ⇌ Ba2+ + SO4^2−, Ksp = s^2 in pure water. In a solution containing a common ion, the common-ion concentration is effectively its initial value; solve for the other ion.',
        example: 'Method scaffold: pure water s = √Ksp; with common ion [SO4^2−] = c, [Ba2+] = Ksp/c.',
        question: wq('Ksp(BaSO4) = 1.1 × 10−10. Calculate the molar solubility in pure water and in 0.010 mol dm−3 Na2SO4, explaining the common-ion effect.', ['pure water s = 1.05 × 10−5 mol dm−3', 'with sulfate [Ba2+] = Ksp/0.010', 's = 1.1 × 10−8 mol dm−3', 'common-ion effect'], 'In pure water, let s be the solubility: Ksp = s^2 = 1.1 × 10−10, so s = 1.05 × 10−5 mol dm−3. In 0.010 mol dm−3 Na2SO4, the sulfate concentration is effectively 0.010 mol dm−3, so [Ba2+] = Ksp/0.010 = 1.1 × 10−8 mol dm−3 and s = 1.1 × 10−8 mol dm−3. This common-ion effect lowers solubility because added SO4^2− shifts BaSO4(s) ⇌ Ba2+ + SO4^2− to the left.', 'Take square root of Ksp for water. For sulfate solution divide Ksp by 0.010.', 'Ksp = [Ba2+][SO4^2−] with 1:1 stoichiometry.') },
      { title: 'Mg(OH)2 precipitation pH', teach: 'Ksp = [Mg2+][OH−]^2. Solve for [OH−] when Mg2+ is at the stated concentration, then convert pOH to pH at 298 K.',
        example: 'Method scaffold: [OH−] = √(Ksp/[Mg2+]); pOH = −log[OH−]; pH = 14.00 − pOH.',
        question: wq('Ksp(Mg(OH)2) = 5.6 × 10−12. Calculate the pH at which 0.010 mol dm−3 Mg2+ begins to precipitate as Mg(OH)2, explaining the assumptions.', ['[OH−] = √(Ksp/[Mg2+])', '[OH−] = 2.37 × 10−5 mol dm−3', 'pH = 9.38'], 'At the onset of precipitation, Ksp = [Mg2+][OH−]^2, so [OH−] = √(Ksp/[Mg2+]) = √(5.6 × 10−12/0.010) = 2.37 × 10−5 mol dm−3. Thus pOH = −log(2.37 × 10−5) = 4.625, and pH = 14.00 − 4.625 = 9.38 at 298 K. This assumes Mg2+ remains at 0.010 mol dm−3 until precipitation starts and that activity coefficients are neglected.', 'Divide Ksp by 0.010 and take the square root for [OH−]. Convert pOH to pH.', 'Mg(OH)2 gives two OH− per Mg2+.') },
      { title: 'Mixing AgNO3 and NaCl', teach: 'Find moles of each ion, divide by total volume, and check Q = [Ag+][Cl−] against Ksp. If Q > Ksp, precipitation occurs until the remaining free ion concentration satisfies Ksp. Since Ag+ and Cl− are mixed in equal moles, residual [Ag+] = [Cl−] = √Ksp.',
        example: 'Method scaffold: n = cV; c_after_mix = n/Vtotal; if Q > Ksp, find residual ion from Ksp and total precipitate from initial moles minus dissolved moles.',
        question: wq('50.0 cm3 of 0.010 mol dm−3 AgNO3 is mixed with 50.0 cm3 of 0.010 mol dm−3 NaCl. Ksp(AgCl) = 1.8 × 10−10. Calculate the mass of AgCl precipitated (M = 143.4 g mol−1) and the residual [Ag+], explaining your approximation.', ['0.000500 mol Ag+ and Cl−', 'precipitate ≈ 0.000500 mol', 'mass = 0.0717 g AgCl', 'residual [Ag+] = 1.34 × 10−5 mol dm−3'], 'Initial moles are 0.0500 × 0.010 = 0.000500 mol for both Ag+ and Cl−, and after mixing the total volume is 0.100 dm3. Q = (0.00500)^2 = 2.5 × 10−5, which exceeds Ksp, so AgCl precipitates. Virtually 0.000500 mol precipitates, giving mass = 0.000500 × 143.4 = 0.0717 g AgCl. Because the ions were mixed in equal amounts, the residual concentrations are equal and satisfy [Ag+]^2 = Ksp, so residual [Ag+] = √(1.8 × 10−10) = 1.34 × 10−5 mol dm−3; subtracting this tiny dissolved amount barely changes the precipitate mass.', 'Find initial moles of each ion after dilution. Equal moles give residual [Ag+] = √Ksp. Multiply initial moles by 143.4 for mass.', 'Equal moles of Ag+ and Cl− leave equal tiny residual concentrations at equilibrium.') }
    ],
    recap: ['Ksp expressions include powers from the formula.', 'A common ion lowers solubility.', 'Compare Q with Ksp to decide whether a precipitate forms.']
  }));

  /* ================= KINETICS ================= */

  list.push(L({
    id: 'icho-prep-kin-1', area: 'kin', idx: 8, title: 'IChO prep: integrated rate laws and reaction order',
    summary: 'Decide reaction order from data and use first-order and second-order integrated rate laws.',
    glossary: [{ term: 'Half-life', definition: 'The time taken for half of a reactant to be consumed.' }],
    keywords: ['first order', 'second order', 'half-life'],
    steps: [
      { title: 'First-order decay', teach: 'For a first-order reaction, k = ln 2 / t1/2 and [A] = [A]0 e^(−kt). After n half-lives the fraction remaining is (1/2)^n. Percentage remaining = fraction × 100.',
        example: 'Method scaffold: k = 0.693/t1/2; n = t/t1/2; fraction left = (1/2)^n; % = fraction × 100.',
        question: wq('A first-order reaction has a half-life of 30.0 min. Calculate the rate constant in min−1 and the percentage of reactant left after 2.00 h, explaining why the half-life is independent of initial concentration.', ['k = ln 2 / 30.0', 'k = 0.0231 min−1', '4 half-lives', '6.25% left'], 'For a first-order reaction k = ln 2/t1/2 = 0.693/30.0 = 0.0231 min−1. In 120 min there are 120/30.0 = 4 half-lives, so the fraction left is (1/2)^4 = 1/16 = 0.0625, which is 6.25% left. The half-life is independent of initial concentration because first-order rate = k[A] means both rate and amount halve together at every half-life.', 'Use k = ln 2/t1/2 and divide total time by half-life to count 4 half-lives. Take (1/2)^4.', 'After four half-lives, divide by 16.') },
      { title: 'Second-order integrated law', teach: 'For a second-order reaction, 1/[A] = 1/[A]0 + kt. The half-life is 1/(k[A]0), so it lengthens as concentration falls.',
        example: 'Method scaffold: 1/[A] = 1/[A]0 + kt; t1/2 = 1/(k[A]0). Substitute consistent units.',
        question: wq('A second-order reaction has k = 0.0500 dm3 mol−1 s−1 and initial concentration 0.100 mol dm−3. Calculate [A] after 100 s and the half-life, explaining why the half-life increases as the reaction proceeds.', ['1/[A] = 10.0 + 5.00', '[A] = 0.0667 mol dm−3', 't1/2 = 200 s', 'half-life increases as [A] falls'], 'For second order, 1/[A] = 1/[A]0 + kt = 10.0 + 0.0500 × 100 = 15.0, so [A] = 1/15.0 = 0.0667 mol dm−3. Taking t = t1/2 gives 2/[A]0 = 1/[A]0 + k t1/2, so t1/2 = 1/(k[A]0) = 1/(0.0500 × 0.100) = 200 s. The half-life increases as [A] falls because the rate is proportional to [A]^2, so at lower concentration the reaction slows down more sharply.', 'Use 1/[A] = 1/[A]0 + kt. For half-life use t1/2 = 1/(k[A]0).', 'Second order plots 1/[A] against t as a straight line.') },
      { title: 'Determine order from data', teach: 'For equal time intervals, first order gives a constant ratio of concentrations (constant half-life); second order gives equal differences in 1/[A]. Test both and choose the model that fits all points.',
        example: 'Method scaffold: check whether [A] halves in equal times (first order) or 1/[A] increases linearly (second order); report rate constant with units.',
        question: wq('For A → products, [A] is 0.200 mol dm−3 at t = 0, 0.100 mol dm−3 at 40 s and 0.050 mol dm−3 at 80 s. Determine the order and the rate constant, explaining the evidence.', ['constant half-life', 'first order', 'k = 0.0173 s−1', 'ln 2 / 40 s'], 'The concentration halves from 0.200 to 0.100 in 40 s and again from 0.100 to 0.050 in the next 40 s, so there is a constant half-life and the reaction is first order. Therefore k = ln 2/t1/2 = 0.693/40 = 0.0173 s−1. A second-order reaction would not halve in equal time intervals because its half-life increases as concentration falls.', 'Check the ratios over equal 40 s intervals. If each is ×0.5, the order is one and k = ln2/t1/2.', 'Constant half-life is the fingerprint of first order.') }
    ],
    recap: ['First order: constant half-life and k = ln2/t1/2.', 'Second order: 1/[A] is linear in time and t1/2 = 1/(k[A]0).', 'Always identify order from data before choosing the integrated law.']
  }));

  list.push(L({
    id: 'icho-prep-kin-2', area: 'kin', idx: 9, title: 'IChO prep: Arrhenius equation and rate-determining steps',
    summary: 'Use the Arrhenius equation and derive rate laws from mechanisms with a pre-equilibrium or slow step.',
    glossary: [{ term: 'Activation energy', definition: 'The minimum extra energy reactant molecules need for an effective collision.' }],
    keywords: ['Arrhenius', 'activation energy', 'mechanism'],
    steps: [
      { title: 'Activation energy from two rates', teach: 'Use ln(k2/k1) = (Ea/R)(1/T1 − 1/T2). Convert temperatures to kelvin. Solve for Ea and attach J mol−1 or kJ mol−1.',
        example: 'Method scaffold: ln(k2/k1) = (Ea/R)(1/T1 − 1/T2). Rearrange Ea = R ln(k2/k1)/(1/T1 − 1/T2).',
        question: wq('The rate constant of a reaction doubles when the temperature rises from 300 K to 310 K. Calculate the activation energy, explaining why a small temperature rise can double the rate when Ea is large.', ['ln(k2/k1) = ln 2', '1/300 − 1/310 = 1.075 × 10−4 K−1', 'Ea = 53.6 kJ mol−1'], 'Since k2/k1 = 2, ln(k2/k1) = ln 2 = 0.693. The temperature term is 1/300 − 1/310 = 1.075 × 10−4 K−1, so Ea = R ln(k2/k1)/(1/T1 − 1/T2) = 8.314 × 0.693/(1.075 × 10−4) = 5.36 × 10^4 J mol−1 = 53.6 kJ mol−1. A large Ea makes k strongly sensitive to T because the exponential factor exp(−Ea/RT) changes quickly when RT increases slightly.', 'Take ln 2 and divide by (1/300 − 1/310), then multiply by R. Convert J to kJ.', 'The rate ratio enters as a natural logarithm.') },
      { title: 'Mechanism with fast pre-equilibrium', teach: 'When a fast equilibrium precedes a slow step, write K = [intermediate]/([reactants]) for the fast step, solve for the intermediate, and substitute into rate = k_slow[intermediate][other reactant]. Species that cancel do not appear in the overall rate law.',
        example: 'Method scaffold: fast 2NO ⇌ N2O2 has K = [N2O2]/[NO]^2; slow rate = k[N2O2][O2]; substitute [N2O2] = K[NO]^2.',
        question: wq('The reaction 2NO + O2 → 2NO2 proceeds by fast 2NO ⇌ N2O2 (equilibrium constant K) followed by slow N2O2 + O2 → 2NO2 (rate constant k). Derive the rate law, state the overall order, and explain why doubling [NO] has a different effect from doubling [O2].', ['[N2O2] = K[NO]^2', 'rate = kK[NO]^2[O2]', 'third order overall', 'second order in NO'], 'From the fast equilibrium, K = [N2O2]/[NO]^2, so [N2O2] = K[NO]^2. The slow step gives rate = k[N2O2][O2] = kK[NO]^2[O2]. Thus the reaction is third order overall, second order in NO and first order in O2. Doubling [NO] raises the rate by a factor of 4 because NO enters squared through the pre-equilibrium, while doubling [O2] only doubles the rate.', 'Solve the pre-equilibrium for [N2O2], substitute into the slow rate law and add the orders.', 'The slow step controls the rate, but the fast equilibrium fixes the intermediate concentration.') },
      { title: 'Two-temperature Arrhenius prediction', teach: 'First find Ea from two k/T pairs using the integrated Arrhenius equation. Then calculate k at a third temperature using k3 = k1 exp[−(Ea/R)(1/T3 − 1/T1)].',
        example: 'Method scaffold: Ea from ln(k2/k1); then ln(k3/k1) = −(Ea/R)(1/T3 − 1/T1).',
        question: wq('A reaction has k = 2.00 × 10−3 s−1 at 298 K and k = 5.80 × 10−3 s−1 at 308 K. Calculate the activation energy and predict k at 318 K, explaining any assumption you make.', ['ln(k2/k1) = 1.065', 'Ea = 81.2 kJ mol−1', 'k318 = 1.56 × 10−2 s−1', 'constant Ea assumption'], 'ln(k2/k1) = ln(5.80 × 10−3/2.00 × 10−3) = 1.065, and 1/298 − 1/308 = 1.090 × 10−4 K−1, so Ea = 8.314 × 1.065/(1.090 × 10−4) = 8.12 × 10^4 J mol−1 = 81.2 kJ mol−1. Then ln(k318/k298) = −(Ea/R)(1/318 − 1/298) = 2.06, so k318 = 2.00 × 10−3 × e^2.06 = 1.56 × 10−2 s−1. This assumes the activation energy stays constant over 298–318 K and that the pre-exponential factor is unchanged.', 'Use the two k values to find Ea with ln(k2/k1). Then apply the same equation between 298 K and 318 K for k318.', 'Use kelvin temperatures throughout.') }
    ],
    recap: ['Arrhenius: ln(k2/k1) = (Ea/R)(1/T1 − 1/T2).', 'A fast pre-equilibrium is substituted into the slow-step rate law.', 'Activation energy is usually assumed constant over a small temperature range.']
  }));

  list.push(L({
    id: 'icho-prep-kin-3', area: 'kin', idx: 10, title: 'IChO prep: steady-state, enzyme kinetics and Michaelis–Menten',
    summary: 'Apply the steady-state approximation and derive and use Michaelis–Menten enzyme kinetics.',
    glossary: [{ term: 'Steady-state approximation', definition: 'Assuming the concentration of a reactive intermediate stays almost constant because it is formed as fast as it is consumed.' }],
    keywords: ['steady state', 'enzyme', 'Michaelis-Menten'],
    steps: [
      { title: 'Michaelis–Menten values', teach: 'For v = Vmax[S]/(Km + [S]), substitute [S] and constants. At [S] = Km, v = Vmax/2. Vmax is reached at saturating substrate.',
        example: 'Method scaffold: v = Vmax[S]/(Km + [S]). If [S] >> Km, v approaches Vmax; if [S] = Km, v = Vmax/2.',
        question: wq('An enzyme has Vmax = 2.00 µmol min−1 and Km = 0.500 mmol dm−3. Calculate the rate at [S] = 0.250 mmol dm−3 and at [S] = 2.00 mmol dm−3, explaining what Km represents.', ['v at 0.250 mM = 0.667 µmol min−1', 'v at 2.00 mM = 1.60 µmol min−1', 'Km = [S] at Vmax/2', 'saturation'], 'At [S] = 0.250 mmol dm−3, v = Vmax[S]/(Km + [S]) = 2.00 × 0.250/(0.500 + 0.250) = 0.667 µmol min−1. At [S] = 2.00 mmol dm−3, v = 2.00 × 2.00/(0.500 + 2.00) = 1.60 µmol min−1. Km is the substrate concentration at which v = Vmax/2; at 2.00 mmol dm−3 the enzyme is closer to saturation because [S] is four times Km.', 'Substitute each [S] into Vmax[S]/(Km + [S]). Note v = Vmax/2 when [S] = Km.', 'Keep units consistent: both concentrations must use the same unit.') },
      { title: 'Steady-state intermediate', teach: 'Write rate equations for the intermediate, set d[I]/dt ≈ 0, solve for [I], and substitute into the product formation rate. This works when the intermediate is reactive and short-lived.',
        example: 'Method scaffold: A → I with k1, I → P with k2. d[I]/dt = k1[A] − k2[I] = 0, so [I] = k1[A]/k2 and rate = k1[A].',
        question: wq('For consecutive first-order steps A → I (rate constant k1) and I → P (rate constant k2), use the steady-state approximation to derive the rate of formation of P and the concentration of I. Explain when the approximation is valid.', ['d[I]/dt = k1[A] − k2[I]', '[I] = k1[A]/k2', 'rate = k1[A]', 'valid when k2 >> k1 or [I] small'], 'The intermediate changes by d[I]/dt = k1[A] − k2[I]. At steady state d[I]/dt ≈ 0, so k1[A] = k2[I] and [I] = k1[A]/k2. The rate of formation of P is rate = k2[I] = k1[A], showing that the first step is rate-limiting. The approximation is valid when the intermediate is short-lived and its concentration stays small, for example when k2 >> k1.', 'Set the net rate for I to zero, rearrange for [I], then put it into rate = k2[I].', 'Steady state means formation rate of I equals its consumption rate.') },
      { title: 'Derive Michaelis–Menten', teach: 'Use E + S ⇌ ES with k1 and k−1, then ES → E + P with k2. Apply steady state to [ES], use [E]total = [E] + [ES], and define Vmax = k2[E]total and Km = (k−1 + k2)/k1.',
        example: 'Method scaffold: d[ES]/dt = k1[E][S] − (k−1 + k2)[ES] = 0; replace [E] = [E]total − [ES]; solve for [ES]; rate = k2[ES].',
        question: wq('An enzyme follows E + S ⇌ ES (k1 forward, k−1 reverse), ES → E + P (k2). Derive the Michaelis–Menten equation, then calculate Vmax and v at [S] = 4.00 × 10−3 mol dm−3 when k2 = 100 s−1, Km = 2.00 × 10−3 mol dm−3 and [E]total = 1.00 × 10−6 mol dm−3.', ['[ES] = [E]total[S]/(Km + [S])', 'v = Vmax[S]/(Km + [S])', 'Vmax = 1.00 × 10−4 mol dm−3 s−1', 'v = 6.67 × 10−5 mol dm−3 s−1'], 'Steady state for ES gives k1[E][S] = (k−1 + k2)[ES], and with [E] = [E]total − [ES] this rearranges to [ES] = [E]total[S]/(Km + [S]) where Km = (k−1 + k2)/k1. Multiplying by k2 gives v = Vmax[S]/(Km + [S]) with Vmax = k2[E]total. Here Vmax = 100 × 1.00 × 10−6 = 1.00 × 10−4 mol dm−3 s−1. At [S] = 4.00 × 10−3, v = 1.00 × 10−4 × 4.00 × 10−3/(2.00 × 10−3 + 4.00 × 10−3) = 6.67 × 10−5 mol dm−3 s−1.', 'Set d[ES]/dt to zero, substitute [E] = Etotal − [ES], then define Vmax and Km. Use the resulting equation for the numbers.', 'Vmax has units of rate because k2 has units s−1.') }
    ],
    recap: ['Michaelis–Menten: v = Vmax[S]/(Km + [S]).', 'Km is the substrate concentration at half maximum rate.', 'Steady state sets d[intermediate]/dt ≈ 0.']
  }));

  list.push(L({
    id: 'icho-prep-kin-4', area: 'kin', idx: 11, title: 'IChO prep: clock reactions, catalysis and autocatalysis',
    summary: 'Analyse iodine-clock rate data, compare catalysts, and integrate an autocatalytic rate law.',
    glossary: [{ term: 'Autocatalysis', definition: 'A reaction in which a product speeds up the reaction, giving an initial slow phase followed by a fast phase.' }],
    keywords: ['clock reaction', 'catalyst', 'autocatalysis'],
    steps: [
      { title: 'Iodine clock initial rate', teach: 'For rate = k[S2O8^2−][I−], multiply concentrations to get the initial rate. The time to consume a fixed fraction is estimated from rate = Δc/Δt when the change is small; as reactants are used the rate falls, so the real time is longer than the initial-rate estimate.',
        example: 'Method scaffold: rate0 = k[A]0[B]0; Δt ≈ Δ[A]/rate0 for small Δ[A]; state that the rate decreases as concentrations fall.',
        question: wq('For S2O8^2− + 2I− → 2SO4^2− + I2, rate = k[S2O8^2−][I−] with k = 0.0120 dm3 mol−1 s−1. Initially [S2O8^2−] = 0.100 mol dm−3 and [I−] = 0.200 mol dm−3. Calculate the initial rate and estimate the time for 10.0% of S2O8^2− to react, explaining why the actual time is longer than the estimate.', ['rate0 = 2.40 × 10−4 mol dm−3 s−1', 'Δ[S2O8^2−] = 0.0100 mol dm−3', 'estimate 41.7 s', 'rate falls as reactants used'], 'The initial rate is rate0 = k[S2O8^2−][I−] = 0.0120 × 0.100 × 0.200 = 2.40 × 10−4 mol dm−3 s−1. A 10.0% change in S2O8^2− is 0.0100 mol dm−3, so dividing by the initial rate gives an estimate of 0.0100/(2.40 × 10−4) = 41.7 s. The actual time is longer because both S2O8^2− and I− are consumed, so the rate falls below its initial value during the reaction.', 'Multiply k × 0.100 × 0.200. Divide 0.0100 by the initial rate. Remember rate drops as reactants are used.', 'The rate law is first order in each reactant, so rate ∝ [S2O8^2−][I−].') },
      { title: 'Catalyst comparison', teach: 'A catalyst provides an alternative pathway with lower activation energy without changing ΔH or equilibrium position. Enzymes add specificity and mild conditions; inorganic catalysts often tolerate higher temperatures and pressures.',
        example: 'Method scaffold: compare Ea, selectivity, optimal temperature/pH and catalyst separation. Lower Ea increases k because k = A exp(−Ea/RT).',
        question: wq('Compare an enzyme catalyst with a heterogeneous metal catalyst for the same industrial reaction. Explain how each affects activation energy, selectivity and reaction conditions, and why a catalyst cannot change the equilibrium yield.', ['lowers activation energy', 'does not change ΔH or K', 'enzyme selectivity and mild conditions', 'metal catalyst high temperature/pressure'], 'Both catalysts lower activation energy by providing an alternative pathway, so k increases because k = A exp(−Ea/RT), but neither changes ΔH or the equilibrium constant K, so the equilibrium yield is unchanged. An enzyme is highly selective and works under mild temperature and pH conditions, whereas a heterogeneous metal catalyst is usually more robust at high temperature and pressure but less selective. A catalyst speeds both forward and reverse reactions equally, which is why it cannot shift the equilibrium position.', 'Explain lower Ea and unchanged ΔH/K first, then contrast enzyme specificity/mild conditions with metal catalyst robustness.', 'A catalyst changes the pathway, not the energy difference between reactants and products.') },
      { title: 'Autocatalytic integration', teach: 'For A → B with rate = k[A][B] and A + B constant = A0 + B0, write [B] = A0 + B0 − [A]. The integrated form is ln([B]/[A]) = ln([B]0/[A]0) + k(A0 + B0)t. Use it to find the time to a specified conversion.',
        example: 'Method scaffold: ln(B/A) = ln(B0/A0) + k(A0+B0)t. Find [A] and [B] at the target, then solve for t.',
        question: wq('An autocatalytic reaction A → B has rate = k[A][B] with k = 0.500 dm3 mol−1 s−1. Initially [A]0 = 0.100 mol dm−3 and [B]0 = 0.00100 mol dm−3. Calculate the time for 50.0% of A to react, explaining why the rate is slow at first and then speeds up.', ['[A] = 0.0500 mol dm−3', '[B] = 0.0510 mol dm−3', 'ln(B/A) = ln(B0/A0) + k(A0+B0)t', 't = 91.6 s'], 'When 50.0% of A has reacted, [A] = 0.0500 mol dm−3 and [B] = 0.0510 mol dm−3 because A + B = 0.101 mol dm−3 is conserved. The integrated autocatalytic form is ln([B]/[A]) = ln([B]0/[A]0) + k(A0+B0)t, so ln(0.0510/0.0500) = ln(0.00100/0.100) + 0.500 × 0.101 × t. This gives 0.0198 = −4.605 + 0.0505t, hence t = 91.6 s. The rate is slow at first because [B] is tiny, then speeds up as product B accumulates.', 'Use A + B constant to get [A] and [B] at 50% conversion. Insert into the integrated autocatalytic equation and solve for t.', 'The product B is also a reactant in the rate law, so rate starts small and rises.') }
    ],
    recap: ['Rate = k[reactant]^orders; clock timing depends on the slowest step.', 'Catalysts lower Ea but do not change ΔH or K.', 'Autocatalysis gives a slow start followed by acceleration.']
  }));

  /* ================= THERMODYNAMICS ================= */

  list.push(L({
    id: 'icho-prep-thermo-1', area: 'thermo', idx: 12, title: 'IChO prep: Hess cycles, Born–Haber and bond enthalpies',
    summary: 'Construct Hess cycles, Born–Haber cycles and bond-enthalpy estimates, and explain discrepancies.',
    glossary: [{ term: 'Hess’s law', definition: 'The total enthalpy change of a reaction is independent of the route taken.' }],
    keywords: ['Hess', 'Born-Haber', 'bond enthalpy'],
    steps: [
      { title: 'Methane enthalpy of formation', teach: 'Write the combustion equation and use ΔHc = ΣΔHf(products) − ΣΔHf(reactants). Remember ΔHf of an element in its standard state is zero and H2O is liquid unless stated otherwise.',
        example: 'Method scaffold: ΔHc = ΔHf(CO2) + 2ΔHf(H2O) − ΔHf(CH4). Rearrange for ΔHf(CH4).',
        question: wq('The enthalpy of combustion of methane is −890 kJ mol−1: CH4(g) + 2O2(g) → CO2(g) + 2H2O(l). Given ΔHf(CO2) = −393.5 and ΔHf(H2O(l)) = −285.8 kJ mol−1, calculate ΔHf(CH4), explaining the sign.', ['ΔHc = ΔHf(CO2) + 2ΔHf(H2O) − ΔHf(CH4)', 'products = −965.1 kJ mol−1', 'ΔHf(CH4) = −75.1 kJ mol−1'], 'By Hess’s law, ΔHc = ΔHf(CO2) + 2ΔHf(H2O) − ΔHf(CH4). The products sum to −393.5 + 2(−285.8) = −965.1 kJ mol−1. Substituting −890 = −965.1 − ΔHf(CH4) gives ΔHf(CH4) = −75.1 kJ mol−1. The negative sign means methane is more stable than its elements by 75.1 kJ mol−1.', 'Write the products sum, then rearrange −890 = −965.1 − ΔHf(CH4).', 'Elements have ΔHf = 0, so O2 contributes zero.') },
      { title: 'Born–Haber lattice enthalpy', teach: 'For NaCl, ΔHf = atomisation Na + ionisation Na + ½ bond enthalpy Cl2 + electron affinity Cl + lattice enthalpy (formation). Electron affinity is negative; lattice enthalpy is negative for formation.',
        example: 'Method scaffold: ΔHf = ΔHsub + IE + ½D + EA + ΔHlatt. Rearrange for ΔHlatt and check sign.',
        question: wq('For NaCl: ΔHf = −411 kJ mol−1, ΔHsub(Na) = +108, IE(Na) = +496, ½D(Cl2) = +122, EA(Cl) = −349 kJ mol−1. Calculate the lattice enthalpy of formation and explain why it is strongly exothermic.', ['sum of atom/ion steps = +377 kJ mol−1', 'ΔHlatt = −788 kJ mol−1', 'ΔHf = ΔHsub + IE + ½D + EA + ΔHlatt'], 'The sum before lattice formation is ΔHsub + IE + ½D + EA = 108 + 496 + 122 − 349 = +377 kJ mol−1. Since ΔHf = ΔHsub + IE + ½D + EA + ΔHlatt, −411 = 377 + ΔHlatt, so ΔHlatt = −788 kJ mol−1. It is strongly exothermic because oppositely charged Na+ and Cl− ions attract strongly and pack closely in the lattice, releasing far more energy than the endothermic steps cost.', 'Add all four steps to get +377. Subtract from −411 to find lattice enthalpy.', 'Electron affinity is negative because energy is released when an electron is added.') },
      { title: 'Mean bond enthalpies vs actual', teach: 'Bond enthalpy estimate: break bonds in reactants (positive) and form bonds in products (negative). Mean bond enthalpies are averages over many compounds, so the estimate differs from the actual enthalpy change when bonds are in different environments.',
        example: 'Method scaffold: ΔH ≈ Σ bonds broken − Σ bonds formed. Multiply each bond enthalpy by number of bonds.',
        question: wq('Estimate ΔH for CH4(g) + 2O2(g) → CO2(g) + 2H2O(g) using mean bond enthalpies C–H 413, O=O 498, C=O 805 and O–H 464 kJ mol−1. Compare with −802 kJ mol−1 and explain the difference.', ['bonds broken = 2648 kJ mol−1', 'bonds formed = 3466 kJ mol−1', 'estimate = −818 kJ mol−1', 'mean bond values are averages'], 'Bonds broken cost 4 × 413 + 2 × 498 = 2648 kJ mol−1, and bonds formed release 2 × 805 + 4 × 464 = 3466 kJ mol−1. Therefore ΔH ≈ 2648 − 3466 = −818 kJ mol−1, close to but 16 kJ mol−1 more exothermic than the actual −802 kJ mol−1. The difference arises because mean bond values are averages over many compounds, whereas bonds in CH4, O2, CO2 and H2O have different exact strengths.', 'Count bonds broken: four C–H and two O=O. Count bonds formed: two C=O and four O–H. Subtract formed from broken sum.', 'Bond breaking is endothermic and bond forming is exothermic.') }
    ],
    recap: ['Hess cycles use formation enthalpies with products minus reactants.', 'Born–Haber sums atomisation, ionisation, bond breaking, electron affinity and lattice formation.', 'Bond-enthalpy estimates use average bond values and are approximate.']
  }));

  list.push(L({
    id: 'icho-prep-thermo-2', area: 'thermo', idx: 13, title: 'IChO prep: entropy, Gibbs energy and spontaneity',
    summary: 'Calculate entropy and Gibbs energy changes, find crossover temperatures and interpret spontaneity.',
    glossary: [{ term: 'Gibbs energy', definition: 'G = H − TS; a process is spontaneous at constant T and p when ΔG is negative.' }],
    keywords: ['entropy', 'Gibbs', 'spontaneity'],
    steps: [
      { title: 'Ammonia synthesis ΔG', teach: 'Calculate ΔS° = ΣS°(products) − ΣS°(reactants) with stoichiometric coefficients, in J K−1 mol−1. Convert to kJ K−1 mol−1 before using ΔG° = ΔH° − TΔS°.',
        example: 'Method scaffold: ΔS = ΣnS(products) − ΣnS(reactants); ΔG = ΔH − TΔS with ΔS in kJ K−1 mol−1.',
        question: wq('For N2(g) + 3H2(g) → 2NH3(g), ΔH° = −92.4 kJ mol−1. S° values: N2 191.6, H2 130.7, NH3 192.5 J K−1 mol−1. Calculate ΔS° and ΔG° at 298 K, explaining the sign of ΔS°.', ['ΔS° = −198.7 J K−1 mol−1', 'TΔS = −59.2 kJ mol−1', 'ΔG° = −33.2 kJ mol−1', 'fewer gas molecules so entropy falls'], 'ΔS° = 2(192.5) − [191.6 + 3(130.7)] = 385.0 − 583.7 = −198.7 J K−1 mol−1. Then TΔS = 298 × (−0.1987) = −59.2 kJ mol−1, and ΔG° = ΔH° − TΔS = −92.4 − (−59.2) = −33.2 kJ mol−1. The entropy change is negative because four moles of gas become two moles of gas, reducing disorder.', 'Calculate products minus reactants for entropy. Convert J to kJ, multiply by 298, then use ΔG = ΔH − TΔS.', 'Entropy falls when the number of gas molecules decreases.') },
      { title: 'CaCO3 decomposition temperature', teach: 'At the crossover temperature ΔG = 0, so T = ΔH/ΔS. Use ΔH in J mol−1 or convert ΔS to kJ K−1 mol−1. Above this T, ΔG becomes negative because the positive TΔS term outweighs ΔH.',
        example: 'Method scaffold: T = ΔH/ΔS; convert ΔH to J if ΔS is in J K−1 mol−1; state spontaneous above/below.',
        question: wq('For CaCO3(s) → CaO(s) + CO2(g), ΔH° = +178 kJ mol−1 and ΔS° = +160.5 J K−1 mol−1. Calculate the temperature at which ΔG° = 0 and explain when the decomposition is spontaneous.', ['T = ΔH/ΔS', 'T = 1109 K', 'spontaneous above 1109 K', 'endothermic but entropy increases'], 'At equilibrium ΔG° = 0, so T = ΔH/ΔS = 178000/160.5 = 1109 K. The decomposition is spontaneous above 1109 K because ΔG° = ΔH° − TΔS° becomes negative when the positive entropy term TΔS outweighs the endothermic +178 kJ mol−1. It is not spontaneous below 1109 K, even though entropy increases, because the enthalpy cost dominates at lower temperature.', 'Divide 178000 J by 160.5 J K−1. Decide sign of ΔG above and below that T.', 'The reaction is endothermic, so heat helps it become spontaneous.') },
      { title: 'ΔG at 500 K and crossover', teach: 'Use ΔG = ΔH − TΔS with consistent energy units. If ΔG is zero, the system is at equilibrium for those standard conditions; the crossover T is ΔH/ΔS, and sign of ΔS tells which side of T is spontaneous.',
        example: 'Method scaffold: substitute T and ΔS in kJ; if ΔG=0 find T=ΔH/ΔS; check sign on either side.',
        question: wq('A reaction has ΔH° = −50.0 kJ mol−1 and ΔS° = −100 J K−1 mol−1, both approximately constant. Calculate ΔG° at 500 K, state whether it is spontaneous, and find the crossover temperature.', ['ΔG = ΔH − TΔS', 'TΔS = −50.0 kJ mol−1', 'ΔG° = 0 at 500 K', 'spontaneous below 500 K', 'crossover T = 500 K'], 'At 500 K, TΔS = 500 × (−0.100) = −50.0 kJ mol−1, so ΔG° = ΔH − TΔS = −50.0 − (−50.0) = 0 at 500 K. The system is at equilibrium at 500 K, and the crossover temperature is T = ΔH/ΔS = 500 K. Because ΔS is negative, ΔG° is negative (spontaneous) below 500 K and positive (non-spontaneous) above 500 K.', 'Convert ΔS to −0.100 kJ K−1. Multiply by 500 K and subtract from ΔH.', 'A negative ΔS makes TΔS negative, so heating makes ΔG less favourable.') }
    ],
    recap: ['ΔS uses standard entropies with products minus reactants.', 'ΔG = ΔH − TΔS; spontaneous when ΔG < 0.', 'Crossover temperature T = ΔH/ΔS when ΔG = 0.']
  }));

  list.push(L({
    id: 'icho-prep-thermo-3', area: 'thermo', idx: 14, title: 'IChO prep: electrochemical thermodynamics and fuel cells',
    summary: 'Link ΔG°, cell potential, equilibrium constant and temperature, including fuel-cell efficiency.',
    glossary: [{ term: 'Standard cell potential', definition: 'The emf of a cell under standard conditions; related to standard Gibbs energy by ΔG° = −nFE°.' }],
    keywords: ['electrochemical thermodynamics', 'fuel cell', 'equilibrium constant'],
    steps: [
      { title: 'E° to ΔG° and K', teach: 'Use ΔG° = −nFE° with F = 96485 C mol−1 and n = moles of electrons transferred. Then ΔG° = −RT ln K, so ln K = nFE°/(RT). Positive E° gives negative ΔG° and K > 1.',
        example: 'Method scaffold: ΔG° = −nFE°; ln K = nFE°/(RT); K = e^(nFE°/RT).',
        question: wq('A cell has E° = 1.10 V and transfers n = 2 mol electrons per mole of reaction. Calculate ΔG° and the equilibrium constant at 298 K, explaining what K tells you about the position of equilibrium.', ['ΔG° = −nFE°', 'ΔG° = −212 kJ mol−1', 'ln K = 85.7', 'K ≈ 1.7 × 10^37'], 'ΔG° = −nFE° = −2 × 96485 × 1.10 = −2.123 × 10^5 J mol−1 = −212 kJ mol−1. Then ln K = nFE°/(RT) = 2 × 96485 × 1.10/(8.314 × 298) = 85.7, so K = e^85.7 ≈ 1.7 × 10^37. A very large K means the reaction is strongly product-favoured at equilibrium under standard conditions.', 'Use −2 × 96485 × 1.10 for ΔG. Use ln K = 2 × 96485 × 1.10/(8.314 × 298).', 'F = 96485 C mol−1 and T must be in kelvin.') },
      { title: 'E° at two temperatures', teach: 'Calculate ΔG° = ΔH° − TΔS° at each T, then E° = −ΔG°/(nF). Assume ΔH° and ΔS° are constant over the small temperature range.',
        example: 'Method scaffold: ΔG(T) = ΔH − TΔS; E = −ΔG/(nF). Watch units: ΔS in kJ K−1 for kJ.',
        question: wq('For a cell reaction, ΔH° = −200 kJ mol−1 and ΔS° = −50.0 J K−1 mol−1, with n = 2. Calculate E° at 298 K and at 350 K, explaining why E° changes with temperature.', ['ΔG(298) = −185.1 kJ mol−1', 'E°(298) = 0.959 V', 'ΔG(350) = −182.5 kJ mol−1', 'E°(350) = 0.946 V'], 'At 298 K, ΔG° = −200 − 298 × (−0.0500) = −185.1 kJ mol−1, so E° = −ΔG°/(nF) = 185100/(2 × 96485) = 0.959 V. At 350 K, ΔG° = −200 − 350 × (−0.0500) = −182.5 kJ mol−1, giving E°(350) = 182500/(2 × 96485) = 0.946 V. E° changes with temperature because the −TΔS° term becomes less positive as T falls/rises; here ΔS is negative, so raising T makes ΔG less negative and E° smaller.', 'Calculate ΔG at each temperature with ΔS = −0.0500 kJ K−1 mol−1. Divide −ΔG by 2F.', 'E° falls when T rises if ΔS° is negative.') },
      { title: 'Glucose fuel cell potential', teach: 'For glucose oxidation with n = 24 electrons, use E° = −ΔG°/(nF) = ΔHcomb/(nF) if entropy contribution is neglected. The theoretical voltage is an upper limit; real fuel cells have lower voltage because of activation overpotential, ohmic losses and incomplete combustion/competing reactions.',
        example: 'Method scaffold: E°theory = −ΔG°/(nF); use ΔG° ≈ ΔH° if TS term small; then list irreversible losses.',
        question: wq('Glucose combustion has ΔH° = −2808 kJ mol−1. A glucose fuel cell transfers n = 24 mol electrons per mole of glucose. Calculate the theoretical cell potential and explain why a real fuel cell delivers a lower voltage.', ['E° = −ΔG°/(nF)', 'E° ≈ 1.21 V', 'real voltage lower', 'overpotential and internal resistance'], 'Using ΔG° ≈ ΔH° = −2808 kJ mol−1, E° = −ΔG°/(nF) = 2,808,000/(24 × 96485) = 1.21 V. A real fuel cell delivers a lower voltage because some energy is lost as heat due to activation overpotential at the electrodes, internal resistance (ohmic loss), and slow or incomplete oxidation; the reversible thermodynamic potential is an upper limit.', 'Convert 2808 kJ to J, divide by 24 × 96485. Explain overpotential and resistance losses.', 'The cell voltage is ΔG per electron transferred, with n = 24.') }
    ],
    recap: ['ΔG° = −nFE° and ln K = nFE°/(RT).', 'E° depends on temperature through ΔG = ΔH − TΔS.', 'Real cells deliver less than the reversible voltage because of losses.']
  }));

  list.push(L({
    id: 'icho-prep-thermo-4', area: 'thermo', idx: 15, title: 'IChO prep: calorimetry, phase changes and adiabatic mixing',
    summary: 'Combine specific heat capacity, latent heat, adiabatic mixing and calorimeter heat capacity in multi-step thermal calculations.',
    glossary: [{ term: 'Specific heat capacity', definition: 'The energy needed to raise the temperature of 1 g of a substance by 1 K.' }],
    keywords: ['calorimetry', 'phase change', 'adiabatic'],
    steps: [
      { title: 'Ice to steam energy', teach: 'Break the heating into stages: solid warming, melting at 0°C, liquid warming, boiling at 100°C, gas warming. Use q = mcΔT for temperature changes and q = mΔH for phase changes at constant temperature.',
        example: 'Method scaffold: Q = m c_ice ΔT + m ΔHfus + m c_water ΔT + m ΔHvap + m c_steam ΔT. Add all stages.',
        question: wq('Calculate the total heat needed to convert 50.0 g of ice at −10.0°C to steam at 110.0°C. Use c(ice) = 2.10, c(water) = 4.18, c(steam) = 2.00 J g−1 K−1, ΔHfus = 334 J g−1 and ΔHvap = 2260 J g−1. Explain which stage needs the most energy.', ['ice warming = 1050 J', 'melting = 16700 J', 'water warming = 20900 J', 'boiling = 113000 J', 'total = 152650 J'], 'The stages are: ice warming 50.0 × 2.10 × 10.0 = 1050 J; melting 50.0 × 334 = 16700 J; water warming 50.0 × 4.18 × 100 = 20900 J; boiling 50.0 × 2260 = 113000 J; steam warming 50.0 × 2.00 × 10.0 = 1000 J. Adding gives total = 1050 + 16700 + 20900 + 113000 + 1000 = 152650 J (about 153 kJ). Boiling needs the most energy because the enthalpy of vaporisation is much larger than sensible heating terms.', 'Compute each of the five stages separately and add. Boiling is m × 2260.', 'No temperature change occurs during melting or boiling.') },
      { title: 'Adiabatic mixing', teach: 'In an insulated container, heat lost by hot water equals heat gained by cold water: m1c(T1 − Tf) = m2c(T2 − Tf). Cancel c and solve for Tf = (m1T1 + m2T2)/(m1+m2).',
        example: 'Method scaffold: m_hot(T_hot − Tf) = m_cold(Tf − T_cold); solve for Tf.',
        question: wq('100 g of water at 80.0°C is mixed with 200 g of water at 20.0°C in an insulated container. Calculate the final temperature and explain why the answer is closer to 20°C than to 80°C.', ['heat lost = heat gained', 'Tf = (m1T1 + m2T2)/(m1+m2)', 'Tf = 40.0°C'], 'Heat lost by hot water equals heat gained by cold water, so 100 × c × (80.0 − Tf) = 200 × c × (Tf − 20.0). Cancelling c gives Tf = (100 × 80.0 + 200 × 20.0)/300 = 40.0°C. The final temperature is closer to 20°C than 80°C because the 200 g of cold water has twice the heat capacity of the 100 g of hot water.', 'Use weighted average with masses: (100×80 + 200×20)/(100+200). The larger mass pulls the temperature closer to its value.', 'Equal specific heat means mass is the weighting factor.') },
      { title: 'Neutralisation enthalpy in calorimeter', teach: 'Measure temperature rise for a known amount of limiting reagent, include the heat capacity of the calorimeter if given, and divide heat by moles of water formed or limiting reagent. Exothermic reactions have negative ΔH.',
        example: 'Method scaffold: q = C_total ΔT; n(limiting) = cV; ΔH = −q/n. Use C_total = m_water c + C_calorimeter.',
        question: wq('0.0500 mol of HCl is neutralised by excess NaOH in a calorimeter containing 100 g of water. The temperature rises by 3.00 K. The total heat capacity of the water and calorimeter is 420 J K−1. Calculate ΔHneutralisation per mole of HCl and explain why the sign is negative.', ['q = 420 × 3.00 = 1260 J', 'ΔH = −q/n', 'ΔH = −25.2 kJ mol−1', 'exothermic'], 'The heat released is q = 420 × 3.00 = 1260 J. Since 0.0500 mol HCl is the limiting amount and one mole of HCl neutralises one mole of NaOH to form one mole of water, ΔH = −q/n = −1260/0.0500 = −25200 J mol−1 = −25.2 kJ mol−1. The sign is negative because the reaction is exothermic: the mixture warms up and releases heat to its surroundings.', 'Multiply total heat capacity by ΔT. Divide by 0.0500 mol and add the negative sign for exothermic.', 'q is positive heat released; ΔH per mole is negative.') }
    ],
    recap: ['Heating stages use q = mcΔT; phase changes use q = mΔH.', 'Adiabatic mixing uses heat lost = heat gained.', 'Calorimetry ΔH = −CΔT/n with exothermic negative sign.']
  }));

  /* ================= ELECTROCHEMISTRY ================= */

  list.push(L({
    id: 'icho-prep-electro-1', area: 'electro', idx: 16, title: 'IChO prep: Nernst equation and concentration cells',
    summary: 'Apply the Nernst equation to cells, concentration cells and ion concentrations.',
    glossary: [{ term: 'Nernst equation', definition: 'E = E° − (RT/nF) ln Q; at 298 K it is E = E° − (0.05916/n) log Q.' }],
    keywords: ['Nernst', 'concentration cell', 'cell potential'],
    steps: [
      { title: 'Zn/Cu cell with dilute Zn2+', teach: 'Write the overall reaction and Q = [products]/[reactants] for dissolved ions, omitting solids. At 298 K use E = E° − (0.05916/n) log Q with n = 2.',
        example: 'Method scaffold: Q = [Zn2+]/[Cu2+]; E = E° − (0.05916/n) log Q. A smaller reactant concentration raises E.',
        question: wq('For Zn(s) | Zn2+(0.010 mol dm−3) || Cu2+(1.00 mol dm−3) | Cu(s), E°cell = 1.10 V. Calculate the cell potential at 298 K and explain how changing [Zn2+] affects E.', ['Q = [Zn2+]/[Cu2+]', 'log Q = −2', 'E = 1.159 V', 'E increases when [Zn2+] falls'], 'The overall reaction is Zn + Cu2+ → Zn2+ + Cu, so Q = [Zn2+]/[Cu2+] = 0.010/1.00 = 0.010 and log Q = −2. With n = 2, E = E° − (0.05916/2) log Q = 1.10 − 0.02958 × (−2) = 1.159 V. E increases when [Zn2+] falls because a lower product concentration makes the forward reaction more favourable (Q smaller, log Q more negative).', 'Write Q = [Zn2+]/[Cu2+] = 0.010. Use 0.05916/2 and subtract.', 'n = 2 because two electrons transfer in Zn + Cu2+.') },
      { title: 'Concentration cell', teach: 'A concentration cell has the same electrode in both half-cells, so E° = 0. Oxidation occurs at the dilute half-cell (lower [Cu2+]) and reduction at the concentrated half-cell. Q = [dilute]/[concentrated].',
        example: 'Method scaffold: E = 0 − (0.05916/n) log([dilute]/[concentrated]); if ratio <1, log negative and E positive.',
        question: wq('A copper concentration cell is Cu | Cu2+(0.0010 mol dm−3) || Cu2+(1.0 mol dm−3) | Cu at 298 K. Calculate the cell potential and identify which electrode is the anode, explaining your reasoning.', ['E° = 0 V', 'Q = 0.0010', 'E = 0.0887 V', 'dilute electrode is anode'], 'Because both electrodes are Cu/Cu2+, E° = 0 V. The dilute half-cell has the lower Cu2+ concentration and is the anode (oxidation, Cu → Cu2+ + 2e−), while the concentrated half-cell is the cathode (reduction). Q = [Cu2+ dilute]/[Cu2+ concentrated] = 0.0010, so E = 0 − (0.05916/2) log(0.0010) = +0.0887 V.', 'Set E° = 0. Q = 0.0010/1.0. Use n = 2 in the Nernst equation.', 'Oxidation happens at the dilute side to try to equalise concentrations.') },
      { title: 'Find [Ag+] from E', teach: 'For Ag+ + e− → Ag, n = 1 and E = E° + (0.05916) log[Ag+]. Rearrange log[Ag+] = (E − E°)/0.05916 and convert from log to concentration.',
        example: 'Method scaffold: E = E° + 0.05916 log[Ag+]; log[Ag+] = (E − E°)/0.05916; [Ag+] = 10^(log).',
        question: wq('For Ag+(aq) + e− → Ag(s), E° = 0.800 V. A silver electrode in a test solution has E = 0.700 V at 298 K. Calculate [Ag+] and explain whether the solution is more or less concentrated than 1 mol dm−3.', ['E = E° + 0.05916 log[Ag+]', 'log[Ag+] = −1.690', '[Ag+] = 0.0204 mol dm−3', 'less concentrated than 1 M'], 'For Ag+ + e− → Ag, E = E° + 0.05916 log[Ag+]. Rearranging gives log[Ag+] = (0.700 − 0.800)/0.05916 = −1.690, so [Ag+] = 10^−1.690 = 0.0204 mol dm−3. Because the concentration is below 1 mol dm−3, the potential is lower than E°; the solution is less concentrated than standard 1 mol dm−3.', 'Use E = E° + 0.05916 log[Ag+] because Ag+ is a reactant. Solve for log[Ag+] and take 10^.', 'A lower Ag+ concentration lowers the reduction potential.') }
    ],
    recap: ['Nernst: E = E° − (0.05916/n) log Q at 298 K.', 'Concentration cells have E° = 0 and dilute side is the anode.', 'For metal ion reduction E = E° + (0.05916/n) log[M^n+].']
  }));

  list.push(L({
    id: 'icho-prep-electro-2', area: 'electro', idx: 17, title: 'IChO prep: electrolysis, Faraday laws and series cells',
    summary: 'Use charge, moles of electrons and half-equations in electrolysis calculations and series electrolytic cells.',
    glossary: [{ term: 'Faraday constant', definition: 'The charge of one mole of electrons, 96485 C mol−1.' }],
    keywords: ['electrolysis', 'Faraday', 'series cells'],
    steps: [
      { title: 'Aluminium electrolysis', teach: 'Q = It, with t in seconds. Moles of electrons = Q/F. Divide by electrons per metal ion from Al3+ + 3e− → Al. Multiply moles of Al by molar mass.',
        example: 'Method scaffold: Q = It; n(e−) = Q/F; n(Al) = n(e−)/3; m = n × 27.0.',
        question: wq('Molten Al2O3 is electrolysed for 2.00 h at a current of 10.0 A. Calculate the mass of aluminium deposited. Use F = 96485 C mol−1 and M(Al) = 27.0 g mol−1, explaining each conversion.', ['Q = 72000 C', 'n(e−) = 0.746 mol', 'n(Al) = 0.2487 mol', 'mass = 6.71 g Al'], 'The charge is Q = It = 10.0 × 7200 = 72000 C. Dividing by F gives n(e−) = 72000/96485 = 0.746 mol electrons. The half-equation Al3+ + 3e− → Al requires 3 mol electrons per mole of Al, so n(Al) = 0.746/3 = 0.2487 mol. Multiplying by 27.0 g mol−1 gives 6.71 g Al.', 'Convert 2.00 h to 7200 s. Multiply by 10.0 A, divide by F, divide by 3, multiply by 27.0.', 'Al3+ needs three electrons per atom.') },
      { title: 'Water electrolysis volume', teach: 'Use Q = It and n(e−) = Q/F. For water oxidation 2H2O → O2 + 4H+ + 4e−, so 4 mol electrons give 1 mol O2. Convert moles of gas to volume using molar volume at the stated conditions.',
        example: 'Method scaffold: Q = It; n(e−) = Q/F; n(O2) = n(e−)/4; V = n × 24.0 dm3 mol−1.',
        question: wq('Acidified water is electrolysed at 5.00 A for 1.00 h. Calculate the volume of oxygen produced at RTP (24.0 dm3 mol−1). Use F = 96485 C mol−1, explaining the 4-electron ratio.', ['Q = 18000 C', 'n(e−) = 0.1866 mol', 'n(O2) = 0.0466 mol', 'V = 1.12 dm3 O2'], 'Q = It = 5.00 × 3600 = 18000 C, so n(e−) = 18000/96485 = 0.1866 mol electrons. The anode half-equation 2H2O → O2 + 4H+ + 4e− shows 4 mol electrons per mol O2, so n(O2) = 0.1866/4 = 0.0466 mol. At 24.0 dm3 mol−1, V = 0.0466 × 24.0 = 1.12 dm3 O2.', 'Convert 1.00 h to 3600 s. Q=It; divide by F; divide by 4; multiply by 24.0.', 'Oxygen production needs four electrons per O2 molecule.') },
      { title: 'Cells in series: Cu and Ag', teach: 'In series the same charge Q passes through every cell. Find moles of electrons from the given deposit using its half-equation, then use the same moles of electrons in the other cell with its electron count.',
        example: 'Method scaffold: n(e−) = n(Ag)/1; n(Cu) = n(e−)/2; m(Cu) = n(Cu) × 63.55.',
        question: wq('Two electrolytic cells are connected in series: one contains CuSO4(aq) and the other AgNO3(aq). If 1.00 g of Ag is deposited in the silver cell, calculate the mass of Cu deposited in the copper cell. Use M(Ag) = 107.9 and M(Cu) = 63.55 g mol−1, explaining the electron ratio.', ['n(Ag) = 1.00/107.9 = 9.27 × 10−3 mol', 'n(e−) = n(Ag)', 'n(Cu) = n(e−)/2', 'mass Cu = 0.295 g'], 'The silver half-equation Ag+ + e− → Ag uses 1 mol electrons per mol Ag, so n(Ag) = 1.00/107.9 = 9.27 × 10−3 mol and n(e−) = 9.27 × 10−3 mol electrons. The copper half-equation Cu2+ + 2e− → Cu needs 2 mol electrons per mol Cu, so n(Cu) = 9.27 × 10−3/2 = 4.64 × 10−3 mol. Mass Cu = 4.64 × 10−3 × 63.55 = 0.295 g.', 'Find moles Ag from mass, same as moles electrons. Halve for Cu, then multiply by 63.55.', 'Series cells share the same charge, so moles of electrons are equal.') }
    ],
    recap: ['Q = It and n(e−) = Q/F.', 'Use the half-equation to convert electrons to product moles.', 'Series cells carry equal charge through every cell.']
  }));

  list.push(L({
    id: 'icho-prep-electro-3', area: 'electro', idx: 18, title: 'IChO prep: Latimer diagrams and disproportionation',
    summary: 'Combine standard potentials using Gibbs energy and decide whether a species disproportionates.',
    glossary: [{ term: 'Latimer diagram', definition: 'A diagram showing standard reduction potentials between successive oxidation states of an element.' }],
    keywords: ['Latimer', 'disproportionation', 'standard potentials'],
    steps: [
      { title: 'Combine Mn potentials', teach: 'When adding half-reactions, ΔG° values add, not E° values directly. Use ΔG° = −nFE°: total n × E = sum of each step n_i × E_i, so Eoverall = Σ n_i E_i / Σ n_i.',
        example: 'Method scaffold: Eoverall = (n1E1 + n2E2)/(n1+n2) for two steps giving the same overall electron count.',
        question: wq('Given E°(MnO4−/MnO2) = 1.68 V and E°(MnO2/Mn2+) = 1.23 V, calculate E° for MnO4− + 8H+ + 5e− → Mn2+ + 4H2O. Explain why the answer is not the simple average of 1.68 and 1.23 V.', ['n1 = 3 electrons', 'n2 = 2 electrons', 'E = (3×1.68 + 2×1.23)/5', 'E° = 1.50 V'], 'The first step MnO4− → MnO2 transfers 3 electrons and the second MnO2 → Mn2+ transfers 2 electrons, so ΔG°total = −F(3 × 1.68 + 2 × 1.23) = −5F × Eoverall. Therefore E° = (3 × 1.68 + 2 × 1.23)/5 = (5.04 + 2.46)/5 = 1.50 V. It is not a simple average because the two steps transfer different numbers of electrons, so they must be weighted by n.', 'Write the 3-electron and 2-electron steps. Use weighted average (3×1.68 + 2×1.23)/5.', 'ΔG adds when reactions add, so use nE values.') },
      { title: 'Is Cu+ stable?', teach: 'A species disproportionates if it can act as both oxidant and reductant with Ecell > 0 for the disproportionation reaction. For Cu+, oxidation Cu+ → Cu2+ + e− uses reverse of Cu2+/Cu+ (E°=0.16); reduction Cu+ + e− → Cu has E°=0.52.',
        example: 'Method scaffold: Ecell = Ered(cathode) − Ered(anode). For Cu+: reduction 0.52 V, oxidation reverse of 0.16 V, so Ecell = 0.52 − 0.16.',
        question: wq('Given E°(Cu2+/Cu+) = +0.16 V and E°(Cu+/Cu) = +0.52 V, decide whether Cu+(aq) is stable against disproportionation in aqueous solution. Write the disproportionation equation and calculate E°cell, explaining the sign.', ['2Cu+ → Cu2+ + Cu', 'Ecell = 0.52 − 0.16', 'E°cell = +0.36 V', 'spontaneous disproportionation'], 'The disproportionation is 2Cu+ → Cu2+ + Cu. One Cu+ is reduced (Cu+ + e− → Cu, E° = +0.52 V) and one Cu+ is oxidised (Cu+ → Cu2+ + e−, reverse of Cu2+ + e− → Cu+ with E° = −0.16 V). Thus Ecell = 0.52 − 0.16 = +0.36 V. Because Ecell is positive, ΔG = −nFEcell is negative and the disproportionation is spontaneous, so Cu+(aq) is not stable in aqueous solution.', 'Combine reduction Cu+/Cu (+0.52) with oxidation Cu+/Cu2+ (reverse of +0.16). Subtract Ered(anode) from Ered(cathode).', 'A positive Ecell means the disproportionation is spontaneous.') },
      { title: 'Chlorine Latimer chain', teach: 'To combine several Latimer steps into one overall reduction, weight each E° by its electron count and divide by total electrons. A Latimer diagram step is favourable if the right-hand E° is greater than the left-hand one? For a species to disproportionate, E(right) > E(left) (reduction to right minus oxidation to left).',
        example: 'Method scaffold: Eoverall = Σ(n_i E_i)/Σn_i; check disproportionation from neighbouring potentials.',
        question: wq('For chlorine in acid: ClO4− --1.19 V--> ClO3− --1.21 V--> HOCl --1.64 V--> Cl2. Calculate E° for ClO4− + 8H+ + 7e− → ½Cl2 + 4H2O (7 electrons per Cl) and state whether ClO3− is likely to disproportionate, explaining your reasoning.', ['step electrons 2, 4, 1', 'E = (2×1.19 + 4×1.21 + 1×1.64)/7', 'E° = 1.27 V', 'ClO3− may disproportionate'], 'ClO4−(+7) to ClO3−(+5) transfers 2 e−; ClO3−(+5) to HOCl(+1) transfers 4 e−; HOCl(+1) to Cl2(0) transfers 1 e− per Cl, giving 7 electrons total. Therefore E° = (2 × 1.19 + 4 × 1.21 + 1 × 1.64)/7 = 8.86/7 = 1.27 V. For ClO3−, the left step E(ClO4−/ClO3−) = 1.19 V and the right step E(ClO3−/HOCl) = 1.21 V; disproportionation of ClO3− combines reduction to HOCl (1.21 V) with oxidation to ClO4− (reverse of 1.19 V), giving Ecell = 1.21 − 1.19 = +0.02 V, so it is slightly favourable and ClO3− may disproportionate.', 'Count electrons per step (2, 4, 1) and form weighted average. Compare adjacent potentials for disproportionation: Eright − Eleft.', 'Weight each potential by the number of electrons in that step.') }
    ],
    recap: ['Weight standard potentials by the number of electrons when adding steps.', 'A species disproportionates when Ecell for its oxidation plus reduction is positive.', 'Use ΔG = −nFE for each step.']
  }));

  list.push(L({
    id: 'icho-prep-electro-4', area: 'electro', idx: 19, title: 'IChO prep: batteries, corrosion and pH-dependent potentials',
    summary: 'Apply electrode thermodynamics to lead-acid cells, corrosion and water electrolysis at non-standard pH.',
    glossary: [{ term: 'Sacrificial anode', definition: 'A more reactive metal connected to protect another metal by oxidising instead of it.' }],
    keywords: ['battery', 'corrosion', 'pH electrode potential'],
    steps: [
      { title: 'Lead-acid cell energy', teach: 'For the overall cell reaction PbO2 + Pb + 2H2SO4 → 2PbSO4 + 2H2O, n = 2 electrons. Use ΔG° = −nFE° to find free energy change per mole of reaction and discuss spontaneity.',
        example: 'Method scaffold: ΔG° = −nFE°. Identify n from the balanced overall reaction by checking electron transfer (Pb 0 to +2 gives 2 e−, PbO2 Pb +4 to +2 takes 2 e−).',
        question: wq('A lead-acid cell has overall reaction PbO2(s) + Pb(s) + 2H2SO4(aq) → 2PbSO4(s) + 2H2O(l) with E° = 2.05 V. Calculate ΔG° per mole of reaction and explain why the cell is spontaneous as written.', ['n = 2 mol electrons', 'ΔG° = −nFE°', 'ΔG° = −395.5 kJ mol−1', 'negative ΔG means spontaneous'], 'Two electrons are transferred per formula unit of the reaction (Pb is oxidised from 0 to +2 and Pb in PbO2 is reduced from +4 to +2), so n = 2 mol electrons. ΔG° = −nFE° = −2 × 96485 × 2.05 = −395,600 J mol−1 = −395.5 kJ mol−1. The negative ΔG° shows the forward discharge reaction is spontaneous under standard conditions.', 'Identify n = 2 from the oxidation states of Pb. Multiply −2 × 96485 × 2.05.', 'E° > 0 and n > 0 gives ΔG° < 0.') },
      { title: 'Acidic iron corrosion', teach: 'The corrosion cell combines oxidation Fe → Fe2+ + 2e− (E° = −0.44 V for reduction) with reduction O2 + 4H+ + 4e− → 2H2O (E° = +1.23 V). Ecell = Ecathode − Eanode. A sacrificial metal must have a more negative reduction potential so it oxidises instead of iron.',
        example: 'Method scaffold: Ecell = Ered(cathode) − Ered(anode); compare Ered Zn2+/Zn = −0.76 V with Fe2+/Fe = −0.44 V.',
        question: wq('For the acidic corrosion of iron, E°(Fe2+/Fe) = −0.44 V and E°(O2 + 4H+ + 4e− → 2H2O) = +1.23 V. Calculate E°cell, explain why zinc can act as a sacrificial anode, and write the zinc half-equation.', ['Ecell = 1.23 − (−0.44)', 'E°cell = +1.67 V', 'Zn is more easily oxidised than Fe', 'Zn → Zn2+ + 2e−'], 'The cathode reduction is O2 + 4H+ + 4e− → 2H2O at +1.23 V and the anode oxidation is Fe → Fe2+ + 2e−, whose reduction potential is −0.44 V, so Ecell = 1.23 − (−0.44) = +1.67 V. Zinc has E°(Zn2+/Zn) = −0.76 V, which is more negative than −0.44 V, so zinc is more easily oxidised than iron and acts as a sacrificial anode. The zinc half-equation is Zn → Zn2+ + 2e−.', 'Use Ecell = Ecathode − Eanode. Compare zinc −0.76 V with iron −0.44 V and write oxidation of Zn.', 'More negative reduction potential means stronger reducing agent.') },
      { title: 'Water electrolysis at pH 7', teach: 'Use Nernst to adjust O2/H2O and H+/H2 potentials at pH 7. For O2 + 4H+ + 4e− → 2H2O, E = 1.23 − 0.05916 pH. For 2H+ + 2e− → H2, E = 0 − 0.05916 pH. The cell voltage is Ered(cathode) − Ered(anode).',
        example: 'Method scaffold: E(O2/H2O) = 1.23 − 0.05916 pH; E(H+/H2) = −0.05916 pH; minimum electrolysis voltage = Ered(O2 side) − Ered(H2 side).',
        question: wq('At pH 7.00 and 298 K, calculate the reversible potential of the O2/H2O couple and the H+/H2 couple, then calculate the minimum thermodynamic voltage needed to electrolyse water. Explain why a real electrolyser needs a higher voltage.', ['E(O2/H2O) = 0.816 V', 'E(H+/H2) = −0.414 V', 'Ecell = 1.23 V', 'overpotential increases required voltage'], 'Using E = E° − 0.05916 pH for O2 + 4H+ + 4e− → 2H2O gives E(O2/H2O) = 1.23 − 0.05916 × 7.00 = 0.816 V. For 2H+ + 2e− → H2, E(H+/H2) = 0 − 0.05916 × 7.00 = −0.414 V. The minimum thermodynamic voltage is Ecell = 0.816 − (−0.414) = 1.23 V, independent of pH overall. A real electrolyser needs a higher voltage because of activation overpotential at the electrodes and ohmic resistance in the cell.', 'Substitute pH 7 into both Nernst expressions. Subtract anode potential from cathode potential; add overpotential explanation.', 'The pH terms cancel in the overall water-splitting voltage.') }
    ],
    recap: ['ΔG° = −nFE° gives cell spontaneity.', 'Corrosion is an electrochemical cell with oxygen reduction at the cathode.', 'Nernst adjusts electrode potentials for pH; real electrolysis adds overpotential.']
  }));

  list.forEach(function (l) {
    l.glossary = (l.glossary || []).concat([
      { term: 'IChO-style problem', definition: 'An OnTask original problem written in the style of IChO preparatory problems; it is not an official IChO question.' },
      { term: 'reasoning mark', definition: 'A mark awarded for the correct method and explanation, not only for the final value.' },
      { term: 'worked solution', definition: 'The full reasoning shown after an attempt, explaining why each step follows.' }
    ]);
  });
  return list;
});
