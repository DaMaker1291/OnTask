/* OnTask Round 8 hard layer: IChO hard problem set for each of the 6 units. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { typed, numeric, lesson } = K;
  const BASE = { subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho' };
  function L(spec) { return lesson(Object.assign({}, BASE, spec)); }
  return [
    L({
      id: 'icho-hard-stoich', title: 'Hard problem set: analytical calculations', unit: 'icho-stoich', unitTitle: 'Stoichiometry and analytical calculations', estimatedMin: 20,
      topicKey: 'icho hard back titration redox titration stoichiometry', keywords: ['icho', 'hard', 'back titration', 'redox titration', 'stoichiometry', 'olympiad'],
      summary: 'Harder analytical problems: back titration of a carbonate and a permanganate redox titration.',
      glossary: [{ term: 'Back titration', definition: 'Adding a measured excess of acid, then titrating the unreacted acid to find how much reacted with the solid.' }, { term: 'Redox titration', definition: 'A titration using a reaction in which electrons are transferred.' }, { term: 'Mole ratio', definition: 'The ratio of amounts from the coefficients of a balanced equation.' }],
      steps: [
        ['Back titration', 'In a back titration, find the moles of acid added, subtract the moles left over, then use the balanced equation to find the amount of solid.', 'CaCO3 + 2HCl -> CaCl2 + CO2 + H2O. If 0.00250 mol HCl is added and 0.00125 mol HCl is left, 0.00125 mol reacted, so n(CaCO3) = 0.000625 mol.', numeric('25.0 cm³ of 0.100 mol dm⁻³ HCl is added to a CaCO3 sample. The excess HCl needs 12.5 cm³ of 0.100 mol dm⁻³ NaOH. Find the mass of CaCO3 in g (M = 100.1 g mol^-1).', 0.0626, { tolerance: 0.002, unit: 'g', why: 'Total HCl = 0.00250 mol; excess HCl = 0.100 × 0.0125 = 0.00125 mol; reacted = 0.00125 mol. n(CaCO3) = 0.00125/2 = 0.000625 mol; mass = 0.000625 × 100.1 = 0.0626 g.', reteach: 'Find total HCl and leftover HCl, subtract to get reacted HCl, halve for CaCO3, then multiply by 100.1.', hint: 'CaCO3 reacts with 2 mol HCl per mol.' })],
        ['Redox titration with MnO4^-', 'MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O. Each MnO4^- takes 5 electrons, so 1 mol MnO4^- reacts with 5 mol Fe^2+.', '0.000400 mol KMnO4 reacts with 5 × 0.000400 = 0.00200 mol Fe^2+.', numeric('25.0 cm³ of Fe^2+ solution needs 20.0 cm³ of 0.0200 mol dm⁻³ KMnO4. Find the concentration of Fe^2+ in mol dm^-3.', 0.0800, { tolerance: 0.002, unit: 'mol dm^-3', why: 'n(MnO4^-) = 0.0200 × 0.0200 = 0.000400 mol; n(Fe^2+) = 5 × 0.000400 = 0.00200 mol; [Fe^2+] = 0.00200 ÷ 0.0250 = 0.0800 mol dm^-3.', reteach: 'Find moles of MnO4^-, multiply by 5, then divide by the Fe^2+ volume in dm³.', hint: 'What is the MnO4^- : Fe^2+ mole ratio?' })]
      ],
      recap: ['Back titration: total acid − leftover acid = acid that reacted.', 'Permanganate accepts 5 electrons per MnO4^- in acid.'],
      final: numeric('Final check: how many moles of KMnO4 react with 0.0100 mol Fe^2+ in acid? Give the answer in mol.', 0.00200, { tolerance: 0.0001, unit: 'mol', why: '5 mol Fe^2+ react with 1 mol MnO4^-, so 0.0100/5 = 0.00200 mol.', reteach: 'Divide the Fe^2+ amount by 5.', hint: 'Use the 5 : 1 ratio.' })
    }),
    L({
      id: 'icho-hard-thermo', title: 'Hard problem set: thermodynamics', unit: 'icho-thermo', unitTitle: 'Thermochemistry and thermodynamics', estimatedMin: 20,
      topicKey: 'icho hard bond enthalpy gibbs transition temperature', keywords: ['icho', 'hard', 'bond enthalpy', 'gibbs', 'transition temperature', 'entropy', 'olympiad'],
      summary: 'Harder thermodynamics: bond-enthalpy cycles, Gibbs feasibility and the switching temperature.',
      glossary: [{ term: 'Bond enthalpy', definition: 'Average enthalpy change when one mole of a covalent bond is broken in the gas phase.' }, { term: 'Feasible', definition: 'A reaction with ΔG < 0 is thermodynamically feasible (spontaneous) under those conditions.' }, { term: 'Switching temperature', definition: 'The temperature at which ΔG = 0, so T = ΔH/ΔS.' }],
      steps: [
        ['Bond-enthalpy cycle', 'Use ΔH ≈ Σ bonds broken − Σ bonds formed. Breaking bonds needs energy (+); forming bonds releases energy (−).', 'For H2 + Cl2 -> 2HCl: broken = 436 + 243 = 679 kJ; formed = 2 × 431 = 862 kJ; ΔH ≈ 679 − 862 = −183 kJ mol^-1.', numeric('Use bond enthalpies N≡N 945, H–H 436 and N–H 391 kJ mol^-1 to estimate ΔH for N2 + 3H2 -> 2NH3 in kJ mol^-1.', -93, { tolerance: 3, unit: 'kJ mol^-1', why: 'Bonds broken = 945 + 3(436) = 2253 kJ. Bonds formed = 6(391) = 2346 kJ. ΔH = 2253 − 2346 = −93 kJ mol^-1.', reteach: 'Count bonds broken (one N≡N and three H–H) minus bonds formed (six N–H).', hint: 'How many N–H bonds are in 2NH3?' })],
        ['Gibbs and switching temperature', 'ΔG = ΔH − TΔS. The reaction switches from feasible to not feasible (or back) when ΔG = 0, so T = ΔH/ΔS. Convert ΔS to kJ K^-1 mol^-1 to match ΔH.', 'If ΔH = +40 kJ mol^-1 and ΔS = +100 J K^-1 mol^-1, then T = 40000/100 = 400 K.', numeric('For a reaction ΔH = +60 kJ mol^-1 and ΔS = +200 J K^-1 mol^-1, find the switching temperature T = ΔH/ΔS in K.', 300, { tolerance: 2, unit: 'K', why: 'ΔH = 60000 J mol^-1 and ΔS = 200 J K^-1 mol^-1, so T = 60000/200 = 300 K.', reteach: 'Convert ΔH to J or ΔS to kJ; divide ΔH by ΔS.', hint: 'Use T = ΔH/ΔS with matching energy units.' })]
      ],
      recap: ['Bonds broken minus bonds formed estimates ΔH.', 'At ΔG = 0, T = ΔH/ΔS.'],
      final: numeric('Final check: for ΔH = +60 kJ mol^-1 and ΔS = +200 J K^-1 mol^-1, find ΔG at 350 K in kJ mol^-1.', -10, { tolerance: 0.5, unit: 'kJ mol^-1', why: 'ΔG = 60 − 350 × 0.200 = 60 − 70 = −10 kJ mol^-1.', reteach: 'Convert ΔS to 0.200 kJ K^-1 mol^-1, then ΔG = ΔH − TΔS.', hint: 'ΔG = 60 − 350 × 0.2.' })
    }),
    L({
      id: 'icho-hard-equilibria', title: 'Hard problem set: equilibrium and pH', unit: 'icho-equilibria', unitTitle: 'Equilibrium and acid-base chemistry', estimatedMin: 20,
      topicKey: 'icho hard weak acid ph ksp solubility', keywords: ['icho', 'hard', 'weak acid', 'ph', 'ksp', 'solubility', 'olympiad'],
      summary: 'Harder equilibrium calculations: weak-acid pH, Ksp from solubility and strong-base pH.',
      glossary: [{ term: 'Weak acid', definition: 'An acid that partially dissociates: HA ⇌ H^+ + A^- with Ka = [H^+][A^-]/[HA].' }, { term: 'Solubility product', definition: 'For Mg(OH)2(s) ⇌ Mg^2+ + 2OH^-, Ksp = [Mg^2+][OH^-]^2.' }, { term: 'pH', definition: 'pH = −log10[H^+]; at 298 K, pH + pOH = 14.' }],
      steps: [
        ['Weak acid pH', 'For a weak acid HA with concentration c and small dissociation x, Ka ≈ x²/c, so x = [H^+] ≈ √(Ka × c), and pH = −log10 x.', 'For 0.100 mol dm⁻³ ethanoic acid with Ka = 1.8 × 10⁻⁵: x ≈ √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ and pH = 2.87.', numeric('Find the pH of 0.100 mol dm⁻³ HA with Ka = 1.8 × 10⁻⁵. Give 2 decimal places.', 2.87, { tolerance: 0.05, why: '[H^+] ≈ √(1.8 × 10⁻⁵ × 0.100) = 1.34 × 10⁻³ mol dm^-3; pH = −log10(1.34 × 10⁻³) = 2.87.', reteach: 'Use [H^+] = √(Ka × c) and then pH = −log10[H^+].', hint: 'What is Ka × c?' })],
        ['Ksp and solubility', 'For a salt that dissolves to give ions in a known ratio, write concentrations in terms of the solubility s, substitute into Ksp, and solve.', 'For Mg(OH)2, [Mg^2+] = s and [OH^-] = 2s, so Ksp = s(2s)² = 4s³.', numeric('Mg(OH)2 has solubility s = 1.0 × 10⁻⁴ mol dm^-3. Find Ksp × 10^12 (give the value without the power of ten).', 4, { tolerance: 0.2, why: 'Ksp = 4s³ = 4 × (1.0 × 10⁻⁴)³ = 4 × 10⁻¹²; multiplying by 10^12 gives 4.', reteach: 'Use Ksp = 4s³ with s = 1.0 × 10⁻⁴.', hint: '[OH^-] = 2s, so Ksp = s × (2s)².' })]
      ],
      recap: ['Weak acid: [H^+] ≈ √(Ka × c).', 'Write each ion concentration in terms of s before substituting into Ksp.'],
      final: numeric('Final check: find the pH of 0.0100 mol dm⁻³ NaOH at 298 K.', 12, { tolerance: 0.1, why: 'NaOH is a strong base, so [OH^-] = 0.0100 mol dm^-3, pOH = 2 and pH = 14 − 2 = 12.', reteach: 'Find pOH = −log10(0.0100) = 2, then pH = 14 − pOH.', hint: 'pOH = 2, and pH + pOH = 14.' })
    }),
    L({
      id: 'icho-hard-kinetics', title: 'Hard problem set: kinetics', unit: 'icho-kinetics', unitTitle: 'Kinetics and electrochemistry', estimatedMin: 20,
      topicKey: 'icho hard arrhenius activation energy rate law units', keywords: ['icho', 'hard', 'arrhenius', 'activation energy', 'rate law', 'kinetics', 'olympiad'],
      summary: 'Harder kinetics: two-temperature Arrhenius, second-order rate laws and half-life.',
      glossary: [{ term: 'Arrhenius equation', definition: 'k = A e^(−Ea/RT), so ln(k2/k1) = (Ea/R)(1/T1 − 1/T2).' }, { term: 'Second-order reaction', definition: 'A reaction with rate = k[A]²; k has units mol^-1 dm^3 s^-1.' }, { term: 'Half-life', definition: 'For first-order kinetics, t½ = ln 2 / k.' }],
      steps: [
        ['Two-temperature Arrhenius', 'Use ln(k2/k1) = (Ea/R)(1/T1 − 1/T2). Rearrange for Ea = R ln(k2/k1) / (1/T1 − 1/T2), with T in kelvin.', 'If k doubles from 300 K to 310 K: Ea = 8.314 × ln 2 ÷ (1/300 − 1/310) = 53.6 kJ mol^-1.', numeric('A reaction doubles its rate constant when temperature rises from 300 K to 310 K. Find the activation energy in kJ mol^-1 to 3 significant figures. Use R = 8.314 J mol^-1 K^-1 and ln 2 = 0.693.', 53.6, { tolerance: 1.5, unit: 'kJ mol^-1', why: 'Ea = 8.314 × 0.693 ÷ (1/300 − 1/310) = 53580 J mol^-1 ≈ 53.6 kJ mol^-1.', reteach: 'Use Ea = R ln(k2/k1) / (1/T1 − 1/T2), then divide by 1000.', hint: '1/300 − 1/310 = 10/93000.' })],
        ['Rate law calculation', 'Substitute concentrations into the rate law. For rate = k[A]² with k in mol^-1 dm^3 s^-1 and [A] in mol dm^-3, the rate comes out in mol dm^-3 s^-1.', 'If k = 0.50 mol^-1 dm^3 s^-1 and [A] = 0.20 mol dm^-3, rate = 0.50 × 0.20² = 0.020 mol dm^-3 s^-1.', numeric('For rate = k[A]² with k = 0.50 mol^-1 dm^3 s^-1 and [A] = 0.20 mol dm^-3, calculate the rate in mol dm^-3 s^-1.', 0.020, { tolerance: 0.002, unit: 'mol dm^-3 s^-1', why: 'rate = 0.50 × (0.20)² = 0.020 mol dm^-3 s^-1.', reteach: 'Square the concentration, then multiply by k.', hint: 'What is 0.20²?' })]
      ],
      recap: ['Arrhenius two-point form uses reciprocal temperatures in kelvin.', 'Substitute concentrations directly into the rate law.'],
      final: numeric('Final check: a first-order reaction has k = 0.020 s^-1. Find its half-life in s to 3 significant figures. Use ln 2 = 0.693.', 34.7, { tolerance: 0.5, unit: 's', why: 't½ = ln 2 / k = 0.693 / 0.020 = 34.65 ≈ 34.7 s.', reteach: 'Divide ln 2 by the rate constant.', hint: 't½ = ln 2 / k.' })
    }),
    L({
      id: 'icho-hard-inorganic', title: 'Hard problem set: inorganic chemistry', unit: 'icho-inorganic', unitTitle: 'Inorganic and coordination chemistry', estimatedMin: 18,
      topicKey: 'icho hard transition metal complexes oxidation state isomers unpaired electrons', keywords: ['icho', 'hard', 'transition metal', 'complex', 'oxidation state', 'isomers', 'olympiad'],
      summary: 'Harder inorganic problems: high-spin d-electrons, complex charge and cis/trans isomers.',
      glossary: [{ term: 'High-spin complex', definition: 'A complex in which electrons fill d orbitals singly before pairing, giving the maximum number of unpaired electrons.' }, { term: 'Oxidation state', definition: 'The charge an atom would have if all its bonds were treated as ionic.' }, { term: 'Geometric isomer', definition: 'Stereoisomers with different spatial arrangement, such as cis and trans in a square planar or octahedral complex.' }],
      steps: [
        ['d-electrons and unpaired spins', 'For a transition metal ion, count d electrons from the group number minus the oxidation state. In a high-spin octahedral complex, fill all five d orbitals singly first.', 'Fe is group 8. Fe^3+ has 8 − 3 = 5 d electrons, so high-spin Fe^3+ has 5 unpaired electrons.', numeric('How many unpaired electrons are in a high-spin Fe^3+ complex?', 5, { tolerance: 0, why: 'Fe has 8 valence electrons; Fe^3+ has 5 d electrons, and in a high-spin field all five are unpaired.', reteach: 'Write the d-electron count (8 − 3 = 5) and fill the five d orbitals singly.', hint: 'What is the group number of iron?' })],
        ['Oxidation state in a complex', 'Let x be the metal oxidation state. Add ligand charges and set the total equal to the overall charge of the complex ion. NH3 and H2O are neutral; each Cl^- is −1.', 'In [Cr(NH3)4Cl2]+, x + 0 − 2 = +1, so x = +3.', numeric('In [Co(NH3)5Cl]Cl2, what is the oxidation state of cobalt? Give a number.', 3, { tolerance: 0, why: 'The complex cation is [Co(NH3)5Cl]^2+. Chloride is −1 and NH3 is neutral, so x − 1 = +2 and x = +3.', reteach: 'The ion has two outer Cl^- so the complex is 2+; one Cl ligand is −1.', hint: 'What is the charge of the complex cation?' })]
      ],
      recap: ['Group number − oxidation state = d-electron count.', 'Sum ligand charges and set equal to the complex ion charge.'],
      final: numeric('Final check: how many geometric isomers does the square planar complex [Co(NH3)4Cl2]+ have?', 2, { tolerance: 0, why: '[Co(NH3)4Cl2]+ is square planar with two Cl ligands: the two Cl can be adjacent (cis) or opposite (trans), giving 2 geometric isomers.', reteach: 'Place the two Cl ligands next to each other, then opposite each other.', hint: 'Think of the two Cl ligands as cis or trans.' })
    }),
    L({
      id: 'icho-hard-organic', title: 'Hard problem set: organic chemistry', unit: 'icho-organic', unitTitle: 'Organic chemistry and synthesis', estimatedMin: 20,
      topicKey: 'icho hard degree of unsaturation ester hydrolysis isomers', keywords: ['icho', 'hard', 'organic', 'degree of unsaturation', 'ester hydrolysis', 'isomers', 'olympiad'],
      summary: 'Harder organic problems: degrees of unsaturation, ester hydrolysis amounts and dibromoalkane isomers.',
      glossary: [{ term: 'Degree of unsaturation', definition: 'The number of rings plus double bonds: (2C + 2 − H)/2 for a neutral hydrocarbon.' }, { term: 'Hydrolysis', definition: 'Reaction with water that splits a bond; ester hydrolysis with NaOH gives the carboxylate salt and alcohol.' }, { term: 'Structural isomer', definition: 'A molecule with the same molecular formula but a different arrangement of atoms.' }],
      steps: [
        ['Degrees of unsaturation', 'For a hydrocarbon with C carbons and H hydrogens, the degree of unsaturation is (2C + 2 − H)/2. Each ring or π bond uses one degree of unsaturation.', 'For C6H10: (12 + 2 − 10)/2 = 2, so the molecule has two degrees of unsaturation (for example two double bonds, one triple bond, or a ring plus a double bond).', numeric('Find the degree of unsaturation of C6H10.', 2, { tolerance: 0, why: '(2×6 + 2 − 10)/2 = 4/2 = 2.', reteach: 'Substitute C = 6 and H = 10 into (2C + 2 − H)/2.', hint: 'Work out 12 + 2 − 10 first.' })],
        ['Ester hydrolysis with NaOH', 'One mole of ester reacts with one mole of NaOH in complete hydrolysis: RCOOR\' + NaOH -> RCOONa + R\'OH. So the moles of NaOH equal the moles of ester.', '0.050 mol of ester needs 0.050 mol NaOH; with M(NaOH) = 40.0 g mol^-1, the mass is 0.050 × 40.0 = 2.00 g.', numeric('0.050 mol of an ester is hydrolysed completely with NaOH. What mass of NaOH in g is needed? M(NaOH) = 40.0 g mol^-1.', 2.00, { tolerance: 0.05, unit: 'g', why: '1:1 ratio gives 0.050 mol NaOH; mass = 0.050 × 40.0 = 2.00 g.', reteach: 'Use the 1:1 mole ratio, then multiply the moles by 40.0 g mol^-1.', hint: 'How many moles of NaOH react per mole of ester?' })]
      ],
      recap: ['Degree of unsaturation = (2C + 2 − H)/2 for a hydrocarbon.', 'Ester hydrolysis uses one mole of NaOH per mole of ester.'],
      final: numeric('Final check: how many constitutional (structural) isomers of C3H6Br2 exist? Do not count stereoisomers.', 4, { tolerance: 0, why: 'With a three-carbon chain the two Br atoms can be at (1,1), (1,2), (1,3) or (2,2), giving 4 constitutional isomers.', reteach: 'Fix a three-carbon chain and list the distinct placements of two Br atoms: (1,1), (1,2), (1,3), (2,2).', hint: 'Start with both Br on carbon 1, then move one along the chain.' })
    })
  ];
});
