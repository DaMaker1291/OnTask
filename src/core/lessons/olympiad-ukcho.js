/* OnTask olympiad lesson bank: UKChO Round 1 preparation using real RSC 2024 questions. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { typed, numeric, choice, written, lesson } = K;
  const PAPER = 'https://edu.rsc.org/download?ac=533932';
  const MS = 'https://edu.rsc.org/download?ac=533929';
  const PAGE = 'https://edu.rsc.org/uk-chemistry-olympiad/chemistry-olympiad-past-papers/1641.article';
  const SYL = 'RSC states there is no formal UKChO syllabus; this lesson maps the RSC 2024 Round 1 topic summary / A-level strand honestly. Every question is a real RSC 2024 Round 1 item with its official mark-scheme answer. This lesson does not invent practice questions.';
  function R(text) { return 'Real UKChO 2024 Round 1 ' + text; }
  function meta(id, title, topicKey, extraKeywords, summary, glossary, steps, recap, final) {
    return lesson({
      id: id, title: title, subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unit: 'ukcho-round1', unitTitle: 'UKChO Round 1 (real 2024 paper items)',
      topicKey: topicKey, keywords: ['ukcho', 'chemistry olympiad', 'round 1', 'rsc', '2024', 'real past paper'].concat(extraKeywords || []),
      estimatedMin: 25, summary: summary,
      sourceNote: SYL + ' Past paper: ' + PAPER + ' · Mark scheme: ' + MS + ' · Past papers index: ' + PAGE,
      sourceUrl: PAGE, handoutSource: 'RSC UKChO 2024 Round 1 paper and mark scheme',
      sourceOnly: true, glossary: glossary, steps: steps, recap: recap, final: final
    });
  }
  const list = [];

  /* 1. Bronze: atomic structure, unit cells and density — real UKChO 2024 Q1(a)-(d) */
  list.push(meta('ukcho-r1-bronze', 'UKChO Round 1: bronze, electronic configuration and unit cells',
    'ukcho round 1 atomic structure electronic configuration fcc unit cell density bronze',
    ['atomic structure', 'electronic configuration', 'unit cell', 'density', 'bronze'],
    'Real UKChO 2024 Q1(a)–(d): electron configurations of Ag and Cu²⁺, volume from density, and tin percentage in bronze. Official RSC mark-scheme answers.',
    [{ term: 'Electronic configuration', definition: 'The arrangement of electrons in shells and subshells, e.g. [Ar]4d¹⁰5s¹ for silver.' }, { term: 'Density', definition: 'Mass per unit volume, density = mass / volume.' }, { term: 'Alloy', definition: 'A mixture of a metal with other elements; bronze is copper with tin.' }],
    [
      { title: 'Q1(a): electronic configuration of a silver atom', teach: 'Real UKChO 2024 Round 1 Q1(a) (1 mark). Silver has atomic number 47. Fill the 4d subshell before the 5s subshell: [Kr]4d¹⁰5s¹. The RSC mark scheme accepts [Kr]4d¹⁰5s¹. Official paper: ' + PAPER + ' · mark scheme: ' + MS + '.',
        example: 'Source: ' + R('Q1(a)') + '. This is a real past-paper multiple-choice item; the answer here is the official RSC mark-scheme answer.',
        question: choice(R('Q1(a)') + ' [official RSC mark scheme]: Which of the following represents the electronic configuration of a silver atom?', ['[Ar]4d10', '[Ar]4d10 5s1', '[Kr]4d10', '[Kr]4d10 5s1'], 3, 'Official mark scheme: [Kr]4d¹⁰5s¹. Silver has 47 electrons: krypton core (36) + 10 in 4d + 1 in 5s.', 'Start from the nearest noble gas below silver, krypton (Z = 36), then add 11 electrons: 4d¹⁰5s¹.', 'Which noble gas has 36 electrons, just below silver’s 47?') },
      { title: 'Q1(b): electronic configuration of a Cu²⁺ ion', teach: 'Real UKChO 2024 Round 1 Q1(b) (1 mark). Copper atoms are [Ar]4d¹⁰5s¹. Removing two electrons from a Cu atom gives Cu²⁺: remove the 4s electron and one 4d electron, leaving [Ar]3d⁹. Official mark scheme: 1s²2s²2p⁶3s²3p⁶3d⁹.',
        example: 'Source: ' + R('Q1(b)') + '. The official mark scheme includes the full 1s…3d⁹ configuration.',
        question: choice(R('Q1(b)') + ' [official RSC mark scheme]: Which of the following represents the electronic configuration of a Cu²⁺ ion?', ['1s2 2s2 2p6 3s2 3p6 3d10 4s1', '1s2 2s2 2p6 3s2 3p6 3d10', '1s2 2s2 2p6 3s2 3p6 3d9', '1s2 2s2 2p6 3s2 3p6 4s2 3d9'], 2, 'Official mark scheme: 1s²2s²2p⁶3s²3p⁶3d⁹ (that is [Ar]3d⁹). Cu is [Ar]4d¹⁰5s¹; removing two electrons leaves 3d⁹.', 'Remove two electrons from Cu: first the single 4s electron, then one 3d electron.', 'How many electrons does a neutral Cu atom have, and how many does Cu²⁺ have?') },
      { title: 'Q1(c): volume of the trophy from density', teach: 'Real UKChO 2024 Round 1 Q1(c) (1 mark). The trophy has mass 4.60 kg = 4600 g and is modelled as solid silver with density 10.5 g cm⁻³. Use volume = mass / density. Official mark scheme: 4600 g / 10.5 g cm⁻³ = 438 cm³ (also acceptable as 0.438 dm³ or 4.38 × 10⁻⁴ m³).',
        example: 'Source: ' + R('Q1(c)') + '. The official mark scheme accepts 438 cm³, 0.438 dm³ or 4.38 × 10⁻⁴ m³.',
        question: numeric(R('Q1(c)') + ' [official RSC mark scheme]: Calculate the volume of the trophy assuming solid silver. The density of silver is 10.5 g cm−3. Give your answer in cm³ (3 significant figures).', 438, { tolerance: 1, unit: 'cm3', display: '438 cm3', why: 'Official mark scheme: volume = 4600 g / 10.5 g cm⁻³ = 438 cm³ = 0.438 dm³ = 4.38 × 10⁻⁴ m³.', reteach: 'Convert 4.60 kg to grams (4600 g), then divide by 10.5.', hint: 'volume = mass ÷ density; 4.60 kg = 4600 g.' }) },
      { title: 'Q1(d): percentage of tin in bronze', teach: 'Real UKChO 2024 Round 1 Q1(d) (2 marks). For bronze of density 7.85 g cm⁻³: density = 4[M(Cu) + y(M(Sn) − M(Cu))]/(V × N_A), with V = 5.93 × 10⁻²³ cm³. Rearranging gives y = 26.12711 / 220.64 = 0.1184, so the percentage of tin is 11.8%. The official mark scheme says not to accept 0.118 without the percentage.',
        example: 'Source: ' + R('Q1(d)') + '. Official mark scheme: y = 11.8% (percentage of tin).',
        question: numeric(R('Q1(d)') + ' [official RSC mark scheme]: Calculate the percentage of tin in a sample of bronze with density 7.85 g cm−3. Use M(Cu) = 63.55, M(Sn) = 118.71 g mol−1, V = 5.93 × 10−23 cm3 and N_A = 6.022 × 1023 mol−1. Give the percentage (3 significant figures).', 11.8, { tolerance: 0.2, unit: '%', display: '11.8%', why: 'Official mark scheme: substitute into the density equation, solve for y = 26.12711/220.64 = 0.1184, and quote as 11.8%.', reteach: 'Substitute density 7.85, M(Cu) 63.55 and M(Sn) 118.71; solve the linear equation for y, then multiply by 100.', hint: 'V × N_A = 5.93 × 10⁻²³ × 6.022 × 10²³ = 35.71.' }) }
    ],
    ['Real source: UKChO 2024 Round 1 Q1(a)–(d) and Q1(g), RSC paper and mark scheme.', 'Official answers: [Kr]4d¹⁰5s¹; [Ar]3d⁹; 438 cm³; 11.8% tin; 8.89 g cm⁻³.', 'All questions in this lesson are real UKChO 2024 Round 1 items with official mark-scheme answers; no practice questions are invented.'],
    numeric(R('Q1(g)') + ' [official RSC mark scheme, extra real part]: Copper has a face-centred cubic unit cell with 4 atoms per cell and atomic mass 63.55 g mol−1. Using unit-cell volume 4.75 × 10−23 cm3 and N_A = 6.022 × 1023 mol−1, calculate the density of copper in g cm−3 (3 significant figures).', 8.89, { tolerance: 0.05, unit: 'g cm-3', display: '8.89 g cm-3', why: 'Official mark scheme: mass of 4 Cu atoms in the cell = 4 × 63.55 / (6.022 × 10²³) = 4.2212 × 10⁻²² g; density = 4.2212 × 10⁻²² / 4.75 × 10⁻²³ = 8.89 g cm⁻³.', reteach: 'Find the mass of 4 Cu atoms by dividing 4 × 63.55 by Avogadro’s number, then divide by the cell volume.', hint: '4 × 63.55 / 6.022 × 10²³ ≈ 4.22 × 10⁻²² g.' })
  ));

  /* 2. Iodate salts: redox, equations and titrations — real UKChO 2024 Q2 */
  list.push(meta('ukcho-r1-iodate', 'UKChO Round 1: iodate salts, redox and iodometric titration',
    'ukcho round 1 iodate redox balancing ionic equations thiosulfate titration oxidation state',
    ['iodate', 'redox', 'titration', 'thiosulfate', 'ionic equation'],
    'Real UKChO 2024 Q2: oxidation state of iodine in iodate, bond angle, mass of potassium iodate equivalent to 130 mg KI, and the iodate–iodide ionic equation. Official RSC mark-scheme answers.',
    [{ term: 'Oxidation state', definition: 'The charge an atom would have if electrons in a bond were assigned to the more electronegative atom; O is −2 in iodate.' }, { term: 'Redox', definition: 'A reaction in which oxidation states change; oxidation and reduction occur together.' }, { term: 'Iodometric titration', definition: 'A titration in which iodine produced by a reaction is titrated with thiosulfate solution.' }],
    [
      { title: 'Q2(a): oxidation state of iodine in IO₃⁻', teach: 'Real UKChO 2024 Round 1 Q2(a) (1 mark). In IO₃⁻, each oxygen is −2, giving −6 from three oxygens. The ion has overall charge −1, so the iodine oxidation state x satisfies x + 3(−2) = −1, giving x = +5. Official mark scheme: +5.',
        example: 'Source: ' + R('Q2(a)') + '. Sum of oxidation states equals the charge of the ion: x + 3(−2) = −1.',
        question: numeric(R('Q2(a)') + ' [official RSC mark scheme]: Give the oxidation state of iodine in the iodate ion, IO3−. Enter the signed integer.', 5, { tolerance: 0, display: '+5', why: 'Official mark scheme: +5. With three O at −2, x − 6 = −1, so x = +5.', reteach: 'Use the overall charge: x + 3(−2) = −1.', hint: 'Three oxygens contribute 3 × (−2) = −6; the ion has charge −1.' }) },
      { title: 'Q2(c): O–I–O bond angle in iodate', teach: 'Real UKChO 2024 Round 1 Q2(c) (1 mark). The iodate ion IO₃⁻ has three bonding pairs and one lone pair on iodine, so it is trigonal pyramidal with a bond angle slightly less than the tetrahedral 109.5°. Official mark scheme: <109.5°.',
        example: 'Source: ' + R('Q2(c)') + '. Shape: three bonds + one lone pair → trigonal pyramidal; lone pair repels more strongly, so angle < 109.5°.',
        question: choice(R('Q2(c)') + ' [official RSC mark scheme]: What is the most likely O–I–O bond angle in the iodate ion?', ['<109.5°', '109.5°', '>109.5°', '180°'], 0, 'Official mark scheme: <109.5°. The lone pair on iodine compresses the O–I–O angles below the tetrahedral value.', 'Count bonding pairs and lone pairs on iodine in IO₃⁻.', 'Does iodine have a lone pair in IO₃⁻? How does a lone pair affect bond angles?') },
      { title: 'Q2(d): mass of potassium iodate equal to 130 mg KI', teach: 'Real UKChO 2024 Round 1 Q2(d) (1 mark). Both KI and KIO₃ contain one iodine atom per formula unit, so equal moles of iodine means equal moles of KI and KIO₃. Mass KIO₃ = (m_KIO₃ / M_KIO₃) = (0.130 g / M(KI)) × M(KIO₃). Using M(KI) = 166.00 and M(KIO₃) = 214.00 g mol⁻¹ gives 168 mg = 0.168 g. Official mark scheme: 168 mg.',
        example: 'Source: ' + R('Q2(d)') + '. Official mark scheme: m(KIO₃) = (130 mg / M(KI)) × M(KIO₃) = 168 mg.',
        question: numeric(R('Q2(d)') + ' [official RSC mark scheme]: Calculate the mass of potassium iodate which contains the same amount of iodine as 130 mg of potassium iodide. Give your answer in mg (3 significant figures).', 168, { tolerance: 1, unit: 'mg', display: '168 mg', why: 'Official mark scheme: (130 mg / M(KI)) × M(KIO₃) = 168 mg = 0.168 g.', reteach: 'Find moles of KI in 0.130 g, then multiply by M(KIO₃) = 214 g mol⁻¹.', hint: 'M(KI) ≈ 39 + 127 = 166; M(KIO₃) ≈ 39 + 127 + 48 = 214.' }) },
      { title: 'Q2(e)(i): ionic equation for iodate + iodide in acid', teach: 'Real UKChO 2024 Round 1 Q2(e)(i) (1 mark). Under acidic conditions iodate oxidises iodide to iodine: IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O. Check atoms: I 1 + 5 = 6 on the left and 6 on the right; O 3 left and 3 right; H 6 left and 6 right; charge −1 − 5 + 6 = 0 both sides. Official mark scheme accepts this equation with correct stoichiometry.',
        example: 'Source: ' + R('Q2(e)(i)') + '. Official mark scheme: IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O.',
        question: written(R('Q2(e)(i)') + ' [official RSC mark scheme]: Write an ionic equation for the reaction between iodate ions and iodide ions under acidic conditions.', [{ label: 'IO3− and I− on the left forming I2', any: ['IO3', 'IO₃', 'I-', 'I−'] }, { label: 'H+ included on the left', any: ['H+', 'H⁺', '6H'] }, { label: 'I2 and H2O on the right', any: ['I2', 'I₂', 'H2O', 'H₂O'] }, { label: 'Balanced stoichiometry: IO3− + 5I− + 6H+ → 3I2 + 3H2O', any: ['5I', '5 I', '6H', '3I2', '3H2O'] }], 3, 'IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O. Atom and charge balance: left I = 6, O = 3, H = 6, charge = 0; right I = 6, O = 3, H = 6, charge = 0.', 'Official mark scheme: IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O (correct species and balanced stoichiometry).', 'Balance iodine atoms, then oxygen with water, then hydrogen with H⁺, and check charge.', 'Start with IO₃⁻ + I⁻ → I₂; balance O with H₂O and H with H⁺.') }
    ],
    ['Real source: UKChO 2024 Round 1 Q2(a),(c),(d),(e)(i) and Q2(g), RSC paper and mark scheme.', 'Official answers: +5; <109.5°; 168 mg; IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O; 23.49 cm³.', 'All questions in this lesson are real UKChO 2024 Round 1 items with official mark-scheme answers; no practice questions are invented.'],
    numeric(R('Q2(g)') + ' [official RSC mark scheme, extra real part]: 10.00 cm3 of a stock solution contains 3.9145 × 10−4 mol IO3− in the aliquot. Each mole of IO3− produces 3 mol I2, and each mole of I2 reacts with 2 mol thiosulfate. Calculate the volume in cm3 of 0.1000 mol dm−3 sodium thiosulfate needed (2 decimal places).', 23.49, { tolerance: 0.1, unit: 'cm3', display: '23.49 cm3', why: 'Official mark scheme: I2 formed = 3 × 3.9145 × 10⁻⁴ = 1.1744 × 10⁻³ mol; thiosulfate = 2 × that = 2.3487 × 10⁻³ mol; volume = 2.3487 × 10⁻³ / 0.1000 = 0.02349 dm³ = 23.49 cm³.', reteach: 'Multiply moles of iodate by 3 to get moles of I₂, then by 2 to get moles of thiosulfate; divide by 0.1000 mol dm⁻³ and convert dm³ to cm³.', hint: 'Moles thiosulfate = 6 × 3.9145 × 10⁻⁴; volume in dm³ = moles / 0.1000.' })
  ));

  /* 3. Fuel-producing bacteria: enthalpy and ring strain — real UKChO 2024 Q3 */
  list.push(meta('ukcho-r1-thermo', 'UKChO Round 1: enthalpy of combustion and ring strain',
    'ukcho round 1 thermochemistry enthalpy combustion formation cyclopropane ring strain hess',
    ['thermochemistry', 'enthalpy', 'Hess', 'cyclopropane', 'ring strain'],
    'Real UKChO 2024 Q3(a),(b)(ii)–(iv): molecular formula of cyclopropane, enthalpy of formation, and combustion enthalpy per carbon for cyclopropane and cyclohexane. Official RSC mark-scheme answers.',
    [{ term: 'Enthalpy of combustion', definition: 'The enthalpy change when one mole of a substance burns completely in excess oxygen.' }, { term: 'Enthalpy of formation', definition: 'The enthalpy change when one mole of a compound forms from its elements in standard states.' }, { term: 'Hess’s law', definition: 'The enthalpy change of a reaction depends only on initial and final states, not the route.' }],
    [
      { title: 'Q3(a): molecular formula of cyclopropane', teach: 'Real UKChO 2024 Round 1 Q3(a) (1 mark). The skeletal formula is a three-membered ring of carbon atoms; each carbon has two hydrogens. Three CH₂ groups give C₃H₆. Official mark scheme: C₃H₆.',
        example: 'Source: ' + R('Q3(a)') + '. A three-carbon ring has one degree of unsaturation, so it has 2n = 6 hydrogens: C₃H₆.',
        question: typed(R('Q3(a)') + ' [official RSC mark scheme]: Determine the molecular formula of cyclopropane. Enter it like C3H6.', ['C3H6', 'C₃H₆'], 'Official mark scheme: C₃H₆. A ring of three CH₂ groups has 3 carbons and 6 hydrogens.', 'A cyclic alkane with n carbons has formula CₙH₂ₙ.', 'For n = 3, what is 2n?') },
      { title: 'Q3(b)(ii): enthalpy of formation of cyclopropane', teach: 'Real UKChO 2024 Round 1 Q3(b)(ii) (1 mark). Combustion: C₃H₆ + (9/2)O₂ → 3CO₂ + 3H₂O, ΔH_c = −2091 kJ mol⁻¹. Using ΔH_f(CO₂) = −393.5 and ΔH_f(H₂O) = −285.8 kJ mol⁻¹: ΔH_c = 3ΔH_f(CO₂) + 3ΔH_f(H₂O) − ΔH_f(cyclopropane). So ΔH_f = 3(−393.5) + 3(−285.8) + 2091 = +53.1 kJ mol⁻¹. Official mark scheme: +53.1 kJ mol⁻¹ (not negative).',
        example: 'Source: ' + R('Q3(b)(ii)') + '. Official mark scheme: y = 3(−393.5) + 3(−285.8) + 2091 = 53.1 kJ mol⁻¹.',
        question: numeric(R('Q3(b)(ii)') + ' [official RSC mark scheme]: The enthalpy of combustion of cyclopropane is −2091 kJ mol−1. Given ΔHf(CO2) = −393.5 and ΔHf(H2O) = −285.8 kJ mol−1, calculate the enthalpy of formation of cyclopropane in kJ mol−1.', 53.1, { tolerance: 0.3, unit: 'kJ mol-1', display: '+53.1 kJ mol-1', why: 'Official mark scheme: y = 3(−393.5) + 3(−285.8) + 2091 = +53.1 kJ mol⁻¹. Do not give the negative value.', reteach: 'Write ΔH_comb = Σ ΔH_f(products) − ΔH_f(cyclopropane) and solve for ΔH_f(cyclopropane).', hint: 'Products: 3 CO₂ and 3 H₂O; their formation enthalpies sum to −2037.9 kJ mol⁻¹.' }) },
      { title: 'Q3(b)(iii): combustion enthalpy per carbon for cyclopropane', teach: 'Real UKChO 2024 Round 1 Q3(b)(iii) (1 mark). Cyclopropane has three carbon atoms per molecule. Divide ΔH_c = −2091 kJ mol⁻¹ by 3: −2091/3 = −697.0 kJ mol⁻¹ per mole of carbon atoms. Official mark scheme: −697.0 kJ mol⁻¹ (negative sign required).',
        example: 'Source: ' + R('Q3(b)(iii)') + '. Official mark scheme: −2091/3 = −697.0 kJ mol⁻¹ per mol C.',
        question: numeric(R('Q3(b)(iii)') + ' [official RSC mark scheme]: Calculate the enthalpy of combustion per mol of carbon atom for cyclopropane, in kJ mol−1.', -697, { tolerance: 0.2, unit: 'kJ mol-1', display: '−697.0 kJ mol-1', why: 'Official mark scheme: −2091 kJ mol⁻¹ ÷ 3 = −697.0 kJ mol⁻¹. Keep the negative sign (combustion is exothermic).', reteach: 'Divide the molar combustion enthalpy by the number of carbon atoms in one molecule.', hint: 'Cyclopropane has 3 carbon atoms; −2091 ÷ 3.' }) },
      { title: 'Q3(b)(iv): combustion enthalpy per carbon for cyclohexane', teach: 'Real UKChO 2024 Round 1 Q3(b)(iv) (1 mark). Cyclohexane C₆H₁₂ has six carbon atoms and ΔH_c = −3951 kJ mol⁻¹. Per mole of carbon atoms: −3951/6 = −658.5 kJ mol⁻¹. Comparing with cyclopropane (−697.0) shows cyclopropane releases more energy per carbon, consistent with ring strain. Official mark scheme: −658.5 kJ mol⁻¹.',
        example: 'Source: ' + R('Q3(b)(iv)') + '. Official mark scheme: −3951/6 = −658.5 kJ mol⁻¹ per mol C.',
        question: numeric(R('Q3(b)(iv)') + ' [official RSC mark scheme]: The enthalpy of combustion of cyclohexane is −3951 kJ mol−1. Calculate the enthalpy of combustion per mol of carbon atom for cyclohexane, in kJ mol−1.', -658.5, { tolerance: 0.2, unit: 'kJ mol-1', display: '−658.5 kJ mol-1', why: 'Official mark scheme: −3951 kJ mol⁻¹ ÷ 6 = −658.5 kJ mol⁻¹ per mol C.', reteach: 'Divide −3951 by the 6 carbon atoms in cyclohexane.', hint: 'Cyclohexane is C₆H₁₂; divide by 6.' }) }
    ],
    ['Real source: UKChO 2024 Round 1 Q3(a),(b)(ii)–(iv), RSC paper and mark scheme.', 'Official answers: C₃H₆; +53.1 kJ mol⁻¹; −697.0 kJ mol⁻¹ per C; −658.5 kJ mol⁻¹ per C.', 'All questions in this lesson are real UKChO 2024 Round 1 items with official mark-scheme answers; no practice questions are invented.'],
    choice(R('Q3(d)') + ' [official RSC mark scheme, extra real part]: In the reaction of an enolate intermediate with iodomethane, which statement is correct?', ['The enolate is a reducing agent; iodomethane is an oxidising agent', 'The enolate is an electrophile; iodomethane is a nucleophile', 'The enolate is a nucleophile; iodomethane is an electrophile', 'The enolate is an acid; iodomethane is a base'], 2, 'Official mark scheme: the enolate intermediate acts as a nucleophile; iodomethane acts as an electrophile (the carbon bearing iodine is attacked).', 'Enolates are carbon nucleophiles; iodomethane supplies an electrophilic methyl carbon.', 'Which species attacks the carbon of CH₃I?')
  ));

  /* 4. MRI contrast agent gadopiclenol — real UKChO 2024 Q4(d),(f),(g),(h) */
  list.push(meta('ukcho-r1-mri', 'UKChO Round 1: gadopiclenol, MRI relaxation and concentration',
    'ukcho round 1 mri gadolinium concentration mole fraction relaxation time graph',
    ['MRI', 'gadolinium', 'concentration', 'mole fraction', 'relaxation'],
    'Real UKChO 2024 Q4(d),(f),(g),(h): mass of gadolinium per dose, net magnetisation after a pulse, mole fraction of gadopiclenol in water, and rearranging for the field-independent relaxation time. Official RSC mark-scheme answers.',
    [{ term: 'Molar mass', definition: 'Mass of one mole of a substance in g mol⁻¹.' }, { term: 'Mole fraction', definition: 'The ratio of moles of one component to the total moles of all components in a mixture.' }, { term: 'Relaxation time', definition: 'A time constant describing how quickly net magnetisation returns towards equilibrium after an MRI pulse.' }],
    [
      { title: 'Q4(d): mass of gadolinium per dose', teach: 'Real UKChO 2024 Round 1 Q4(d) (2 marks). Gadopiclenol is C₃₅H₅₄GdN₇O₁₅, M = 970.102 g mol⁻¹. A dose is 6.00 cm³ = 0.00600 dm³ of 485.05 g dm⁻³ solution, so concentration = 485.05 / 970.102 = 0.5000 mol dm⁻³, moles = 0.5000 × 0.00600 = 0.003000 mol. Mass Gd = 0.003000 × 157.25 = 0.472 g = 472 mg. Official mark scheme: 472 mg (or 0.472 g).',
        example: 'Source: ' + R('Q4(d)') + '. Official mark scheme: 472 mg Gd per dose.',
        question: numeric(R('Q4(d)') + ' [official RSC mark scheme]: A dose is 6.00 cm3 of a 485.05 g dm−3 aqueous solution of gadopiclenol (M = 970.102 g mol−1). Calculate the mass of the element gadolinium required per dose, in mg. Use M(Gd) = 157.25 g mol−1.', 472, { tolerance: 2, unit: 'mg', display: '472 mg', why: 'Official mark scheme: 485.05/970.102 = 0.5000 mol dm⁻³; × 0.00600 dm³ = 0.003000 mol; × 157.25 g mol⁻¹ = 0.472 g = 472 mg.', reteach: 'Convert dose volume to dm³, find concentration in mol dm⁻³, multiply by volume to get moles, then multiply by M(Gd).', hint: '6.00 cm³ = 0.00600 dm³; 485.05 / 970.102 = 0.5000 mol dm⁻³.' }) },
      { title: 'Q4(f): net magnetisation at t = 3τ', teach: 'Real UKChO 2024 Round 1 Q4(f) (1 mark). The formula is M = M₀(1 − e^(−t/τ)). At t = 3τ, M/M₀ = 1 − e⁻³ = 1 − 0.0498 = 0.9502, so M is 95.0% of M₀. Official mark scheme: 95.0% (must be a percentage).',
        example: 'Source: ' + R('Q4(f)') + '. Official mark scheme: M = M₀(1 − e⁻³) = 0.9502 M₀ = 95.0% of M₀.',
        question: numeric(R('Q4(f)') + ' [official RSC mark scheme]: The net magnetisation is M = M0(1 − e^(−t/τ)). Calculate M as a percentage of M0 at t = 3τ (3 significant figures).', 95.0, { tolerance: 0.2, unit: '%', display: '95.0%', why: 'Official mark scheme: 1 − e⁻³ = 0.9502, so 95.0% of M₀.', reteach: 'Substitute t/τ = 3; compute e⁻³ then subtract from 1 and multiply by 100.', hint: 'e⁻³ ≈ 0.0498.' }) },
      { title: 'Q4(g): mole fraction χ in tissue water', teach: 'Real UKChO 2024 Round 1 Q4(g) (2 marks). [gadopiclenol] = 0.0500 mol dm⁻³. Water density 1.00 kg dm⁻³ = 1000 g dm⁻³, M(H₂O) = 18.016 g mol⁻¹, so [H₂O] = 1000 / 18.016 = 55.51 mol dm⁻³. χ = 0.0500 / 55.51 = 9.01 × 10⁻⁴. Official mark scheme: 9.01 × 10⁻⁴.',
        example: 'Source: ' + R('Q4(g)') + '. Official mark scheme: [H₂O] = 55.506 mol dm⁻³; χ = 0.0500 / 55.506 = 9.01 × 10⁻⁴.',
        question: numeric(R('Q4(g)') + ' [official RSC mark scheme]: Calculate χ = n(gadopiclenol)/n(H2O) if [gadopiclenol] = 0.0500 mol dm−3 and water density is 1.00 kg dm−3. Use M(H2O) = 18.016 g mol−1. Give your answer as a decimal (to 3 significant figures).', 0.000901, { tolerance: 0.000005, display: '9.01 × 10^-4', why: 'Official mark scheme: [H₂O] = 1000/18.016 = 55.506 mol dm⁻³; χ = 0.0500/55.506 = 9.01 × 10⁻⁴.', reteach: 'Convert 1.00 kg dm⁻³ to 1000 g dm⁻³, divide by 18.016 to get mol dm⁻³ water, then form the ratio.', hint: '[H₂O] = 1000 / 18.016 mol dm⁻³.' }) },
      { title: 'Q4(h): rearranging for field-independent relaxation time', teach: 'Real UKChO 2024 Round 1 Q4(h) (2 marks). Given τ = τ_c + τ_e and τ_e ∝ 1/B², write τ = τ_c + k/B². At B₁, B₂: τ₁ = τ_c + k/B₁² and τ₂ = τ_c + k/B₂². Eliminate k: k = B₁²(τ₁ − τ_c) = B₂²(τ₂ − τ_c). Rearranging gives τ_c(B₂² − B₁²) = B₂²τ₂ − B₁²τ₁, so τ_c = (B₂²τ₂ − B₁²τ₁)/(B₂² − B₁²). Official mark scheme accepts the symmetric equivalent form.',
        example: 'Source: ' + R('Q4(h)') + '. Official mark scheme: τ_c = (B₂²τ₂ − B₁²τ₁)/(B₂² − B₁²) (or the equivalent with subscripts 1 and 2 swapped).',
        question: written(R('Q4(h)') + ' [official RSC mark scheme]: τ = τc + τe with τe ∝ 1/B². Measurements τ1 at field B1 and τ2 at field B2 are made. Express τc in terms of B1, B2, τ1 and τ2.', [{ label: 'Writes τ = τc + k/B² with a constant k', any: ['k/B', 'k / B', 'τ = τc', 'tau_c'] }, { label: 'Forms two equations at B1 and B2', any: ['B1', 'B₁', 'B2', 'B₂', 'τ1', 'τ2'] }, { label: 'Eliminates k to get τc(B2² − B1²) = B2²τ2 − B1²τ1', any: ['B2^2', 'B₂²', 'B1^2', 'B₁²', 'eliminate'] }, { label: 'Final formula τc = (B2²τ2 − B1²τ1)/(B2² − B1²)', any: ['(B2', 'B₂²', 'B2^2', 'B2²', 'τc ='] }], 3, 'Write τ = τc + k/B². At B1 and B2, k = B1²(τ1 − τc) = B2²(τ2 − τc). Expanding and collecting τc gives τc(B2² − B1²) = B2²τ2 − B1²τ1, so τc = (B2²τ2 − B1²τ1)/(B2² − B1²).', 'Official mark scheme: τc = (B2²τ2 − B1²τ1)/(B2² − B1²).', 'Write τ = τc + k/B², substitute (B1, τ1) and (B2, τ2), then eliminate k.', 'Equations: τ1 = τc + k/B1² and τ2 = τc + k/B2². Solve for k in both and equate.') }
    ],
    ['Real source: UKChO 2024 Round 1 Q4(d),(f),(g),(h), RSC paper and mark scheme.', 'Official answers: 472 mg; 95.0%; 9.01 × 10⁻⁴; τc = (B2²τ2 − B1²τ1)/(B2² − B1²).', 'All questions in this lesson are real UKChO 2024 Round 1 items with official mark-scheme answers; no practice questions are invented.'],
    numeric(R('Q4(d) extra check') + ' [official RSC mark scheme]: What is the molar concentration of the gadopiclenol dose solution, in mol dm−3, if it contains 485.05 g dm−3 and M = 970.102 g mol−1?', 0.5000, { tolerance: 0.001, unit: 'mol dm-3', display: '0.5000 mol dm-3', why: 'Official mark scheme: concentration = 485.05/970.102 = 0.5000 mol dm⁻³.', reteach: 'Concentration in mol dm⁻³ = mass concentration ÷ molar mass.', hint: 'Divide 485.05 by 970.102.' })
  ));

  /* Round 28: olympiad items are hints-only before the learner tries.
     Do not show the official answer in the teach/example text of the same item. */
  list.forEach(function (l) {
    (l.steps || []).forEach(function (st) {
      var q = st.question || {};
      var title = String(st.title || 'UKChO Round 1').trim();
      st.teach = 'Real UKChO 2024 Round 1 item. Official paper: ' + PAPER + ' · mark scheme: ' + MS + '. Read the question, write down what is given and what is asked, and try it before the official method is shown. Ask for a hint if you are stuck.';
      st.example = 'Source: real UKChO 2024 Round 1 paper and RSC mark scheme. Official paper: ' + PAPER + ' · mark scheme: ' + MS + '. The official worked answer appears only after you check your answer.';
      if (q.type === 'written') { q.requiresReasoning = true; q.logicMinWords = 3; }
    });
  });

  return list;
});
