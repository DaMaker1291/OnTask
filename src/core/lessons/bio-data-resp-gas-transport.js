/* Edexcel IGCSE Biology 4BI1 course, data file 4: Respiration, gas exchange and plant transport (2.34 to 2.58B). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskBioParts = root.OnTaskBioParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskBioParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'aerobic-respiration', sec: 'respiration', sp: ['2.34', '2.35', '2.37'], diff: 'core',
      title: 'Aerobic respiration and ATP',
      summary: 'Learn the aerobic respiration equation, how ATP is made, and where respiration happens in cells.',
      teach: 'Aerobic respiration is the chemical breakdown of glucose using oxygen to release energy. It happens in the mitochondrion. The word equation is glucose + oxygen -> carbon dioxide + water + energy. The balanced equation is C6H12O6 + 6O2 -> 6CO2 + 6H2O + energy. The energy released is used to make ATP, the molecule cells use as their energy currency. ATP powers muscle contraction, active transport, building large molecules such as proteins, cell division and keeping body temperature steady. Carbon dioxide and water are waste products that must be excreted. Respiration is a continuous process in all living cells, not just breathing in and out. More energy is released per glucose molecule by aerobic respiration than by anaerobic respiration because glucose is completely broken down.',
      examples: [
        'A sprinter uses 1500 kJ of energy in a race. Step 1 state that the energy comes from aerobic respiration in mitochondria. Step 2 write the equation: glucose + oxygen -> carbon dioxide + water + energy. Step 3 the energy is used to make ATP for muscle contraction, and waste carbon dioxide is exhaled.',
        'Balance the respiration equation: C6H12O6 + 6O2 -> 6CO2 + 6H2O. Step 1 count carbon: 6 on each side. Step 2 count hydrogen: 12 on each side. Step 3 count oxygen: 6 + 12 = 18 on each side, so 6O2 supplies 12 oxygen atoms and glucose supplies 6, which balances.',
        'A student says breathing makes energy. Step 1 correct the idea: breathing moves air into the lungs so oxygen enters the blood. Step 2 respiration takes place inside cells, mainly in mitochondria. Step 3 the equation releases energy from glucose, and this energy makes ATP.'
      ],
      terms: [
        ['aerobic respiration', 'The chemical breakdown of glucose using oxygen to release energy, forming carbon dioxide and water.', 'aerobic'],
        ['ATP', 'The molecule that cells use to store and transfer energy released from glucose during respiration.', 'adenosine triphosphate'],
        ['mitochondrion', 'The organelle where most aerobic respiration takes place, releasing energy as ATP.', 'mitochondria'],
        ['glucose', 'A simple sugar that is broken down during respiration to release energy.', 'C6H12O6']
      ],
      facts: [
        ['What gas is needed for aerobic respiration?', 'oxygen;O2', 'Aerobic respiration uses oxygen to break down glucose completely.', 'It is taken in through the lungs.'],
        ['Where in a cell does most aerobic respiration happen?', 'mitochondrion;mitochondria', 'Most aerobic respiration happens in the mitochondria.', 'It is the powerhouse organelle.'],
        ['What two waste products are formed in aerobic respiration?', 'carbon dioxide and water;CO2 and water;carbon dioxide;water', 'Aerobic respiration forms carbon dioxide and water from glucose and oxygen.', 'One is a gas and one is a liquid.'],
        ['What is the word equation for aerobic respiration?', 'glucose + oxygen -> carbon dioxide + water + energy;glucose plus oxygen gives carbon dioxide plus water plus energy;glucose + oxygen -> carbon dioxide + water', 'Glucose and oxygen are reactants; carbon dioxide, water and energy are products.', 'Write reactants, arrow, then products.']
      ],
      calcs: [
        ['One glucose molecule makes 38 ATP molecules in aerobic respiration. How many ATP molecules are made from 7 glucose molecules?', 266, 'ATP molecules', 0.1, '266', 'Number of ATP = 38 x 7 = 266 ATP molecules.', 'Multiply the ATP per glucose by the number of glucose molecules.'],
        ['A student respires aerobically and uses 900 kJ of energy in 15 minutes. Calculate the average rate of energy use in kJ per minute.', 60, 'kJ/min', 0.1, '60', 'Rate = 900 / 15 = 60 kJ per minute.', 'Divide energy used by time in minutes.']
      ],
      choice: ['Which equation shows aerobic respiration?', ['C6H12O6 + 6O2 -> 6CO2 + 6H2O + energy', 'C6H12O6 -> 2C2H5OH + 2CO2 + energy', 'C6H12O6 -> 2C3H6O3 + energy', '6CO2 + 6H2O -> C6H12O6 + 6O2'], 0, 'Aerobic respiration uses 6 oxygen molecules to break down one glucose molecule into 6 carbon dioxide and 6 water molecules, releasing energy.', 'Look for the equation that uses oxygen and makes carbon dioxide and water.'],
      written: ['Explain why aerobic respiration is important to a runner and state the balanced equation for the process. (4 marks)', [
        ['releases energy from glucose', ['releases energy', 'energy from glucose', 'energy']],
        ['energy is used to make ATP', ['ATP']],
        ['ATP used for muscle contraction', ['muscle contraction', 'muscles contract']],
        ['happens in mitochondria', ['mitochondria', 'mitochondrion']],
        ['balanced equation with C6H12O6 + 6O2 and 6CO2 + 6H2O', ['C6H12O6 + 6O2', '6CO2 + 6H2O']],
        ['carbon dioxide and water are waste products', ['waste', 'carbon dioxide and water']]
      ], 4, 'Aerobic respiration breaks down glucose using oxygen to release energy. The energy is used to make ATP, which powers muscle contraction so the runner can move. Aerobic respiration happens in the mitochondria. Its balanced equation is C6H12O6 + 6O2 -> 6CO2 + 6H2O + energy, and carbon dioxide and water are waste products.', 'Include the purpose (energy, ATP, muscles), the location and the balanced equation.', 'Use C6H12O6 + 6O2 -> 6CO2 + 6H2O and remember ATP.'],
      recap: 'Aerobic respiration uses oxygen in mitochondria to break down glucose into carbon dioxide and water, releasing energy to make ATP for muscle contraction, active transport and other cell work.'
    },
    {
      id: 'anaerobic-respiration', sec: 'respiration', sp: ['2.36', '2.38'], diff: 'core',
      title: 'Anaerobic respiration, lactic acid and oxygen debt',
      summary: 'Compare anaerobic respiration in animals, plants and yeast, including lactic acid, ethanol and oxygen debt.',
      teach: 'Anaerobic respiration releases energy from glucose without oxygen. It releases much less energy per glucose molecule than aerobic respiration because glucose is not completely broken down. In human muscle cells, anaerobic respiration converts glucose to lactic acid: glucose -> lactic acid + energy. Lactic acid builds up in muscles and causes tiredness and cramps. After exercise, the person continues breathing deeply and quickly to take in extra oxygen. This extra oxygen is used to oxidise lactic acid (or convert it back to glucose) in the liver. The amount of oxygen needed is called the oxygen debt. In plant cells and yeast, anaerobic respiration produces ethanol (alcohol) and carbon dioxide: glucose -> ethanol + carbon dioxide + energy. Yeast is used in bread making (carbon dioxide raises the dough) and in beer and wine production (ethanol). Anaerobic respiration is also called fermentation in microorganisms.',
      examples: [
        'A runner sprints 100 m and feels pain in her legs. Step 1 oxygen supply cannot keep up with demand. Step 2 muscle cells respire anaerobically and make lactic acid. Step 3 lactic acid causes tiredness and cramps, and the runner breathes deeply afterwards to repay oxygen debt.',
        'Yeast is mixed with warm water and sugar in a sealed tube. Step 1 no oxygen is available, so yeast respires anaerobically. Step 2 glucose -> ethanol + carbon dioxide + energy. Step 3 bubbles of carbon dioxide appear and ethanol can be smelled; this is fermentation.',
        'A student compares aerobic and anaerobic ATP yield. Step 1 aerobic respiration makes 38 ATP per glucose. Step 2 anaerobic respiration makes 2 ATP per glucose. Step 3 38 / 2 = 19, so aerobic respiration releases 19 times as much ATP per glucose in this comparison.'
      ],
      terms: [
        ['anaerobic respiration', 'The release of energy from glucose without oxygen, producing lactic acid in animals or ethanol and carbon dioxide in plants and yeast.', 'anaerobic'],
        ['lactic acid', 'The waste product formed in animal muscles during anaerobic respiration, which causes tiredness and cramps.', 'lactate'],
        ['oxygen debt', 'The extra oxygen needed after exercise to remove or oxidise lactic acid built up during anaerobic respiration.', 'debt'],
        ['fermentation', 'The anaerobic breakdown of glucose by yeast or bacteria to produce ethanol and carbon dioxide or other useful products.', 'ferment']
      ],
      facts: [
        ['What is produced when animal muscles respire anaerobically?', 'lactic acid', 'Muscle cells convert glucose to lactic acid anaerobically, releasing a little energy.', 'It builds up and causes cramps.'],
        ['What two products are formed by anaerobic respiration in yeast?', 'ethanol and carbon dioxide;alcohol and carbon dioxide;ethanol;carbon dioxide', 'Yeast converts glucose to ethanol and carbon dioxide without oxygen.', 'One is the alcohol in beer and one makes bread rise.'],
        ['What is oxygen debt?', 'the extra oxygen needed to break down lactic acid after exercise;extra oxygen needed to remove lactic acid;extra oxygen to oxidise lactic acid', 'Oxygen debt is the amount of extra oxygen needed to oxidise lactic acid or convert it back to glucose in the liver.', 'It explains why you keep panting after exercise.'],
        ['Why does anaerobic respiration release less energy per glucose than aerobic respiration?', 'glucose is not completely broken down;incomplete breakdown of glucose;not completely broken down', 'In anaerobic respiration glucose is only partly broken down, so less energy is released.', 'Think about how completely glucose is broken down.']
      ],
      calcs: [
        ['Anaerobic respiration makes 2 ATP per glucose molecule. How many glucose molecules are needed to make 46 ATP molecules?', 23, 'glucose molecules', 0.1, '23', 'Number of glucose molecules = 46 / 2 = 23.', 'Divide the ATP needed by ATP made per glucose.'],
        ['A yeast culture produces 60 cm3 of ethanol in 5 minutes. Calculate the rate of ethanol production in cm3 per minute.', 12, 'cm3/min', 0.1, '12', 'Rate = 60 / 5 = 12 cm3 per minute.', 'Divide the volume by the time in minutes.']
      ],
      choice: ['Which equation represents anaerobic respiration in human muscle?', ['Glucose -> lactic acid + energy', 'Glucose + oxygen -> carbon dioxide + water + energy', 'Glucose -> ethanol + carbon dioxide + energy', 'Carbon dioxide + water -> glucose + oxygen'], 0, 'In human muscle cells, anaerobic respiration converts glucose into lactic acid and releases a small amount of energy.', 'Animal muscles make lactic acid, not ethanol.'],
      written: ['Compare aerobic and anaerobic respiration in humans. Include the products, energy released and oxygen debt. (5 marks)', [
        ['aerobic uses oxygen; anaerobic does not', ['aerobic', 'anaerobic', 'oxygen']],
        ['aerobic produces carbon dioxide and water; anaerobic produces lactic acid', ['carbon dioxide and water', 'lactic acid']],
        ['aerobic releases more energy / more ATP', ['more energy', 'more ATP', '38 ATP', '19 times']],
        ['aerobic happens mainly in mitochondria', ['mitochondria', 'mitochondrion']],
        ['anaerobic happens in cytoplasm and causes lactic acid build up', ['cytoplasm', 'build up', 'cramps', 'tiredness']],
        ['oxygen debt is extra oxygen needed to remove lactic acid after exercise', ['oxygen debt', 'extra oxygen', 'liver', 'oxidise']]
      ], 3, 'Aerobic respiration uses oxygen and produces carbon dioxide and water, releasing a lot of energy (about 38 ATP per glucose) in the mitochondria. Anaerobic respiration happens without oxygen in the cytoplasm and produces lactic acid from glucose, releasing much less energy (about 2 ATP per glucose). Lactic acid causes tiredness and cramps. After exercise, extra oxygen is needed to oxidise lactic acid in the liver; this is the oxygen debt.', 'Compare oxygen, products, energy yield, location and the oxygen debt.', 'State both sides of each comparison and mention lactic acid and oxygen debt.'],
      recap: 'Anaerobic respiration happens without oxygen, makes lactic acid in animals and ethanol plus carbon dioxide in yeast, and leads to oxygen debt after exercise.'
    },
    {
      id: 'respiration-practical', sec: 'respiration', sp: ['2.39'], diff: 'core', practical: true,
      title: 'Core practical: investigating respiration in germinating seeds',
      summary: 'Measure carbon dioxide release from germinating seeds and compare with boiled seeds as a control.',
      teach: 'Core practical 2.39 investigates respiration in living organisms using germinating seeds. Method: place equal masses of germinating seeds and boiled (dead) seeds in two sealed boiling tubes, each with a small tube of hydrogencarbonate indicator or limewater. Seal the tubes and place them at the same temperature. Record the colour of the indicator at the start and the time taken for it to change. The independent variable is whether the seeds are alive (germinating) or dead (boiled). The dependent variable is the colour change of the indicator or the time taken for it to change. Control variables include the mass of seeds, temperature, volume of indicator and size of tube. Results: the indicator with germinating seeds turns from orange-red to yellow faster, because respiring seeds release carbon dioxide. The boiled seeds show little or no change because they are dead and do not respire. A thermometer can also show a temperature rise in a vacuum flask of germinating seeds compared with boiled seeds, showing that respiration releases heat. Likely exam questions ask why boiled seeds are used (control), why the tubes are sealed (to keep CO2 in), and how to make results reliable (repeats, equal masses, same conditions).',
      examples: [
        'A student sets up tube A with 20 g germinating seeds and tube B with 20 g boiled seeds, both with hydrogencarbonate indicator. Step 1 tube A turns yellow after 12 minutes; tube B stays orange-red. Step 2 living seeds respire and release carbon dioxide, which forms a weak acid and turns the indicator yellow. Step 3 boiled seeds are dead, so they do not respire; they are the control.',
        'The student wants to measure the rate of carbon dioxide release. Step 1 control variables: same mass of seeds, same volume of indicator, same temperature and same tube. Step 2 independent variable: germinating versus boiled seeds. Step 3 dependent variable: time taken for the indicator to turn yellow.',
        'The student repeats the experiment three times and gets times of 11, 12 and 13 minutes for the germinating seeds. Step 1 calculate the mean: (11 + 12 + 13) / 3 = 12 minutes. Step 2 repeating improves reliability and reduces the effect of random error. Step 3 the boiled seed tube must stay orange-red as a control.'
      ],
      terms: [
        ['germinating seeds', 'Seeds that have started to grow and are carrying out respiration rapidly.', 'germination'],
        ['independent variable', 'The variable that is changed or chosen by the experimenter, such as living versus boiled seeds.', 'independent'],
        ['dependent variable', 'The variable that is measured in an experiment, such as the time for the indicator to change colour.', 'dependent'],
        ['control', 'A treatment where the variable being tested is kept constant or absent, used for comparison.', 'control experiment']
      ],
      facts: [
        ['Why are boiled seeds used in the respiration practical?', 'they are dead and act as a control;dead control;control;they do not respire', 'Boiled seeds are dead, so they do not respire and act as a control for temperature and other factors.', 'They show what happens without living respiration.'],
        ['What colour change shows carbon dioxide is released by germinating seeds?', 'orange-red to yellow;turns yellow;yellow', 'Carbon dioxide turns hydrogencarbonate indicator from orange-red to yellow.', 'Carbon dioxide makes the indicator more acidic.'],
        ['Name one control variable in the germinating seeds practical.', 'mass of seeds;temperature;volume of indicator;same type of tube', 'The mass of seeds, temperature, volume of indicator and tube size must be kept the same for a fair test.', 'Choose something you keep the same for both tubes.'],
        ['Why is the apparatus sealed?', 'to stop carbon dioxide escaping;to keep carbon dioxide in;prevent gas exchange with the air', 'Sealing stops carbon dioxide from escaping so it can affect the indicator.', 'Think about where the carbon dioxide could go.']
      ],
      calcs: [
        ['Germinating seeds release 0.6 cm3 of carbon dioxide per minute. How much carbon dioxide do they release in 8 minutes?', 4.8, 'cm3', 0.05, '4.8', 'Volume = 0.6 x 8 = 4.8 cm3 of carbon dioxide.', 'Multiply the rate by the time in minutes.'],
        ['Boiled seeds take 600 s for a temperature change while germinating seeds take 300 s. By what percentage is the time shorter for germinating seeds?', 50, '%', 0.5, '50', 'Difference = 600 - 300 = 300 s. Percentage shorter = 300 / 600 x 100 = 50%.', 'Find the difference and divide by the original boiled seed time.']
      ],
      choice: ['Which is the independent variable in the germinating seeds practical?', ['Whether the seeds are germinating or boiled', 'The time taken for the indicator to change colour', 'The mass of seeds used', 'The temperature of the room'], 0, 'The experimenter changes whether the seeds are living or dead, so this is the independent variable. The colour change or time is the dependent variable.', 'Which variable is deliberately changed?'],
      written: ['Describe how you would use germinating and boiled seeds to show that respiration releases carbon dioxide, and explain the purpose of the boiled seeds. (5 marks)', [
        ['equal masses of germinating and boiled seeds in sealed tubes', ['equal masses', 'germinating', 'boiled', 'sealed']],
        ['add hydrogencarbonate indicator or limewater', ['hydrogencarbonate indicator', 'limewater', 'indicator']],
        ['keep temperature and volume of indicator the same', ['temperature', 'volume', 'same']],
        ['germinating seeds turn indicator yellow faster', ['yellow', 'colour change', 'turns yellow']],
        ['boiled seeds are a control because they are dead and do not respire', ['control', 'dead', 'do not respire']],
        ['conclude living germinating seeds release carbon dioxide', ['carbon dioxide', 'respiration', 'respire']]
      ], 4, 'Place equal masses of germinating seeds and boiled seeds in two sealed tubes, each with the same volume of hydrogencarbonate indicator or limewater, at the same temperature. The tube with germinating seeds turns yellow faster because the living seeds respire and release carbon dioxide. The boiled seeds are dead, so they do not respire; they act as a control showing that the colour change is due to living respiration, not the apparatus or temperature.', 'Include apparatus, variables, expected result and the role of the boiled seeds.', 'Say sealed tubes, equal masses, indicator, control and carbon dioxide.'],
      recap: 'Germinating seeds release carbon dioxide and heat during respiration; boiled seeds act as a dead control, and equal masses, temperature and indicator volume must be controlled.'
    },
    {
      id: 'plant-gas-exchange', sec: 'respiration', sp: ['2.40B', '2.41B'], diff: 'stretch',
      title: 'Gas exchange in flowering plants',
      summary: 'Understand how oxygen and carbon dioxide diffuse into and out of leaves through stomata.',
      teach: 'Leaves are the main gas exchange organs of flowering plants. Gases diffuse through stomata, which are small pores mostly found on the lower epidermis of a leaf. During the day, photosynthesis usually takes place faster than respiration. The leaf takes in carbon dioxide for photosynthesis and releases oxygen as a product. At the same time, respiration in all leaf cells uses some oxygen and releases carbon dioxide, so the net gas exchange is carbon dioxide in and oxygen out. At night there is no photosynthesis, so respiration is the only process. Oxygen diffuses in to support respiration, and carbon dioxide diffuses out as a waste product. Gases move by diffusion down their concentration gradients: carbon dioxide diffuses into the leaf because it is used up in photosynthesis, and oxygen diffuses out because it is produced. The large internal air spaces in the spongy mesophyll give a large surface area for gas exchange. Stomata can close to reduce water loss, which also reduces gas exchange.',
      examples: [
        'A leaf is in bright sunlight. Step 1 photosynthesis in the palisade mesophyll uses carbon dioxide and makes oxygen. Step 2 carbon dioxide concentration inside the leaf falls below the air outside, so carbon dioxide diffuses in through stomata. Step 3 oxygen concentration inside rises, so oxygen diffuses out. Respiration continues in all cells but is slower than photosynthesis.',
        'The same leaf is in darkness. Step 1 photosynthesis stops because there is no light. Step 2 respiration continues in all leaf cells, using oxygen and making carbon dioxide. Step 3 oxygen diffuses in through the stomata and carbon dioxide diffuses out down their concentration gradients.',
        'A student puts a clear plastic bag over a leaf in light. Step 1 water vapour condenses on the bag. Step 2 the leaf also exchanges carbon dioxide and oxygen through stomata. Step 3 the bag is clear so light still reaches the leaf for photosynthesis, but it reduces air movement around the leaf.'
      ],
      terms: [
        ['gas exchange', 'The diffusion of gases such as oxygen and carbon dioxide into and out of an organism or organ.', 'gaseous exchange'],
        ['stomata', 'Small pores in the leaf epidermis through which gases and water vapour diffuse.', 'stoma'],
        ['spongy mesophyll', 'A layer of leaf cells with many air spaces that allows rapid diffusion of gases.', 'spongy layer'],
        ['diffusion', 'The net movement of particles from an area of higher concentration to an area of lower concentration down a concentration gradient.', 'diffuse']
      ],
      facts: [
        ['Through which structures do gases enter and leave a leaf?', 'stomata;stoma', 'Gases diffuse into and out of a leaf through stomata.', 'They are small pores mainly on the lower surface.'],
        ['At night, why does oxygen diffuse into a leaf?', 'for respiration;respiration needs oxygen;oxygen is used in respiration', 'At night there is no photosynthesis, so oxygen diffuses in for respiration.', 'Think about the process that happens all the time.'],
        ['In daylight, why does carbon dioxide diffuse into a leaf?', 'it is used for photosynthesis;for photosynthesis;used up by photosynthesis', 'Photosynthesis uses carbon dioxide, lowering its concentration inside the leaf so it diffuses in.', 'Plants use carbon dioxide to make glucose in light.'],
        ['In daylight, which gas normally diffuses out of a leaf?', 'oxygen;O2', 'Oxygen made by photosynthesis diffuses out because it is produced faster than respiration uses it.', 'It is the by-product of photosynthesis.']
      ],
      calcs: [
        ['A leaf has 200 stomata per mm2. How many stomata are on a leaf surface of area 25 mm2?', 5000, 'stomata', 1, '5000', 'Number = 200 x 25 = 5000 stomata.', 'Multiply stomata per mm2 by the area.'],
        ['A leaf takes in 8 cm3 of carbon dioxide per hour. How much carbon dioxide does it take in over 3 hours?', 24, 'cm3', 0.1, '24', 'Volume = 8 x 3 = 24 cm3 of carbon dioxide.', 'Multiply the rate by the number of hours.']
      ],
      choice: ['In bright light, which statement correctly describes net gas exchange in a healthy leaf?', ['Carbon dioxide diffuses in and oxygen diffuses out', 'Oxygen diffuses in and carbon dioxide diffuses out', 'Only oxygen diffuses in and no gas diffuses out', 'No gases diffuse because stomata are always closed'], 0, 'In bright light photosynthesis uses carbon dioxide and makes oxygen faster than respiration, so net carbon dioxide enters and net oxygen leaves through stomata.', 'Compare the rate of photosynthesis with respiration in bright light.'],
      written: ['Explain how gas exchange differs in a leaf during the day and at night. (4 marks)', [
        ['stomata are open pores for diffusion', ['stomata', 'diffusion', 'diffuse']],
        ['day: photosynthesis uses carbon dioxide faster than respiration', ['photosynthesis', 'carbon dioxide']],
        ['day: oxygen is produced and diffuses out', ['oxygen', 'diffuses out']],
        ['night: no photosynthesis, only respiration', ['no photosynthesis', 'respiration']],
        ['night: oxygen diffuses in and carbon dioxide diffuses out', ['oxygen diffuses in', 'carbon dioxide diffuses out']],
        ['gases move down concentration gradients', ['concentration gradient', 'high to low']]
      ], 4, 'Gases diffuse through open stomata down concentration gradients. During the day, photosynthesis uses carbon dioxide and produces oxygen faster than respiration, so net carbon dioxide diffuses in and oxygen diffuses out. At night there is no photosynthesis, so respiration is the only process: oxygen diffuses in and carbon dioxide diffuses out.', 'Contrast day and night: which process is dominant, and which gas moves in or out.', 'Mention stomata, diffusion, photosynthesis and respiration.'],
      recap: 'Leaves exchange gases through stomata by diffusion: in daylight net carbon dioxide enters and oxygen exits for photosynthesis, while at night oxygen enters and carbon dioxide exits for respiration.'
    },
    {
      id: 'leaf-gas-exchange', sec: 'respiration', sp: ['2.42B'], diff: 'stretch', rich: true,
      title: 'Rich lesson: leaf structure and gas exchange',
      summary: 'Learn every leaf layer and explain how the leaf is adapted for rapid gas exchange and photosynthesis.',
      teach: 'A leaf is adapted for photosynthesis and gas exchange. The upper surface has a thin waxy cuticle that reduces water loss and is transparent so light passes through. Under it is the upper epidermis, a single layer of transparent cells with no chloroplasts. The palisade mesophyll lies below and has closely packed, column-shaped cells containing many chloroplasts near the top of the leaf to absorb the most light. The spongy mesophyll below has loosely arranged, irregular cells with many large air spaces between them. These air spaces give a large surface area for carbon dioxide to diffuse into cells and oxygen to diffuse out, and they connect to the stomata. The lower epidermis contains stomata, each surrounded by two guard cells. A vascular bundle contains xylem, which brings water, and phloem, which carries away sugars. The thin leaf gives a short diffusion distance, and the moist air spaces allow gases to dissolve before diffusing across cell membranes. Exam questions ask you to link each structure to its function and explain why gas exchange is fast.',
      examples: [
        'Carbon dioxide moves from the air into a palisade cell. Step 1 carbon dioxide diffuses through an open stoma in the lower epidermis. Step 2 it travels through the air spaces of the spongy mesophyll, which give a large surface area. Step 3 it dissolves in a thin film of water and diffuses across the cell wall and cell membrane into the palisade cell to be used in photosynthesis.',
        'A student studies a leaf cross-section. Step 1 the waxy cuticle and upper epidermis are transparent, so light reaches the palisade layer. Step 2 the palisade cells are packed with chloroplasts and are near the top, where light is brightest. Step 3 the spongy layer has air spaces so gases diffuse quickly, and stomata on the lower surface let gases in and out.',
        'Explain why a flat, thin leaf is an advantage. Step 1 a flat leaf has a large surface area to absorb light and exchange gases. Step 2 a thin leaf means carbon dioxide only diffuses a short distance to reach mesophyll cells. Step 3 together, the large surface area and short diffusion pathway increase the rate of gas exchange and photosynthesis.'
      ],
      terms: [
        ['palisade mesophyll', 'The upper layer of closely packed, column-shaped leaf cells with many chloroplasts for photosynthesis.', 'palisade layer;palisade cells'],
        ['spongy mesophyll', 'The lower layer of loosely arranged leaf cells with large air spaces for rapid gas diffusion.', 'spongy layer'],
        ['stoma', 'A small pore in the leaf epidermis, surrounded by guard cells, that allows gases and water vapour to diffuse in and out.', 'stomata'],
        ['waxy cuticle', 'A thin waterproof layer on the upper surface of a leaf that reduces water loss and is transparent to light.', 'cuticle']
      ],
      facts: [
        ['Which leaf layer has the most chloroplasts and is packed with column-shaped cells?', 'palisade mesophyll;palisade layer;palisade cells', 'The palisade mesophyll is packed with chloroplasts to absorb light for photosynthesis.', 'It is near the top of the leaf.'],
        ['Which leaf layer has many air spaces for gas diffusion?', 'spongy mesophyll;spongy layer', 'The spongy mesophyll has many large air spaces, giving a large surface area for gas exchange.', 'Its cells are loosely arranged.'],
        ['What is the function of the waxy cuticle?', 'reduces water loss;prevents water loss;waterproof', 'The waxy cuticle is waterproof and transparent, reducing water loss while letting light through.', 'Think about waterproofing and light.'],
        ['On which surface of a typical leaf are most stomata found?', 'lower surface;lower epidermis;underside', 'Most stomata are on the lower epidermis, where they reduce water loss while still allowing gas exchange.', 'It is the shaded underside.']
      ],
      calcs: [
        ['A leaf is 0.20 mm thick and its palisade mesophyll is 0.05 mm thick. What percentage of the leaf thickness is palisade mesophyll?', 25, '%', 0.5, '25', 'Percentage = 0.05 / 0.20 x 100 = 25%.', 'Divide palisade thickness by total thickness and multiply by 100.'],
        ['Carbon dioxide diffuses 0.03 cm in 6 seconds. Calculate its average diffusion speed in cm per second.', 0.005, 'cm/s', 0.0005, '0.005', 'Speed = distance / time = 0.03 / 6 = 0.005 cm/s.', 'Divide distance in cm by time in seconds.']
      ],
      choice: ['Why are palisade mesophyll cells packed with chloroplasts and placed near the top of the leaf?', ['To absorb as much light as possible for photosynthesis', 'To store water for the leaf', 'To let gases escape through the upper epidermis', 'To carry sugars away in the xylem'], 0, 'Palisade cells are near the upper surface and contain many chloroplasts so they absorb maximum light for photosynthesis.', 'Link the position and chloroplasts to light absorption.'],
      written: ['Explain how four structures of a leaf adapt it for efficient gas exchange and photosynthesis. (5 marks)', [
        ['thin leaf gives short diffusion distance', ['thin', 'short diffusion', 'diffusion distance']],
        ['large surface area and many air spaces in spongy mesophyll', ['large surface area', 'air spaces', 'spongy mesophyll']],
        ['stomata allow gases to diffuse in and out', ['stomata', 'stoma']],
        ['palisade cells near top with many chloroplasts absorb light', ['palisade', 'chloroplasts', 'light']],
        ['transparent cuticle and epidermis let light through', ['transparent', 'cuticle', 'epidermis']],
        ['vascular bundle supplies water by xylem and removes sugars by phloem', ['xylem', 'phloem', 'vascular bundle']],
        ['moist surfaces allow gases to dissolve', ['dissolve', 'moist']]
      ], 4, 'The leaf is thin, giving a short diffusion distance for carbon dioxide to reach mesophyll cells. The spongy mesophyll has large air spaces and the leaf has a large surface area, so gases diffuse rapidly. Stomata in the lower epidermis allow carbon dioxide and oxygen to diffuse in and out. Palisade cells near the upper surface contain many chloroplasts to absorb light, and the transparent cuticle and epidermis let light pass through. The vascular bundle supplies water in xylem and removes sugars in phloem, while moist cell surfaces allow gases to dissolve before diffusion.', 'Name the structure, state its feature, then explain the benefit for gas exchange or photosynthesis.', 'Cover thin shape, air spaces, stomata, chloroplasts and transparent layers.'],
      recap: 'Leaf adaptations include a thin shape, large surface area, air spaces in spongy mesophyll, stomata for diffusion, chloroplast-rich palisade cells near the top and transparent upper layers.'
    },
    {
      id: 'stomata', sec: 'respiration', sp: ['2.43B'], diff: 'core',
      title: 'Stomata and guard cells',
      summary: 'Explain how guard cells open and close stomata to balance gas exchange and water loss.',
      teach: 'Stomata are small pores in the epidermis, mostly on the lower surface of a leaf. Each stoma is surrounded by two guard cells. When guard cells take in water by osmosis they become turgid and curve apart, opening the stoma. When they lose water they become flaccid and the stoma closes. Stomata must open for carbon dioxide to diffuse in for photosynthesis, but opening also lets water vapour diffuse out in transpiration. Plants balance these needs: stomata are usually open in daylight when photosynthesis is happening, and closed at night or in very dry, hot conditions to reduce water loss. Some plants close stomata when they are wilted. Guard cells have thicker inner cell walls and contain chloroplasts, which help them respond to light and carbon dioxide. If stomata close, gas exchange and transpiration both slow down.',
      examples: [
        'A plant is in bright light with plenty of water. Step 1 guard cells take in water by osmosis and become turgid. Step 2 the stomata open. Step 3 carbon dioxide diffuses in for photosynthesis, and water vapour diffuses out in transpiration.',
        'The same plant is in darkness. Step 1 guard cells lose water and become flaccid. Step 2 stomata close. Step 3 transpiration is reduced, but carbon dioxide entry also stops, so photosynthesis cannot continue.',
        'A plant wilts on a hot dry day. Step 1 water loss by transpiration is faster than water uptake by roots. Step 2 guard cells lose water and stomata close. Step 3 this conserves water but also reduces carbon dioxide uptake and photosynthesis.'
      ],
      terms: [
        ['stoma', 'A pore in the leaf epidermis surrounded by guard cells that allows gas exchange and transpiration.', 'stomata'],
        ['guard cells', 'A pair of cells that surround a stoma and control its opening and closing by changing shape.', 'guard cell'],
        ['turgid', 'A plant cell that is swollen and firm because it has taken in water by osmosis.', 'turgor'],
        ['flaccid', 'A plant cell that has lost water and is limp, causing the stoma to close.', 'flaccidness']
      ],
      facts: [
        ['What happens to guard cells when a stoma opens?', 'they become turgid;take in water and become turgid;turgid', 'Guard cells take in water, become turgid and curve apart, opening the stoma.', 'They gain water and become firm.'],
        ['When are stomata usually closed?', 'at night;in darkness;when the plant is short of water', 'Stomata are usually closed at night to reduce water loss when photosynthesis cannot occur.', 'Think about when photosynthesis stops.'],
        ['What is the function of stomata?', 'allow gas exchange and water loss;gas exchange;let carbon dioxide in and oxygen out;allow diffusion of gases', 'Stomata let carbon dioxide and oxygen diffuse in and out and allow water vapour to leave in transpiration.', 'They are pores for diffusion.'],
        ['Why do guard cells contain chloroplasts?', 'to respond to light and make sugars;to sense light;for photosynthesis', 'Guard cells contain chloroplasts to respond to light and produce ATP and sugars that help control stomatal opening.', 'Think about light responses.']
      ],
      calcs: [
        ['A leaf has 150 stomata per mm2. If 60% are open, how many open stomata are there in an area of 20 mm2?', 1800, 'open stomata', 1, '1800', 'Total stomata = 150 x 20 = 3000. Open = 60% of 3000 = 1800.', 'First find total stomata, then take 60%.'],
        ['A plant loses 36 cm3 of water in 3 hours. Calculate the rate of water loss in cm3 per hour.', 12, 'cm3/h', 0.1, '12', 'Rate = 36 / 3 = 12 cm3 per hour.', 'Divide water loss by time in hours.']
      ],
      choice: ['What happens when guard cells lose water and become flaccid?', ['The stoma closes and transpiration slows', 'The stoma opens wider and transpiration increases', 'The stoma opens and photosynthesis stops', 'The guard cells burst and the leaf dies'], 0, 'When guard cells lose water they become flaccid, the stoma closes, and transpiration and gas exchange slow down.', 'Link flaccid guard cells to the stoma shape.'],
      written: ['Explain how guard cells control the opening and closing of stomata and why this is important. (4 marks)', [
        ['guard cells take in water and become turgid', ['take in water', 'turgid']],
        ['turgid guard cells curve apart and open the stoma', ['open', 'curve apart']],
        ['guard cells lose water and become flaccid', ['lose water', 'flaccid']],
        ['flaccid guard cells close the stoma', ['close']],
        ['open stomata let carbon dioxide in for photosynthesis', ['carbon dioxide', 'photosynthesis']],
        ['closed stomata reduce water loss by transpiration', ['reduce water loss', 'transpiration']]
      ], 3, 'Guard cells take in water by osmosis and become turgid, which makes them curve apart and open the stoma. When they lose water and become flaccid, the stoma closes. Open stomata allow carbon dioxide to diffuse in for photosynthesis, but they also let water vapour escape by transpiration. Closing stomata reduces water loss when the plant is in darkness or short of water.', 'Explain both opening and closing, then give the benefit and cost of each.', 'Use turgid, flaccid, carbon dioxide and water loss.'],
      recap: 'Guard cells open stomata when turgid and close them when flaccid, balancing carbon dioxide uptake for photosynthesis against water loss by transpiration.'
    },
    {
      id: 'net-gas-exchange-day-night', sec: 'respiration', sp: ['2.44B'], diff: 'stretch', rich: true,
      title: 'Rich lesson: net gas exchange by day and night and the compensation point',
      summary: 'Master net gas exchange, the compensation point and how to read light intensity graphs.',
      teach: 'Net gas exchange is the difference between the rate of photosynthesis and the rate of respiration in a leaf. Photosynthesis takes in carbon dioxide and releases oxygen; respiration takes in oxygen and releases carbon dioxide. In bright daylight, the rate of photosynthesis is higher than the rate of respiration. Net carbon dioxide is taken in and net oxygen is released, so the leaf gains carbon dioxide and loses oxygen. In darkness, photosynthesis is zero and respiration continues, so net oxygen is taken in and net carbon dioxide is released. As light intensity rises, the rate of photosynthesis rises at first and then levels off when another factor such as carbon dioxide concentration or temperature becomes limiting. The compensation point is the light intensity at which the rate of photosynthesis equals the rate of respiration. At this point there is no net gas exchange: all the carbon dioxide produced by respiration is used by photosynthesis, and all the oxygen made by photosynthesis is used by respiration. On a graph of net carbon dioxide uptake against light intensity, the curve starts below zero in darkness, crosses the x-axis at the compensation point, and then rises to a plateau. At night the leaf has a net loss of oxygen and a net release of carbon dioxide; by day it has a net uptake of carbon dioxide and a net release of oxygen.',
      examples: [
        'A leaf in bright light absorbs 14 cm3 of carbon dioxide per hour for photosynthesis and produces 4 cm3 of carbon dioxide per hour by respiration. Step 1 net carbon dioxide uptake = 14 - 4 = 10 cm3 per hour. Step 2 the photosynthetic rate is greater than the respiration rate. Step 3 the leaf shows net carbon dioxide uptake and net oxygen release.',
        'A leaf is placed in a closed chamber at low light. Step 1 at light intensity 2 units, carbon dioxide gives a net release of 3 cm3 per hour. Step 2 at light intensity 6 units, net carbon dioxide uptake is 9 cm3 per hour. Step 3 between these values the net exchange is zero; the light intensity at that point is the compensation point, where photosynthesis equals respiration.',
        'A graph of net oxygen release against light intensity starts at -5 units in darkness. Step 1 at zero light, the value is negative because only respiration occurs. Step 2 the curve crosses the x-axis when net exchange is zero; this is the compensation point. Step 3 the curve then rises and levels off because carbon dioxide concentration or temperature limits photosynthesis.'
      ],
      terms: [
        ['net gas exchange', 'The overall movement of a gas into or out of a leaf after subtracting the gas used or produced by respiration from that used or produced by photosynthesis.', 'net exchange'],
        ['compensation point', 'The light intensity at which the rate of photosynthesis equals the rate of respiration, so there is no net gas exchange.', 'light compensation point'],
        ['photosynthesis', 'The process in chloroplasts that uses light energy, carbon dioxide and water to make glucose and oxygen.', 'photosynthesise'],
        ['respiration', 'The chemical release of energy from glucose in cells, using oxygen and producing carbon dioxide and water.', 'respire']
      ],
      facts: [
        ['What is net gas exchange?', 'the difference between photosynthesis and respiration;overall gas movement after combining photosynthesis and respiration;difference between rates of photosynthesis and respiration', 'Net gas exchange is the balance between the gas used or made by photosynthesis and the gas used or made by respiration.', 'It is the overall result after both processes.'],
        ['What is the compensation point?', 'the light intensity where photosynthesis equals respiration;where rates of photosynthesis and respiration are equal;no net gas exchange', 'The compensation point is where the rates of photosynthesis and respiration are equal, so net gas exchange is zero.', 'At this point net exchange is zero.'],
        ['At night, what is the net gas exchange of a leaf?', 'oxygen in and carbon dioxide out;net uptake of oxygen and release of carbon dioxide;oxygen diffuses in and carbon dioxide diffuses out', 'At night photosynthesis stops, so respiration causes net oxygen uptake and net carbon dioxide release.', 'Only respiration happens in the dark.'],
        ['On a net gas exchange graph, what does a curve crossing the x-axis represent?', 'the compensation point;no net gas exchange;photosynthesis equals respiration', 'Where the curve crosses zero, net gas exchange is zero, so photosynthesis and respiration are equal.', 'Zero on the y-axis means balance.']
      ],
      calcs: [
        ['In bright light a leaf uses 14 cm3 of carbon dioxide per hour for photosynthesis and releases 4 cm3 per hour from respiration. Calculate the net carbon dioxide uptake per hour.', 10, 'cm3/h', 0.1, '10', 'Net uptake = 14 - 4 = 10 cm3 per hour.', 'Subtract carbon dioxide released by respiration from the amount used in photosynthesis.'],
        ['A leaf gains 24 cm3 of oxygen by net photosynthesis during 10 hours of daylight and uses 18 cm3 of oxygen during 10 hours of darkness. Calculate the net oxygen gain over the 20 hours.', 6, 'cm3', 0.1, '6', 'Net oxygen = 24 - 18 = 6 cm3.', 'Subtract oxygen used at night from oxygen gained during the day.']
      ],
      choice: ['A leaf is at its light compensation point. Which statement is correct?', ['Photosynthesis and respiration are equal, so there is no net gas exchange', 'Photosynthesis is much faster than respiration, so oxygen diffuses out', 'Respiration is zero, so only photosynthesis happens', 'No carbon dioxide is used or produced by the leaf at all'], 0, 'At the compensation point the rates of photosynthesis and respiration are equal, so any carbon dioxide and oxygen produced by one process is used by the other; net gas exchange is zero.', 'Compensation means the two rates balance.'],
      written: ['Explain how net gas exchange in a leaf changes from darkness to bright light, including the compensation point. (5 marks)', [
        ['in darkness only respiration occurs; net oxygen uptake and carbon dioxide release', ['darkness', 'only respiration', 'oxygen uptake', 'carbon dioxide release']],
        ['as light intensity increases photosynthesis increases', ['light intensity', 'photosynthesis increases']],
        ['photosynthesis uses carbon dioxide and makes oxygen', ['photosynthesis', 'carbon dioxide', 'oxygen']],
        ['at compensation point photosynthesis equals respiration and no net gas exchange', ['compensation point', 'no net gas exchange', 'photosynthesis equals respiration', 'equal']],
        ['in bright light photosynthesis exceeds respiration; net carbon dioxide uptake and oxygen release', ['net carbon dioxide uptake', 'oxygen release', 'photosynthesis exceeds respiration', 'faster than respiration']],
        ['graph levels off when another factor limits photosynthesis', ['levels off', 'plateau', 'limiting factor', 'carbon dioxide concentration', 'temperature']]
      ], 4, 'In darkness, only respiration occurs, so the leaf takes in oxygen and releases carbon dioxide. As light intensity increases, photosynthesis increases and uses carbon dioxide while producing oxygen, so the net uptake of carbon dioxide and net release of oxygen increase. At the compensation point, the rate of photosynthesis equals the rate of respiration, so there is no net gas exchange. In bright light photosynthesis is faster than respiration, giving net carbon dioxide uptake and net oxygen release. The graph levels off when another factor such as carbon dioxide concentration or temperature limits photosynthesis.', 'Move through darkness, increasing light, compensation point, bright light and the plateau.', 'Use the words net, compensation point, photosynthesis, respiration and limiting factor.'],
      recap: 'Net gas exchange is photosynthesis minus respiration: in darkness only respiration shows, at the compensation point the two rates are equal, and in bright light net carbon dioxide is taken in and oxygen released.'
    },
    {
      id: 'hydrogencarbonate-practical', sec: 'respiration', sp: ['2.45B'], diff: 'stretch', rich: true, practical: true,
      title: 'Rich lesson and core practical: hydrogencarbonate indicator',
      summary: 'Use hydrogencarbonate indicator to investigate gas exchange in leaves or pondweed in light and dark.',
      teach: 'Hydrogencarbonate indicator is a pH indicator that changes colour with carbon dioxide concentration. At atmospheric carbon dioxide concentration it is orange-red. When carbon dioxide is removed (low carbon dioxide) it turns purple. When carbon dioxide increases (high carbon dioxide) it turns yellow. This makes it a sensitive detector of net gas exchange. In the core practical, equal pieces of pondweed or equal masses of healthy leaf tissue are placed in sealed tubes with equal volumes of hydrogencarbonate indicator. One tube is placed in bright light and one in darkness; a control tube can contain indicator only or boiled plant material. The independent variable is light intensity (or light versus dark). The dependent variable is the colour of the indicator after a set time, or the time taken for the colour change. Control variables include the mass or length of plant material, volume of indicator, temperature, tube size and time. Results: in bright light, photosynthesis uses carbon dioxide faster than respiration produces it, so carbon dioxide falls and the indicator turns purple. In darkness, photosynthesis stops but respiration continues, so carbon dioxide increases and the indicator turns yellow. At intermediate light the colour may stay orange-red, showing net gas exchange is zero at the compensation point. Exam questions ask why sealed tubes are used, why a control is needed, why equal masses are used and how the results show the compensation point.',
      examples: [
        'A student puts 2 g of pondweed in 10 cm3 of hydrogencarbonate indicator in a sealed tube in bright light. Step 1 the indicator changes from orange-red to purple after 20 minutes. Step 2 this shows carbon dioxide concentration has fallen. Step 3 photosynthesis is using carbon dioxide faster than respiration releases it.',
        'The same setup is kept in darkness. Step 1 the indicator turns yellow after 50 minutes. Step 2 carbon dioxide has increased. Step 3 only respiration is occurring, releasing carbon dioxide, so net gas exchange is carbon dioxide release.',
        'A third tube is kept at low light and the indicator stays orange-red for an hour. Step 1 carbon dioxide concentration has not changed. Step 2 the rate of photosynthesis equals the rate of respiration. Step 3 this light level is close to the compensation point.'
      ],
      terms: [
        ['hydrogencarbonate indicator', 'A pH indicator that is orange-red at atmospheric carbon dioxide concentration, purple when carbon dioxide is low and yellow when carbon dioxide is high.', 'hydrogen carbonate indicator;HCO3 indicator'],
        ['carbon dioxide concentration', 'The amount of carbon dioxide in a given volume of air or solution, which controls the colour of hydrogencarbonate indicator.', 'CO2 concentration'],
        ['photosynthesis', 'The light-dependent process that uses carbon dioxide and water to make glucose and oxygen in chloroplasts.', 'photosynthesise'],
        ['control', 'A tube or treatment used for comparison that does not contain the living plant material, or contains boiled material.', 'control tube']
      ],
      facts: [
        ['What colour is hydrogencarbonate indicator at normal atmospheric carbon dioxide concentration?', 'orange-red;orange red;orange', 'Hydrogencarbonate indicator is orange-red at atmospheric carbon dioxide concentration.', 'It is between purple and yellow.'],
        ['What colour does hydrogencarbonate indicator turn when carbon dioxide is low?', 'purple', 'Low carbon dioxide makes hydrogencarbonate indicator turn purple.', 'Photosynthesis in bright light causes this.'],
        ['What colour does hydrogencarbonate indicator turn when carbon dioxide is high?', 'yellow', 'High carbon dioxide makes hydrogencarbonate indicator turn yellow.', 'Respiration in darkness causes this.'],
        ['What does a purple colour show about net gas exchange?', 'net uptake of carbon dioxide;photosynthesis faster than respiration;carbon dioxide used faster than produced', 'Purple shows carbon dioxide is being removed faster than it is produced, so net carbon dioxide uptake is occurring.', 'Carbon dioxide has fallen.']
      ],
      calcs: [
        ['In bright light, hydrogencarbonate indicator turns purple in 10 minutes. In darkness, it turns yellow in 40 minutes. How many times longer does the colour change take in darkness?', 4, 'times', 0.05, '4', 'Ratio = 40 / 10 = 4 times.', 'Divide the dark time by the light time.'],
        ['A pondweed releases 12 bubbles of oxygen in 2 minutes. Calculate the rate in bubbles per minute.', 6, 'bubbles/min', 0.1, '6', 'Rate = 12 / 2 = 6 bubbles per minute.', 'Divide the number of bubbles by the time in minutes.']
      ],
      choice: ['Which result would you expect for a healthy leaf in bright light in a sealed tube with hydrogencarbonate indicator?', ['The indicator turns purple because carbon dioxide is used faster than it is produced', 'The indicator turns yellow because respiration releases carbon dioxide', 'The indicator stays yellow because photosynthesis stops in light', 'The indicator turns orange-red because no gases are exchanged'], 0, 'In bright light photosynthesis exceeds respiration, so carbon dioxide is removed from the solution and the indicator turns purple.', 'Photosynthesis removes carbon dioxide in bright light.'],
      written: ['Describe a core practical using hydrogencarbonate indicator to compare gas exchange in a leaf in light and darkness. Include variables, expected results and why a control is needed. (6 marks)', [
        ['equal masses or pieces of leaf or pondweed in sealed tubes with equal indicator volume', ['equal masses', 'sealed tubes', 'indicator']],
        ['one tube in bright light and one in darkness', ['bright light', 'darkness']],
        ['control tube with indicator only or boiled plant material', ['control', 'indicator only', 'boiled']],
        ['independent variable light or dark; dependent variable colour change', ['independent variable', 'dependent variable', 'colour change']],
        ['keep temperature, time and mass or volume controlled', ['temperature', 'time', 'same']],
        ['light tube turns purple because photosynthesis uses carbon dioxide faster than respiration produces it', ['purple', 'photosynthesis', 'carbon dioxide']],
        ['dark tube turns yellow because respiration releases carbon dioxide', ['yellow', 'respiration', 'carbon dioxide']]
      ], 4, 'Place equal masses of leaf or pieces of pondweed in sealed tubes with equal volumes of hydrogencarbonate indicator. Put one tube in bright light and one in darkness, and set up a control tube with indicator only or boiled plant material. The independent variable is light or dark and the dependent variable is the colour change of the indicator, while temperature, time, plant mass and indicator volume are kept the same. In bright light the indicator turns purple because photosynthesis removes carbon dioxide faster than respiration produces it. In darkness it turns yellow because respiration releases carbon dioxide. The control shows the colour change is due to the living plant material.', 'Include apparatus, both conditions, variables, the control and the colour meaning for each tube.', 'Say sealed tubes, equal volumes, light and dark, purple and yellow, and control.'],
      recap: 'Hydrogencarbonate indicator is orange-red in air, purple when carbon dioxide is removed by net photosynthesis, yellow when carbon dioxide accumulates from respiration, and needs a control tube and controlled variables.'
    },
    {
      id: 'gas-exchange-alveoli', sec: 'respiration', sp: ['2.46'], diff: 'core',
      title: 'Gas exchange in the lungs and alveoli',
      summary: 'Describe the thorax and explain how alveoli are adapted for rapid exchange of oxygen and carbon dioxide.',
      teach: 'The lungs are in the thorax, protected by the ribcage and separated from the abdomen by the diaphragm. Air enters through the trachea, then bronchi, then bronchioles and finally alveoli. Alveoli are tiny air sacs where gas exchange occurs. Oxygen diffuses from the alveolar air across the thin walls of the alveoli and capillaries into the blood, where it binds to red blood cells. Carbon dioxide diffuses from the blood into the alveolar air to be exhaled. Alveoli are adapted for fast diffusion: there are millions of them, giving a very large total surface area; their walls and the capillary walls are one cell thick, giving a short diffusion distance; they have a moist lining so gases dissolve; and each alveolus has a rich blood supply so concentration gradients are maintained. Breathing constantly refreshes the air in the alveoli, keeping oxygen concentration high and carbon dioxide concentration low. Exam questions ask you to explain how each adaptation increases the rate of diffusion using Fick principle ideas: large surface area, short distance, steep concentration gradient.',
      examples: [
        'Oxygen moves from alveolar air into a red blood cell. Step 1 oxygen diffuses across the thin alveolar wall and capillary wall. Step 2 it enters the blood plasma and then the red blood cell. Step 3 it binds to haemoglobin, keeping oxygen concentration in the blood low so the concentration gradient is maintained.',
        'A student explains why alveoli are not just one large sac. Step 1 one large sac would have a small surface area to volume ratio. Step 2 millions of tiny alveoli give a much larger total surface area. Step 3 a larger surface area allows more oxygen to diffuse per second, so gas exchange is faster.',
        'Carbon dioxide leaves the blood at the alveoli. Step 1 carbon dioxide diffuses from capillary blood into the alveolar air. Step 2 its concentration in the blood is higher than in the air because cells produce carbon dioxide continuously. Step 3 exhalation removes carbon dioxide from the lungs and fresh air brings in more oxygen.'
      ],
      terms: [
        ['alveolus', 'A tiny air sac in the lung with a thin wall and rich blood supply where gas exchange occurs.', 'alveoli'],
        ['diffusion', 'The net movement of particles from higher to lower concentration through a partially permeable barrier.', 'diffuse'],
        ['capillary', 'A tiny blood vessel with a one-cell-thick wall where exchange with tissues or alveoli occurs.', 'capillaries'],
        ['ventilation', 'The movement of air into and out of the lungs, which refreshes alveolar air.', 'breathe']
      ],
      facts: [
        ['Where does gas exchange take place in the lungs?', 'alveoli;alveolus', 'Gas exchange takes place between the air in the alveoli and the blood in the surrounding capillaries.', 'They are tiny air sacs.'],
        ['Why is a large surface area important for gas exchange?', 'more oxygen and carbon dioxide can diffuse per second;faster diffusion;more diffusion', 'A large surface area allows more gas to diffuse per unit time, increasing the rate of gas exchange.', 'Think about how much membrane is available.'],
        ['Why are alveolar walls one cell thick?', 'short diffusion distance;gases diffuse quickly;short distance', 'Thin walls give a short diffusion distance, so gases reach the blood quickly.', 'Thin means less distance to travel.'],
        ['What gas diffuses from blood into the alveoli?', 'carbon dioxide;CO2', 'Carbon dioxide is a waste product of respiration and diffuses from blood into the alveolar air to be exhaled.', 'It is the waste gas leaving the blood.']
      ],
      calcs: [
        ['A person breathes 15 times per minute at rest and 24 times per minute during exercise. Calculate the percentage increase in breathing rate.', 60, '%', 0.5, '60', 'Increase = 24 - 15 = 9 breaths/min. Percentage increase = 9 / 15 x 100 = 60%.', 'Find the increase, then divide by the resting rate.'],
        ['One lung sample has 100 alveoli per mm3. How many alveoli are there in 500 mm3 of lung tissue?', 50000, 'alveoli', 10, '50000', 'Number = 100 x 500 = 50000 alveoli.', 'Multiply the number per mm3 by the volume in mm3.']
      ],
      choice: ['Which feature of alveoli gives the shortest diffusion distance?', ['Walls that are one cell thick', 'A large total surface area', 'A moist lining', 'A rich blood supply'], 0, 'Diffusion distance depends on thickness: alveolar and capillary walls that are one cell thick give a short pathway for gases.', 'Short distance comes from thin walls.'],
      written: ['Explain how three features of alveoli increase the rate of gas exchange between air and blood. (4 marks)', [
        ['millions of alveoli give a large surface area', ['large surface area', 'millions of alveoli']],
        ['thin one-cell walls give a short diffusion distance', ['one cell thick', 'thin walls', 'short diffusion distance']],
        ['moist lining allows gases to dissolve', ['moist', 'dissolve']],
        ['rich blood supply maintains a steep concentration gradient', ['blood supply', 'concentration gradient', 'haemoglobin']],
        ['ventilation refreshes air and keeps oxygen high and carbon dioxide low', ['ventilation', 'fresh air', 'exhaled']]
      ], 3, 'Millions of alveoli give a very large surface area, so more oxygen and carbon dioxide can diffuse per second. The alveolar walls and capillary walls are one cell thick, giving a short diffusion distance. The moist lining allows gases to dissolve before diffusing, and the rich blood supply carries oxygen away in red blood cells, maintaining a steep concentration gradient. Ventilation keeps refreshing the alveolar air so oxygen stays high and carbon dioxide stays low.', 'Name the feature, explain why it speeds diffusion, and link to surface area, distance or gradient.', 'Use surface area, one-cell-thick walls, moist lining, blood supply and concentration gradient.'],
      recap: 'Alveoli exchange gases by diffusion and are adapted by their huge surface area, one-cell-thick walls, moist lining, rich blood supply and continuous ventilation.'
    },
    {
      id: 'breathing-mechanism', sec: 'respiration', sp: ['2.47'], diff: 'core',
      title: 'The mechanism of breathing',
      summary: 'Explain how the diaphragm and intercostal muscles change thorax volume and pressure to ventilate the lungs.',
      teach: 'Breathing is the movement of air into and out of the lungs. It is controlled by the diaphragm and intercostal muscles, which change the volume of the thorax and therefore the pressure inside it. During inhalation, the diaphragm contracts and flattens downwards, while the external intercostal muscles contract and move the ribcage up and outwards. These movements increase the volume of the thorax. Since pressure and volume are inversely related, the pressure inside the thorax falls below atmospheric pressure. Air flows down the pressure gradient into the lungs through the trachea, bronchi and bronchioles until the pressure equalises. During exhalation at rest, the diaphragm relaxes and moves up into a dome shape, and the intercostal muscles relax so the ribcage moves down and inwards. The volume of the thorax decreases, so the pressure inside rises above atmospheric pressure and air is forced out of the lungs. Inhalation is an active process because muscles contract; quiet exhalation is mainly passive due to elastic recoil of the lungs and chest wall. During forced exhalation, internal intercostal muscles and abdominal muscles contract to push air out faster.',
      examples: [
        'Trace the steps of inhalation. Step 1 diaphragm contracts and flattens, and intercostal muscles contract to raise the ribs. Step 2 thorax volume increases, so pressure in the thorax decreases below atmospheric pressure. Step 3 air moves from higher atmospheric pressure outside into the lower pressure lungs.',
        'Trace quiet exhalation. Step 1 diaphragm relaxes and curves upward, and intercostal muscles relax so the ribcage falls. Step 2 thorax volume decreases, so pressure inside increases. Step 3 air is pushed out from higher pressure in the lungs to lower atmospheric pressure outside.',
        'A student breathes into a model with a balloon diaphragm. Step 1 pulling the rubber sheet down increases the volume of the bell jar. Step 2 pressure inside falls and the balloon inflates. Step 3 this models the diaphragm flattening and the lungs filling during inhalation.'
      ],
      terms: [
        ['diaphragm', 'A sheet of muscle separating the thorax from the abdomen that contracts and flattens during inhalation.', 'diaphragm muscle'],
        ['intercostal muscles', 'Muscles between the ribs that contract to raise the ribcage during inhalation and relax during exhalation.', 'intercostal'],
        ['inhalation', 'The process of breathing air into the lungs when thorax volume increases and pressure falls.', 'inhale;breathing in'],
        ['exhalation', 'The process of breathing air out of the lungs when thorax volume decreases and pressure rises.', 'exhale;breathing out']
      ],
      facts: [
        ['What happens to the diaphragm during inhalation?', 'it contracts and flattens;contracts;flattens', 'The diaphragm contracts and flattens during inhalation, increasing thorax volume.', 'It moves downwards.'],
        ['What happens to the ribcage during inhalation?', 'moves up and out;moves up and outwards;raised up and out', 'Intercostal muscles contract to move the ribcage up and out, increasing thorax volume.', 'The ribs lift outward.'],
        ['What happens to thorax pressure during inhalation?', 'it decreases;falls;becomes lower than atmospheric pressure', 'When thorax volume increases, pressure inside falls below atmospheric pressure, so air flows in.', 'Volume up means pressure down.'],
        ['Why does air move out of the lungs during exhalation?', 'pressure in the thorax is higher than atmospheric pressure;higher pressure inside pushes air out;thorax volume decreases', 'When thorax volume decreases, pressure rises above atmospheric pressure and air is pushed out.', 'Think about pressure gradient.']
      ],
      calcs: [
        ['A person breathes 24 times per minute. How many breaths do they take in 3 minutes?', 72, 'breaths', 0.1, '72', 'Number of breaths = 24 x 3 = 72 breaths.', 'Multiply breaths per minute by the time in minutes.'],
        ['A person has a tidal volume of 500 cm3 and breathes 14 times per minute. Calculate their ventilation rate in cm3 per minute.', 7000, 'cm3/min', 1, '7000', 'Ventilation rate = 500 x 14 = 7000 cm3 per minute.', 'Multiply tidal volume by breathing rate.']
      ],
      choice: ['Which sequence correctly describes inhalation?', ['Diaphragm contracts and flattens -> thorax volume increases -> pressure falls -> air enters', 'Diaphragm relaxes and domes -> thorax volume decreases -> pressure rises -> air enters', 'Intercostal muscles relax -> ribcage falls -> pressure falls -> air enters', 'Diaphragm contracts and flattens -> thorax volume decreases -> pressure rises -> air enters'], 0, 'Inhalation: the diaphragm contracts and flattens, the ribcage moves up and out, thorax volume increases, pressure falls, and air enters down the pressure gradient.', 'Inhalation needs the diaphragm to flatten and volume to increase.'],
      written: ['Describe the mechanism of inhalation and quiet exhalation in humans. (5 marks)', [
        ['inhalation: diaphragm contracts and flattens', ['inhalation', 'diaphragm contracts', 'flattens']],
        ['intercostal muscles contract and ribcage moves up and out', ['intercostal', 'ribcage moves up', 'up and out']],
        ['thorax volume increases so pressure falls below atmospheric pressure', ['volume increases', 'pressure falls', 'lower pressure']],
        ['air moves in down the pressure gradient to the lungs', ['air moves in', 'air enters', 'pressure gradient']],
        ['exhalation: diaphragm relaxes and domes, ribcage moves down and in', ['diaphragm relaxes', 'domes', 'ribcage moves down', 'down and in']],
        ['thorax volume decreases so pressure rises and air is forced out', ['volume decreases', 'pressure rises', 'forced out', 'air moves out']]
      ], 4, 'During inhalation, the diaphragm contracts and flattens and the intercostal muscles contract to move the ribcage up and out. Thorax volume increases, so pressure inside the thorax falls below atmospheric pressure and air enters the lungs down the pressure gradient. During quiet exhalation, the diaphragm relaxes and becomes dome-shaped and the ribcage moves down and in. Thorax volume decreases, so pressure rises above atmospheric pressure and air is forced out of the lungs.', 'Write the inhalation sequence, then the exhalation sequence, using volume and pressure changes.', 'Link muscles -> volume -> pressure -> air movement for both phases.'],
      recap: 'Breathing works by changing thorax volume and pressure: the diaphragm and intercostal muscles increase volume and lower pressure for inhalation, then relax to decrease volume and raise pressure for exhalation.'
    },
    {
      id: 'ventilation-exercise', sec: 'respiration', sp: ['2.48'], diff: 'core',
      title: 'Ventilation, exercise and oxygen debt',
      summary: 'Explain how breathing rate and depth change with exercise and how the brain controls ventilation.',
      teach: 'Ventilation is the movement of air into and out of the lungs. It is the product of breathing rate and tidal volume (the volume of air moved per breath). During exercise, muscles respire faster to release more energy for contraction. This uses more oxygen and produces more carbon dioxide. Chemoreceptors in the brain detect the rising carbon dioxide concentration in the blood and send impulses to the diaphragm and intercostal muscles, increasing breathing rate and depth. Ventilation increases so more oxygen is taken into the blood and more carbon dioxide is removed. Heart rate also increases, so oxygen is delivered to muscles faster. If exercise is very intense, oxygen supply cannot keep up, so muscles respire anaerobically and lactic acid builds up. After exercise, breathing stays fast and deep to take in extra oxygen and repay the oxygen debt by oxidising lactic acid in the liver. Trained athletes have larger lung volumes and can ventilate more efficiently. Exam calculations use ventilation rate = tidal volume x breathing rate.',
      examples: [
        'A student rests and takes 16 breaths per minute with tidal volume 500 cm3. Step 1 ventilation = 16 x 500 = 8000 cm3/min = 8 dm3/min. Step 2 after exercise she takes 30 breaths per minute with tidal volume 700 cm3. Step 3 ventilation = 30 x 700 = 21000 cm3/min = 21 dm3/min, a big increase to deliver more oxygen and remove more carbon dioxide.',
        'Why does breathing stay fast after hard exercise? Step 1 muscles built up lactic acid by anaerobic respiration. Step 2 extra oxygen is needed to oxidise lactic acid in the liver. Step 3 continuing fast, deep breathing takes in the extra oxygen, repaying the oxygen debt.',
        'Carbon dioxide rises during exercise. Step 1 receptors in the brain detect the rise in blood carbon dioxide. Step 2 nerve impulses increase the rate and depth of contraction of the diaphragm and intercostal muscles. Step 3 more air is ventilated, removing more carbon dioxide and taking in more oxygen.'
      ],
      terms: [
        ['ventilation rate', 'The volume of air moved into and out of the lungs per minute, equal to tidal volume times breathing rate.', 'ventilation;pulmonary ventilation'],
        ['tidal volume', 'The volume of air breathed in or out in one normal breath.', 'tidal volume'],
        ['oxygen debt', 'The extra oxygen required after exercise to oxidise the lactic acid produced by anaerobic respiration.', 'debt'],
        ['carbon dioxide', 'The waste gas produced by respiration that stimulates an increase in breathing rate.', 'CO2']
      ],
      facts: [
        ['How is ventilation rate calculated?', 'tidal volume x breathing rate;breathing rate x tidal volume;tidal volume multiplied by breathing rate', 'Ventilation rate = tidal volume x breathing rate, usually in dm3 per minute.', 'Multiply volume per breath by breaths per minute.'],
        ['Why does breathing rate increase during exercise?', 'muscles respire more and produce more carbon dioxide;more carbon dioxide in the blood;need more oxygen and remove carbon dioxide', 'Exercising muscles release more carbon dioxide, which stimulates the brain to increase breathing rate and depth.', 'Think about the signal from muscles to blood to brain.'],
        ['What is tidal volume?', 'volume of air in one normal breath;air breathed in or out per breath;volume per breath', 'Tidal volume is the volume of air breathed in or out in one breath.', 'It is the amount in a single breath.'],
        ['Why does breathing remain high after exercise?', 'to repay oxygen debt by oxidising lactic acid;to take in extra oxygen;to remove lactic acid', 'Extra oxygen is needed to oxidise lactic acid in the liver, so breathing stays fast and deep after exercise.', 'Link it to oxygen debt.']
      ],
      calcs: [
        ['A girl has a tidal volume of 0.5 dm3 and breathes 16 times per minute. Calculate her ventilation rate in dm3 per minute.', 8, 'dm3/min', 0.1, '8', 'Ventilation rate = 0.5 x 16 = 8 dm3 per minute.', 'Multiply tidal volume by breathing rate.'],
        ['A boy breathes 15 times per minute at rest and 27 times per minute after exercise. Calculate the percentage increase in breathing rate.', 80, '%', 0.5, '80', 'Increase = 27 - 15 = 12 breaths/min. Percentage increase = 12 / 15 x 100 = 80%.', 'Divide the increase by the resting rate and multiply by 100.']
      ],
      choice: ['Why does ventilation increase during exercise?', ['Muscles need more oxygen and produce more carbon dioxide, which stimulates breathing', 'The lungs need to cool the body by making more oxygen', 'Lactic acid is converted to oxygen in the lungs', 'Carbon dioxide concentration in the blood falls during exercise'], 0, 'Exercise increases respiration in muscles, using more oxygen and producing more carbon dioxide; carbon dioxide stimulates the breathing centre to increase rate and depth.', 'Exercise increases carbon dioxide production, not decreases it.'],
      written: ['Explain how and why breathing rate and depth change during exercise and after hard exercise. (5 marks)', [
        ['muscles respire faster to release more energy', ['muscles respire', 'release more energy', 'respiration']],
        ['more oxygen needed and more carbon dioxide produced', ['more oxygen', 'more carbon dioxide']],
        ['carbon dioxide stimulates the brain to increase breathing rate and depth', ['brain', 'stimulates', 'breathing rate', 'depth']],
        ['more ventilation brings in oxygen and removes carbon dioxide', ['brings in oxygen', 'removes carbon dioxide', 'oxygen']],
        ['anaerobic respiration produces lactic acid and oxygen debt', ['lactic acid', 'oxygen debt', 'anaerobic']],
        ['after exercise extra oxygen oxidises lactic acid in the liver', ['liver', 'oxidise', 'extra oxygen']]
      ], 4, 'During exercise, muscles respire faster to release more energy for contraction, so they use more oxygen and produce more carbon dioxide. Rising carbon dioxide stimulates the breathing centre in the brain to increase the rate and depth of breathing. This brings more oxygen into the blood and removes more carbon dioxide. If exercise is very hard, muscles also respire anaerobically and produce lactic acid. After exercise, breathing stays fast and deep to take in extra oxygen to oxidise the lactic acid in the liver, repaying the oxygen debt.', 'Cover exercise, carbon dioxide stimulus, brain control, increased ventilation and oxygen debt.', 'Mention carbon dioxide, brain, rate and depth, lactic acid and oxygen debt.'],
      recap: 'Exercise raises carbon dioxide and oxygen demand, so the brain increases breathing rate and depth; after intense exercise extra breathing repays oxygen debt by removing lactic acid.'
    },
    {
      id: 'smoking-health', sec: 'respiration', sp: ['2.49'], diff: 'core',
      title: 'The effects of smoking on the gas exchange system',
      summary: 'Describe how tar, nicotine and carbon monoxide in tobacco smoke damage the lungs and increase disease risk.',
      teach: 'Tobacco smoke contains harmful substances including tar, nicotine and carbon monoxide. Tar is a sticky carcinogen that settles on the lining of the airways. It paralyses and destroys cilia on the epithelial cells, so mucus and trapped dirt are not cleared. The mucus collects and causes chronic bronchitis, with coughing and increased risk of infection. Tar also causes lung cancer. Nicotine is an addictive drug that narrows blood vessels and raises heart rate and blood pressure, increasing the risk of coronary heart disease. Carbon monoxide binds permanently to haemoglobin in red blood cells, so less oxygen can be carried; this reduces oxygen supply to tissues, including heart muscle. Smoking damages the walls of alveoli, making them break down and merge into fewer, larger air sacs. This reduces the surface area for gas exchange and causes emphysema, making the smoker breathless and reducing exercise tolerance. Smoking also causes gum disease, ulcers and increases the risk of strokes. Stopping smoking allows cilia to recover and reduces risk, though emphysema damage is permanent.',
      examples: [
        'A smoker develops a persistent cough and frequent chest infections. Step 1 tar destroys cilia, so mucus cannot be swept away. Step 2 mucus blocks airways and traps bacteria. Step 3 bacteria cause infections and the airways become inflamed, leading to chronic bronchitis.',
        'A smoker feels breathless climbing stairs. Step 1 carbon monoxide reduces oxygen carried by haemoglobin. Step 2 tar and inflammation damage alveoli, reducing surface area. Step 3 less oxygen reaches muscles, so stamina falls and breathing becomes harder.',
        'Explain why smoking increases the risk of lung cancer. Step 1 tar contains carcinogens. Step 2 carcinogens cause mutations in DNA in lung cells. Step 3 uncontrolled cell division can form a tumour, so cancer risk increases.'
      ],
      terms: [
        ['tar', 'A sticky carcinogenic component of tobacco smoke that paralyses cilia and causes lung cancer.', 'tars'],
        ['nicotine', 'The addictive drug in tobacco smoke that narrows blood vessels and raises heart rate and blood pressure.', 'nicotine addiction'],
        ['carbon monoxide', 'A poisonous gas in tobacco smoke that binds permanently to haemoglobin, reducing oxygen transport.', 'CO'],
        ['emphysema', 'A lung disease caused by smoking in which alveoli break down, reducing surface area for gas exchange.', 'emphysema']
      ],
      facts: [
        ['Which component of tobacco smoke paralyses cilia in the airways?', 'tar', 'Tar paralyses and destroys cilia, so mucus and dirt are not cleared from the airways.', 'It is sticky and also causes cancer.'],
        ['What effect does carbon monoxide have on red blood cells?', 'binds to haemoglobin and reduces oxygen transport;binds permanently to haemoglobin;reduces oxygen carrying capacity', 'Carbon monoxide binds permanently to haemoglobin, so less oxygen can be carried to tissues.', 'It competes with oxygen for haemoglobin.'],
        ['What disease is caused by the breakdown of alveoli in smokers?', 'emphysema', 'Emphysema is the breakdown of alveolar walls, which reduces surface area for gas exchange.', 'It causes severe breathlessness.'],
        ['Which substance in tobacco smoke is addictive?', 'nicotine', 'Nicotine is the addictive drug in tobacco smoke.', 'It also raises heart rate.']
      ],
      calcs: [
        ['A smoker has 30 cigarettes per day. How many cigarettes does the smoker have in a 28-day period?', 840, 'cigarettes', 0.1, '840', 'Number = 30 x 28 = 840 cigarettes.', 'Multiply cigarettes per day by the number of days.'],
        ['In a group of 1000 non-smokers, 10 develop lung cancer, while 100 of 1000 smokers develop it. How many times greater is the risk in smokers?', 10, 'times', 0.05, '10', 'Risk in non-smokers = 10/1000; risk in smokers = 100/1000. Ratio = 100 / 10 = 10 times.', 'Divide the smoker rate by the non-smoker rate.']
      ],
      choice: ['Why does smoking reduce the surface area available for gas exchange?', ['Alveolar walls break down and alveoli merge into larger sacs', 'The diaphragm becomes thicker and flatter', 'The trachea becomes longer and wider', 'Carbon monoxide increases red blood cell number'], 0, 'In emphysema, smoking damages alveolar walls so alveoli merge into fewer, larger sacs, reducing the total surface area for gas exchange.', 'Think about what happens to alveolus walls in emphysema.'],
      written: ['Explain how the components of tobacco smoke harm the gas exchange system and increase the risk of disease. (5 marks)', [
        ['tar paralyses or destroys cilia so mucus is not cleared', ['tar', 'cilia', 'mucus']],
        ['tar is carcinogenic and causes lung cancer', ['carcinogen', 'lung cancer']],
        ['mucus build-up causes chronic bronchitis and infections', ['chronic bronchitis', 'infections']],
        ['nicotine raises heart rate and blood pressure / narrows blood vessels', ['nicotine', 'heart rate', 'blood pressure', 'narrows blood vessels']],
        ['carbon monoxide binds to haemoglobin and reduces oxygen transport', ['carbon monoxide', 'haemoglobin', 'oxygen transport']],
        ['alveoli break down causing emphysema and reduced surface area', ['emphysema', 'alveoli break', 'reduced surface area', 'surface area']]
      ], 4, 'Tar paralyses and destroys the cilia lining the airways, so mucus and bacteria are not cleared; mucus build-up causes chronic bronchitis and infections. Tar is also carcinogenic and causes lung cancer. Nicotine is addictive, narrows blood vessels and raises heart rate and blood pressure, increasing the risk of coronary heart disease. Carbon monoxide binds permanently to haemoglobin, reducing the oxygen carried to tissues. Smoking also damages alveolar walls so alveoli merge into larger sacs, reducing surface area for gas exchange and causing emphysema and breathlessness.', 'Link each named substance to a specific effect and disease.', 'Use tar, nicotine, carbon monoxide, cilia, haemoglobin, alveoli, bronchitis and emphysema.'],
      recap: 'Tar destroys cilia and causes bronchitis and lung cancer, nicotine is addictive and raises heart rate and blood pressure, carbon monoxide blocks haemoglobin, and alveolar damage causes emphysema.'
    },
    {
      id: 'breathing-practical', sec: 'respiration', sp: ['2.50'], diff: 'core', practical: true,
      title: 'Core practical: measuring breathing rate before and after exercise',
      summary: 'Plan and carry out a fair test of breathing rate at rest and after exercise, recording repeats and calculating means.',
      teach: 'Core practical 2.50 investigates the effect of exercise on breathing. Work in a pair. Measure the breathing rate of a seated, rested person by counting breaths for one minute. Repeat the count twice more and calculate a mean. The independent variable is the state of the person (at rest or after exercise such as step-ups or star jumps for a set time). The dependent variable is breathing rate in breaths per minute. Control variables include the same person, the same exercise intensity and duration, the same rest period before the resting count, and the same counting time. After exercise, count breaths immediately for one minute, then record recovery breathing rate after 2 and 4 minutes. Present results in a table and plot a bar chart or line graph. Expected result: breathing rate is higher after exercise because muscles respire faster, producing more carbon dioxide which stimulates the brain to increase breathing rate; the rate then falls back towards resting level during recovery. Likely exam questions ask why repeats are taken (reliability), why the same person is used (control), why breathing rate is measured immediately (to record the peak), and how exercise affects oxygen debt. Safety: do not exercise anyone with a known heart or breathing condition, and stop if dizzy.',
      examples: [
        'A student counts her partner breathing at rest and gets 16, 15 and 17 breaths per minute. Step 1 add the values: 16 + 15 + 17 = 48. Step 2 divide by 3: mean = 16 breaths per minute. Step 3 taking three counts and calculating a mean improves reliability.',
        'After 2 minutes of step-ups, the partner breathes 28 breaths per minute. Step 1 identify the increase: 28 - 16 = 12 breaths per minute. Step 2 percentage increase = 12 / 16 x 100 = 75%. Step 3 the higher rate supplies more oxygen and removes more carbon dioxide for the exercising muscles.',
        'The student measures breathing again after 5 minutes of rest and finds 18 breaths per minute. Step 1 this is close to the resting value of 16. Step 2 breathing rate decreases during recovery as carbon dioxide and lactic acid are removed. Step 3 plotting recovery time on the x-axis and breathing rate on the y-axis shows this fall.'
      ],
      terms: [
        ['breathing rate', 'The number of breaths taken per minute, measured by counting chest or abdominal movements.', 'breaths per minute'],
        ['independent variable', 'The variable changed by the experimenter, here resting versus after exercise.', 'independent'],
        ['dependent variable', 'The variable measured, here the breathing rate in breaths per minute.', 'dependent'],
        ['reliability', 'How consistent repeated measurements are; taking repeats and calculating a mean improves reliability.', 'reliable']
      ],
      facts: [
        ['How do you calculate breathing rate?', 'count breaths for one minute;number of breaths per minute;count chest movements for 1 minute', 'Breathing rate is the number of breaths per minute, found by counting breaths for one minute.', 'Count breaths for 60 seconds.'],
        ['Why take repeats in the breathing practical?', 'to improve reliability;to reduce random error;to calculate a mean', 'Repeats reduce the effect of random error and a mean improves reliability.', 'Think about random variation.'],
        ['What is the independent variable in the breathing practical?', 'rest or exercise;whether the person has exercised;state of exercise', 'The experimenter changes whether the person is at rest or has just exercised, so this is the independent variable.', 'What do you change between measurements?'],
        ['Why is breathing rate higher after exercise?', 'muscles respire faster and produce more carbon dioxide;more carbon dioxide stimulates breathing;need more oxygen', 'Exercising muscles respire faster, producing carbon dioxide, which stimulates the brain to increase breathing rate and depth.', 'Link exercise to carbon dioxide and oxygen.']
      ],
      calcs: [
        ['At rest, a student breathes 16 times per minute. After exercise, the rate is 28 times per minute. Calculate the percentage increase.', 75, '%', 0.5, '75', 'Increase = 28 - 16 = 12. Percentage increase = 12 / 16 x 100 = 75%.', 'Find the increase and divide by the resting rate.'],
        ['Three resting counts are 18, 20 and 22 breaths per minute. Calculate the mean breathing rate.', 20, 'breaths/min', 0.1, '20', 'Mean = (18 + 20 + 22) / 3 = 60 / 3 = 20 breaths per minute.', 'Add the three values and divide by 3.']
      ],
      choice: ['Why should the resting breathing rate be measured after the person has sat quietly for several minutes?', ['So the breathing rate is at a true resting level before exercise', 'To increase the person s heart rate before exercise', 'To make the dependent variable change faster', 'To avoid having to repeat the measurement'], 0, 'Sitting quietly ensures breathing has settled to a resting level, so any change measured after exercise is due to the exercise.', 'Think about how activity before the test would affect the result.'],
      written: ['Describe how you would investigate the effect of exercise on a person s breathing rate. Include variables, repeats and expected results. (5 marks)', [
        ['count breaths for one minute at rest', ['count breaths', 'one minute', 'at rest']],
        ['exercise for a set time and count breathing immediately after', ['exercise', 'after exercise', 'immediately']],
        ['independent variable rest or exercise; dependent variable breathing rate', ['independent variable', 'dependent variable', 'breathing rate']],
        ['keep same person, exercise time and intensity, counting time controlled', ['same person', 'controlled', 'same exercise']],
        ['repeat counts and calculate mean to improve reliability', ['repeat', 'mean', 'reliability']],
        ['breathing rate increases after exercise because more carbon dioxide is produced', ['increases', 'higher', 'carbon dioxide', 'muscles respire']],
        ['breathing rate falls during recovery', ['recovery', 'falls', 'returns to rest']]
      ], 4, 'Count the person s breaths for one minute while seated at rest, then repeat the count and calculate a mean. The person exercises for a set time, such as two minutes of step-ups, and breathing is counted for one minute immediately afterwards and again during recovery. The independent variable is rest versus exercise and the dependent variable is breathing rate. Keep the same person, exercise time and intensity, and counting time constant. Breathing rate is higher after exercise because muscles respire faster and release more carbon dioxide, then falls back towards resting level during recovery. Repeats improve reliability.', 'Include resting measurement, exercise, variables, repeats, expected rise and recovery.', 'Mention same person, one-minute counts, mean, breathing rises and then recovers.'],
      recap: 'Breathing rate is measured by counting breaths per minute at rest and after set exercise, with controlled variables and repeats; it rises after exercise and returns towards resting level during recovery.'
    },
    {
      id: 'transport-needs', sec: 'respiration', sp: ['2.51', '2.52'], diff: 'core',
      title: 'Why large organisms need transport systems',
      summary: 'Use surface area to volume ratio and diffusion distance to explain why large organisms need transport systems.',
      teach: 'Small organisms such as Amoeba have a very large surface area to volume ratio. Their surface is large enough compared with their volume for oxygen to diffuse in and carbon dioxide to diffuse out fast enough for all their cells. Large organisms such as humans and trees have a much smaller surface area to volume ratio. They also have many cells deep inside the body that are far from the surface. Diffusion through their body would be far too slow to supply enough oxygen and glucose and remove enough carbon dioxide and urea. Therefore large organisms need a transport system. In humans, the circulatory system uses blood and the heart to carry oxygen, glucose, hormones and waste products around the body rapidly. In flowering plants, xylem transports water and mineral ions up from the roots, and phloem transports sugars and amino acids from leaves to the rest of the plant. Exchange surfaces such as alveoli, villi and root hairs increase surface area and keep diffusion distances short. Transport systems keep concentration gradients steep at these exchange surfaces.',
      examples: [
        'Compare a cube of side 1 cm with a cube of side 3 cm. Step 1 small cube: surface area = 6 x 1 x 1 = 6 cm2; volume = 1 cm3; ratio = 6:1. Step 2 large cube: surface area = 6 x 3 x 3 = 54 cm2; volume = 27 cm3; ratio = 54:27 = 2:1. Step 3 the larger cube has a much smaller surface area to volume ratio, so diffusion across its surface cannot supply its volume fast enough.',
        'Explain why a tree needs xylem and phloem. Step 1 the tree is large, so leaves cannot get water from the soil by diffusion alone. Step 2 xylem carries water and mineral ions up from roots to leaves. Step 3 phloem carries sugars made in leaves to growing and storage organs.',
        'An athlete has millions of alveoli and villi. Step 1 these structures give a large surface area and thin walls. Step 2 the circulatory system carries oxygen and glucose away and brings carbon dioxide to the lungs. Step 3 this maintains concentration gradients so diffusion at exchange surfaces stays fast.'
      ],
      terms: [
        ['surface area to volume ratio', 'The relationship between the outer surface area of an organism or structure and its volume; small organisms have a larger ratio.', 'SA:V ratio;SA:V;surface area:volume ratio'],
        ['diffusion', 'The passive movement of particles from higher to lower concentration, which is fast over short distances but slow over long distances.', 'diffuse'],
        ['transport system', 'Organs and vessels that carry substances around a large organism, such as the circulatory system or xylem and phloem.', 'transport'],
        ['circulation', 'The movement of blood around the body through blood vessels, powered by the heart.', 'circulatory system']
      ],
      facts: [
        ['Why can small organisms rely on diffusion through their surface?', 'they have a large surface area to volume ratio;short diffusion distance;large surface area to volume ratio', 'Small organisms have a large surface area to volume ratio and short diffusion distances, so diffusion is fast enough.', 'Think about SA:V ratio.'],
        ['Why do large organisms need a transport system?', 'small surface area to volume ratio and long diffusion distances;diffusion too slow;too far for diffusion', 'Large organisms have a small surface area to volume ratio and cells far from the surface, so diffusion alone is too slow.', 'Compare their surface area with their volume.'],
        ['What does xylem transport in plants?', 'water and mineral ions;water;mineral ions', 'Xylem transports water and mineral ions from the roots up to the leaves.', 'It carries water upward.'],
        ['What does phloem transport in plants?', 'sugars and amino acids;glucose and amino acids;sucrose and amino acids', 'Phloem transports sugars and amino acids from leaves to the rest of the plant.', 'It carries food made in leaves.']
      ],
      calcs: [
        ['A cube has side length 2 cm. Calculate its surface area to volume ratio as surface area divided by volume.', 3, 'ratio', 0.05, '3', 'Surface area = 6 x 2 x 2 = 24 cm2. Volume = 2 x 2 x 2 = 8 cm3. Ratio = 24 / 8 = 3.', 'Find surface area and volume, then divide surface area by volume.'],
        ['A cube has side length 4 cm. Calculate its surface area to volume ratio as surface area divided by volume.', 1.5, 'ratio', 0.05, '1.5', 'Surface area = 6 x 4 x 4 = 96 cm2. Volume = 4 x 4 x 4 = 64 cm3. Ratio = 96 / 64 = 1.5.', 'Use 6s2 for surface area and s3 for volume.']
      ],
      choice: ['Why does a large animal need a circulatory system?', ['Its small surface area to volume ratio means diffusion alone cannot supply its cells fast enough', 'Its cells do not need oxygen', 'Diffusion is faster in large animals because they are warmer', 'Its surface area is larger than its volume'], 0, 'A large animal has a small surface area to volume ratio and cells deep inside, so diffusion alone is too slow; blood circulation transports substances rapidly.', 'Use surface area to volume ratio and diffusion distance.'],
      written: ['Explain why large multicellular organisms need transport systems, using surface area to volume ratio in your answer. (5 marks)', [
        ['large organisms have a small surface area to volume ratio', ['small surface area to volume ratio', 'surface area to volume ratio']],
        ['many cells are deep inside and far from the surface', ['deep inside', 'far from the surface', 'long diffusion distance']],
        ['diffusion would be too slow to supply oxygen and glucose', ['diffusion', 'too slow', 'oxygen', 'glucose']],
        ['waste products such as carbon dioxide and urea would not be removed fast enough', ['carbon dioxide', 'urea', 'waste']],
        ['transport system carries substances rapidly around the body', ['transport system', 'circulatory', 'blood', 'xylem', 'phloem']],
        ['exchange surfaces have large surface area and short diffusion distance', ['exchange surface', 'large surface area', 'short diffusion']]
      ], 4, 'Large organisms have a small surface area to volume ratio and many cells deep inside the body, far from the surface. Diffusion over these long distances would be far too slow to supply enough oxygen and glucose for respiration or to remove waste products such as carbon dioxide and urea. A transport system such as the circulatory system carries these substances rapidly around the body. Exchange surfaces such as alveoli and villi have a large surface area and thin walls to keep diffusion fast.', 'Contrast small SA:V and long diffusion distances with the need for rapid transport.', 'Mention small SA:V, deep cells, slow diffusion, oxygen, waste and transport system.'],
      recap: 'Large organisms have a small surface area to volume ratio and long internal diffusion distances, so they need transport systems such as the circulatory system, xylem and phloem.'
    },
    {
      id: 'xylem-phloem', sec: 'respiration', sp: ['2.53', '2.54'], diff: 'stretch', rich: true,
      title: 'Rich lesson: xylem and phloem compared',
      summary: 'Compare xylem and phloem vessels in detail, including transpiration, translocation, structure and adaptations.',
      teach: 'Flowering plants have two transport tissues arranged in vascular bundles in roots, stems and leaves. Xylem transports water and dissolved mineral ions from the roots upwards to the leaves and shoots. Xylem vessels are made of dead, hollow cells joined end to end to form continuous tubes with no end walls. Their walls are thickened with lignin, which gives strength and stops the tubes collapsing. Xylem has no cytoplasm, so water moves in a continuous column pulled up by transpiration from the leaves and by root pressure. Water enters root hair cells by osmosis and leaves through stomata as water vapour. Phloem transports dissolved sugars (mainly sucrose) and amino acids from leaves, where they are made, to other parts of the plant for respiration, growth and storage. This is called translocation. Phloem is made of living cells called sieve tube elements, joined end to end with sieve plates containing pores. They have very little cytoplasm and no nucleus, and are supported by companion cells that provide energy for active transport. Phloem transport is bidirectional: sugars move from sources (leaves) to sinks (roots, fruits, growing shoots), both upwards and downwards. Exam questions ask you to compare direction, substances carried, living or dead cells, walls and adaptations.',
      examples: [
        'A ring of bark containing phloem is removed from a tree trunk. Step 1 phloem transport is blocked but xylem remains intact. Step 2 sugars cannot reach the roots, so the roots may die and the swelling above the ring contains accumulated sugars. Step 3 water still reaches the leaves through xylem, so leaves do not wilt immediately.',
        'Water moves from soil to air through a plant. Step 1 water enters root hair cells by osmosis and passes into xylem. Step 2 water moves up the xylem as a continuous column pulled by transpiration. Step 3 water evaporates from mesophyll cells into air spaces and diffuses out through stomata.',
        'A leaf makes sucrose in the afternoon. Step 1 sucrose is actively loaded into phloem sieve tubes. Step 2 it is translocated to a growing root or fruit. Step 3 companion cells provide ATP for the active transport, and sieve plates allow the sap to flow between sieve tube elements.'
      ],
      terms: [
        ['xylem', 'Dead, hollow, lignin-reinforced plant vessels that transport water and mineral ions upwards from the roots.', 'xylem vessels'],
        ['phloem', 'Living plant vessels made of sieve tube elements and companion cells that transport sugars and amino acids around the plant.', 'phloem vessels'],
        ['transpiration', 'The loss of water vapour from leaves through stomata, which pulls water up the xylem.', 'transpiration stream'],
        ['translocation', 'The movement of sugars and amino acids through the phloem from sources such as leaves to sinks such as roots and fruits.', 'translocate']
      ],
      facts: [
        ['What substances does xylem transport?', 'water and mineral ions;water;mineral ions', 'Xylem transports water and dissolved mineral ions from roots to leaves.', 'Think water and minerals upward.'],
        ['What substances does phloem transport?', 'sugars and amino acids;sucrose and amino acids;glucose and amino acids', 'Phloem transports dissolved sugars and amino acids from leaves to other parts of the plant.', 'Think food made in leaves.'],
        ['Are xylem vessels made of living or dead cells?', 'dead cells;dead', 'Xylem vessels are made of dead, hollow cells joined end to end.', 'They are hollow tubes with no cytoplasm.'],
        ['What is translocation?', 'movement of sugars and amino acids through phloem;transport of sugars in phloem;movement of dissolved food in phloem', 'Translocation is the transport of sugars and amino acids through the phloem from source to sink.', 'It happens in phloem.']
      ],
      calcs: [
        ['A plant takes up 36 cm3 of water in 3 hours. Calculate the rate of water uptake in cm3 per hour.', 12, 'cm3/h', 0.1, '12', 'Rate = 36 / 3 = 12 cm3 per hour.', 'Divide water taken up by time in hours.'],
        ['Sugars move through phloem at 0.5 cm per minute. How far do they travel in 2 hours?', 60, 'cm', 0.5, '60', 'Time = 2 x 60 = 120 minutes. Distance = 0.5 x 120 = 60 cm.', 'Convert 2 hours to minutes before multiplying by the speed.']
      ],
      choice: ['Which statement correctly compares xylem and phloem?', ['Xylem carries water and mineral ions upward; phloem carries sugars and amino acids both upward and downward', 'Xylem carries sugars downward; phloem carries water upward', 'Both xylem and phloem are made of dead cells', 'Phloem carries water only; xylem carries amino acids only'], 0, 'Xylem transports water and mineral ions upward from roots in dead hollow vessels, while phloem transports sugars and amino acids in both directions in living sieve tubes.', 'Check the substance carried, direction and living state.'],
      written: ['Compare the structure and function of xylem and phloem in a flowering plant. (6 marks)', [
        ['xylem transports water and mineral ions upward from roots', ['xylem', 'water', 'mineral ions', 'upward']],
        ['xylem made of dead hollow cells forming continuous tubes with no end walls', ['dead', 'hollow', 'no end walls', 'continuous tubes']],
        ['xylem walls thickened with lignin for support', ['lignin', 'strength', 'support']],
        ['phloem transports sugars and amino acids from leaves to other parts', ['phloem', 'sugars', 'amino acids']],
        ['phloem made of living sieve tube elements with sieve plates and companion cells', ['living', 'sieve tube', 'sieve plates', 'companion cells']],
        ['phloem transport is translocation and can be upward or downward', ['translocation', 'both directions', 'upward and downward', 'sources', 'sinks']]
      ], 4, 'Xylem transports water and dissolved mineral ions upward from the roots to the leaves. It is made of dead, hollow cells joined end to end with no end walls, forming continuous tubes, and its walls are thickened with lignin for strength. Phloem transports sugars and amino acids from leaves to other parts of the plant by translocation. It is made of living sieve tube elements with sieve plates and companion cells, and transport can occur both upward and downward from sources to sinks.', 'Compare both tissues using substance, direction, living or dead, structure and function.', 'Include water and minerals upward in dead lignified xylem, and sugars and amino acids both ways in living sieve tubes.'],
      recap: 'Xylem is dead, hollow, lignified tissue carrying water and minerals upward; phloem is living sieve tube tissue with companion cells carrying sugars and amino acids both ways by translocation.'
    },
    {
      id: 'root-hair-uptake', sec: 'respiration', sp: ['2.55B'], diff: 'core',
      title: 'Root hair cells and uptake of water and mineral ions',
      summary: 'Explain how root hair cells absorb water by osmosis and mineral ions by active transport.',
      teach: 'Root hair cells are specialised epidermal cells on the surface of roots. Each root hair is a long, thin extension of the cell that grows between soil particles. This gives the root a very large surface area for absorbing water and mineral ions, and the thin cell wall and membrane give a short diffusion distance. Root hair cells have no chloroplasts because they are underground, and they contain many mitochondria to supply ATP for active transport. Water is absorbed by osmosis: soil water has a higher water potential (higher water concentration) than the cell sap in the root hair cell, so water moves into the cell through the partially permeable membrane. Mineral ions such as nitrate and magnesium are often at a lower concentration in the soil than inside the root hair cell. They are absorbed by active transport, which moves ions against their concentration gradient using energy from ATP made by respiration in mitochondria. The ions then travel through the root cortex into the xylem and up to the leaves. Exam questions ask why active transport is needed and why root hair cells have many mitochondria.',
      examples: [
        'Water enters a root hair cell. Step 1 soil water has a higher water concentration than the cell sap. Step 2 water moves by osmosis through the partially permeable cell membrane into the root hair cell. Step 3 the water passes across the root to the xylem and is pulled up to the leaves by transpiration.',
        'Nitrate ions are at a lower concentration in the soil than in the root hair cell. Step 1 diffusion would move nitrate out of the cell, not in. Step 2 the cell uses active transport with carrier proteins and ATP from mitochondria to move nitrate into the cell against the concentration gradient. Step 3 this allows the plant to take up essential ions even from dilute soil water.',
        'A root hair cell has many mitochondria and no chloroplasts. Step 1 mitochondria release energy by respiration to make ATP. Step 2 the ATP powers active transport of mineral ions. Step 3 no chloroplasts are needed because the cell is underground and does not photosynthesise.'
      ],
      terms: [
        ['root hair cell', 'A long, thin epidermal cell of a root that increases surface area for absorption of water and mineral ions.', 'root hair cells'],
        ['osmosis', 'The movement of water from higher to lower water concentration through a partially permeable membrane.', 'osmose'],
        ['active transport', 'The movement of substances against a concentration gradient using energy from ATP and carrier proteins.', 'actively transported'],
        ['mitochondrion', 'The organelle that releases energy by aerobic respiration to make ATP for active transport.', 'mitochondria']
      ],
      facts: [
        ['By what process do root hair cells absorb water?', 'osmosis', 'Water moves from the soil into the root hair cell by osmosis, from higher to lower water concentration.', 'It is the movement of water through a partially permeable membrane.'],
        ['By what process are mineral ions usually absorbed by root hair cells?', 'active transport', 'Mineral ions are often at lower concentration in the soil than in the root, so they are taken up by active transport using ATP.', 'It moves ions against a concentration gradient.'],
        ['Why do root hair cells have many mitochondria?', 'to supply ATP for active transport;to provide energy for active transport;energy for active transport', 'Many mitochondria release energy by respiration, making ATP for active transport of mineral ions.', 'Active transport needs energy.'],
        ['How does a root hair cell increase the rate of absorption?', 'large surface area and thin wall;long thin extension gives a large surface area;large surface area', 'The long, thin root hair gives a large surface area and a short distance for absorption.', 'Think about its shape.']
      ],
      calcs: [
        ['The nitrate concentration in soil water is 0.2%. The concentration in root hair cell sap is 1.0%. How many times higher is the concentration in the root hair cell?', 5, 'times', 0.05, '5', 'Ratio = 1.0 / 0.2 = 5 times.', 'Divide the cell concentration by the soil concentration.'],
        ['A plant absorbs 48 mg of nitrate ions in 4 hours. Calculate the rate of nitrate uptake in mg per hour.', 12, 'mg/h', 0.1, '12', 'Rate = 48 / 4 = 12 mg per hour.', 'Divide the mass absorbed by the time in hours.']
      ],
      choice: ['Why must root hair cells use active transport to absorb nitrate ions from dilute soil water?', ['Nitrate concentration in the cell is higher than in the soil, so ions move against the concentration gradient', 'Nitrate ions are too large to diffuse at all', 'The cell has no cell membrane', 'Nitrate moves by osmosis like water'], 0, 'When nitrate is more concentrated inside the root hair cell than in the soil, uptake is against the concentration gradient, so active transport using ATP is needed.', 'Compare the concentrations inside and outside the cell.'],
      written: ['Explain how a root hair cell is adapted to absorb water and mineral ions from the soil. (4 marks)', [
        ['long thin extension gives a large surface area', ['long thin', 'large surface area']],
        ['thin cell wall and membrane give a short diffusion distance', ['thin', 'short diffusion', 'cell wall']],
        ['water absorbed by osmosis down a water concentration gradient', ['osmosis', 'water concentration']],
        ['mineral ions absorbed by active transport against a concentration gradient', ['active transport', 'against', 'concentration gradient']],
        ['many mitochondria supply ATP for active transport', ['mitochondria', 'ATP', 'energy']],
        ['no chloroplasts because the cell is underground', ['no chloroplasts', 'underground']]
      ], 4, 'A root hair cell has a long, thin extension that gives a large surface area for absorption, and thin walls and membranes give a short diffusion distance. Water is absorbed by osmosis from the soil, where water concentration is higher than in the cell sap. Mineral ions such as nitrate are absorbed by active transport against their concentration gradient, using ATP supplied by the many mitochondria in the cell. Root hair cells have no chloroplasts because they are underground.', 'Link shape, water uptake, ion uptake and energy supply.', 'Mention large surface area, osmosis, active transport, concentration gradient and mitochondria.'],
      recap: 'Root hair cells have a long thin shape and many mitochondria; water enters by osmosis, while mineral ions are taken up by active transport against their concentration gradient.'
    },
    {
      id: 'transpiration-factors', sec: 'respiration', sp: ['2.56B', '2.57B'], diff: 'stretch', rich: true,
      title: 'Rich lesson: transpiration and the factors that affect it',
      summary: 'Explain transpiration, how light, temperature, wind and humidity affect it, and how plants limit water loss.',
      teach: 'Transpiration is the loss of water vapour from leaves, mainly through stomata, followed by evaporation from mesophyll cell surfaces. It creates a continuous transpiration stream: water evaporates from mesophyll cells into air spaces, diffuses out through stomata, and is replaced by water pulled up the xylem from the roots. Transpiration has several benefits: it transports mineral ions to leaves, provides water for photosynthesis and cools the leaf by evaporation. The rate of transpiration is measured by water loss or water uptake. It increases with higher light intensity because stomata open wider for photosynthesis and more stomata are open. It increases with higher temperature because water molecules gain kinetic energy and evaporate faster, and the concentration gradient of water vapour between the air and leaf is steeper. It increases with stronger wind because moving air removes water vapour from around the leaf, keeping the concentration gradient steep. It decreases with higher humidity because the air already contains more water vapour, reducing the concentration gradient between the leaf air spaces and the outside air, so less water evaporates. Plants reduce water loss with a waxy cuticle, stomata mainly on the lower surface, stomata closing in darkness or drought, rolled or hairy leaves, and sunken stomata. If water loss exceeds uptake, the plant wilts; guard cells become flaccid and stomata close.',
      examples: [
        'Compare transpiration on a windy day and a still day. Step 1 wind blows water vapour away from the leaf surface. Step 2 the water vapour concentration outside the leaf stays low, so the concentration gradient is steeper. Step 3 water vapour diffuses out faster, so transpiration rate increases.',
        'A plant is moved from a humid greenhouse to dry air. Step 1 the air in the greenhouse had high water vapour concentration. Step 2 dry air has a lower water vapour concentration, increasing the gradient between the leaf air spaces and the air. Step 3 transpiration increases, so the plant may wilt if water uptake by roots cannot keep up.',
        'A leaf is in bright light. Step 1 stomata open to allow carbon dioxide in for photosynthesis. Step 2 water vapour diffuses out through the open stomata. Step 3 transpiration increases, and the plant may close some stomata if it starts to lose water too quickly.'
      ],
      terms: [
        ['transpiration', 'The loss of water vapour from a plant, mainly through stomata in the leaves, which pulls water up the xylem.', 'transpire'],
        ['transpiration stream', 'The continuous flow of water from the roots, up the xylem, to the leaves and out through stomata.', 'water column'],
        ['humidity', 'The amount of water vapour in the air; high humidity reduces the rate of transpiration.', 'humid'],
        ['wilting', 'The drooping of a plant when water loss exceeds water uptake, causing cells and guard cells to lose turgor.', 'wilt']
      ],
      facts: [
        ['What name is given to the loss of water vapour from a plant?', 'transpiration', 'Transpiration is the loss of water vapour from leaves, mainly through stomata.', 'It pulls water up the xylem.'],
        ['How does higher temperature affect transpiration?', 'increases it;increases the rate;faster transpiration', 'Higher temperature increases the kinetic energy of water molecules, so they evaporate and diffuse out faster.', 'Warmer water evaporates more quickly.'],
        ['How does high humidity affect transpiration?', 'decreases it;reduces the rate;slower transpiration', 'High humidity reduces the concentration gradient of water vapour between the leaf and the air, slowing transpiration.', 'The air already has lots of water vapour.'],
        ['How does wind affect transpiration?', 'increases it;increases the rate;faster transpiration', 'Wind removes water vapour from around the leaf, maintaining a steep concentration gradient so transpiration is faster.', 'Moving air blows the vapour away.']
      ],
      calcs: [
        ['A shoot loses 12 g of water in 3 hours. Calculate the rate of water loss in g per hour.', 4, 'g/h', 0.05, '4', 'Rate = 12 / 3 = 4 g per hour.', 'Divide the mass lost by the time in hours.'],
        ['A shoot loses 2 cm3 of water per hour in humid air and 8 cm3 per hour in dry air. How many times greater is the rate in dry air?', 4, 'times', 0.05, '4', 'Ratio = 8 / 2 = 4 times.', 'Divide the dry air rate by the humid air rate.']
      ],
      choice: ['Why does transpiration increase when the humidity decreases?', ['The concentration gradient of water vapour between the leaf and air becomes steeper', 'Stomata close to keep water in', 'The water vapour outside the leaf becomes more concentrated', 'Water molecules lose kinetic energy'], 0, 'Lower humidity means a lower water vapour concentration outside the leaf, giving a steeper concentration gradient and faster diffusion of water vapour out through stomata.', 'Think about the water vapour concentration gradient.'],
      written: ['Explain how light intensity, temperature, wind and humidity affect the rate of transpiration. (6 marks)', [
        ['higher light increases transpiration because stomata open for photosynthesis', ['light', 'stomata open']],
        ['higher temperature increases transpiration because water molecules have more kinetic energy and evaporate faster', ['temperature', 'kinetic energy', 'evaporate']],
        ['higher wind increases transpiration because water vapour is carried away and gradient stays steep', ['wind', 'carried away', 'steep', 'gradient']],
        ['higher humidity decreases transpiration because the water vapour concentration gradient is smaller', ['humidity', 'smaller', 'gradient']],
        ['water diffuses out through stomata as water vapour', ['stomata', 'water vapour', 'diffuses']],
        ['plant adaptations reduce water loss: waxy cuticle, closing stomata, lower surface stomata', ['waxy cuticle', 'close stomata', 'lower surface', 'adapted']]
      ], 4, 'Transpiration is the loss of water vapour through stomata. Higher light intensity increases transpiration because stomata open for photosynthesis. Higher temperature increases transpiration because water molecules gain kinetic energy and evaporate faster. Wind increases transpiration by carrying water vapour away, keeping a steep concentration gradient. High humidity decreases transpiration because the air already contains more water vapour, reducing the concentration gradient between the leaf and the air. Plants reduce water loss with a waxy cuticle, closing stomata and having most stomata on the lower surface.', 'Explain each factor using evaporation rate or concentration gradient, and include stomata.', 'For each factor say whether transpiration increases or decreases and why the gradient changes.'],
      recap: 'Transpiration is water loss through stomata and increases with light, temperature and wind, decreases with humidity, and is limited by a waxy cuticle and stomatal closure.'
    },
    {
      id: 'potometer-practical', sec: 'respiration', sp: ['2.58B'], diff: 'stretch', rich: true, practical: true,
      title: 'Rich lesson and core practical: transpiration and the potometer',
      summary: 'Use a potometer to measure water uptake and estimate transpiration rate under different conditions.',
      teach: 'A potometer measures the rate of water uptake by a leafy shoot and uses this as an estimate of transpiration rate. The apparatus is filled with water and must be assembled underwater or with all air excluded except for one small air bubble, so that no air enters the xylem. A fresh leafy shoot is cut underwater at a slant to prevent air bubbles blocking the xylem and to increase the surface area for water uptake. The shoot is sealed into the potometer with Vaseline or a rubber bung, and the end of the capillary tube is placed in a beaker of water. When the tap is opened, the shoot takes up water and the air bubble moves along the capillary tube towards the shoot. The distance moved in a measured time is recorded. The independent variable is the condition affecting transpiration, such as light intensity, temperature, wind from a fan, or humidity from a plastic bag. The dependent variable is the distance the bubble moves in a set time, which is proportional to water uptake. Control variables include the same shoot, same time period, same starting position of the bubble and same room temperature. To reset, open the tap or use the reservoir to push the bubble back to the start. Calculate rate as distance / time, or use the capillary diameter to convert to volume. Results: water uptake is faster in bright light, warmth, wind or dry air. Limitations: a potometer measures water uptake, not water loss directly, because some water is used in photosynthesis and stays in the shoot; water can also leak around the seal. Exam questions ask why the shoot is cut underwater, why the apparatus is air-free, why the bubble moves, how to calculate rate and how to make the test fair.',
      examples: [
        'A potometer air bubble moves 42 mm in 6 minutes. Step 1 distance = 42 mm, time = 6 min. Step 2 rate = 42 / 6 = 7 mm per minute. Step 3 this is the water uptake rate, used as an estimate of transpiration rate.',
        'The tube has a cross-sectional area of 0.1 cm2 and the bubble moves 6 cm in 10 minutes. Step 1 volume = area x distance = 0.1 x 6 = 0.6 cm3. Step 2 rate = 0.6 / 10 = 0.06 cm3 per minute. Step 3 this volume rate estimates water loss from the shoot.',
        'A student compares the shoot in still air and in front of a fan. Step 1 bubble moves 18 mm in 5 minutes in still air = 3.6 mm/min. Step 2 bubble moves 48 mm in 5 minutes in wind = 9.6 mm/min. Step 3 wind increases transpiration by removing water vapour from around the leaf and keeping the concentration gradient steep.'
      ],
      terms: [
        ['potometer', 'An apparatus that measures the rate of water uptake by a leafy shoot as an estimate of transpiration rate.', 'bubble potometer'],
        ['air bubble', 'The bubble in the capillary tube of a potometer whose movement shows the volume of water taken up by the shoot.', 'bubble'],
        ['reservoir', 'The water store in a potometer used to refill the apparatus and reset the air bubble to its starting position.', 'potometer reservoir'],
        ['transpiration stream', 'The continuous flow of water from roots up the xylem to leaves and out through stomata.', 'transpiration']
      ],
      facts: [
        ['What does a potometer actually measure?', 'water uptake by a shoot;rate of water uptake;water uptake', 'A potometer measures water uptake by the shoot, which is used as an estimate of transpiration rate.', 'It measures water going in, not vapour coming out.'],
        ['Why is the leafy shoot cut underwater at a slant?', 'to stop air entering the xylem and prevent bubbles blocking it;to prevent air bubbles;to increase surface area for uptake', 'Cutting underwater and at a slant stops air entering the xylem and increases the surface area for water uptake.', 'Think about air blocks and surface area.'],
        ['What happens to the air bubble when the shoot transpires?', 'it moves along the capillary tube towards the shoot;it moves towards the shoot;it moves', 'The shoot takes up water, so the air bubble moves towards the shoot along the capillary tube.', 'Water is pulled from the tube.'],
        ['Why does wind increase the rate of water uptake in a potometer?', 'removes water vapour and keeps a steep concentration gradient;increases transpiration;removes water vapour', 'Wind removes water vapour around the leaves, keeping a steep concentration gradient so transpiration and water uptake increase.', 'Think about the concentration gradient.']
      ],
      calcs: [
        ['A potometer air bubble moves 42 mm in 7 minutes. Calculate the rate of water uptake in mm per minute.', 6, 'mm/min', 0.1, '6', 'Rate = 42 / 7 = 6 mm per minute.', 'Divide bubble distance by time in minutes.'],
        ['A capillary tube has a cross-sectional area of 0.1 cm2. If the air bubble moves 60 mm in 10 minutes, calculate the volume uptake rate in cm3 per minute.', 0.06, 'cm3/min', 0.002, '0.06', 'Distance = 60 mm = 6 cm. Volume = 0.1 x 6 = 0.6 cm3. Rate = 0.6 / 10 = 0.06 cm3 per minute.', 'Convert 60 mm to 6 cm, multiply by area, then divide by 10 minutes.']
      ],
      choice: ['Why is it important to assemble a potometer with no air bubbles in the xylem?', ['Air bubbles would block the xylem and stop water uptake', 'Air bubbles would make the plant photosynthesise faster', 'Air bubbles increase the accuracy of the bubble movement', 'Air bubbles stop water evaporating from the leaves'], 0, 'Air bubbles in the xylem block water movement, so the shoot cannot take up water normally and the potometer reading would be wrong.', 'Think about what an air block does in a water column.'],
      written: ['Describe how to use a potometer to measure the effect of wind on the rate of transpiration. Include method, variables, calculation and two limitations. (6 marks)', [
        ['fill potometer with water and set one air bubble; cut shoot underwater', ['fill', 'air bubble', 'underwater']],
        ['seal shoot in potometer with Vaseline and place capillary end in water', ['seal', 'Vaseline', 'capillary']],
        ['measure distance bubble moves in a set time with and without fan', ['distance', 'set time', 'fan', 'wind']],
        ['independent variable wind; dependent variable bubble distance or rate; control same shoot, time and temperature', ['independent variable', 'dependent variable', 'same shoot', 'temperature']],
        ['reset bubble using reservoir or tap between readings', ['reset', 'reservoir', 'tap']],
        ['calculate rate = distance / time; wind increases rate', ['rate', 'distance', 'time', 'increases']],
        ['potometer measures water uptake not water loss; leaks or water used in photosynthesis cause error', ['water uptake', 'not water loss', 'leak', 'photosynthesis']]
      ], 4, 'Fill the potometer with water, assemble it underwater and set one air bubble in the capillary tube. Cut a leafy shoot underwater at a slant, seal it into the potometer with Vaseline and place the capillary end in water. Open the tap so the shoot takes up water and the bubble moves, then measure the distance moved in a set time with and without a fan. The independent variable is wind and the dependent variable is bubble distance or rate, while the same shoot, time and temperature are controlled. Reset the bubble using the reservoir between readings. Rate = distance / time, and wind increases transpiration. Limitations are that the potometer measures water uptake rather than water loss, and water can leak around the seal or be used in photosynthesis.', 'Include setup, why cut underwater, measurement, variables, resetting, calculation, expected result and limitations.', 'Say bubble distance over time, same shoot, fan, reset with reservoir, and that it measures uptake rather than loss.'],
      recap: 'A potometer estimates transpiration from the movement of an air bubble as a leafy shoot takes up water; rate is distance or volume divided by time, and wind, light and warmth increase it.'
    }
  ];
});
