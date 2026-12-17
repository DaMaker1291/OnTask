/* OnTask built-in lesson bank: sciences. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'science-chemistry-moles-gcse', title: 'Chemistry moles: mass, particles and concentration', subject: 'Chemistry', category: 'sciences', level: 'GCSE',
      topicKey: 'moles', keywords: ['chemistry moles', 'moles', 'gcse chemistry moles', 'avogadro', 'molar mass', 'relative formula mass', 'concentration', 'mol', 'mr'], estimatedMin: 14,
      summary: 'Use moles = mass ÷ Mr, Avogadro\'s constant, mole ratios and concentration = moles ÷ volume.',
      steps: [
        {
          title: 'What a mole is',
          teach: 'A mole is an amount of substance. One mole contains 6.02 × 10²³ particles (Avogadro\'s constant). The mass of one mole in grams is the relative formula mass, Mr.',
          example: 'Water, H₂O: Mr = 2(1) + 16 = 18.\nSo 1 mol of water has mass 18 g (and contains 6.02 × 10²³ molecules).',
          question: {
            type: 'numeric', prompt: 'What is the mass of 1 mole of carbon dioxide, CO₂, in grams? (Ar: C = 12, O = 16)', answer: 44, tolerance: 0.01, unit: 'g',
            why: 'Mr(CO₂) = 12 + 2 × 16 = 12 + 32 = 44. One mole has a mass of 44 g.',
            reteach: 'Add the relative atomic masses: one carbon (12) and two oxygens (2 × 16 = 32). 12 + 32 = 44. The Mr in grams is the mass of one mole.',
            hint: 'Mr(CO₂) = 12 + 16 + 16.'
          }
        },
        {
          title: 'moles = mass ÷ Mr',
          teach: 'The key equation is n = m ÷ Mr, where n is moles, m is mass in grams and Mr is relative formula mass. Rearrange it as m = n × Mr when you need the mass.',
          example: '36 g of water: n = 36 ÷ 18 = 2 mol.\n0.5 mol of CO₂: m = 0.5 × 44 = 22 g.',
          question: {
            type: 'numeric', prompt: 'How many moles are in 10 g of calcium carbonate, CaCO₃? (Mr = 100). Give your answer in mol.', answer: 0.1, tolerance: 0.001, unit: 'mol',
            why: 'n = m ÷ Mr = 10 ÷ 100 = 0.1 mol.',
            reteach: 'Moles are the mass divided by the mass of one mole. One mole of CaCO₃ is 100 g. Ten grams is 10 ÷ 100 = 0.1 of a mole.',
            hint: 'Divide 10 by 100.'
          }
        },
        {
          title: 'Moles and concentration',
          teach: 'Concentration in mol/dm³ is the number of moles of solute in 1 dm³ of solution: concentration = moles ÷ volume in dm³. Remember 1 dm³ = 1000 cm³, so 250 cm³ = 0.25 dm³.',
          example: '0.5 mol of solute in 2 dm³: concentration = 0.5 ÷ 2 = 0.25 mol/dm³.\n500 cm³ = 0.5 dm³.',
          question: {
            type: 'numeric', prompt: 'A solution contains 0.25 mol of solute in 500 cm³ of solution. What is its concentration in mol/dm³?', answer: 0.5, tolerance: 0.001, unit: 'mol/dm³',
            why: 'Convert volume: 500 cm³ = 0.5 dm³. Concentration = 0.25 ÷ 0.5 = 0.5 mol/dm³.',
            reteach: 'First change cm³ into dm³ by dividing by 1000: 500 cm³ = 0.5 dm³. Then divide the moles by the volume in dm³: 0.25 ÷ 0.5 = 0.5 mol/dm³.',
            hint: 'Change 500 cm³ to dm³ first.'
          }
        },
        {
          title: 'Mole ratios and particles',
          teach: 'A balanced equation gives the ratio of moles. In 2H₂ + O₂ → 2H₂O, 2 mol of hydrogen react with 1 mol of oxygen to make 2 mol of water. Number of particles = moles × 6.02 × 10²³.',
          example: '4 mol H₂ needs 4 ÷ 2 = 2 mol O₂ and makes 4 mol H₂O.',
          question: {
            type: 'numeric', prompt: 'How many moles of oxygen, O₂, react completely with 4 mol of hydrogen, H₂, in 2H₂ + O₂ → 2H₂O?', answer: 2, tolerance: 0.001, unit: 'mol',
            why: 'The equation says 2 mol H₂ react with 1 mol O₂. So 4 mol H₂ (twice as much) react with 2 mol O₂.',
            reteach: 'Look at the big numbers in front of the formulas: 2H₂ and 1O₂. The ratio is 2 : 1. If you have 4 mol of H₂, divide by 2 to get the O₂ needed: 2 mol.',
            hint: 'The ratio H₂ : O₂ is 2 : 1.'
          }
        }
      ],
      recap: { points: ['1 mol contains 6.02 × 10²³ particles.', 'n = m ÷ Mr and m = n × Mr.', 'Concentration (mol/dm³) = moles ÷ volume in dm³.', 'Coefficients in a balanced equation give the mole ratio.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: 0.2 mol of sodium chloride is dissolved in 250 cm³ of solution. What is the concentration in mol/dm³?', answer: 0.8, tolerance: 0.001, unit: 'mol/dm³',
        why: '250 cm³ = 0.25 dm³. Concentration = 0.2 ÷ 0.25 = 0.8 mol/dm³.',
        reteach: 'Convert 250 cm³ to dm³: 0.25 dm³. Divide moles by dm³: 0.2 ÷ 0.25. That is the same as 20 ÷ 25 = 0.8 mol/dm³.',
        hint: '250 cm³ = 0.25 dm³. Then divide.'
      }
    },
    {
      id: 'science-biology-enzymes-gcse', title: 'Enzymes: active sites, temperature and pH', subject: 'Biology', category: 'sciences', level: 'GCSE',
      topicKey: 'enzymes', keywords: ['enzymes', 'biology enzymes', 'lock and key', 'active site', 'denaturation', 'denature', 'gcse biology enzymes', 'digestion'], estimatedMin: 12,
      summary: 'Explain how enzymes work, why temperature and pH affect rate, and what denaturation means.',
      steps: [
        {
          title: 'Biological catalysts and the active site',
          teach: 'Enzymes are proteins that speed up chemical reactions without being used up. Each enzyme has a region called the active site. Its shape is complementary to one substrate, so they fit together like a lock and key.',
          example: 'Amylase breaks starch into maltose. Catalase breaks hydrogen peroxide into water and oxygen.',
          question: {
            type: 'choice', prompt: 'Which statement best explains why an enzyme only works on one substrate?', options: ['Enzymes are used up after one reaction', 'The active site has a complementary shape to that substrate', 'Enzymes are not proteins', 'All substrates have the same shape'], answer: 1,
            why: 'The substrate must fit the active site. Its shape is complementary to that particular substrate, so other molecules do not fit.',
            reteach: 'Think of a lock and key. The active site is the lock shape and the substrate is the key. Only the matching key fits and forms the enzyme-substrate complex.'
          }
        },
        {
          title: 'Temperature',
          teach: 'Increasing temperature gives molecules more kinetic energy, so collisions happen more often and the rate increases. Above the optimum, bonds holding the enzyme\'s shape break. The active site denatures and the substrate no longer fits, so the rate falls quickly.',
          example: 'Most human enzymes have an optimum near 37 °C. At 80 °C the active site is denatured.',
          question: {
            type: 'choice', prompt: 'An enzyme is heated to 80 °C. Why does the rate of reaction fall to zero?', options: ['There are fewer substrate molecules', 'The active site is denatured, so the substrate no longer fits', 'The enzyme is used up', 'The pH has increased'], answer: 1,
            why: 'High temperature breaks the bonds that hold the enzyme in shape. The active site changes shape (denatures), so the substrate cannot bind.',
            reteach: 'Above the optimum, the enzyme does not just slow down. Its shape is permanently changed because the bonds holding the folded protein break. The active site no longer matches the substrate.'
          }
        },
        {
          title: 'pH and denaturation',
          teach: 'Each enzyme has an optimum pH. Extreme pH values break the bonds holding the protein\'s shape, which denatures the enzyme. Different enzymes work in different places: pepsin works best at about pH 2 in the stomach, while trypsin works best at about pH 8 in the small intestine.',
          example: 'Pepsin: optimum pH 2. Trypsin: optimum pH 8. Both are denatured far from their optimum.',
          question: {
            type: 'typed', prompt: 'Name the process in which high temperature or extreme pH changes the shape of an enzyme\'s active site.', accept: ['denaturation', 'denaturing', 'denatured'],
            why: 'Denaturation is the permanent change in shape of an enzyme\'s active site caused by high temperature or extreme pH.',
            reteach: 'When the bonds holding a protein\'s folded shape break, the protein loses its shape. For an enzyme, the active site changes shape and the substrate cannot fit. This process is called denaturation.',
            hint: 'It starts with "dena-".'
          }
        }
      ],
      recap: { points: ['Enzymes are protein catalysts with a specific active site complementary to their substrate.', 'Rate rises with temperature until the optimum because of more collisions.', 'Above the optimum, the active site denatures and rate falls.', 'Each enzyme has an optimum pH; extremes denature it.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain why a small increase in temperature above the optimum can reduce the rate of an enzyme-controlled reaction.', minPoints: 2,
        keyPoints: [
          { label: 'bonds break / enzyme denatures / active site changes shape', any: ['denatur', 'active site changes shape', 'changes shape', 'shape changes', 'bonds break', 'lost its shape', 'loses its shape'] },
          { label: 'substrate no longer fits / cannot bind / fewer enzyme-substrate complexes', any: ['no longer fits', 'cannot fit', 'does not fit', 'can\'t fit', 'cannot bind', 'no longer bind', 'fewer enzyme-substrate', 'fewer enzyme substrate', 'complementary'] }
        ],
        model: 'Above the optimum, extra energy breaks the bonds holding the enzyme in its folded shape. The active site changes shape (denatures), so the substrate no longer fits and fewer enzyme-substrate complexes form, lowering the rate.',
        why: 'Excess heat breaks bonds in the protein. The active site loses its complementary shape, so substrate binding becomes less likely.',
        reteach: 'Remember the lock and key. Heat above the optimum starts to break the bonds that keep the active site in its exact shape. Once the shape changes, the substrate cannot fit, so fewer successful collisions happen and the rate falls.'
      }
    },
    {
      id: 'science-physics-circuits-gcse', title: 'Circuits: charge, Ohm\'s law and resistors in series and parallel', subject: 'Physics', category: 'sciences', level: 'GCSE',
      topicKey: 'circuits', keywords: ['circuits', 'physics circuits', 'ohm\'s law', 'ohms law', 'v=ir', 'current voltage resistance', 'series parallel circuits', 'resistance'], estimatedMin: 12,
      summary: 'Use I = Q/t, V = IR and combine resistors in series and parallel.',
      steps: [
        {
          title: 'Current and charge',
          teach: 'Electric current is the rate of flow of charge. The equation is I = Q ÷ t, where I is current in amperes (A), Q is charge in coulombs (C) and t is time in seconds (s).',
          example: '6 C of charge pass a point in 2 s: I = 6 ÷ 2 = 3 A.',
          question: {
            type: 'numeric', prompt: 'A current of 2 A flows for 5 s. How much charge flows? Give your answer in coulombs.', answer: 10, unit: 'C',
            why: 'Q = I × t = 2 × 5 = 10 C.',
            reteach: 'Current is charge per second. If 2 coulombs flow every second for 5 seconds, the total charge is 2 × 5 = 10 coulombs.',
            hint: 'Rearrange I = Q/t to Q = I × t.'
          }
        },
        {
          title: 'Ohm\'s law',
          teach: 'For a conductor at constant temperature, potential difference, current and resistance are linked by V = IR. Rearrange to I = V ÷ R or R = V ÷ I.',
          example: 'A potential difference of 12 V across a 4 Ω resistor gives I = 12 ÷ 4 = 3 A.',
          question: {
            type: 'numeric', prompt: 'A 6 Ω resistor has a potential difference of 18 V across it. What is the current in amperes?', answer: 3, unit: 'A',
            why: 'I = V ÷ R = 18 ÷ 6 = 3 A.',
            reteach: 'Use the triangle: V at the top, I and R below. Cover I, and you see I = V ÷ R. Divide 18 by 6 to get 3.',
            hint: 'I = V ÷ R.'
          }
        },
        {
          title: 'Series and parallel resistors',
          teach: 'In series, there is one path: current is the same everywhere, voltages add, and total resistance is R₁ + R₂. In parallel, there are branches: voltage is the same across each branch, currents add, and total resistance is less than the smallest resistor.',
          example: 'Two 4 Ω resistors in series: 4 + 4 = 8 Ω.\nTwo 4 Ω resistors in parallel: 1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.',
          question: {
            type: 'numeric', prompt: 'Two 6 Ω resistors are connected in series. What is the total resistance in ohms?', answer: 12, unit: 'Ω',
            why: 'In series, total resistance is the sum: 6 + 6 = 12 Ω.',
            reteach: 'In a series circuit the charge must pass through both resistors one after the other, so their resistances add. 6 + 6 = 12 Ω.',
            hint: 'Add them.'
          }
        }
      ],
      recap: { points: ['I = Q ÷ t.', 'V = IR.', 'Series: currents equal, voltages add, resistances add.', 'Parallel: voltages equal, currents add, total resistance is smaller than any branch.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: a 3 Ω resistor and a 6 Ω resistor are connected in parallel. What is the total resistance in ohms?', answer: 2, unit: 'Ω',
        why: '1/R = 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2, so R = 2 Ω.',
        reteach: 'For parallel resistors use 1/R = 1/R₁ + 1/R₂. With 3 Ω and 6 Ω: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2. Flip it to get R = 2 Ω. Notice it is smaller than 3 Ω.',
        hint: 'Use 1/R = 1/3 + 1/6, then flip.'
      }
    },
    {
      id: 'science-biology-photosynthesis-ks3', title: 'Photosynthesis: how plants make food', subject: 'Biology', category: 'sciences', level: 'KS3',
      topicKey: 'photosynthesis', keywords: ['photosynthesis', 'plants', 'chlorophyll', 'glucose', 'limiting factors', 'ks3 biology', 'leaves'], estimatedMin: 10,
      summary: 'Learn the word equation, what plants do with glucose, and how limiting factors affect the rate.',
      steps: [
        {
          title: 'The word equation',
          teach: 'Photosynthesis is how plants make their own food. In the leaves, chlorophyll traps light energy. Carbon dioxide and water are combined to make glucose and oxygen. The energy comes from sunlight.',
          example: 'carbon dioxide + water → glucose + oxygen\n(in the presence of light and chlorophyll)',
          question: {
            type: 'choice', prompt: 'Which two substances do plants take in for photosynthesis?', options: ['Oxygen and glucose', 'Carbon dioxide and water', 'Glucose and water', 'Oxygen and water'], answer: 1,
            why: 'Plants take in carbon dioxide through their leaves and water through their roots. Using light energy they make glucose and release oxygen.',
            reteach: 'Think about what a plant needs from outside. It gets water from the soil and carbon dioxide from the air. Light supplies the energy. Glucose is the product, not the input.'
          }
        },
        {
          title: 'What plants do with glucose',
          teach: 'Plants use some glucose for respiration to release energy for growth. They store extra glucose as starch, use it to make cellulose for cell walls, and combine it with nitrogen to make proteins. Oxygen is released as a waste product.',
          example: 'Stored as starch in leaves and roots; cellulose builds cell walls; glucose + nitrate → amino acids and proteins.',
          question: {
            type: 'typed', prompt: 'What carbohydrate do plants store glucose as?', accept: ['starch'],
            why: 'Plants store extra glucose as starch, which is insoluble and does not affect the water balance of the cell.',
            reteach: 'Glucose is soluble and would draw water into the cell. Plants turn extra glucose into starch, which is insoluble, so it can be stored safely in leaves and roots.',
            hint: 'It is also the substance we test for with iodine.'
          }
        },
        {
          title: 'Limiting factors',
          teach: 'The rate of photosynthesis is limited by whichever factor is in shortest supply: light intensity, carbon dioxide concentration or temperature. As you increase the limiting factor, the rate rises until something else becomes limiting.',
          example: 'In dim light, brighter light increases the rate. Once light is plentiful, more carbon dioxide may be needed to go faster.',
          question: {
            type: 'choice', prompt: 'A plant is in bright light with plenty of carbon dioxide at a suitable temperature. What will happen if you make the light even brighter?', options: ['The rate keeps rising indefinitely', 'The rate is unlikely to rise much because another factor is now limiting', 'The rate falls to zero immediately', 'Photosynthesis stops'], answer: 1,
            why: 'Once light is no longer the limiting factor, something else (such as carbon dioxide concentration or temperature) limits the rate. Adding more light has little effect.',
            reteach: 'Imagine a chain of factors. The slowest one holds the rate back. In bright light with plenty of CO₂, light is no longer the bottleneck, so making it brighter adds little.'
          }
        }
      ],
      recap: { points: ['carbon dioxide + water → glucose + oxygen, using light and chlorophyll.', 'Glucose is used for respiration, stored as starch, used for cellulose and proteins.', 'Light intensity, carbon dioxide concentration and temperature can limit the rate.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain why a plant in bright light and warm conditions may still not photosynthesise faster if the carbon dioxide concentration is low.', minPoints: 2,
        keyPoints: [
          { label: 'carbon dioxide is the limiting factor', any: ['limiting factor', 'limiting', 'shortage of carbon dioxide', 'not enough carbon dioxide', 'low carbon dioxide'] },
          { label: 'rate only rises when the limiting factor is increased / other factors stay plentiful', any: ['increase the carbon dioxide', 'more carbon dioxide', 'raise the carbon dioxide', 'only rises', 'only rise', 'other factors', 'light is not limiting', 'light is no longer limiting', 'carbon dioxide concentration is increased', 'rate can only rise'] }
        ],
        model: 'With bright light and warmth, light and temperature are not limiting. Carbon dioxide is in short supply, so it is the limiting factor. The rate can only rise if the carbon dioxide concentration is increased.',
        why: 'The factor in shortest supply sets the rate. Adding more of the factors already in plentiful supply does not help.',
        reteach: 'Photosynthesis needs several things at once. If light and temperature are already plentiful, the one still missing is carbon dioxide. Adding more light cannot fix a shortage of carbon dioxide, so the rate stays about the same.'
      }
    },
    {
      id: 'science-physics-mechanics-a', title: 'A level mechanics: SUVAT, force and momentum', subject: 'Physics', category: 'sciences', level: 'A',
      topicKey: 'mechanics', keywords: ['mechanics', 'a level physics', 'suvat', 'newton\'s second law', 'kinematics', 'momentum', 'force', 'acceleration', 'impulse'], estimatedMin: 16,
      summary: 'Use the SUVAT equations, F = ma and impulse = change in momentum.',
      steps: [
        {
          title: 'The SUVAT equations',
          teach: 'For constant acceleration a, with initial velocity u, final velocity v, displacement s and time t: v = u + at, s = ut + ½at², v² = u² + 2as. Choose the equation that leaves out the quantity you do not know.',
          example: 'A car starts from rest (u = 0) and accelerates at 2 m/s² for 5 s. v = 0 + 2 × 5 = 10 m/s.',
          question: {
            type: 'numeric', prompt: 'A car accelerates from rest at 2 m/s² for 5 s. What is its final speed in m/s?', answer: 10, tolerance: 0.01, unit: 'm/s',
            why: 'Use v = u + at with u = 0, a = 2 m/s² and t = 5 s: v = 0 + 2 × 5 = 10 m/s.',
            reteach: 'Acceleration tells you how many metres per second of speed are gained each second. Starting from rest, 2 m/s² for 5 s adds 2 × 5 = 10 m/s.',
            hint: 'Use v = u + at with u = 0.'
          }
        },
        {
          title: 'Newton\'s second law',
          teach: 'A resultant force F on a mass m gives acceleration a = F ÷ m, or F = ma. The acceleration is in the same direction as the resultant force. Always take a direction as positive and keep signs consistent.',
          example: 'A resultant force of 12 N on a 3 kg mass gives a = 12 ÷ 3 = 4 m/s².',
          question: {
            type: 'numeric', prompt: 'A resultant force of 12 N acts on a 3 kg mass. What is its acceleration in m/s²?', answer: 4, tolerance: 0.01, unit: 'm/s²',
            why: 'a = F ÷ m = 12 ÷ 3 = 4 m/s².',
            reteach: 'Newton\'s second law says force equals mass times acceleration. Divide the force by the mass to find the acceleration: 12 newtons ÷ 3 kilograms = 4 m/s².',
            hint: 'a = F ÷ m.'
          }
        },
        {
          title: 'Impulse and momentum',
          teach: 'Momentum p = mv (in kg m/s). A resultant force changes momentum: impulse FΔt = Δp = mv - mu. A longer contact time for the same change of momentum means a smaller force, which is why crumple zones and airbags reduce injury.',
          example: 'A 0.5 kg ball at 8 m/s is stopped in 0.2 s. Change of momentum = 0.5 × 8 = 4 kg m/s. Force = 4 ÷ 0.2 = 20 N.',
          question: {
            type: 'numeric', prompt: 'A 0.5 kg ball moving at 8 m/s is stopped in 0.2 s. What is the magnitude of the average force in newtons?', answer: 20, tolerance: 0.05, unit: 'N',
            why: 'Impulse = change in momentum = 0.5 × 8 = 4 kg m/s. Average force = 4 ÷ 0.2 = 20 N.',
            reteach: 'First find the momentum that must be removed: p = mv = 0.5 × 8 = 4 kg m/s. Then force = change in momentum ÷ time = 4 ÷ 0.2 = 20 N.',
            hint: 'Force = change in momentum ÷ time.'
          }
        }
      ],
      recap: { points: ['For constant acceleration use v = u + at, s = ut + ½at² and v² = u² + 2as.', 'Resultant force F = ma.', 'Impulse FΔt equals the change in momentum mv - mu.', 'A longer stopping time reduces the average force.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: a ball is dropped from rest and falls 45 m in 3 s. Using s = ut + ½at², find the acceleration in m/s².', answer: 10, tolerance: 0.05, unit: 'm/s²',
        why: 'With u = 0: 45 = 0 + ½ × a × 3² = 4.5a, so a = 45 ÷ 4.5 = 10 m/s².',
        reteach: 'Put the numbers into s = ut + ½at². u = 0, so the ut term vanishes: 45 = ½ × a × 9 = 4.5a. Divide 45 by 4.5 to get a = 10 m/s².',
        hint: '45 = ½ × a × 9.'
      }
    },
    {
      id: 'science-chemistry-states-ks3', title: 'States of matter and changes of state', subject: 'Chemistry', category: 'sciences', level: 'KS3',
      topicKey: 'states of matter', keywords: ['states of matter', 'solids liquids gases', 'changes of state', 'melting boiling', 'condensation', 'diffusion', 'ks3 chemistry', 'particles'], estimatedMin: 10,
      summary: 'Describe particles in solids, liquids and gases, name the changes of state and explain diffusion.',
      steps: [
        {
          title: 'Particles in solids, liquids and gases',
          teach: 'All matter is made of particles. In a solid, particles are packed in a fixed pattern and only vibrate, so a solid has a fixed shape and volume. In a liquid, particles are close but can slide past each other, so a liquid has a fixed volume but takes the shape of its container. In a gas, particles are far apart and move quickly in all directions, so a gas fills its container.',
          example: 'Ice (solid) keeps its shape. Water (liquid) takes the shape of a glass. Steam (gas) spreads through a room.',
          question: {
            type: 'choice', prompt: 'Which description matches the particles in a liquid?', options: ['Packed in a fixed pattern and only vibrating', 'Close together but able to slide past each other', 'Far apart and moving quickly in all directions', 'Not moving at all'], answer: 1,
            why: 'In a liquid, particles are close together but are not in a fixed pattern, so they can slide past each other. This is why a liquid flows and takes the shape of its container.',
            reteach: 'Compare the three arrangements. Solid: packed in rows, only vibrate. Liquid: still touching, but irregular and able to move past each other. Gas: far apart and fast. A liquid is the in-between one.'
          }
        },
        {
          title: 'Changes of state',
          teach: 'Heating gives particles more kinetic energy. At the melting point a solid becomes a liquid; at the boiling point a liquid becomes a gas. Cooling reverses these changes: gas to liquid is condensation, and liquid to solid is freezing. Mass is conserved during a change of state because the particles are not lost.',
          example: 'Ice → water: melting. Water → steam: boiling or evaporating. Steam → water: condensation. Water → ice: freezing.',
          question: {
            type: 'typed', prompt: 'What is the name of the change of state from a gas to a liquid?', accept: ['condensation', 'condensing'],
            why: 'When a gas cools and becomes a liquid, the change is called condensation.',
            reteach: 'Think of water droplets on a cold window. Water vapour in the air cooled and turned back into liquid water. The process is condensation.',
            hint: 'It happens on a cold window or glass.'
          }
        },
        {
          title: 'Heating curves and diffusion',
          teach: 'While a substance is melting or boiling, the temperature stays constant. The energy supplied is used to overcome the forces between particles, not to increase their kinetic energy. Diffusion is the spreading of particles from a region of higher concentration to lower concentration. It is faster at higher temperature because particles move faster.',
          example: 'Ice at 0 °C stays at 0 °C while it melts. A drop of food colouring spreads through warm water faster than through cold water.',
          question: {
            type: 'choice', prompt: 'Why does the temperature of ice stay at 0 °C while it is melting?', options: ['The ice is not being heated', 'Energy is used to overcome the forces between particles instead of raising kinetic energy', 'The particles stop moving', 'Heat cannot enter ice'], answer: 1,
            why: 'During melting, the energy supplied breaks the forces holding the particles in the solid lattice. The average kinetic energy does not rise, so the temperature stays constant.',
            reteach: 'Even though the heater is on, the thermometer does not move while the ice turns to water. The extra energy is doing a job: loosening the particles from their fixed solid pattern. Only after all the ice has melted does the temperature rise again.'
          }
        }
      ],
      recap: { points: ['Solid particles are fixed and vibrating; liquid particles slide; gas particles are far apart and fast.', 'Melting and boiling happen on heating; condensation and freezing happen on cooling.', 'Temperature stays constant during a change of state.', 'Diffusion is faster at higher temperature.'] },
      finalCheck: {
        type: 'choice', prompt: 'Final check: which change of state happens when a gas cools and becomes a liquid?', options: ['Melting', 'Boiling', 'Condensation', 'Evaporation'], answer: 2,
        why: 'Gas to liquid on cooling is condensation. Melting and boiling go the other way on heating; evaporation is liquid to gas.',
        reteach: 'Cooling takes energy away from gas particles so they come closer together and form a liquid. That change is condensation. Evaporation is the opposite: liquid to gas.',
        hint: 'Water droplets on a cold glass.'
      }
    }
  ];
});
