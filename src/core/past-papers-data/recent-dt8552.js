/*
 * Real recent past-paper questions for AQA GCSE Design and Technology 8552
 * (Round 24): Paper 1 Unit 1 Written Paper, June 2024 and June 2025.
 *
 * Every prompt and mark-scheme point was checked against the official AQA
 * question paper and mark scheme PDFs in url / markSchemeUrl. Existing
 * Round 18 questions from June 2023 stay in round18.js. These new questions
 * are mapped course-wide so every dt8552 lesson has 2024/2025 practice and
 * 8 real recent 8552 questions. Level-of-response questions use the real
 * band descriptors in marksNote and OnTask checks the published indicative
 * points.
 */
'use strict';

const Jun24 = {
  board: 'AQA', code: '8552', paperCode: '8552/W', session: 'Jun 2024', year: 2024,
  paperTitle: 'AQA GCSE Design and Technology, Unit 1 Written Paper (8552/W), June 2024',
  url: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.June.AQA-85521-QP-JUN24_PDF/ecc7cb365ea83bac67f7eb0a5cdd1b9153ee7f48.pdf',
  markSchemeUrl: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.June.AQA-85521-MS-JUN24_PDF/f2fe86cddb12ace16039272440a32dbd7110e210.pdf'
};
const Jun25 = {
  board: 'AQA', code: '8552', paperCode: '8552/W', session: 'Jun 2025', year: 2025,
  paperTitle: 'AQA GCSE Design and Technology, Unit 1 Written Paper (8552/W), June 2025',
  url: 'https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvQ2ODk/fb23bd3ad5171cd6010a07354780484d166f5a41.pdf',
  markSchemeUrl: 'https://www.aqa.org.uk/files/fHDU1dLPgDwvQhfFoL9gtc/d94269d1f16efe3680265765b897f3162454934a.pdf'
};

const ALL_DT = ["dt8552-new-emerging-technologies-overview","dt8552-robotics-automation","dt8552-artificial-intelligence","dt8552-internet-of-things","dt8552-wearable-and-smart-devices","dt8552-cad-cam-and-additive-manufacturing","dt8552-energy-generation-overview","dt8552-renewable-energy-sources","dt8552-non-renewable-energy-and-nuclear","dt8552-energy-storage-systems","dt8552-embedded-systems-and-control","dt8552-modern-materials-graphene-carbon-fibre","dt8552-smart-materials-overview","dt8552-shape-memory-and-piezoelectric","dt8552-thermochromic-photochromic-electrochromic","dt8552-composites-and-technical-textiles","dt8552-systems-input-process-output","dt8552-open-and-closed-loop-systems","dt8552-sensors-and-actuators","dt8552-microcontrollers-and-feedback","dt8552-levers-and-moments","dt8552-linkages-and-cams","dt8552-gears-and-pulleys","dt8552-rack-pinion-worm-bevel","dt8552-types-of-motion","dt8552-material-families-overview","dt8552-material-properties","dt8552-stock-forms-and-sustainability","dt8552-selection-factors","dt8552-material-properties-selection","dt8552-standard-components","dt8552-buying-criteria","dt8552-types-of-forces","dt8552-stress-strain-and-reinforcement","dt8552-materials-under-load","dt8552-robot-chassis-forces","dt8552-improving-strength-stiffness","dt8552-durability-corrosion","dt8552-shock-absorption-elasticity","dt8552-adding-functionality","dt8552-six-rs","dt8552-carbon-footprint","dt8552-social-footprint","dt8552-fairtrade-ethics","dt8552-timber-sources","dt8552-metal-sources","dt8552-polymer-sources","dt8552-textile-paper-sources","dt8552-cutting-and-shaping","dt8552-drilling-and-joining","dt8552-heat-treatment","dt8552-moulding-and-forming","dt8552-timber-stock-forms","dt8552-metal-polymer-stock","dt8552-textile-board-stock","dt8552-one-off-batch","dt8552-mass-continuous","dt8552-just-in-time","dt8552-wastage-and-addition","dt8552-forming-and-moulding","dt8552-joining-techniques","dt8552-textiles-and-electronics-processes","dt8552-surface-preparation","dt8552-finishes-and-coatings","dt8552-primary-secondary-data","dt8552-user-research-methods","dt8552-anthropometrics-ergonomics","dt8552-market-research","dt8552-design-for-sustainability","dt8552-circular-economy","dt8552-cost-and-ethical-trade","dt8552-design-influences","dt8552-dieter-rams","dt8552-james-dyson","dt8552-alessi-apple-and-movements","dt8552-design-strategies","dt8552-iterative-user-centred","dt8552-biomimicry-systems-thinking","dt8552-design-fixation","dt8552-sketching-and-annotation","dt8552-isometric-orthographic","dt8552-working-drawings-dimensions","dt8552-cad-and-prototyping","dt8552-prototype-materials","dt8552-modelling-and-testing","dt8552-3d-printing-cnc","dt8552-selecting-for-robot","dt8552-sustainability-in-selection","dt8552-tolerances","dt8552-accuracy-precision","dt8552-quality-control-quality-assurance","dt8552-cutting-lists-nesting","dt8552-material-costing","dt8552-waste-reduction","dt8552-measuring-marking-tools","dt8552-cutting-shaping-tools","dt8552-health-and-safety-workshop","dt8552-hand-and-machine-processes","dt8552-electronics-and-mechanisms-making","dt8552-surface-finish-selection","dt8552-nea-overview-8552","dt8552-robot-design-brief-client","dt8552-robot-specification","dt8552-robot-ideas-and-design-strategies","dt8552-robot-materials-and-components","dt8552-robot-structure-and-drive","dt8552-robot-ball-collection-mechanism","dt8552-robot-control-electronics-programming","dt8552-robot-prototype-making-tolerances","dt8552-robot-testing-and-evaluation","dt8552-nea-documentation-and-evidence","dt8552-nea-final-evaluation-and-improvements"];
const DT_NEA = ["dt8552-nea-overview-8552","dt8552-nea-documentation-and-evidence","dt8552-nea-final-evaluation-and-improvements"];
const ALL_DT_NO_NEA = ALL_DT.filter(function (id) { return DT_NEA.indexOf(id) < 0; });
const NEA_Q = ["dt-8552-jun2024-q01","dt-8552-jun2024-q02","dt-8552-jun2024-q05","dt-8552-jun2025-q11","dt-8552-jun2025-q13","dt-8552-jun2025-q14-1","dt-8552-jun2025-q15","dt-8552-jun2025-q19"];


function W(id, base, ref, prompt, examMarks, marksNote, keyPoints, model, why, reteach, topics) {
  const marks = keyPoints.length;
  return Object.assign({}, base, {
    id: id, subject: 'design-technology', questionRef: ref, prompt: prompt,
    marks: marks, examMarks: examMarks, marksNote: marksNote, questionType: 'written',
    keyPoints: keyPoints, minPoints: marks, model: model, why: why, reteach: reteach,
    topics: topics, lessonIds: ALL_DT_NO_NEA.slice()
  });
}
function kp(label, any) { return { label: label, any: any }; }

module.exports = {
  questions: [
    /* ---------------- June 2024 ---------------- */
    W('dt-8552-jun2024-q01', Jun24, 'Q01',
      'Which one of the following metals is an alloy?\nA Aluminium\nB Brass\nC Iron\nD Tin\n[1 mark]',
      1, 'Official mark scheme: 1 mark for B. No working required.',
      [kp('B — Brass', ['b', 'b brass', 'brass'])],
      'B Brass. Brass is an alloy of copper and zinc; aluminium, iron and tin are not alloys in this question.',
      'The mark scheme gives 1 mark for B Brass. An alloy is a mixture of a metal with one or more other elements.',
      'Recall the common alloys: brass is copper and zinc; steel is iron and carbon. The other options are metals, not alloys.',
      ['alloy', 'metals', 'materials', 'core technical principles']),

    W('dt-8552-jun2024-q02', Jun24, 'Q02',
      'Which one of the following has to be considered when organising the workplace?\nA Fair trade\nB Market pull\nC Technology push\nD Tools and equipment\n[1 mark]',
      1, 'Official mark scheme: 1 mark for D. No working required.',
      [kp('D — Tools and equipment', ['d', 'd tools and equipment', 'tools and equipment'])],
      'D Tools and equipment. Organising the workplace must consider where tools and equipment are stored and used safely and efficiently.',
      'The mark scheme gives 1 mark for D Tools and equipment. Fair trade, market pull and technology push are design/market concepts, not workplace organisation.',
      'Look for the option about the physical workspace and the tools used there.',
      ['workplace', 'tools', 'equipment', 'organisation', 'core technical principles']),

    W('dt-8552-jun2024-q04', Jun24, 'Q04',
      'Figure 1 shows a lever to be used as part of a mechanism. The distance from point A to the fixed pivot is 80 mm. The distance from point B to the fixed pivot is 20 mm. If point A of the lever moves 40 mm clockwise, how far does point B move clockwise?\nA 10 mm\nB 20 mm\nC 30 mm\nD 40 mm\n[1 mark]',
      1, 'Official mark scheme: 1 mark for A (10 mm). The lever moves in proportion to the distance from the pivot: 40 × (20 / 80) = 10 mm.',
      [kp('A — 10 mm', ['a', 'a 10 mm', '10 mm', '10mm'])],
      'A 10 mm. The movement ratio is 20/80 = 1/4, so point B moves 40 ÷ 4 = 10 mm.',
      'The mark scheme gives 1 mark for A 10 mm. The lever is a class-1 lever with the pivot between the effort and load; the movement is proportional to the distance from the pivot.',
      'Use movement at B = movement at A × (distance B to pivot ÷ distance A to pivot) = 40 × 20/80.',
      ['mechanisms', 'levers', 'movement', 'maths', 'core technical principles']),

    W('dt-8552-jun2024-q05', Jun24, 'Q05',
      'Which one of the following is a composite material?\nA Carbon fibre reinforced plastic (CRP)\nB Graphene\nC High impact polystyrene (HIPS)\nD Wool\n[1 mark]',
      1, 'Official mark scheme: 1 mark for A. No working required.',
      [kp('A — Carbon fibre reinforced plastic (CRP)', ['a', 'a carbon fibre reinforced plastic', 'carbon fibre reinforced plastic', 'crp', 'carbon fibre'])],
      'A Carbon fibre reinforced plastic (CRP). CRP is made from carbon fibres held in a polymer resin matrix, so it is a composite.',
      'The mark scheme gives 1 mark for A. Graphene is a modern material, HIPS is a thermoforming polymer and wool is a natural fibre.',
      'A composite is made of two or more materials with different properties combined to make a better material, e.g. carbon fibre in resin.',
      ['composite', 'materials', 'crp', 'core technical principles']),

    W('dt-8552-jun2024-q06', Jun24, 'Q06',
      'A shape has the dimensions: length 120 mm, width 150 mm, depth 170 mm. What is the volume of the shape in mm3?\nA 30 600 mm3\nB 360 000 mm3\nC 3 060 000 mm3\nD 3 600 000 mm3\n[1 mark]',
      1, 'Official mark scheme: 1 mark for C (3 060 000 mm3). Volume = length × width × depth = 120 × 150 × 170.',
      [kp('C — 3 060 000 mm3', ['c', 'c 3 060 000 mm3', '3 060 000', '3060000', '3,060,000', '3060000 mm3'])],
      'C 3 060 000 mm3. 120 × 150 = 18 000; 18 000 × 170 = 3 060 000 mm3.',
      'The mark scheme gives 1 mark for C 3 060 000 mm3. The other options are traps from adding or mis-multiplying the dimensions.',
      'Multiply the three dimensions in order: 120 × 150 × 170. Estimate first: 100 × 150 × 170 is about 2.5 million, so 3.06 million is reasonable.',
      ['volume', 'maths', 'dimensions', 'core technical principles']),

    /* ---------------- June 2025 ---------------- */
    W('dt-8552-jun2025-q11', Jun25, 'Q11',
      'Describe briefly the two material properties below:\nHardness\nStrength\n[4 marks]',
      4, 'Official mark scheme: 2 marks for each property (two simple correct points or one point explained in detail). OnTask checks the published indicative points below.',
      [
        kp('Hardness: difficult to scratch or dent', ['hard to scratch', 'difficult to scratch', 'resists scratching', 'scratch', 'hard to dent', 'difficult to dent', 'resists dent', 'dent']),
        kp('Hardness: hard to cut, abrade or wear away / can cut a softer material', ['hard to cut', 'difficult to cut', 'abrade', 'wear away', 'cut a softer material', 'diamond can cut', 'withstand impact']),
        kp('Strength: can withstand a force without breaking', ['withstand a force', 'withstand force', 'without breaking', 'does not break', 'resists breaking', 'breaking']),
        kp('Strength: can withstand a force without losing stability (for example tensile, compressive, shear, torsion or bending)', ['without losing stability', 'losing stability', 'tensile', 'compressive', 'shear', 'torsion', 'bending', 'withstand a load'])
      ],
      'Hardness is the ability of a material to resist scratching, denting, cutting or wear, or to cut a softer material. Strength is the ability of a material to withstand a force without breaking or losing stability, for example under tension, compression, shear, torsion or bending.',
      'The mark scheme gives up to 2 marks for hardness and up to 2 marks for strength: two simple correct points or one point explained in detail for each property.',
      'Learn hardness as “resists scratching/cutting/wear” and strength as “withstands force without breaking or losing shape”. Give a specific detail for each to reach 2 marks per property.',
      ['material properties', 'hardness', 'strength', 'core technical principles']),

    W('dt-8552-jun2025-q12', Jun25, 'Q12',
      'Explain why some people are opposed to the use of nuclear power to provide energy.\n[4 marks]',
      4, 'Official mark scheme: 3–4 marks for detailed reasons clearly linked to opposition to nuclear power; 1–2 marks for one or two brief reasons or one reason explained in detail. OnTask checks four indicative points.',
      [
        kp('Expensive to build a nuclear plant / costs the taxpayer a lot of money', ['expensive to build', 'cost of building', 'cost the taxpayer', 'costs a lot', 'expensive', 'high cost']),
        kp('Radiation is dangerous to life if there is a leak / long-term health effects', ['radiation', 'dangerous', 'leak', 'health', 'exposure', 'cancer']),
        kp('Environmental disaster if something goes wrong / large areas uninhabitable (e.g. Fukushima)', ['environmental disaster', 'fukushima', 'uninhabitable', 'disaster', 'chernobyl', 'contaminate']),
        kp('Problems dealing with radioactive waste / decommissioning old plants / potential terrorist target', ['waste', 'radioactive waste', 'decommission', 'terrorist', 'terrorism', 'disposal'])
      ],
      'Some people oppose nuclear power because nuclear plants are expensive to build and cost taxpayers money. Radiation is dangerous to life if there is a leak, and people worry about long-term exposure to radiation and health effects. An environmental disaster such as Fukushima can make large areas uninhabitable for hundreds of years. There are also problems dealing with radioactive waste, decommissioning old plants and the risk of a terrorist target.',
      'The mark scheme rewards detailed reasons clearly linked to opposition to nuclear power for energy demands. It lists cost, radiation danger/health, disaster/uninhabitable land, waste, decommissioning and terrorist target as acceptable reasons.',
      'Give two or three developed reasons, not just a list. Explain the risk or consequence of each reason (for example, why radiation is dangerous or why waste is a problem).',
      ['energy', 'nuclear power', 'environment', 'evaluation', 'core technical principles']),

    W('dt-8552-jun2025-q13', Jun25, 'Q13',
      'Describe the characteristics of a material with elastic properties.\n[2 marks]',
      2, 'Official mark scheme: 2 marks for a detailed description about stretching and return; 1 mark for one correct simple point about stretching or return.',
      [
        kp('It can stretch or change shape under force', ['stretch', 'stretches', 'change shape', 'deform', 'under force', 'under load']),
        kp('It returns to its original shape or length when the force is removed', ['return to its original shape', 'returns to its original shape', 'original shape', 'original length', 'returns to original', 'when the force is removed', 'elastic'])
      ],
      'A material with elastic properties can stretch or change shape under a force, and when the force is removed it returns to its original shape or length.',
      'The mark scheme gives 2 marks for a detailed description about stretching and return, and 1 mark for one simple point about stretching or return. No example is needed.',
      'Use both halves of the definition: it stretches under force, and it returns to its original shape when the force is removed.',
      ['material properties', 'elasticity', 'elastic', 'core technical principles']),

    W('dt-8552-jun2025-q14-1', Jun25, 'Q14.1',
      'Give one example of a standard component.\n[1 mark]',
      1, 'Official mark scheme: 1 mark for any one correctly named standard component (for example screws, hinges, rivets, buttons, zips, resistors, switches, batteries, LEDs, springs or gears).',
      [kp('Any correctly named standard component', ['screw', 'screws', 'wood screw', 'hinge', 'hinges', 'rivet', 'rivets', 'pop rivet', 'bolt', 'bolts', 'nut', 'nuts', 'washer', 'washers', 'nail', 'nails', 'button', 'buttons', 'zip', 'zips', 'velcro', 'press stud', 'popper', 'resistor', 'resistors', 'capacitor', 'capacitors', 'switch', 'switches', 'battery', 'bulb', 'led', 'ldr', 'spring', 'springs', 'gear', 'gears', 'paper clip', 'split pin', 'drawing pin', 'paper fastener'])],
      'Any one standard component, for example a screw, hinge, rivet, button, zip, resistor, switch, battery, spring or gear.',
      'The mark scheme accepts any correctly named standard component from its indicative list, including screws, hinges, rivets, buttons, zips, resistors, switches, batteries, LEDs, springs and gears.',
      'Name one everyday pre-made part used in assembly. A standard component is a ready-made part bought in rather than made from scratch.',
      ['standard components', 'manufacturing', 'assembly', 'specialist technical principles']),

    W('dt-8552-jun2025-q15', Jun25, 'Q15',
      'A company mass produces a product at the rate of 22 000 items a day. In holidays this reduces to 4500 items per day. Calculate how much production has fallen as a percentage. Give your answer to the nearest whole per cent. Show your working.\n[4 marks]',
      4, 'Official mark scheme: 4 marks for a correct calculation with working; answer 80%. It accepts either method: difference 17 500, fraction 17 500/22 000 = 0.7954..., percentage 79.54%, answer 80%; or reduction 4500/22 000 = 0.2045..., 20.45%, 100 - 20.45 = 79.55%, answer 80%.',
      [
        kp('Finds the fall in production: 22 000 − 4500 = 17 500 (or finds 4500/22 000)', ['17 500', '17500', '22 000 - 4500', '22000 - 4500', '4500/22 000', '4500/22000', '0.2045']),
        kp('Writes the fall as a fraction or decimal of the original: 17 500/22 000 = 0.7954... (or 0.2045...)', ['17 500/22 000', '17500/22000', '0.7954', '0.795', '35/44', '0.2045', '9/44']),
        kp('Converts to a percentage: 0.7954 × 100 = 79.54% (or 20.45%)', ['79.54', '79.5', '79.55', '20.45', '20.5']),
        kp('Rounds to the nearest whole per cent: 80%', ['80%', '80 %', '80 percent', 'answer 80', '= 80'])
      ],
      'Fall in production = 22 000 − 4500 = 17 500. As a fraction of the original: 17 500 / 22 000 = 0.7954...; as a percentage: 0.7954... × 100 = 79.54...%, which rounds to 80%. So production has fallen by 80% to the nearest whole per cent.',
      'The mark scheme awards 1 mark for the difference 17 500 (or the fraction 4500/22 000), 1 mark for the decimal/fraction, 1 mark for the percentage and 1 mark for the final answer 80%. A correct answer of 80% with no working still gets full marks.',
      'Find the difference first (22 000 − 4500). Divide by the original 22 000, multiply by 100, then round to the nearest whole number. Check: 80% of 22 000 is 17 600, close to the fall of 17 500.',
      ['maths', 'percentages', 'production', 'calculation', 'specialist technical principles']),

    W('dt-8552-jun2025-q19', Jun25, 'Q19',
      'Products are made using different scales of production:\n• batch\n• continuous\n• mass\n• prototype.\nAnalyse and evaluate the different scales of production a manufacturer can use. Give examples of products in your answer.\n[8 marks]',
      8, 'Official mark scheme: level-of-response 8 marks. Level 3 (7–8) detailed analysis and evaluation of all scales with examples; Level 2 (5–6) good analysis/evaluation; Level 1 (1–4) limited points. A response with no product examples is capped at 6 marks. OnTask checks the four scales and examples.',
      [
        kp('Prototype / one-off production: a single unique product made to test a design, e.g. a Formula 1 car part or a bespoke wedding dress', ['prototype', 'one-off', 'one off', 'single product', 'bespoke', 'formula 1', 'wedding dress']),
        kp('Batch production: groups of identical products made in batches, e.g. bread, furniture or clothing in different sizes/colours', ['batch', 'batches', 'bread', 'furniture', 'clothing', 'coats', 'shoes']),
        kp('Mass production: large numbers of identical products on a production line, e.g. mobile phones, cars or TVs', ['mass production', 'mass', 'mobile phone', 'cars', 'television', 'tvs', 'production line']),
        kp('Continuous production: 24-hour production of a continuous flow of the same product, e.g. paper, steel, cement or plastic bottles', ['continuous', '24-hour', '24 hour', 'paper', 'steel', 'cement', 'plastic bottles', 'bottles'])
      ],
      'Prototype production makes a single unique item to test a design, such as a bespoke racing part or a wedding dress. Batch production makes a set number of identical items, such as bread or furniture, so the manufacturer can change colour or size between batches. Mass production makes large numbers of identical products on a production line, such as mobile phones or cars, which lowers unit cost but needs high capital investment. Continuous production runs 24 hours a day to make a continuous flow of one product, such as paper, steel or plastic bottles, and is only economic at very high volume.',
      'The mark scheme uses an 8-mark level-of-response grid: 7–8 marks for detailed analysis and evaluation of all four scales with examples; 5–6 for good analysis/evaluation; 3–4 for some analysis; 1–2 for limited points. A response with no product examples is capped at 6 marks.',
      'Cover all four scales and give at least one product example for each. Evaluate as well as describe: compare unit cost, setup time, flexibility and volume for each scale.',
      ['scales of production', 'batch', 'mass', 'continuous', 'prototype', 'evaluation', 'specialist technical principles'])
  ].map(function (q) {
    if (NEA_Q.indexOf(q.id) >= 0) q.lessonIds = q.lessonIds.concat(DT_NEA);
    return q;
  })
};
