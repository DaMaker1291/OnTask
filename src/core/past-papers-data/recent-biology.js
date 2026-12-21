/*
 * Round 24 real recent past-paper questions for Edexcel International GCSE
 * Biology (4BI1), June 2023, June 2024 and June 2025 Paper 1B and Paper 2B.
 * Every prompt is from the official question paper PDF in `url`; every mark
 * point and model answer is from the official mark scheme PDF in
 * `markSchemeUrl`. All PDFs were downloaded and read before writing this file.
 */
'use strict';

const BASE = 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Biology/2017/Exam-materials/';
function paper(paperCode, session, year, qp, ms) {
  return {
    board: 'Edexcel', code: '4BI1', paperCode: paperCode, session: session, year: year,
    paperTitle: 'Pearson Edexcel International GCSE Biology, Paper ' + paperCode.split('/')[1] + ' (4BI1/' + paperCode.split('/')[1] + ')',
    url: BASE + qp, markSchemeUrl: BASE + ms
  };
}

const Jun23_1B = paper('4BI1/1B', 'Jun 2023', 2023, '4bi1-1b-que-20230517.pdf', '4bi1-1b-rms-20230824.pdf');
const Jun23_2B = paper('4BI1/2B', 'Jun 2023', 2023, '4bi1-2b-que-20230610.pdf', '4bi1-2b-rms-20230824.pdf');
const Jun24_1B = paper('4BI1/1B', 'Jun 2024', 2024, '4bi1-1b-que-20240511.pdf', '4bi1-1b-rms-20240822.pdf');
const Jun24_2B = paper('4BI1/2B', 'Jun 2024', 2024, '4bi1-2b-que-20240608.pdf', '4bi1-2b-rms-20240822.pdf');
const Jun25_1B = paper('4BI1/1B', 'Jun 2025', 2025, '4bi1-1b-que-20250514.pdf', '4bi1-1b-rms-20250821.pdf');
const Jun25_2B = paper('4BI1/2B', 'Jun 2025', 2025, '4bi1-2b-que-20250610.pdf', '4bi1-2b-rms-20250821.pdf');

const U1 = [
  'biology-course-characteristics-living-organisms', 'biology-course-variety-plants-animals',
  'biology-course-variety-fungi-protoctists', 'biology-course-prokaryotes-bacteria', 'biology-course-pathogens'
];
const U2 = [
  'biology-course-cell-structure', 'biology-course-cell-organelles', 'biology-course-cell-differentiation',
  'biology-course-stem-cells', 'biology-course-stem-cell-ethics', 'biology-course-biological-molecules',
  'biology-course-food-tests-practical', 'biology-course-enzymes-basics', 'biology-course-enzyme-action',
  'biology-course-enzyme-temperature-practical', 'biology-course-enzyme-temperature-ph', 'biology-course-enzyme-ph-practical',
  'biology-course-diffusion-osmosis', 'biology-course-active-transport', 'biology-course-exchange-surfaces-sav',
  'biology-course-osmosis-practical'
];
const U3 = [
  'biology-course-photosynthesis-equation', 'biology-course-photosynthesis-limiting-factors',
  'biology-course-leaf-structure-gas-exchange', 'biology-course-mineral-ions', 'biology-course-photosynthesis-practical',
  'biology-course-balanced-diet', 'biology-course-macronutrients', 'biology-course-vitamins-minerals-fibre-water',
  'biology-course-alimentary-canal-enzymes', 'biology-course-peristalsis', 'biology-course-bile-liver-gallbladder',
  'biology-course-villi-absorption', 'biology-course-energy-in-food-practical'
];
const U4 = [
  'biology-course-aerobic-respiration', 'biology-course-anaerobic-respiration', 'biology-course-respiration-practical',
  'biology-course-plant-gas-exchange', 'biology-course-leaf-gas-exchange', 'biology-course-stomata',
  'biology-course-net-gas-exchange-day-night', 'biology-course-hydrogencarbonate-practical',
  'biology-course-gas-exchange-alveoli', 'biology-course-breathing-mechanism', 'biology-course-ventilation-exercise',
  'biology-course-smoking-health', 'biology-course-breathing-practical', 'biology-course-transport-needs',
  'biology-course-xylem-phloem', 'biology-course-root-hair-uptake', 'biology-course-transpiration-factors',
  'biology-course-potometer-practical'
];
const U5 = [
  'biology-course-blood-composition', 'biology-course-red-blood-cells', 'biology-course-white-blood-cells-immunity',
  'biology-course-vaccination-immunity', 'biology-course-platelets-blood-clotting', 'biology-course-heart-structure',
  'biology-course-heartbeat-cardiac-cycle', 'biology-course-coronary-heart-disease', 'biology-course-blood-vessels',
  'biology-course-circulation-double'
];
const U6 = [
  'biology-course-flower-structure', 'biology-course-pollination', 'biology-course-insect-wind-pollination',
  'biology-course-pollen-tube-fertilisation', 'biology-course-seed-germination-practical',
  'biology-course-germination-conditions', 'biology-course-runners-cuttings', 'biology-course-human-reproductive-system',
  'biology-course-menstrual-cycle', 'biology-course-menstrual-hormones-fsh-lh', 'biology-course-fertilisation-pregnancy',
  'biology-course-placenta-amniotic-fluid', 'biology-course-secondary-sexual-characteristics'
];
const U7 = [
  'biology-course-inheritance-basics', 'biology-course-dna-structure', 'biology-course-protein-synthesis',
  'biology-course-monohybrid-inheritance', 'biology-course-codominance', 'biology-course-polygenic-inheritance',
  'biology-course-monohybrid-practice', 'biology-course-pedigrees', 'biology-course-sex-determination',
  'biology-course-mitosis', 'biology-course-meiosis', 'biology-course-diploid-haploid', 'biology-course-variation',
  'biology-course-mutation', 'biology-course-mutation-protein', 'biology-course-mutation-effects-mutagens',
  'biology-course-darwin-natural-selection', 'biology-course-antibiotic-resistance'
];
const U8 = [
  'biology-course-ecology-levels', 'biology-course-quadrats-practical', 'biology-course-biodiversity',
  'biology-course-biodiversity-quadrats-practical', 'biology-course-biotic-abiotic-factors',
  'biology-course-trophic-levels-food-chains', 'biology-course-pyramids-energy-transfer',
  'biology-course-ten-percent-rule', 'biology-course-carbon-cycle', 'biology-course-nitrogen-cycle',
  'biology-course-air-pollution', 'biology-course-greenhouse-gases', 'biology-course-human-greenhouse-contributions',
  'biology-course-global-warming', 'biology-course-water-pollution-sewage', 'biology-course-eutrophication',
  'biology-course-deforestation'
];
const U9 = [
  'biology-course-glasshouses', 'biology-course-greenhouse-control', 'biology-course-fertiliser',
  'biology-course-pest-control', 'biology-course-yeast-bread', 'biology-course-yeast-practical',
  'biology-course-yoghurt-lactobacillus', 'biology-course-industrial-fermenter', 'biology-course-fish-farming',
  'biology-course-selective-breeding-plants', 'biology-course-selective-breeding-animals',
  'biology-course-genetic-engineering-basics', 'biology-course-genetic-engineering-insulin',
  'biology-course-micropropagation-process', 'biology-course-micropropagation-commercial', 'biology-course-dolly-cloning'
];

function kp(label, any) { return { label: label, any: any }; }
function W(id, base, ref, prompt, marks, keyPoints, model, why, reteach, topics, lessonIds) {
  return Object.assign({}, base, {
    id: 'bio4bi1-r24-' + id, subject: 'biology', questionRef: ref, prompt: prompt,
    marks: marks, examMarks: marks, questionType: 'written', keyPoints: keyPoints,
    minPoints: marks, model: model, why: why, reteach: reteach, topics: topics, lessonIds: lessonIds
  });
}

module.exports = {
  questions: [
    /* ===================== Unit 1: nature and variety of living organisms ===================== */
    W('jun23-1b-q1ai', Jun23_1B, 'Q1(a)(i)',
      'All living organisms share characteristics. State two characteristics that all living organisms share. (2 marks)',
      2,
      [
        kp('Any one of nutrition, respiration or excretion', ['nutrition', 'food', 'respire', 'respiration', 'excrete', 'excretion']),
        kp('Any one of response to surroundings, movement, homeostasis, reproduction or growth', ['respond', 'sensitivity', 'move', 'movement', 'homeostasis', 'internal conditions', 'reproduce', 'reproduction', 'grow', 'growth', 'develop'])
      ],
      'Any two of: require nutrition/food; respire; excrete waste; respond to surroundings/sensitivity; move; control internal conditions/homeostasis; reproduce; grow/develop. For example, all living organisms respire and reproduce.',
      'The mark scheme awards 1 mark for each valid shared characteristic, up to 2 marks.',
      'Recall the list of life processes: nutrition, respiration, excretion, sensitivity, movement, homeostasis, reproduction and growth.',
      ['characteristics of living organisms', 'life processes', 'living organisms', 'variety of living organisms'], U1),
    W('jun23-1b-q1bii', Jun23_1B, 'Q1(b)(ii)',
      'Viruses are pathogens but not living organisms. Give three differences between the structure of viruses and bacteria. (3 marks)',
      3,
      [
        kp('Viruses are smaller than bacteria', ['smaller', 'size', 'small']),
        kp('Viruses have a protein coat and no cell wall or cell membrane; bacteria have a cell wall and cell membrane', ['protein coat', 'no cell wall', 'no cell membrane', 'cell wall', 'cell membrane']),
        kp('Viruses have no cytoplasm, organelles or ribosomes and no plasmids or flagella; bacteria have cytoplasm, ribosomes, plasmids and may have flagella', ['no cytoplasm', 'no organelles', 'no ribosomes', 'no plasmids', 'no flagella', 'cytoplasm', 'plasmids', 'flagella', 'ribosomes'])
      ],
      'Viruses are much smaller than bacteria. A virus has a protein coat and no cell wall or cell membrane, whereas a bacterium has a cell wall and cell membrane. A virus has no cytoplasm, organelles or ribosomes and no plasmids or flagella; a bacterium has cytoplasm, ribosomes and plasmids and may have flagella.',
      'The mark scheme accepts any three valid structural differences between viruses and bacteria.',
      'Compare a virus with a bacterial cell: size, outer covering, and internal structures such as cytoplasm, ribosomes, plasmids and flagella.',
      ['viruses', 'bacteria', 'pathogens', 'cell structure', 'prokaryotes'], U1),
    W('jun25-1b-q1d', Jun25_1B, 'Q1(d)',
      'Euglena is a microorganism that lives in water. The diagram shows Euglena with structures labelled, including U (a mitochondrion) and R (a flagellum). Explain which two labelled structures allow Euglena to move through water. Refer to the diagram and your own knowledge in your answer. (3 marks)',
      3,
      [
        kp('Mitochondrion (U) is present', ['mitochondrion', 'mitochondria', 'structure u', 'u']),
        kp('The mitochondrion carries out respiration to release energy / provide ATP', ['respiration', 'releases energy', 'release energy', 'atp', 'provides energy']),
        kp('Flagellum (R) is present to move through water', ['flagellum', 'flagella', 'tail', 'structure r', 'r'])
      ],
      'Structure U is a mitochondrion. It carries out respiration to release energy (ATP) for movement. Structure R is a flagellum (tail), which moves or beats to push Euglena through water.',
      'The mark scheme awards marks for naming the mitochondrion (U) and its role in respiration/energy release, and for naming the flagellum (R) as the structure for movement.',
      'For movement, a cell needs energy from the mitochondrion and a structure that pushes against the water. Name both labelled structures.',
      ['euglena', 'protoctists', 'mitochondrion', 'flagellum', 'movement', 'respiration'], U1),

    /* ===================== Unit 2: cells, molecules and movement ===================== */
    W('jun23-1b-q3ci', Jun23_1B, 'Q3(c)(i)',
      'Animal cells, unlike plant cells, do not have a cell wall. Explain how this difference affects red blood cells when placed in distilled water. (3 marks)',
      3,
      [
        kp('Water enters the red blood cell by osmosis', ['water enters', 'osmosis', 'water moves in']),
        kp('Water moves from a higher water potential outside to a lower water potential inside the cell', ['higher water potential', 'high water potential', 'lower water potential', 'low water potential', 'water potential gradient', 'high concentration of water', 'low concentration of water', 'lower concentration of water']),
        kp('The cell cannot prevent expansion, so it swells and bursts', ['expands', 'expanding', 'swells', 'burst', 'bursts', 'cannot prevent expansion', 'no cell wall to stop it expanding', 'swells and bursts'])
      ],
      'Water enters the red blood cell by osmosis from the distilled water, which has a higher water potential than the cell. Because the animal cell has no cell wall to stop it expanding, the cell swells and bursts.',
      'The mark scheme accepts three of: water enters by osmosis; a correct statement about water potential or water concentration; the cell expands/swells because it cannot prevent expansion; the animal cell bursts.',
      'Remember that an animal cell has no cell wall. Water moves in by osmosis and the membrane cannot stop the cell swelling.',
      ['osmosis', 'red blood cells', 'cell wall', 'distilled water', 'bursting', 'animal cells'], U2),
    W('jun25-2b-q6aii', Jun25_2B, 'Q6(a)(ii)',
      'Apples contain an enzyme called phenol oxidase. When apple tissue is exposed to oxygen in the air, this enzyme turns the apple tissue brown. A student investigates the effect of pH on the time taken for apple pulp to turn brown. Explain why the change in pH affects the time taken for the apple pulp to turn brown. (3 marks)',
      3,
      [
        kp('The optimum pH for this enzyme is pH 7', ['optimum ph', 'ph 7', 'optimal ph']),
        kp('Changing pH away from the optimum causes the enzyme to denature', ['denature', 'denatured']),
        kp('The shape of the active site changes so the substrate no longer fits / forms fewer enzyme-substrate complexes', ['active site', 'shape changes', 'substrate does not fit', 'no longer complementary', 'enzyme-substrate complex', 'enzyme substrate complex'])
      ],
      'The optimum pH for phenol oxidase is pH 7. At pH values away from the optimum the enzyme denatures: the shape of the active site changes, so the substrate no longer fits and fewer enzyme-substrate complexes form. The reaction is slower, so the pulp takes longer to turn brown.',
      'The mark scheme gives marks for stating that the optimum pH is 7, that pH causes the enzyme to denature, and that the active site shape changes so the substrate does not fit.',
      'Link pH to enzyme shape: changing pH changes bonds in the enzyme, so the active site is no longer complementary to the substrate.',
      ['enzymes', 'ph', 'denaturation', 'active site', 'phenol oxidase', 'apple'], U2),
    W('jun24-2b-q3bi', Jun24_2B, 'Q3(b)(i)',
      'Isotonic drinks are often used to rehydrate athletes after exercise. A scientist exercises three athletes for one hour. One athlete has no drink; the second drinks 1000 cm3 of pure water; the third drinks 1000 cm3 of isotonic drink. One hour later the athlete who had no drink produced 100 cm3 of very dark yellow urine. Explain the results shown for the athlete who consumed no drink. (3 marks)',
      3,
      [
        kp('Blood concentration increases / there is less water in the blood', ['blood concentration increases', 'concentrated blood', 'less water in blood', 'blood becomes more concentrated', 'more concentrated', 'lower water content', 'dehydration']),
        kp('The hypothalamus or pituitary gland detects this and releases ADH', ['hypothalamus', 'pituitary', 'adH', 'adH released', 'anti-diuretic hormone']),
        kp('The collecting duct becomes more permeable, so more water is reabsorbed and less urine is produced', ['collecting duct', 'permeable', 'water reabsorption', 'more water reabsorbed', 'less urine', 'small volume of urine', 'concentrated urine'])
      ],
      'With no drink, the athlete loses water by sweating, so the blood becomes more concentrated. The hypothalamus/pituitary gland detects this and releases ADH. The collecting duct becomes more permeable, so more water is reabsorbed into the blood and a small volume of very dark, concentrated urine is produced.',
      'The mark scheme gives marks for: increased blood concentration/less water in blood; detection by the hypothalamus or pituitary gland; release of ADH; the collecting duct becoming permeable; increased water reabsorption so less urine is produced.',
      'Follow the control pathway: water loss raises blood concentration, ADH is released, the collecting duct reabsorbs more water, and urine becomes small and dark.',
      ['homeostasis', 'adH', 'water balance', 'urine', 'kidneys', 'dehydration', 'exercise'], U2),

    /* ===================== Unit 3: nutrition in plants and humans ===================== */
    W('jun24-1b-q9aii', Jun24_1B, 'Q9(a)(ii)',
      'Students investigate the effect of mineral ions on plant growth using complete mineral solutions A, B, C and D, lacking no ion, nitrate, magnesium and iron respectively. Explain why the students used complete mineral solution rather than distilled water to compare the effects of lacking a mineral ion. (2 marks)',
      2,
      [
        kp('The complete solution contains all minerals, so plants grow normally / ideally', ['complete solution', 'all minerals', 'normal growth', 'ideal growth', 'grow normally']),
        kp('Distilled water has no minerals, so any difference in growth can be attributed to the one missing mineral', ['distilled water contains no minerals', 'no minerals', 'lacking all minerals', 'would not grow normally', 'difference in growth', 'missing one mineral', 'missing mineral'])
      ],
      'The complete mineral solution contains all the minerals a plant needs, so the plants grow normally. Distilled water contains no minerals and the plant would lack all of them, so using the complete solution means any difference in growth in B, C or D can be attributed to the one missing mineral ion.',
      'The mark scheme awards 1 mark for the complete solution containing all minerals/producing normal growth, and 1 mark for distilled water containing no minerals so differences are due to the single missing ion.',
      'Think about the control: a complete solution gives normal growth, so a plant missing one ion can be compared fairly with it.',
      ['mineral ions', 'plant growth', 'control', 'distilled water', 'nitrate', 'magnesium', 'iron'], U3),
    W('jun25-1b-q3c', Jun25_1B, 'Q3(c)',
      'Plants need mineral ions as well as carbon dioxide and water. Give the functions of two named mineral ions that a plant needs. (4 marks)',
      4,
      [
        kp('Names a first mineral ion, such as nitrate, magnesium, iron, phosphate, calcium or potassium', ['nitrate', 'nitrogen', 'magnesium', 'iron', 'phosphate', 'phosphorus', 'calcium', 'potassium']),
        kp('Gives a correct function for the first mineral ion, such as making amino acids/proteins or chlorophyll/photosynthesis', ['amino acid', 'amino acids', 'protein', 'proteins', 'enzymes', 'dna', 'chlorophyll', 'chloroplast', 'chloroplasts', 'photosynthesis', 'atp', 'cell membrane', 'cell wall', 'water balance', 'respiration']),
        kp('Names a second, different mineral ion', ['nitrate', 'nitrogen', 'magnesium', 'iron', 'phosphate', 'phosphorus', 'calcium', 'potassium']),
        kp('Gives a correct function for the second mineral ion', ['amino acid', 'amino acids', 'protein', 'proteins', 'enzymes', 'dna', 'chlorophyll', 'chloroplast', 'chloroplasts', 'photosynthesis', 'atp', 'cell membrane', 'cell wall', 'water balance', 'respiration'])
      ],
      'Nitrate ions are needed to make amino acids, proteins, enzymes and DNA. Magnesium ions are needed to make chlorophyll for photosynthesis. Other correct answers include iron for chlorophyll, phosphate for DNA/ATP/cell membranes, calcium for cell walls and potassium for water balance and enzymes.',
      'The mark scheme awards 1 mark for each named mineral ion and 1 mark for its correct function, for two different mineral ions (4 marks maximum).',
      'Learn two mineral ions with their job: nitrate for amino acids/proteins and magnesium for chlorophyll/photosynthesis.',
      ['mineral ions', 'nitrate', 'magnesium', 'chlorophyll', 'photosynthesis', 'plant nutrition'], U3),
    W('jun23-1b-q7e', Jun23_1B, 'Q7(e)',
      'Lipase digests lipid into fatty acids and glycerol. The fatty acids change the pH of the mixture. A student investigates the effect of temperature on the time taken for the mixture to lose its pink colour. Explain why increasing temperature affects the time taken for the contents of the test tube to lose the pink colour. (4 marks)',
      4,
      [
        kp('Increasing temperature increases kinetic energy / molecules move faster / more collisions / more enzyme-substrate complexes form', ['kinetic energy', 'molecules move faster', 'more collisions', 'enzyme substrate complex', 'enzyme-substrate complex', 'more enzyme substrate complexes']),
        kp('So the reaction is faster and the time to lose the pink colour decreases', ['time decreases', 'faster', 'quicker', 'less time', 'reaction quicker', 'rate increases']),
        kp('Up to the optimum temperature', ['optimum temperature', 'optimum temp']),
        kp('Above the optimum the enzyme denatures: bonds in the active site break and the active site changes shape so the substrate no longer fits', ['denature', 'denatured', 'active site changes shape', 'active site breaks', 'substrate can no longer fit', 'no longer complementary', 'bonds break'])
      ],
      'As temperature increases, the molecules gain kinetic energy and move faster, so there are more collisions and more enzyme-substrate complexes form. The reaction is faster, so the time to lose the pink colour decreases. This happens up to the optimum temperature. Above the optimum, bonds in the active site break and the enzyme denatures; the active site changes shape and the substrate no longer fits, so the time increases again.',
      'The mark scheme accepts four of: increased kinetic energy/more collisions/more enzyme-substrate complexes; time decreases; up to the optimum temperature; bonds break/enzyme denatures; active site changes shape so substrate cannot fit.',
      'Describe the rise to the optimum using collision theory, then the fall after the optimum using denaturation of the active site.',
      ['enzymes', 'temperature', 'lipase', 'digestion', 'rate of reaction', 'denaturation', 'optimum temperature'], U3),

    /* ===================== Unit 4: respiration, gas exchange and plant transport ===================== */
    W('jun24-1b-q4a', Jun24_1B, 'Q4(a)',
      'A respirometer is used to measure the rate of respiration in small organisms. Give the balanced chemical symbol equation for aerobic respiration. (2 marks)',
      2,
      [
        kp('Correct reactants and products: C6H12O6 + 6O2 -> 6CO2 + 6H2O', ['c6h12o6 + 6o2', '6co2 + 6h2o', 'c6h12o6+6o2', '6co2+6h2o']),
        kp('Equation is balanced, including 6O2, 6CO2 and 6H2O', ['c6h12o6 + 6o2 -> 6co2 + 6h2o', 'c6h12o6 + 6o2 → 6co2 + 6h2o', 'c6h12o6 + 6o2 = 6co2 + 6h2o'])
      ],
      'C6H12O6 + 6O2 -> 6CO2 + 6H2O',
      'The mark scheme gives 2 marks for the balanced symbol equation. An unbalanced equation with correct symbols scores 1 mark; no credit for a word equation.',
      'Write glucose plus oxygen reacting to give carbon dioxide plus water, then count atoms and balance with 6O2, 6CO2 and 6H2O.',
      ['aerobic respiration', 'respiration equation', 'glucose', 'oxygen', 'respirometer'], U4),
    W('jun24-1b-q4bi', Jun24_1B, 'Q4(b)(i)',
      'A respirometer measures the rate of respiration in germinating seeds. Soda lime is used to absorb carbon dioxide. Explain why carbon dioxide needs to be absorbed by the soda lime when measuring the rate of aerobic respiration. (2 marks)',
      2,
      [
        kp('Carbon dioxide is produced/released during respiration', ['carbon dioxide is produced', 'co2 is produced', 'carbon dioxide released', 'co2 released', 'produces carbon dioxide']),
        kp('Without soda lime the carbon dioxide would move the bubble, so only oxygen consumption is measured', ['bubble would not move', 'co2 also moves', 'shifts bubble', 'only oxygen consumption measured', 'oxygen consumption measured', 'only oxygen measured', 'would also move the bubble', 'measures only the oxygen consumed'])
      ],
      'Carbon dioxide is produced during aerobic respiration. If it were not absorbed by the soda lime, it would also move the bubble. Absorbing it means the bubble movement measures only the oxygen consumed.',
      'The mark scheme awards marks for carbon dioxide being produced and for the fact that removing it means only oxygen consumption is measured (otherwise the bubble would not move or would shift).',
      'The respirometer measures a change in gas volume. Remove the carbon dioxide so the volume change is due only to oxygen used.',
      ['respiration', 'respirometer', 'soda lime', 'carbon dioxide', 'oxygen consumption'], U4),
    W('jun23-2b-q2c', Jun23_2B, 'Q2(c)',
      'A student investigates water uptake and water loss by a plant shoot using a measuring cylinder, oil and a balance. Explain why the rate of water loss would be different if a working fan is placed in front of the plant shoot. (3 marks)',
      3,
      [
        kp('The fan increases transpiration / evaporation / the rate of water loss', ['more transpiration', 'more evaporation', 'higher water loss', 'faster water loss', 'increases transpiration', 'increases evaporation', 'increases the rate of transpiration']),
        kp('Moving air blows away water vapour / removes still or humid air from around the leaves', ['blows water away', 'moves water away', 'removes still air', 'removes humid air', 'keeps air dry', 'blows water vapour away', 'removes still, humid air']),
        kp('This increases or maintains a steeper diffusion/concentration gradient', ['steeper diffusion gradient', 'steeper concentration gradient', 'maintains concentration gradient', 'increases concentration gradient', 'diffusion gradient', 'water potential gradient'])
      ],
      'A working fan increases the rate of transpiration. Moving air blows water vapour away from the leaves and removes still, humid air. This keeps a steep diffusion gradient between the inside of the leaf and the air, so water evaporates and is lost faster.',
      'The mark scheme gives marks for more transpiration/evaporation, for the wind removing still or humid air, and for increasing or maintaining the diffusion/concentration gradient.',
      'Wind does not supply energy; it removes water vapour so the diffusion gradient stays steep.',
      ['transpiration', 'water loss', 'wind', 'diffusion gradient', 'plant transport'], U4),

    /* ===================== Unit 5: human transport and circulation ===================== */
    W('jun23-1b-q5a', Jun23_1B, 'Q5(a)',
      'Red blood cells and white blood cells are two of the components found in human blood. State two other components of blood. (2 marks)',
      2,
      [
        kp('Plasma', ['plasma']),
        kp('Platelets', ['platelets', 'platelet'])
      ],
      'Plasma and platelets are two other components of blood.',
      'The mark scheme awards 1 mark for plasma and 1 mark for platelets.',
      'Blood has four main components: red blood cells, white blood cells, platelets and plasma.',
      ['blood', 'blood components', 'plasma', 'platelets'], U5),
    W('jun24-1b-q7a', Jun24_1B, 'Q7(a)',
      'Human blood contains red blood cells and white blood cells. Give three differences in structure between red blood cells and white blood cells. (3 marks)',
      3,
      [
        kp('Red blood cells have no nucleus; white blood cells have a nucleus', ['red cell has no nucleus', 'no nucleus', 'white cell has nucleus', 'white cell has a nucleus']),
        kp('Red blood cells are biconcave discs; white blood cells have an irregular shape / are not biconcave', ['biconcave', 'biconcave disc', 'irregular shape', 'not biconcave']),
        kp('Red blood cells are smaller and contain haemoglobin; white blood cells are larger and have no haemoglobin', ['smaller', 'red cell small', 'contain haemoglobin', 'contains haemoglobin', 'larger', 'white cell large', 'no haemoglobin'])
      ],
      'Red blood cells have no nucleus, are biconcave discs, are smaller and contain haemoglobin. White blood cells have a nucleus, are larger with an irregular shape, and do not contain haemoglobin.',
      'The mark scheme accepts any three differences: red cells have no nucleus; red cells are biconcave; red cells are smaller; red cells contain haemoglobin (with the matching white-cell features).',
      'Compare the two cell types on nucleus, shape, size and haemoglobin.',
      ['red blood cells', 'white blood cells', 'blood cells', 'haemoglobin', 'blood'], U5),
    W('jun25-1b-q7b', Jun25_1B, 'Q7(b)',
      'Some types of blood cells are involved in the human immune response. Describe how the human immune system reacts to an infection. (4 marks)',
      4,
      [
        kp('Phagocytes (white blood cells) engulf and digest pathogens', ['phagocyte', 'phagocytes', 'engulf', 'digest pathogen', 'break down pathogen', 'white blood cells engulf']),
        kp('Lymphocytes (white blood cells) produce antibodies', ['lymphocyte', 'lymphocytes', 'produce antibodies', 'antibodies']),
        kp('Antibodies are specific to the pathogen/antigen and attach to it', ['specific to pathogen', 'specific to antigen', 'complementary to antigen', 'attach to pathogen', 'attach to antigen', 'bind to antigen', 'specific to the antigens', 'attach to the pathogen']),
        kp('Antibodies cause agglutination or bursting, or memory cells remain for the future', ['agglutination', 'stick together', 'bursting', 'burst', 'memory cells', 'memory cell'])
      ],
      'Phagocytes engulf pathogens and digest them. Lymphocytes produce antibodies that are specific to the antigens on the pathogen. The antibodies attach to the pathogen and cause agglutination or bursting. Memory cells remain so the response is faster next time.',
      'The mark scheme accepts four of: phagocytes engulf pathogens; phagocytes digest/break down pathogens; lymphocytes produce antibodies; antibodies are specific/complementary to antigens; antibodies attach to pathogens/antigens; antibodies cause agglutination/bursting (or memory cells).',
      'Split the answer into phagocytosis, antibody production, antibody action and memory.',
      ['immune response', 'immunity', 'antibodies', 'phagocytes', 'lymphocytes', 'pathogens', 'white blood cells'], U5),

    /* ===================== Unit 6: reproduction in plants and humans ===================== */
    W('jun23-2b-q5a', Jun23_2B, 'Q5(a)(i), Q5(a)(iii)',
      'Hormones control the menstrual cycle. (i) Name the gland that produces FSH. (1 mark) (iii) Describe the roles of FSH and LH in the menstrual cycle. (4 marks)',
      5,
      [
        kp('The pituitary gland produces FSH', ['pituitary', 'pituitary gland']),
        kp('FSH matures eggs/follicles', ['matures eggs', 'matures follicle', 'mature follicle', 'grows follicle', 'develops follicle', 'follicle matures']),
        kp('FSH stimulates the release of oestrogen', ['stimulates oestrogen', 'releases oestrogen', 'oestrogen release', 'oestrogen']),
        kp('LH induces ovulation / egg release', ['ovulation', 'egg release', 'releases egg', 'induces ovulation']),
        kp('LH stimulates progesterone/oestrogen release or corpus luteum development', ['stimulates progesterone', 'progesterone', 'stimulates oestrogen', 'corpus luteum', 'corpus luteum development'])
      ],
      'The pituitary gland produces FSH. FSH matures eggs/follicles and stimulates the release of oestrogen. LH induces ovulation (egg release) and stimulates the corpus luteum to develop and release progesterone/oestrogen.',
      'The mark scheme gives 1 mark for the pituitary gland. For roles, 1 mark for each of: FSH matures eggs/follicles; FSH stimulates oestrogen release; LH induces ovulation/egg release; LH stimulates progesterone/oestrogen release or corpus luteum development (4 marks).',
      'FSH is follicle-stimulating hormone: it grows the follicle and starts oestrogen. LH causes ovulation and supports the corpus luteum.',
      ['menstrual cycle', 'fsh', 'lh', 'pituitary', 'ovulation', 'hormones'], U6),
    W('jun24-1b-q8cii', Jun24_1B, 'Q8(c)(ii)',
      'Cystic fibrosis can result in the production of thick mucus which builds up in the cervix. Explain the effect this will have on reproduction. (2 marks)',
      2,
      [
        kp('Thick mucus reduces the likelihood of pregnancy / makes conception less likely', ['reduce likelihood of pregnancy', 'less likely to conceive', 'less likely to become pregnant', 'reduces chance of pregnancy', 'chance of pregnancy is reduced']),
        kp('Sperm cannot reach the fallopian tube/oviduct, so fertilisation is less likely', ['sperm cannot enter', 'sperm cannot reach', 'fallopian tube', 'oviduct', 'fertilisation less likely', 'no fertilisation', 'fusion of gametes'])
      ],
      'Thick mucus in the cervix blocks or slows sperm, so sperm are less able to reach the fallopian tube/oviduct. Fertilisation is less likely, so the chance of pregnancy is reduced.',
      'The mark scheme gives marks for reducing the likelihood of pregnancy and for sperm/semen not being able to enter the fallopian tube/oviduct so fertilisation is less likely.',
      'Trace the sperm path: cervix, uterus, fallopian tube. Thick mucus blocks the path, so fertilisation is less likely.',
      ['cystic fibrosis', 'cervix', 'reproduction', 'fertilisation', 'sperm', 'mucus'], U6),
    W('jun25-1b-q10', Jun25_1B, 'Q10',
      'Some species of seed will only germinate after they have been exposed to light. Design an investigation to determine if exposure to light affects germination. Include experimental details in your answer and write in full sentences. (6 marks)',
      6,
      [
        kp('Compare light and dark, or different periods/intensities of light as the independent variable', ['light and no light', 'light vs dark', 'light and dark', 'different periods of light', 'light intensity', 'different light', 'one group in light and one in darkness', 'light versus no light']),
        kp('Use the same species, age, mass or number of seeds in each group', ['same species of seeds', 'same age', 'same mass', 'same number of seeds', 'same species']),
        kp('Control same temperature, water, oxygen or soil', ['same temperature', 'same water', 'same oxygen', 'same soil', 'keep temperature, water, oxygen and soil the same']),
        kp('Count the number of seeds germinated (roots/shoots/split) after a stated time period', ['count number of seeds germinated', 'number germinated', 'count germinated seeds', 'seeds with roots', 'seeds with shoots', 'stated time period', 'after stated time']),
        kp('Repeat and calculate a mean for each light/dark group', ['repeat', 'calculate mean', 'mean for each', 'repeats']),
        kp('Keep the investigation fair by controlling the named variables in both groups', ['same temperature', 'same water', 'same oxygen', 'same soil', 'keep other factors constant', 'control variables', 'keep temperature, water, oxygen and soil the same'])
      ],
      'Place equal numbers of seeds of the same species, age and mass in two groups. Keep one group in light and one in darkness for a stated time, such as one week. Keep temperature, water, oxygen and soil the same in both groups. Count the number of seeds that germinate (show roots or shoots) after the stated time. Repeat each group and calculate the mean number germinated. The independent variable is light versus no light; the dependent variable is the number of seeds germinated.',
      'The mark scheme awards marks for: using light and dark/different light periods as the independent variable; same species/age/mass of seeds; repeating and calculating means; counting seeds germinated or with roots/shoots; after a stated time; and controlling named variables such as temperature, water, oxygen or soil.',
      'Use the fair-test structure: what you change (light/dark), what you keep constant (temperature, water, oxygen, soil, seeds), what you measure (number germinated), and repeat for a mean.',
      ['germination', 'seed germination', 'light', 'investigation', 'plant reproduction'], U6),

    /* ===================== Unit 7: inheritance and variation ===================== */
    W('jun23-1b-q6a', Jun23_1B, 'Q6(a)',
      'Many characteristics of pea plants are genetically controlled. Flower position can be axial or terminal. Scientists crossed axial-flowered pea plants with terminal-flowered pea plants. All 1120 offspring had axial flowers. Use a genetic diagram to show the genotypes of the parent plants, the gametes they produce and the genotypes of the offspring plants. (3 marks)',
      3,
      [
        kp('Parent genotypes are AA and aa (axial parent AA, terminal parent aa)', ['AA and aa', 'AA x aa', 'AA × aa', 'parent genotypes AA and aa', 'homozygous dominant AA', 'homozygous recessive aa'])        ,
        kp('Gametes are A and a', ['gametes A a', 'gametes A and a', 'gamete A', 'A and a']),
        kp('All offspring are Aa (heterozygous, axial)', ['all Aa', 'Aa', 'all heterozygous', 'offspring Aa', '100% Aa'])
      ],
      'Let A = axial and a = terminal. The axial parent is homozygous dominant AA and the terminal parent is homozygous recessive aa. Their gametes are A and a. All offspring are Aa, heterozygous axial-flowered plants.',
      'The mark scheme awards marks for parent genotypes AA and aa; gametes A and a; and all offspring Aa (allow a correct Punnett square).',
      'Use capital A for the dominant axial allele and lower-case a for terminal. Homozygous parents give gametes A and a, so every offspring is Aa.',
      ['genetics', 'inheritance', 'monohybrid', 'genetic diagram', 'pea plants', 'dominant', 'recessive'], U7),
    W('jun24-2b-q5bii', Jun24_2B, 'Q5(b)(ii)',
      'A sequence of bases on one strand of DNA is TAC CGT AAT TAT. The table shows mRNA codons for some amino acids: UUU and UUC code for W; AUG codes for X; UGU and UGC code for Y. Explain why most genetic mutations have no effect on the phenotype of an organism. Use the information in the table and your own knowledge in your answer. (3 marks)',
      3,
      [
        kp('Different codons/bases may code for the same amino acid (for example UUU and UUC both code for W)', ['same amino acid', 'different codons', 'degenerate', 'uuu and uuc', 'codes for same', 'different codons can code for the same amino acid', 'genetic code is degenerate']),
        kp('The protein or enzyme made is unchanged, with the same function', ['no change in protein', 'same protein', 'same enzyme', 'same function', 'no change in enzyme']),
        kp('The mutation may be recessive/not expressed, or in non-coding DNA, or not affect the protein shape/active site', ['recessive', 'not expressed', 'non-coding', 'non coding', 'does not affect shape', 'active site unchanged', 'no effect on shape'])
      ],
      'The genetic code is degenerate: different codons can code for the same amino acid, as UUU and UUC both code for W. Therefore most mutations do not change the phenotype. The protein or enzyme made is therefore unchanged and has the same function. A mutation may also be recessive and not expressed, or occur in non-coding DNA, or not change the shape/active site of the protein.',
      'The mark scheme gives marks for: different codons/bases may code for the same amino acid; the protein/enzyme is unchanged; and the mutation may be recessive/not expressed or in non-coding DNA or not affect bonding/shape/active site.',
      'Use the table: UUU and UUC both code for W. If the amino acid stays the same, the protein stays the same.',
      ['mutation', 'genetic code', 'codons', 'protein synthesis', 'phenotype', 'inheritance'], U7),
    W('jun25-1b-q5bi', Jun25_1B, 'Q5(b)(i)',
      'In horses, black hair is caused by a dominant allele, B. The recessive allele, b, codes for brown hair. A heterozygous black-haired male horse breeds with a heterozygous black-haired female horse. Draw a genetic diagram to show the genotypes of the parents, the gametes they can produce and the genotypes and ratio of phenotypes of their possible offspring. (4 marks)',
      4,
      [
        kp('Parent genotypes are Bb and Bb', ['Bb and Bb', 'Bb x Bb', 'Bb × Bb', 'parents Bb and Bb', 'heterozygous Bb']),
        kp('Gametes are B or b from each parent', ['gametes B or b', 'gametes B b', 'B or b', 'B and b']),
        kp('Offspring genotypes BB, 2Bb and bb', ['BB, 2Bb and bb', 'BB 2Bb bb', '1 BB : 2 Bb : 1 bb', 'BB Bb Bb bb', 'offspring genotypes are BB, Bb, Bb and bb', 'bb, bb, bb and bb']),
        kp('Phenotype ratio is 3 black : 1 brown (75% black : 25% brown)', ['3 black 1 brown', '3:1', '75% black', '25% brown', 'three black one brown'])
      ],
      'Both parents are heterozygous Bb. Each parent produces gametes B and b. The offspring genotypes are BB, Bb, Bb and bb in a 1:2:1 ratio. The phenotype ratio is 3 black : 1 brown (75% black, 25% brown).',
      'The mark scheme gives marks for parent genotypes Bb and Bb; gametes B or b; offspring BB, 2Bb and bb; and phenotype ratio 3 black : 1 brown (or correct numbers/percentages).',
      'Write a 2x2 Punnett square with B and b down the side and across the top. Count the four boxes for genotypes and phenotypes.',
      ['genetics', 'inheritance', 'monohybrid', 'punnett square', 'dominant', 'recessive', 'horses'], U7),

    /* ===================== Unit 8: ecology and the environment ===================== */
    W('jun23-1b-q2aii', Jun23_1B, 'Q2(a)(ii)',
      'A food web from an ecosystem contains plants, fungi, bacteria and animals. Describe how the bacteria and fungi obtain energy from the organic matter. (3 marks)',
      3,
      [
        kp('They digest, decompose or break down the organic matter/dead material', ['digest', 'decompose', 'decay', 'decays', 'break down']),
        kp('They release enzymes to digest the organic matter', ['enzymes', 'digestive enzymes']),
        kp('They are saprophytic/saprotrophic and obtain energy by respiration', ['saprophytic', 'saprotrophic', 'respiration', 'atp', 'dead material'])
      ],
      'Bacteria and fungi are decomposers. They release enzymes that digest or break down the dead organic matter outside the cells. They absorb the soluble products and obtain energy by respiration (they are saprophytic/saprotrophic).',
      'The mark scheme accepts three of: digest/decompose/break down; enzymes; saprophytic/saprotrophic/dead; respiration/produce ATP.',
      'Decomposers digest dead material outside the cell with enzymes, absorb the products and respire to release energy.',
      ['ecology', 'decomposers', 'bacteria', 'fungi', 'food web', 'energy', 'saprophytic'], U8),
    W('jun24-1b-q5aii', Jun24_1B, 'Q5(a)(ii)',
      'Increased release of greenhouse gases is a threat to many ecosystems. Explain what is meant by the term greenhouse effect. (2 marks)',
      2,
      [
        kp('Greenhouse gases absorb/trap infrared or long-wave radiation (heat) and prevent it escaping', ['infrared', 'long wave radiation', 'long-wave radiation', 'traps heat', 'traps ir', 'absorbs ir', 'prevents heat escaping']),
        kp('This increases the temperature / warms the Earth / causes global warming', ['increases temperature', 'earth warms', 'global warming', 'increase in temperature', 'warms the earth'])
      ],
      'Greenhouse gases absorb infrared (long-wave) radiation emitted from the Earth and trap heat, preventing it from escaping. The trapped heat raises the temperature of the Earth, causing global warming.',
      'The mark scheme gives 1 mark for greenhouse gases absorbing/trapping infrared or long-wave radiation, and 1 mark for increasing temperature/global warming.',
      'Greenhouse gases act like a blanket: they trap outgoing infrared radiation and warm the Earth.',
      ['greenhouse effect', 'greenhouse gases', 'global warming', 'climate change', 'ecology'], U8),
    W('jun25-1b-q8a', Jun25_1B, 'Q8(a)(i)-(iii)',
      'Ecology is the study of organisms and their environment. State what is meant by: (i) ecosystem (1 mark), (ii) community (1 mark), (iii) population (1 mark).',
      3,
      [
        kp('Ecosystem: the community of organisms and their non-living environment/habitat', ['community and environment', 'organisms and their environment', 'biotic and abiotic', 'non-living environment', 'habitat']),
        kp('Community: all organisms of all species in an area', ['all organisms of all species', 'all organisms in an area', 'all species in an area', 'different species in an area', 'all the organisms of all species']),
        kp('Population: all organisms of one species in an area', ['all of one species', 'one species in an area', 'a species in an area', 'same species in an area', 'all the organisms of one species'])
      ],
      'An ecosystem is the community of organisms together with their non-living environment. A community is all the organisms of all species living in an area. A population is all the organisms of one species living in an area.',
      'The mark scheme gives 1 mark for each: ecosystem = community and non-living environment; community = all organisms of all species in an area; population = all organisms of one species in an area.',
      'Go from biggest to smallest: ecosystem includes the physical environment; community is all species; population is one species.',
      ['ecology', 'ecosystem', 'community', 'population', 'definitions'], U8),

    /* ===================== Unit 9: use of biological resources ===================== */
    W('jun23-1b-q9a', Jun23_1B, 'Q9(a)',
      'Genetically modified bacteria are used to produce the hormone insulin. Explain how these genetically modified bacteria are produced. (4 marks)',
      4,
      [
        kp('A restriction enzyme cuts the insulin gene/DNA from human DNA', ['restriction enzyme', 'cuts gene', 'cut gene', 'insulin gene', 'cuts dna', 'cut dna']),
        kp('The same restriction enzyme cuts the bacterial plasmid, producing complementary sticky ends', ['cut bacterial plasmid', 'cuts plasmid', 'same restriction enzyme', 'sticky ends', 'complementary']),
        kp('Ligase joins the insulin gene into the plasmid', ['ligase', 'join gene', 'insert gene', 'dna ligase']),
        kp('The recombinant plasmid is inserted into/taken up by a bacterium', ['plasmid inserted', 'vector inserted', 'taken up by bacterium', 'inserted into bacterium', 'bacteria take up plasmid', 'recombinant plasmid'])
      ],
      'A restriction enzyme cuts out the human insulin gene. The same restriction enzyme cuts a bacterial plasmid, producing complementary sticky ends. Ligase joins the insulin gene into the plasmid. The recombinant plasmid is inserted into a bacterium, which then produces human insulin.',
      'The mark scheme awards marks for: restriction enzyme cuts the insulin gene; same enzyme cuts the bacterial plasmid; complementary sticky ends; ligase joins gene to plasmid; plasmid/vector inserted into or taken up by a bacterium.',
      'Use the order cut, cut, join, insert: restriction enzyme, sticky ends, ligase, plasmid into bacterium.',
      ['genetic engineering', 'genetic modification', 'insulin', 'bacteria', 'plasmids', 'restriction enzyme', 'ligase'], U9),
    W('jun24-1b-q3', Jun24_1B, 'Q3',
      'The passage describes the process used to produce yoghurt. Complete the passage by writing a suitable word or words in each blank space. (7 marks) Yoghurt is made by heating ... to a high temperature. This heating process is known as ... . This ensures that bacteria present in the liquid are ... . The liquid is then cooled to between 40 °C and 46 °C. A type of bacteria called ... is then added. These bacteria use a sugar called ... for ... respiration. The pH of the yoghurt decreases because this respiration produces a substance called ... .',
      7,
      [
        kp('Milk', ['milk']),
        kp('Pasteurisation (or sterilisation)', ['pasteurisation', 'pasteurization', 'sterilisation', 'sterilization']),
        kp('Killed', ['killed', 'dead', 'destroyed']),
        kp('Lactobacillus (or Streptococcus)', ['lactobacillus', 'streptococcus']),
        kp('Lactose', ['lactose']),
        kp('Anaerobic', ['anaerobic']),
        kp('Lactic acid (or lactate)', ['lactic acid', 'lactate'])
      ],
      'Yoghurt is made by heating milk to a high temperature. This heating process is known as pasteurisation (or sterilisation). This ensures that bacteria present in the liquid are killed. The liquid is then cooled to between 40 °C and 46 °C. A type of bacteria called Lactobacillus (or Streptococcus) is then added. These bacteria use a sugar called lactose for anaerobic respiration. The pH of the yoghurt decreases because this respiration produces a substance called lactic acid (lactate).',
      'The mark scheme gives 1 mark for each correct word: milk; pasteurisation/sterilisation; killed; Lactobacillus/Streptococcus; lactose; anaerobic; lactic acid/lactate.',
      'Learn the yoghurt sequence: milk is pasteurised, cooled, Lactobacillus is added, lactose is fermented anaerobically into lactic acid.',
      ['yoghurt', 'lactobacillus', 'fermentation', 'food production', 'anaerobic respiration', 'lactic acid'], U9),
    W('jun23-2b-q6aii', Jun23_2B, 'Q6(a)(ii)',
      'Selective breeding has been used to produce snapdragons with brightly coloured flowers. Micropropagation is often used to make copies of a snapdragon plant. Describe the process of micropropagation. (3 marks)',
      3,
      [
        kp('Take small samples/small tissue/few cells/scrapings or remove growth tips (explants)', ['small samples', 'small tissue', 'few cells', 'scrape cells', 'growth tips', 'explants', 'small piece of plant', 'small sample of tissue', 'growth tip']),
        kp('Sterilise the tissue (for example with ethanol/alcohol/disinfectant) and place it on agar', ['sterilise', 'sterilize', 'ethanol', 'alcohol', 'disinfectant', 'antiseptic', 'agar', 'sterile agar']),
        kp('Provide minerals/glucose/carbohydrates/amino acids and plant growth substances such as auxin', ['minerals', 'glucose', 'carbohydrates', 'amino acids', 'auxin', 'plant growth substances', 'rooting powder', 'hormones'])
      ],
      'Take a small sample of tissue or a growth tip from the plant. Sterilise it (for example with ethanol or disinfectant) and place it on agar. Provide minerals, glucose/amino acids and plant growth substances such as auxin so the cells divide and grow into new plants.',
      'The mark scheme accepts three of: take small tissue/explants/growth tips; sterilise; place on agar; provide minerals/glucose/carbohydrates/amino acids; provide plant growth substances/auxin/rooting powder.',
      'Micropropagation: take a small clean piece of plant, sterilise it, put it on nutrient agar with growth hormones, and grow many copies.',
      ['micropropagation', 'tissue culture', 'selective breeding', 'plant reproduction', 'cloning', 'snapdragon'], U9)
  ]
};
