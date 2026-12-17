/*
 * OnTask Round 8 IChO mock papers. Original UKChO/IChO-style training papers:
 * calculation questions with units and written chemistry explanations marked
 * against a key-point checklist. Not copied past papers.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskMockData = (root.OnTaskMockData || []).concat(factory());
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'icho-mock-1', track: 'icho', title: 'Stoichiometry and analytical chemistry', paperCode: 'IChO Mock Paper 1',
      format: 'UKChO/IChO-style training paper · 5 questions · calculations with units and written reasoning', durationMin: 60, date: '2027-01-16',
      instructions: 'Give numerical answers with the unit shown. Use sensible significant figures. For written parts, include the chemistry in your working.',
      questions: [
        {
          id: 'ic-m1-q1', kind: 'objective', marks: 4, topic: 'icho-stoich', topicTitle: 'Stoichiometry and analytical calculations', lessonId: 'icho-stoich-titration',
          question: { type: 'numeric', prompt: '25.0 cm³ of 0.100 mol dm⁻³ HCl reacts completely with 20.0 cm³ of NaOH in a 1:1 reaction. Find the concentration of NaOH in mol dm^-3.', answer: 0.125, tolerance: 0.001, unit: 'mol dm^-3', unitAliases: ['mol dm^-3', 'mol dm-3', 'mol/dm^3', 'moldm^-3', 'moldm-3', 'mol dm^-3'], display: '0.125 mol dm^-3', why: 'n(HCl) = 0.100 × 0.0250 = 0.00250 mol = n(NaOH). [NaOH] = 0.00250 ÷ 0.0200 = 0.125 mol dm^-3.', reteach: 'Convert both volumes to dm³, find moles of HCl, use the 1:1 ratio, then divide by the NaOH volume in dm³.', hint: 'n = cV with V in dm³. What is 25.0 cm³ in dm³?' }
        },
        {
          id: 'ic-m1-q2', kind: 'objective', marks: 4, topic: 'icho-stoich', topicTitle: 'Stoichiometry and analytical calculations', lessonId: 'icho-stoich-gas',
          question: { type: 'numeric', prompt: 'Calculate the volume in dm^3 of 0.500 mol of an ideal gas at 100 kPa and 298 K. Use R = 8.314 J mol^-1 K^-1.', answer: 12.4, tolerance: 0.2, unit: 'dm^3', unitAliases: ['dm^3', 'dm3', 'dm^3', 'dm3'], display: '12.4 dm^3', why: 'V = nRT/p = 0.500 × 8.314 × 298 ÷ 100000 = 0.01239 m³ = 12.4 dm³.', reteach: 'Use p in Pa (100 kPa = 100000 Pa); V comes out in m³, then multiply by 1000 for dm³.', hint: 'V = nRT/p. Remember 100 kPa is 100000 Pa.' }
        },
        {
          id: 'ic-m1-q3', kind: 'objective', marks: 3, topic: 'icho-stoich', topicTitle: 'Stoichiometry and analytical calculations', lessonId: 'icho-stoich-moles',
          question: { type: 'numeric', prompt: 'How many grams of CO2 are in 0.250 mol? Use M(CO2) = 44.0 g mol^-1.', answer: 11.0, tolerance: 0.1, unit: 'g', unitAliases: ['g', 'grams?'], display: '11.0 g', why: 'm = n × M = 0.250 × 44.0 = 11.0 g.', reteach: 'Multiply moles by molar mass.', hint: 'm = n × M.' }
        },
        {
          id: 'ic-m1-q4', kind: 'written', marks: 5, topic: 'icho-stoich', topicTitle: 'Stoichiometry and analytical calculations', lessonId: 'icho-stoich-redox',
          prompt: 'Acidified MnO4^- reacts with Fe^2+ to form Mn^2+ and Fe^3+. Write the balanced ionic equation and state the mole ratio n(Fe^2+) : n(MnO4^-).',
          keyPoints: [
            { label: 'Correct reduction half-equation MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O', any: ['mno4-?\\s*\\+\\s*8\\s*h\\+?.*5\\s*e-?', '8\\s*h\\+?.{0,40}5\\s*e-?', 'mno4.{0,50}5\\s*e-?.{0,60}mn2'], marks: 1 },
            { label: 'Correct oxidation half-equation Fe^2+ -> Fe^3+ + e^-', any: ['fe2\\+?\\s*(->|→)\\s*fe3\\+?\\s*\\+\\s*e', 'fe\\^?2\\+?.{0,25}fe\\^?3\\+?.{0,25}e-?'], marks: 1 },
            { label: 'Multiplies the iron half-equation by 5 to balance electrons', any: ['5\\s*fe2\\+?', 'five\\s*(fe|iron|electrons)', 'multiply.{0,40}by\\s*5', 'x\\s*5|×\\s*5'], marks: 1 },
            { label: 'Adds half-equations to give MnO4^- + 8H^+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O', any: ['5\\s*fe2\\+?.{0,80}5\\s*fe3\\+?', 'balanced.{0,40}5\\s*fe', 'mno4-?.{0,30}8\\s*h\\+?.{0,40}5\\s*fe2'], marks: 1 },
            { label: 'States ratio n(Fe^2+) : n(MnO4^-) = 5 : 1', any: ['1\\s*:\\s*5|5\\s*:\\s*1', 'ratio.{0,40}(5|five).{0,15}(1|one)', 'five.{0,20}(mol|moles).{0,20}(iron|fe).{0,20}(one|1).{0,20}(mno4|permanganate)'], marks: 1 }
          ],
          model: 'Reduction: MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O. Oxidation: Fe2+ -> Fe3+ + e-. Multiply the iron half-equation by 5 so both half-equations transfer 5 electrons: 5Fe2+ -> 5Fe3+ + 5e-. Add: MnO4- + 8H+ + 5Fe2+ -> Mn2+ + 5Fe3+ + 4H2O. The mole ratio n(Fe2+) : n(MnO4-) is 5 : 1.',
          why: 'Each MnO4- accepts 5 electrons and each Fe2+ supplies 1 electron, so 5 Fe2+ are needed per MnO4-.',
          reteach: 'Balance atoms and charge in each half-equation, multiply to make electrons equal, then add.',
          hint: 'How many electrons does MnO4- accept when it becomes Mn2+?'
        },
        {
          id: 'ic-m1-q5', kind: 'written', marks: 4, topic: 'icho-stoich', topicTitle: 'Stoichiometry and analytical calculations', lessonId: 'icho-stoich-titration',
          prompt: 'Explain why a back titration is used to find the amount of an insoluble solid such as CaCO3 that reacts slowly with acid.',
          keyPoints: [
            { label: 'A measured excess of standard acid is added', any: ['excess.{0,30}(acid|known|hcl)', 'known amount.{0,20}excess', 'measured excess'], marks: 1 },
            { label: 'The excess ensures the solid reacts completely even if it is insoluble or slow', any: ['reacts? (completely|slowly)', 'insoluble|slow reaction|slowly', 'ensure.{0,30}complete'], marks: 1 },
            { label: 'The remaining unreacted acid is titrated with a standard base', any: ['remaining|unreacted|left over|excess acid.{0,40}titrat', 'titrat.{0,40}(remaining|unreacted|excess)'], marks: 1 },
            { label: 'Moles reacted = initial acid − remaining acid, then use stoichiometry', any: ['subtract|initial.{0,40}(minus|remaining)|difference.{0,30}moles|moles.{0,30}(reacted|consumed).{0,40}(initial|minus|difference)'], marks: 1 }
          ],
          model: 'Back titration is used when the solid is insoluble or reacts slowly with acid. A measured excess of standard acid is added so that the solid reacts completely. The remaining unreacted acid is titrated with a standard solution of base. The moles of acid that reacted with the solid equal the initial moles minus the remaining moles; stoichiometry then gives the amount of solid.',
          why: 'You cannot see the endpoint of a solid reacting directly, so you measure the acid left over instead.',
          reteach: 'Add excess acid, let it react fully, titrate what is left, and subtract.',
          hint: 'How can you measure how much acid was used if the solid does not dissolve easily?'
        }
      ]
    },
    {
      id: 'icho-mock-2', track: 'icho', title: 'Thermochemistry and equilibrium', paperCode: 'IChO Mock Paper 2',
      format: 'UKChO/IChO-style training paper · 5 questions · calculations with units and written reasoning', durationMin: 60, date: '2027-02-20',
      instructions: 'Give numerical answers with the unit shown. Use sensible significant figures. For written parts, include the chemistry in your working.',
      questions: [
        {
          id: 'ic-m2-q1', kind: 'objective', marks: 4, topic: 'icho-thermo', topicTitle: 'Thermochemistry and thermodynamics', lessonId: 'icho-thermo-calorimetry',
          question: { type: 'numeric', prompt: '50.0 g of aqueous solution rises in temperature by 8.0 °C. Taking c = 4.18 J g^-1 K^-1, find the heat released in kJ.', answer: 1.67, tolerance: 0.02, unit: 'kJ', unitAliases: ['kJ'], display: '1.67 kJ', why: 'q = mcΔT = 50.0 × 4.18 × 8.0 = 1672 J = 1.672 kJ ≈ 1.67 kJ.', reteach: 'Use q = mcΔT to get joules, then divide by 1000 for kJ.', hint: 'q = m × c × ΔT.' }
        },
        {
          id: 'ic-m2-q2', kind: 'objective', marks: 4, topic: 'icho-thermo', topicTitle: 'Thermochemistry and thermodynamics', lessonId: 'icho-thermo-hess',
          question: { type: 'numeric', prompt: 'Use ΔHf°(CO2) = -393.5, ΔHf°(H2O(l)) = -285.8 and ΔHf°(CH4) = -74.8 kJ mol^-1 to find ΔH° in kJ mol^-1 for CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l).', answer: -890.3, tolerance: 1.5, unit: 'kJ mol^-1', unitAliases: ['kJ mol^-1', 'kJmol^-1', 'kJ mol-1', 'kJmol-1', 'kJ/mol', 'kJ per mol'], display: '-890.3 kJ mol^-1', why: 'ΔH° = [ΔHf(CO2) + 2ΔHf(H2O)] − [ΔHf(CH4) + 2ΔHf(O2)] = [−393.5 + 2(−285.8)] − (−74.8) = −965.1 + 74.8 = −890.3 kJ mol^-1.', reteach: 'Products minus reactants, remembering to multiply each formation enthalpy by its coefficient. O2 has ΔHf = 0.', hint: 'ΔH°rxn = ΣΔHf(products) − ΣΔHf(reactants).' }
        },
        {
          id: 'ic-m2-q3', kind: 'objective', marks: 3, topic: 'icho-thermo', topicTitle: 'Thermochemistry and thermodynamics', lessonId: 'icho-thermo-gibbs',
          question: { type: 'numeric', prompt: 'For a reaction at 298 K, ΔH = +50.0 kJ mol^-1 and ΔS = +150 J K^-1 mol^-1. Calculate ΔG in kJ mol^-1 to 1 decimal place.', answer: 5.3, tolerance: 0.2, unit: 'kJ mol^-1', unitAliases: ['kJ mol^-1', 'kJmol^-1', 'kJ mol-1', 'kJmol-1', 'kJ/mol'], display: '5.3 kJ mol^-1', why: 'ΔG = ΔH − TΔS = 50.0 − 298 × 0.150 = 50.0 − 44.7 = +5.3 kJ mol^-1.', reteach: 'Convert ΔS to kJ K^-1 mol^-1 (divide by 1000) before multiplying by T.', hint: 'ΔG = ΔH − TΔS. Watch the units of entropy.' }
        },
        {
          id: 'ic-m2-q4', kind: 'written', marks: 5, topic: 'icho-equilibria', topicTitle: 'Equilibrium and acid-base chemistry', lessonId: 'icho-eq-lechatelier',
          prompt: 'For N2(g) + 3H2(g) ⇌ 2NH3(g), ΔH = -92 kJ mol^-1. State Le Chatelier’s principle and predict the effect of increasing temperature on the position of equilibrium, the value of Kc and the equilibrium yield of ammonia.',
          keyPoints: [
            { label: 'Le Chatelier: equilibrium shifts to oppose the change', any: ['oppos(e|es|ing)', 'counteract.{0,20}change', 'shift.{0,30}opposite direction'], marks: 1 },
            { label: 'Recognises the forward reaction is exothermic', any: ['forward.{0,30}exothermic', 'exothermic.{0,30}(forward|-92)', 'releases? heat.{0,30}forward', 'ΔH.{0,20}negative.{0,20}forward'], marks: 1 },
            { label: 'Increasing temperature shifts equilibrium in the endothermic (reverse) direction', any: ['reverse|endothermic|to the left|backwards|towards? the reactants'], marks: 1 },
            { label: 'Kc decreases when temperature rises', any: ['k(c|p)?\\s*(decreases|falls|is lower|becomes smaller)', 'decreas\\w*.{0,25}k(c|p)?', 'smaller\\s+k(c|p)?', 'lower\\s+k(c|p)?'], marks: 1 },
            { label: 'Equilibrium yield of ammonia decreases (even though the rate increases)', any: ['yield.{0,40}(decreases|falls|lower|less)', 'lower.{0,40}yield', 'less (ammonia|nh3)', 'decreas\\w*.{0,30}ammonia.{0,20}yield'], marks: 1 }
          ],
          model: 'Le Chatelier’s principle says that a system at equilibrium shifts in the direction that opposes the change. The forward reaction is exothermic because the enthalpy change is -92 kJ mol^-1. Increasing the temperature shifts the equilibrium in the endothermic reverse direction. This decreases the value of Kc and lowers the equilibrium yield of ammonia, although the reaction reaches equilibrium faster.',
          why: 'Raising temperature favours the endothermic direction, which here is the reverse reaction.',
          reteach: 'Decide which direction is endothermic, then apply Le Chatelier: heating shifts that way.',
          hint: 'Is the forward reaction exothermic or endothermic?'
        },
        {
          id: 'ic-m2-q5', kind: 'written', marks: 4, topic: 'icho-equilibria', topicTitle: 'Equilibrium and acid-base chemistry', lessonId: 'icho-eq-buffers',
          prompt: 'Explain how a buffer made from ethanoic acid and sodium ethanoate resists pH change when small amounts of acid or base are added.',
          keyPoints: [
            { label: 'The buffer contains a weak acid and its conjugate base', any: ['weak acid', 'ethanoic acid.{0,40}ethanoate', 'conjugate base', 'ha.{0,20}a-'], marks: 1 },
            { label: 'Added H^+ reacts with A^- (ethanoate) to form HA', any: ['(added|extra|small amount).{0,25}h\\+?.{0,50}(react|combine|a-|ethanoate)|h\\+?.{0,30}(react|combine).{0,25}(a-|ethanoate)|equilibrium shifts left|forms?\\s+ha'], marks: 1 },
            { label: 'Added OH^- reacts with HA to form A^- and water', any: ['(added|extra|small amount).{0,25}(oh-?|hydroxide|base).{0,50}(react|neutralis|ha|acid)|oh-?.{0,25}(react|neutralis).{0,25}ha|forms?\\s+a-'], marks: 1 },
            { label: 'The ratio [A^-]/[HA] changes little, so pH stays close to pKa', any: ['ratio.{0,35}(little|slightly|almost|barely)', 'ph.{0,35}(constant|same|unchanged|resists|close to|almost)', 'near.{0,15}pka'], marks: 1 }
          ],
          model: 'The buffer contains the weak acid HA (ethanoic acid) and its conjugate base A- (ethanoate ions). Added H+ ions react with A- to form HA. Added OH- ions react with HA to form A- and water. These reactions remove most of the added acid or base, so the ratio [A-]/[HA] changes only slightly and the pH stays close to pKa.',
          why: 'The conjugate base mops up added acid and the weak acid mops up added base.',
          reteach: 'Write the equilibrium HA ⇌ H+ + A- and see which side each added ion reacts with.',
          hint: 'What happens to A- when H+ is added, and what happens to HA when OH- is added?'
        }
      ]
    },
    {
      id: 'icho-mock-3', track: 'icho', title: 'Kinetics and electrochemistry', paperCode: 'IChO Mock Paper 3',
      format: 'UKChO/IChO-style training paper · 5 questions · calculations with units and written reasoning', durationMin: 60, date: '2027-03-20',
      instructions: 'Give numerical answers with the unit shown. Use sensible significant figures. For written parts, include the chemistry in your working.',
      questions: [
        {
          id: 'ic-m3-q1', kind: 'objective', marks: 4, topic: 'icho-kinetics', topicTitle: 'Kinetics and electrochemistry', lessonId: 'icho-kin-first-order',
          question: { type: 'numeric', prompt: 'A first-order reaction has a half-life of 25.0 s. Calculate the rate constant k in s^-1 to 3 significant figures. Use ln 2 = 0.693.', answer: 0.0277, tolerance: 0.0005, unit: 's^-1', unitAliases: ['s^-1', 's-1', '/s', 'per s'], display: '0.0277 s^-1', why: 'For a first-order reaction t½ = ln 2 / k, so k = ln 2 / 25.0 = 0.693 / 25.0 = 0.0277 s^-1.', reteach: 'Rearrange t½ = ln 2 / k to k = ln 2 / t½.', hint: 'Use k = ln 2 ÷ half-life.' }
        },
        {
          id: 'ic-m3-q2', kind: 'objective', marks: 3, topic: 'icho-kinetics', topicTitle: 'Kinetics and electrochemistry', lessonId: 'icho-kin-first-order',
          question: { type: 'numeric', prompt: 'A first-order reaction has k = 0.050 s^-1. How many seconds does it take for the concentration to fall to one quarter of its initial value? Use ln 2 = 0.693.', answer: 27.7, tolerance: 0.3, unit: 's', unitAliases: ['s', 'sec', 'seconds?'], display: '27.7 s', why: 'One quarter needs two half-lives. t½ = ln 2 / k = 0.693 / 0.050 = 13.86 s, so two half-lives take 27.72 s ≈ 27.7 s.', reteach: 'One quarter is one half of one half, so multiply the half-life by 2.', hint: 'How many halvings reduce the concentration to one quarter?' }
        },
        {
          id: 'ic-m3-q3', kind: 'objective', marks: 4, topic: 'icho-kinetics', topicTitle: 'Kinetics and electrochemistry', lessonId: 'icho-kin-faraday',
          question: { type: 'numeric', prompt: 'A current of 2.00 A flows for 965 s through aqueous CuSO4. Calculate the mass of copper deposited in g. Use Ar(Cu) = 63.55 and F = 96485 C mol^-1; Cu^2+ + 2e^- -> Cu.', answer: 0.6355, tolerance: 0.01, unit: 'g', unitAliases: ['g', 'grams?'], display: '0.6355 g', why: 'Q = It = 2.00 × 965 = 1930 C. n(e^-) = 1930/96485 = 0.0200 mol. n(Cu) = 0.0200/2 = 0.0100 mol. m = 0.0100 × 63.55 = 0.6355 g.', reteach: 'Use Q = It, then n(e^-) = Q/F, divide by 2 electrons per Cu atom, then multiply by 63.55.', hint: 'Q = It. How many electrons are needed for one copper atom?' }
        },
        {
          id: 'ic-m3-q4', kind: 'written', marks: 5, topic: 'icho-kinetics', topicTitle: 'Kinetics and electrochemistry', lessonId: 'icho-kin-mechanisms',
          prompt: 'The reaction 2NO(g) + O2(g) -> 2NO2(g) has rate law rate = k[NO]^2[O2]. Explain what this suggests about the mechanism and the rate-determining step, and give a possible two-step mechanism.',
          keyPoints: [
            { label: 'The rate-determining (slowest) step controls the rate law', any: ['rate.?determining step', 'slow(est)? step.{0,40}(rate|controls|determines)', 'rate.{0,30}slow(est)?.{0,20}step'], marks: 1 },
            { label: 'Slow step involves two NO molecules and one O2 molecule', any: ['two\\s+no|2\\s*no|two molecules? of no', 'no.{0,20}no.{0,30}o2.{0,20}coulomb|collision.{0,30}(two|no)'], marks: 1 },
            { label: 'Second order in NO and first order in O2', any: ['second order.{0,25}no.{0,80}first order.{0,25}o2', 'order 2.{0,20}no.{0,60}order 1.{0,20}o2', 'second order.{0,20}no.{0,30}first order.{0,20}o2'], marks: 1 },
            { label: 'Proposes a fast pre-equilibrium 2NO ⇌ N2O2 followed by slow N2O2 + O2 -> 2NO2', any: ['n2o2', 'dimer', 'pre.?equilibrium', 'fast equilibrium.{0,60}2\\s*no'], marks: 1 },
            { label: 'Shows this mechanism is consistent with rate = k[NO]^2[O2]', any: ['match(es|ing)?', 'consistent', 'same rate law', 'rate = k\\[no\\]\\^?2\\[o2\\]', 'gives.{0,20}rate.{0,20}k\\[no\\]'], marks: 1 }
          ],
          model: 'The rate law is determined by the slow rate-determining step. The reaction is second order in NO and first order in O2, which suggests that the slow step involves two NO molecules and one O2 molecule. A possible two-step mechanism is a fast pre-equilibrium 2NO ⇌ N2O2, followed by the slow step N2O2 + O2 -> 2NO2. Step 2 has rate proportional to [N2O2][O2], and the fast equilibrium gives [N2O2] proportional to [NO]^2, so the rate law is k[NO]^2[O2], matching the observed rate law.',
          why: 'Only molecules that collide in the slow step appear in the rate law, with their powers as coefficients.',
          reteach: 'The orders 2 in NO and 1 in O2 point to two NO and one O2 in the slow step.',
          hint: 'What collision would produce the observed orders 2 and 1?'
        },
        {
          id: 'ic-m3-q5', kind: 'written', marks: 4, topic: 'icho-kinetics', topicTitle: 'Kinetics and electrochemistry', lessonId: 'icho-kin-nernst',
          prompt: 'Explain why a positive E°cell corresponds to a spontaneous cell reaction, and how the Nernst equation changes the cell potential E when the concentration of products increases.',
          keyPoints: [
            { label: 'E°cell = E°(cathode) − E°(anode)', any: ['ecell.{0,10}=.{0,20}cathode.{0,10}-.{0,20}anode', 'ecathode.{0,15}-.{0,15}eanode', 'e°?cell.{0,10}=.{0,25}cathode'], marks: 1 },
            { label: 'Positive E°cell makes ΔG negative, so the reaction is spontaneous', any: ['positive.{0,35}(spontaneous|delta g|dg|free energy)', 'delta g.{0,25}negative.{0,30}spontaneous', 'dg.{0,20}negative.{0,30}(spontaneous|positive e)', 'spontaneous.{0,30}positive'], marks: 1 },
            { label: 'Nernst equation E = E° − (RT/nF) ln Q (or 0.0592/n log Q at 298 K)', any: ['nernst', 'e\\s*=\\s*e°?.{0,10}-', 'rt/nf', 'ln q', 'log q', '0\\.0592'], marks: 1 },
            { label: 'Increasing products raises Q, so E decreases', any: ['q.{0,140}(e|potential).{0,35}(decreas|lower|falls)', '(e|potential).{0,35}(decreas|lower|falls).{0,100}q', 'increas.{0,50}q.{0,140}(decreas|lower|falls)'], marks: 1 }
          ],
          model: 'E°cell = E°(cathode) - E°(anode). A positive E°cell makes ΔG° = -nFE°cell negative, so the cell reaction is spontaneous. The Nernst equation is E = E° - (RT/nF) ln Q, or at 298 K E = E° - (0.0592/n) log Q. Increasing the product concentration increases Q, and because E = E° - (RT/nF) ln Q, the cell potential E decreases.',
          why: 'ΔG = −nFE, so a positive cell potential means a negative free energy change.',
          reteach: 'Link positive E to negative ΔG, then see that a larger Q subtracts more from E°.',
          hint: 'Is Q products over reactants? What does a larger Q do to ln Q?'
        }
      ]
    },
    {
      id: 'icho-mock-4', track: 'icho', title: 'Inorganic and organic chemistry', paperCode: 'IChO Mock Paper 4',
      format: 'UKChO/IChO-style training paper · 5 questions · calculations with units and written reasoning', durationMin: 60, date: '2027-04-24',
      instructions: 'Give numerical answers with the unit shown. Use sensible significant figures. For written parts, include the chemistry in your working.',
      questions: [
        {
          id: 'ic-m4-q1', kind: 'objective', marks: 3, topic: 'icho-organic', topicTitle: 'Organic chemistry and synthesis', lessonId: 'icho-org-synthesis',
          question: { type: 'numeric', prompt: 'How many constitutional (structural) isomers of C4H9Br exist? Do not count stereoisomers.', answer: 4, tolerance: 0, unit: '', display: '4', why: 'The four constitutional isomers are 1-bromobutane, 2-bromobutane, 1-bromo-2-methylpropane and 2-bromo-2-methylpropane.', reteach: 'Place Br on each different carbon position in butane, then in 2-methylpropane; do not count mirror images.', hint: 'Two isomers come from a straight four-carbon chain and two from a branched chain.' }
        },
        {
          id: 'ic-m4-q2', kind: 'objective', marks: 4, topic: 'icho-organic', topicTitle: 'Organic chemistry and synthesis', lessonId: 'icho-org-alkenes',
          question: { type: 'numeric', prompt: '0.140 g of ethene (M = 28.0 g mol^-1) reacts completely with bromine to form 1,2-dibromoethane (M = 188.0 g mol^-1). Calculate the mass of product in g.', answer: 0.94, tolerance: 0.02, unit: 'g', unitAliases: ['g', 'grams?'], display: '0.94 g', why: 'n(C2H4) = 0.140 / 28.0 = 0.00500 mol. The reaction is 1:1, so n(product) = 0.00500 mol. m = 0.00500 × 188.0 = 0.940 g.', reteach: 'Find moles of ethene, use the 1:1 equation ratio, then multiply by the product molar mass.', hint: 'How many moles is 0.140 g of ethene?' }
        },
        {
          id: 'ic-m4-q3', kind: 'objective', marks: 3, topic: 'icho-inorganic', topicTitle: 'Inorganic and coordination chemistry', lessonId: 'icho-inorg-coordination',
          question: { type: 'typed', prompt: 'Give the oxidation state of chromium in [Cr(NH3)4Cl2]Cl as a number with sign, for example +2.', accept: ['+3', '3+', '+3 ', 'iii', '+III'], why: 'The complex cation is [Cr(NH3)4Cl2]+. NH3 is neutral, each Cl is -1, so x + 4(0) + 2(-1) = +1, giving x = +3.', reteach: 'Let x be the oxidation state of Cr. NH3 is neutral, Cl is -1, and the complex ion has charge +1.', hint: 'The complex cation has overall charge +1 because there is one outer Cl^-.' }
        },
        {
          id: 'ic-m4-q4', kind: 'written', marks: 5, topic: 'icho-organic', topicTitle: 'Organic chemistry and synthesis', lessonId: 'icho-org-haloalkanes',
          prompt: 'Describe the mechanism of hydrolysis of 2-bromo-2-methylpropane with aqueous sodium hydroxide and explain why it follows an SN1 mechanism.',
          keyPoints: [
            { label: 'It is a tertiary haloalkane and forms a stable tertiary carbocation', any: ['tertiary|3°|stable carbocation', 'stable tertiary'], marks: 1 },
            { label: 'Two steps: slow heterolytic C–Br fission gives a carbocation, then fast nucleophile attack', any: ['two.?step', 'slow.{0,50}(ionis|c.?br|carbon.?bromine|break)', 'heterolytic', 'carbocation.{0,30}intermediate'], marks: 1 },
            { label: 'Attack from either side gives a racemic mixture / optically inactive product', any: ['racemic|both sides|either side|optically inactive|planar'], marks: 1 },
            { label: 'Rate is first order and depends only on the haloalkane', any: ['first.?order', 'rate.{0,25}depends only on.{0,25}(haloalkane|2-bromo|substrate)', 'rate = k\\[(haloalkane|r)'], marks: 1 },
            { label: 'SN2 is sterically hindered by the three methyl groups', any: ['sn2.{0,50}(hindered|blocked|steric|slow)', 'steric hindrance', 'three methyl|crowded'], marks: 1 }
          ],
          model: '2-bromo-2-methylpropane is a tertiary haloalkane, so it forms a relatively stable tertiary carbocation. The mechanism is SN1 and has two steps: slow heterolytic fission of the C-Br bond gives a planar carbocation and Br-; then the nucleophile OH- (or water) attacks the carbocation rapidly from either side. Attack from both sides gives a racemic mixture. The rate is first order and depends only on the haloalkane concentration, because only the slow ionisation step controls the rate. SN2 is sterically hindered by the three methyl groups around the carbon.',
          why: 'A tertiary carbocation is stable enough to form first; the planar cation is attacked equally from both faces.',
          reteach: 'Tertiary carbon → stable carbocation → two-step SN1; bulky groups block the one-step SN2 path.',
          hint: 'Why is a tertiary carbocation more stable than a primary one?'
        },
        {
          id: 'ic-m4-q5', kind: 'written', marks: 4, topic: 'icho-inorganic', topicTitle: 'Inorganic and coordination chemistry', lessonId: 'icho-inorg-transition',
          prompt: 'Explain why many transition metal complexes are coloured, using [Cu(H2O)6]^2+ as an example.',
          keyPoints: [
            { label: 'Partially filled d orbitals are split into different energy levels by ligands', any: ['d orbitals?.{0,35}(split|different energy|energy gap)', 'split.{0,25}d orbitals?', 'crystal field', 'partially filled d'], marks: 1 },
            { label: 'Electrons absorb visible light and are promoted between split d orbitals (d–d transition)', any: ['absorb|d.?d transition|promot.{0,25}electron|electron.{0,25}(jump|excited|promot)'], marks: 1 },
            { label: 'The light not absorbed is transmitted or reflected, so the complementary colour is seen', any: ['complementary|transmitted|reflected|remaining light|not absorbed'], marks: 1 },
            { label: 'Different ligands change the splitting energy and therefore the colour', any: ['different ligands?', 'ligand.{0,35}(change|affect|alter).{0,25}(colour|color|splitting|energy gap)', 'energy gap.{0,20}(colour|color)', 'change.{0,20}colour.{0,20}ligand'], marks: 1 }
          ],
          model: 'A transition metal ion such as Cu2+ has partially filled d orbitals. In [Cu(H2O)6]2+, the six water ligands split the five d orbitals into groups of slightly different energy (crystal field splitting). Electrons absorb visible light of the energy needed to jump between the split d orbitals (a d-d transition). The light that is not absorbed is transmitted or reflected, and we see the complementary colour; aqueous copper(II) looks blue because red-orange light is absorbed. Different ligands change the size of the splitting and therefore change the colour.',
          why: 'The energy gap between split d orbitals matches visible light, and the absorbed colour is missing from the light we see.',
          reteach: 'Ligands split the d orbitals; electrons absorb visible light to move between them, so the complementary colour is seen.',
          hint: 'What happens to the five d orbitals when six water ligands surround a Cu2+ ion?'
        }
      ]
    }
  ];
});
