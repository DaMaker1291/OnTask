/* Edexcel IGCSE Biology 4BI1 course, data file 3: Nutrition in flowering plants and humans. */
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
      id: 'photosynthesis-equation', sec: 'nutrition', sp: ['2.18', '2.19'], diff: 'core',
      title: 'Photosynthesis: word and balanced equations',
      summary: 'Write the word and balanced equations for photosynthesis and explain where the reactants come from and where the products go.',
      teach: 'Photosynthesis is the process by which green plants make glucose from carbon dioxide and water using light energy absorbed by chlorophyll. The word equation is carbon dioxide + water -> glucose + oxygen, with light and chlorophyll written above the arrow. The balanced symbol equation is 6CO2 + 6H2O -> C6H12O6 + 6O2. Carbon dioxide diffuses into the leaf through stomata, water is absorbed from the soil by root hair cells and travels up the xylem, and light energy is trapped by chlorophyll in chloroplasts. Glucose is used in respiration, converted to starch or sucrose for storage, or used to make cellulose and amino acids. Oxygen leaves the leaf by diffusion through stomata. Photosynthesis is an endothermic reaction: it takes in energy, storing it as chemical energy in glucose.',
      examples: [
        'A student writes the reactants for photosynthesis. Step 1 recall the word equation: carbon dioxide + water. Step 2 the condition above the arrow is light with chlorophyll. Step 3 the products are glucose and oxygen, so the full word equation is carbon dioxide + water -> glucose + oxygen.',
        'Balance the symbol equation. Step 1 write CO2 + H2O -> C6H12O6 + O2. Step 2 six carbons are needed on the left, so put 6 in front of CO2. Step 3 six oxygens are needed for glucose, so put 6 in front of H2O; this gives 12 oxygens on the left and 6 + 6 = 12 on the right. Step 4 the equation is 6CO2 + 6H2O -> C6H12O6 + 6O2.',
        'A leaf is kept in darkness. Step 1 light is missing, so the light-dependent stage cannot run. Step 2 photosynthesis stops, but respiration continues. Step 3 the leaf takes in oxygen and releases carbon dioxide overall, instead of taking in carbon dioxide and releasing oxygen.'
      ],
      terms: [
        ['photosynthesis', 'The process in green plants that uses light energy, carbon dioxide and water to make glucose and oxygen in chloroplasts.', ''],
        ['chlorophyll', 'The green pigment in chloroplasts that absorbs light energy for photosynthesis.', ''],
        ['limiting factor', 'The factor that is in shortest supply and therefore controls the rate of a process such as photosynthesis.', 'limiting factors'],
        ['endothermic', 'A reaction that takes in energy from its surroundings, such as photosynthesis.', '']
      ],
      facts: [
        ['What are the two products of photosynthesis?', 'glucose and oxygen;glucose;oxygen', 'Photosynthesis makes glucose and oxygen from carbon dioxide and water.', 'One is a sugar and one is a gas.'],
        ['Where in the leaf does photosynthesis take place?', 'chloroplasts;chloroplast;in chloroplasts', 'Chloroplasts contain chlorophyll, which absorbs light energy.', 'It is the green organelle.'],
        ['Which gas is absorbed by a leaf during photosynthesis?', 'carbon dioxide;CO2', 'Carbon dioxide diffuses into the leaf through stomata for photosynthesis.', 'It is a reactant, not a product.'],
        ['What is the balanced symbol equation for photosynthesis?', '6CO2 + 6H2O -> C6H12O6 + 6O2;6co2 + 6h2o -> c6h12o6 + 6o2', 'Six carbon dioxide and six water molecules make one glucose and six oxygen molecules.', 'Balance C, H and O one at a time.']
      ],
      calcs: [
        ['A plant takes in 30 cm3 of carbon dioxide and releases 30 cm3 of oxygen in 5 minutes. What volume of carbon dioxide is taken in per minute?', 6, 'cm3/min', 0.05, '6', 'Rate = 30 cm3 / 5 minutes = 6 cm3 per minute.', 'Divide the volume by the time.'],
        ['In 2 minutes a pondweed releases 24 bubbles of oxygen. Calculate the bubble rate per minute.', 12, 'bubbles/min', 0.05, '12', 'Rate = 24 / 2 = 12 bubbles per minute.', 'Divide bubbles by minutes.']
      ],
      choice: ['Which statement correctly describes photosynthesis?', ['Carbon dioxide and water are converted to glucose and oxygen using light energy', 'Glucose and oxygen are converted to carbon dioxide and water releasing energy', 'Nitrate and magnesium are converted to glucose and oxygen in sunlight', 'Carbon dioxide and glucose are converted to oxygen and water in mitochondria'], 0, 'Photosynthesis uses light energy to convert carbon dioxide and water into glucose and oxygen in chloroplasts.', 'Watch the direction: reactants on the left, products on the right.'],
      written: ['Explain how a leaf obtains the reactants for photosynthesis and what happens to the products. (4 marks)', [
        ['carbon dioxide diffuses in through stomata', ['carbon dioxide', 'diffuses', 'stomata']],
        ['water is absorbed by root hair cells', ['water', 'root hair', 'absorbed']],
        ['water travels up the xylem', ['xylem']],
        ['light energy is absorbed by chlorophyll in chloroplasts', ['light', 'chlorophyll', 'chloroplasts']],
        ['glucose is used for respiration or stored as starch', ['glucose', 'respiration', 'starch', 'sucrose']],
        ['oxygen diffuses out through stomata', ['oxygen', 'diffuses out', 'stomata']]
      ], 4, 'Carbon dioxide diffuses into the leaf through stomata. Water is absorbed from the soil by root hair cells and travels up the xylem. Light energy is absorbed by chlorophyll in chloroplasts. Glucose made is used in respiration, stored as starch or sucrose, or used to make cellulose and amino acids, while oxygen diffuses out through the stomata.', 'Name how each reactant arrives and give one use of glucose.', 'Include stomata, root hair cells/xylem, chlorophyll and glucose use.'],
      recap: 'Photosynthesis uses light energy and chlorophyll to convert carbon dioxide and water into glucose and oxygen in chloroplasts.'
    },
    {
      id: 'photosynthesis-limiting-factors', sec: 'nutrition', sp: ['2.20'], diff: 'stretch', rich: true,
      title: 'Limiting factors of photosynthesis',
      summary: 'Explain how light intensity, carbon dioxide concentration and temperature limit the rate of photosynthesis, and interpret rate graphs.',
      teach: 'The rate of photosynthesis is controlled by the factor in shortest supply, called the limiting factor. At low light intensity, increasing light increases the rate almost in proportion, because light is limiting. Once the rate levels off, another factor has become limiting: further light has no effect. The same pattern appears for carbon dioxide concentration. Temperature affects the rate because photosynthesis is controlled by enzymes: the rate rises to an optimum, then falls sharply above the optimum as enzymes denature. On a graph of rate against light intensity, the plateau shows the limiting factor is no longer light; if raising the temperature or carbon dioxide concentration raises the plateau, that factor was limiting. Commercial growers use these ideas in glasshouses, adding carbon dioxide and keeping a warm optimum temperature to increase yield. The compensation point is where photosynthesis and respiration balance, so there is no net exchange of oxygen or carbon dioxide.',
      examples: [
        'A graph of photosynthesis rate against light intensity rises steeply then becomes horizontal at point A. Step 1 along the rising section, light is the limiting factor. Step 2 along the plateau, changing light intensity has no effect, so something else limits the rate. Step 3 test it: if increasing carbon dioxide concentration lifts the plateau, carbon dioxide was limiting.',
        'A glasshouse is kept at 25 C in winter with lamps and added carbon dioxide. Step 1 light is increased by lamps so light stops being limiting. Step 2 carbon dioxide is enriched from 0.04% to 0.1%, so carbon dioxide stops being limiting. Step 3 temperature is kept at the optimum 25 C, not too high, to avoid denaturing enzymes. Step 4 photosynthesis rate rises, so the crop grows faster and yield increases.',
        'A graph shows rate against temperature at constant high light and carbon dioxide. Step 1 the rate rises from 10 C to 30 C because enzyme and molecular kinetic energy increase. Step 2 the rate peaks at 30 C, the optimum. Step 3 above 30 C the rate falls steeply because enzymes denature; temperature is now the limiting factor at the high and low ends.'
      ],
      terms: [
        ['limiting factor', 'The factor in shortest supply that controls the rate of photosynthesis.', 'limiting factors'],
        ['optimum temperature', 'The temperature at which an enzyme-controlled process such as photosynthesis works fastest.', 'optimum'],
        ['denaturation', 'Loss of the normal shape of an enzyme or protein at high temperature, so it no longer works.', 'denature;denatured'],
        ['compensation point', 'The light intensity at which photosynthesis and respiration are equal, so there is no net gas exchange.', 'light compensation point']
      ],
      facts: [
        ['What happens to the rate of photosynthesis as light intensity increases at first?', 'it increases;increases;rate increases', 'At low light intensity, light is the limiting factor, so the rate increases with light.', 'Think about the rising part of the graph.'],
        ['What does a plateau on a rate versus light intensity graph show?', 'light is no longer limiting;another factor is limiting;light is not the limiting factor', 'On the plateau, increasing light does not raise the rate, so another factor such as carbon dioxide or temperature is limiting.', 'What happens if you add more of the factor you are changing?'],
        ['Why does the rate of photosynthesis fall at very high temperatures?', 'enzymes denature;enzymes are denatured;denaturation of enzymes', 'High temperature denatures the enzymes controlling photosynthesis, so the rate falls.', 'Think about protein shape.'],
        ['Which factors limit photosynthesis in a glasshouse?', 'light intensity, carbon dioxide concentration and temperature;light, carbon dioxide and temperature;light, CO2 and temperature', 'Light intensity, carbon dioxide concentration and temperature can all limit photosynthesis.', 'Three physical factors in the greenhouse.']
      ],
      calcs: [
        ['A pondweed releases 8 bubbles/min at low light and 32 bubbles/min at high light. Calculate the percentage increase.', 300, '%', 0.5, '300', 'Increase = 32 - 8 = 24 bubbles/min. Percentage increase = 24 / 8 x 100 = 300%.', 'Divide the increase by the original rate.'],
        ['At a carbon dioxide concentration of 0.04%, a plant makes 12 g of glucose in 1 hour. At the same light and temperature with carbon dioxide enriched, it makes 18 g in 1 hour. Calculate the percentage increase in glucose production.', 50, '%', 0.5, '50', 'Increase = 18 - 12 = 6 g. Percentage increase = 6 / 12 x 100 = 50%.', 'Find the increase, divide by original, multiply by 100.']
      ],
      choice: ['On a graph of photosynthesis rate against light intensity, the curve levels off at high light intensity. What is the best explanation?', ['Another factor such as carbon dioxide concentration or temperature is now limiting', 'The plant has run out of chlorophyll', 'Light intensity has become toxic to the plant', 'Respiration has stopped completely'], 0, 'When the curve plateaus, light is no longer limiting and another factor such as carbon dioxide or temperature limits the rate.', 'A plateau means changing the x-axis factor no longer changes the rate.'],
      written: ['Explain how light intensity, carbon dioxide concentration and temperature limit the rate of photosynthesis. Use graph ideas in your answer. (6 marks)', [
        ['light is limiting at low light so increasing light increases rate', ['light', 'increases', 'low light']],
        ['at high light the rate levels off because another factor limits', ['levels off', 'plateau', 'another factor', 'no further increase']],
        ['increasing carbon dioxide increases rate when carbon dioxide is limiting', ['carbon dioxide', 'increases rate', 'limiting']],
        ['temperature affects enzyme activity', ['temperature', 'enzyme']],
        ['rate rises to an optimum temperature', ['optimum', 'rises', 'increases']],
        ['above optimum enzymes denature and rate falls', ['denature', 'falls', 'decreases']]
      ], 4, 'At low light intensity, light is the limiting factor, so increasing light increases the rate of photosynthesis. At high light intensity the rate levels off because another factor, such as carbon dioxide concentration or temperature, becomes limiting. Increasing carbon dioxide concentration increases the rate when carbon dioxide is the limiting factor. Temperature affects enzyme activity: the rate rises to an optimum, then falls sharply above the optimum because enzymes denature.', 'Write one paragraph per factor: rising part, plateau/optimum, and fall for temperature.', 'Use the words limiting, plateau, optimum and denature.'],
      recap: 'Photosynthesis rises with light and carbon dioxide until another factor limits it; temperature has an optimum because enzymes denature above it.'
    },
    {
      id: 'leaf-structure-gas-exchange', sec: 'nutrition', sp: ['2.21'], diff: 'stretch', rich: true,
      title: 'Leaf structure and gas exchange',
      summary: 'Identify leaf tissues and explain how their structures adapt leaves for photosynthesis and gas exchange.',
      teach: 'A transverse section through a leaf shows an upper epidermis covered by a waxy cuticle, a palisade mesophyll layer of tightly packed cells full of chloroplasts, a spongy mesophyll with air spaces, and a lower epidermis containing stomata. Each stoma is surrounded by two guard cells that open and close it. Xylem in leaf veins supplies water and phloem carries away sucrose. The upper cuticle is transparent so light reaches the palisade cells, and the palisade cells are near the top and packed with chloroplasts for maximum light absorption. The spongy layer has large air spaces so carbon dioxide and oxygen diffuse quickly to and from mesophyll cells. Stomata on the lower surface allow gases in and out and reduce water loss because the lower surface is cooler. Leaves are thin and broad, giving a large surface area to volume ratio for fast diffusion and maximum light capture. In xerophytes such as marram grass, the leaf rolls and has sunken stomata and hairs to trap moist air and reduce transpiration; hydrophytes such as water lilies have stomata only on the upper surface and little supportive tissue.',
      examples: [
        'Why are palisade cells packed with chloroplasts? Step 1 they are near the upper surface where light is brightest. Step 2 many chloroplasts absorb maximum light energy. Step 3 they are tightly packed so many cells fit in a small area, increasing photosynthesis. The adaptation is for light absorption, not gas exchange.',
        'Why does the spongy mesophyll have air spaces? Step 1 carbon dioxide enters through stomata. Step 2 it dissolves in moisture and diffuses through the air spaces to mesophyll cells. Step 3 oxygen from photosynthesis diffuses out the same way. The large air spaces increase the surface area for gas exchange and speed up diffusion.',
        'A rolled leaf from a marram grass plant has sunken stomata and hairs. Step 1 rolled leaves trap a layer of moist air around the stomata. Step 2 this reduces the water vapour concentration gradient between the leaf and outside air. Step 3 less water evaporates, so transpiration is reduced in a dry, windy habitat.'
      ],
      terms: [
        ['palisade mesophyll', 'The upper leaf layer of closely packed, chloroplast-rich cells adapted for light absorption.', 'palisade layer;palisade cells'],
        ['spongy mesophyll', 'The leaf layer with air spaces between cells that allows carbon dioxide and oxygen to diffuse quickly.', 'spongy layer'],
        ['stoma', 'A small pore in the leaf epidermis, controlled by guard cells, that allows gas exchange.', 'stomata'],
        ['guard cell', 'One of a pair of specialised epidermal cells that controls the opening and closing of a stoma.', 'guard cells']
      ],
      facts: [
        ['Which leaf layer contains most chloroplasts?', 'palisade mesophyll;palisade layer;palisade cells', 'Palisade mesophyll cells are packed with chloroplasts and sit near the upper surface for light absorption.', 'It is near the top of the leaf.'],
        ['What is the function of the air spaces in the spongy mesophyll?', 'allow fast diffusion of gases;gas exchange;diffusion of carbon dioxide and oxygen', 'Air spaces let carbon dioxide and oxygen diffuse quickly between stomata and mesophyll cells.', 'They connect to stomata.'],
        ['Which cells control whether stomata are open or closed?', 'guard cells;guard cell', 'Guard cells change shape to open or close the stomata.', 'There are two around each stoma.'],
        ['Why is the upper cuticle transparent?', 'to let light reach the palisade cells;to allow light through;light can pass to palisade cells', 'A transparent cuticle lets light pass through to the chloroplasts in the palisade layer.', 'Think about what must pass through it.']
      ],
      calcs: [
        ['A leaf has 240 stomata per mm2 on its lower surface. Calculate the number of stomata on a lower surface of area 5 mm2.', 1200, 'stomata', 0.1, '1200', 'Number = 240 x 5 = 1200 stomata.', 'Multiply stomata per mm2 by the area.'],
        ['A leaf blade is 6 cm long and 3 cm wide. Calculate its surface area on one side.', 18, 'cm2', 0.01, '18', 'Area = length x width = 6 x 3 = 18 cm2.', 'Treat the leaf as a rectangle.']
      ],
      choice: ['Which combination best explains why a leaf is thin?', ['Short diffusion distance and large surface area to volume ratio for fast gas exchange', 'It reduces the number of chloroplasts needed', 'It prevents water loss completely', 'It keeps the leaf cool by storing air'], 0, 'A thin leaf gives a short diffusion distance and a large surface area to volume ratio, so carbon dioxide reaches mesophyll cells quickly.', 'Think about diffusion distance and surface area to volume ratio.'],
      written: ['Describe the structure of a leaf and explain how three features adapt it for photosynthesis and gas exchange. (6 marks)', [
        ['upper epidermis covered by a waxy cuticle', ['upper epidermis', 'cuticle']],
        ['palisade mesophyll cells packed with chloroplasts near the top', ['palisade', 'chloroplasts']],
        ['spongy mesophyll has air spaces for diffusion', ['spongy', 'air spaces']],
        ['lower epidermis has stomata controlled by guard cells', ['stomata', 'guard cells', 'lower epidermis']],
        ['xylem supplies water and phloem removes sucrose', ['xylem', 'phloem']],
        ['thin and broad gives short diffusion distance and large surface area', ['thin', 'large surface area', 'diffusion distance']]
      ], 5, 'The upper epidermis is covered by a transparent waxy cuticle that reduces water loss and lets light reach the palisade mesophyll, where tightly packed cells contain many chloroplasts to absorb light. The spongy mesophyll has air spaces so carbon dioxide and oxygen diffuse quickly between the stomata and mesophyll cells. Stomata in the lower epidermis, controlled by guard cells, allow gas exchange. Xylem supplies water and phloem carries sucrose away. The leaf is thin and broad, giving a short diffusion distance and a large surface area to volume ratio.', 'Move through the leaf from top to bottom and link each layer to light absorption or gas exchange.', 'Name the layers and state the advantage of each feature.'],
      recap: 'Leaf layers are adapted for light capture (palisade) and fast gas diffusion (spongy mesophyll and stomata), with xylem and phloem for transport.'
    },
    {
      id: 'mineral-ions', sec: 'nutrition', sp: ['2.22'], diff: 'stretch', rich: true,
      title: 'Mineral ions: magnesium and nitrate',
      summary: 'Explain why plants need magnesium ions for chlorophyll and nitrate ions for amino acids, proteins and nucleic acids, including deficiency symptoms.',
      teach: 'Plants need mineral ions from the soil, absorbed as ions dissolved in soil water. Magnesium ions are needed to make chlorophyll. If magnesium is deficient, a plant cannot make enough chlorophyll, so its leaves turn yellow (chlorosis) starting on older leaves, and photosynthesis is reduced. Nitrate ions are needed to make amino acids, which are joined to form proteins. Proteins are needed for growth, repairing tissues and making enzymes. Nitrate is also used to make nucleic acids such as DNA. A plant lacking nitrate has stunted growth and yellowing leaves because it cannot make enough protein and new cells. Magnesium and nitrate are both absorbed by root hair cells from soil water. Fertilisers containing these mineral ions are added to fields and glasshouses to improve growth and crop yield, but excess fertiliser can be washed into rivers and cause eutrophication.',
      examples: [
        'A tomato plant has yellow leaves between the veins but plenty of water and light. Step 1 yellowing is chlorosis, meaning too little chlorophyll. Step 2 the mineral needed to make chlorophyll is magnesium. Step 3 add magnesium ions, and new leaves can make chlorophyll and photosynthesise normally.',
        'A wheat crop grows slowly with small, pale leaves and low protein content. Step 1 nitrogen is needed to make amino acids and proteins. Step 2 without nitrate, cells cannot make new proteins or DNA for growth. Step 3 the plant shows stunted growth; nitrate fertiliser supplies the missing nitrogen.',
        'A student compares two sets of plants grown in nutrient solution. Step 1 solution A contains all ions including magnesium and nitrate, so plants are green and tall. Step 2 solution B lacks nitrate, so plants are stunted with yellow leaves. Step 3 this shows nitrate is needed for protein synthesis and growth; control variables are light, temperature and volume of solution.'
      ],
      terms: [
        ['magnesium ions', 'Mineral ions needed by plants to make chlorophyll; deficiency causes yellowing of leaves.', 'magnesium;Mg2+'],
        ['nitrate ions', 'Mineral ions needed by plants to make amino acids, proteins and DNA; deficiency causes stunted growth and yellowing.', 'nitrate;nitrates;NO3-'],
        ['chlorosis', 'Yellowing of leaves caused by a lack of chlorophyll, often due to magnesium deficiency.', 'yellowing of leaves'],
        ['fertiliser', 'A substance added to soil to supply mineral ions such as nitrate and magnesium for plant growth.', 'fertilizer;fertilisers']
      ],
      facts: [
        ['Which mineral ion do plants need to make chlorophyll?', 'magnesium;magnesium ions;Mg2+', 'Magnesium is needed for the formation of chlorophyll.', 'It is the metal ion in chlorophyll.'],
        ['Which mineral ion do plants need to make amino acids and proteins?', 'nitrate;nitrate ions;nitrates;NO3-', 'Nitrate supplies nitrogen for making amino acids, which join to form proteins.', 'It contains nitrogen.'],
        ['What are the symptoms of magnesium deficiency in a plant?', 'yellow leaves;chlorosis;leaves turn yellow', 'Magnesium deficiency causes chlorosis because chlorophyll cannot be made.', 'Think about the colour of chlorophyll.'],
        ['What are the symptoms of nitrate deficiency in a plant?', 'stunted growth and yellow leaves;stunted growth;poor growth', 'Nitrate deficiency causes stunted growth and yellowing because proteins cannot be made.', 'Think about growth and leaf colour.']
      ],
      calcs: [
        ['A field needs 40 kg of nitrate fertiliser per hectare. How many kilograms are needed for 6 hectares?', 240, 'kg', 0.05, '240', 'Mass = 40 x 6 = 240 kg.', 'Multiply the rate per hectare by the area.'],
        ['A 2 kg bag of fertiliser contains 15% nitrate. Calculate the mass of nitrate in the bag.', 300, 'g', 0.1, '300', '0.15 x 2000 g = 300 g nitrate.', 'Change 2 kg to grams, then find 15%.']
      ],
      choice: ['A plant is grown in a solution lacking magnesium ions. Which result is most likely after two weeks?', ['Leaves turn yellow because less chlorophyll is made', 'Leaves stay dark green but the plant is stunted', 'Roots absorb more nitrate to compensate', 'All leaves become red because of extra chlorophyll'], 0, 'Magnesium is needed to make chlorophyll, so a lack of magnesium causes yellowing of leaves (chlorosis) and less photosynthesis.', 'Link magnesium to chlorophyll and green colour.'],
      written: ['Explain why plants need magnesium ions and nitrate ions, and describe the deficiency symptom for each. (4 marks)', [
        ['magnesium is needed to make chlorophyll', ['magnesium', 'chlorophyll']],
        ['magnesium deficiency causes yellow leaves or chlorosis', ['yellow', 'chlorosis', 'leaves turn yellow']],
        ['nitrate is needed to make amino acids', ['nitrate', 'amino acids']],
        ['amino acids are joined to make proteins for growth', ['proteins', 'growth']],
        ['nitrate deficiency causes stunted growth', ['stunted', 'poor growth', 'small growth']],
        ['nitrate is also needed for DNA or nucleic acids', ['DNA', 'nucleic acids']]
      ], 4, 'Magnesium ions are needed to make chlorophyll, so a deficiency reduces chlorophyll and leaves turn yellow, showing chlorosis. Nitrate ions are needed to make amino acids, which join to form proteins needed for growth, and for nucleic acids such as DNA. Without nitrate a plant has stunted growth and poor leaf colour.', 'Give the role of each ion, then the symptom of lacking it.', 'Magnesium = chlorophyll; nitrate = amino acids/proteins.'],
      recap: 'Magnesium makes chlorophyll, so deficiency yellows leaves; nitrate makes amino acids, proteins and DNA, so deficiency stunts growth.'
    },
    {
      id: 'photosynthesis-practical', sec: 'nutrition', sp: ['2.23'], diff: 'stretch', rich: true, practical: true,
      title: 'Core practical: investigating light intensity and photosynthesis',
      summary: 'Plan and analyse the pondweed core practical investigating how light intensity affects the rate of photosynthesis.',
      teach: 'Core practical: investigate the effect of light intensity on the rate of photosynthesis in pondweed (Elodea or Cabomba). Method: place a leafy pondweed shoot in a test tube of water with a small amount of sodium hydrogencarbonate to supply carbon dioxide. Place a lamp a measured distance from the shoot and leave it for 2 minutes to equilibrate. Count the number of bubbles released in 1 minute, or collect the oxygen gas in a syringe and record the volume. Repeat at distances 10, 20, 30, 40 and 50 cm, then repeat the whole series three times and calculate a mean. Control variables: temperature (use a beaker of water as a heat screen), carbon dioxide concentration (same sodium hydrogencarbonate solution), and the same pondweed shoot. Independent variable: light intensity, which is inversely proportional to distance squared. Dependent variable: bubble rate or oxygen volume per minute, used as a measure of photosynthesis rate. Results: the rate is high at short distance and falls as distance increases, because light intensity falls. A graph of rate against light intensity rises steeply then levels off when carbon dioxide or temperature becomes limiting. Safety: keep away from hot lamps and water, and do not touch electrical equipment with wet hands. Likely exam questions ask for the conclusion, why bubbles are a measure of photosynthesis, how to control temperature, why repeat readings are taken, and why the rate plateaus.',
      examples: [
        'A student records 32 bubbles/min at 10 cm from the lamp and 8 bubbles/min at 40 cm. Step 1 calculate a ratio: 32 / 8 = 4, so the rate at 10 cm is 4 times the rate at 40 cm. Step 2 distance has increased 4 times, so light intensity has fallen by a factor of 4 squared = 16. Step 3 the bubble rate falls as light intensity falls, showing light intensity limits photosynthesis at these distances.',
        'Why does the graph of bubble rate against light intensity level off at high light? Step 1 at low light, light is limiting, so increasing light increases the rate. Step 2 at high light, the enzymes and carbon dioxide supply reach their maximum. Step 3 another factor, such as carbon dioxide concentration or temperature, is now limiting, so extra light has no effect.',
        'Why does the student place a beaker of water between the lamp and the pondweed? Step 1 the lamp heats up and warms the pondweed. Step 2 temperature affects enzyme activity and therefore photosynthesis. Step 3 water absorbs heat so temperature stays constant, keeping temperature as a controlled variable.'
      ],
      terms: [
        ['independent variable', 'The variable that is changed in an investigation, such as light intensity or distance from the lamp.', 'independent variables'],
        ['dependent variable', 'The variable that is measured in an investigation, such as bubble rate or oxygen produced per minute.', 'dependent variables'],
        ['control variable', 'A variable kept the same in an investigation so the results are fair, such as temperature.', 'controlled variable;control variables'],
        ['rate of photosynthesis', 'The amount of photosynthesis per unit time, often measured by oxygen released per minute or bubble rate.', 'photosynthesis rate']
      ],
      facts: [
        ['What is the independent variable in the pondweed light intensity practical?', 'light intensity;distance from the lamp;distance from lamp', 'The independent variable is the light intensity, changed by moving the lamp to different distances.', 'What does the student deliberately change?'],
        ['What is the dependent variable in the pondweed practical?', 'bubble rate;number of bubbles per minute;oxygen volume per minute;rate of photosynthesis', 'The dependent variable is the rate of photosynthesis, measured by bubbles per minute or oxygen collected per minute.', 'What is measured?'],
        ['Why is sodium hydrogencarbonate added to the water?', 'to supply carbon dioxide;to provide carbon dioxide;carbon dioxide', 'Sodium hydrogencarbonate supplies dissolved carbon dioxide so carbon dioxide is not limiting.', 'It is a source of the gas needed for photosynthesis.'],
        ['Why should the pondweed be left for 2 minutes before counting bubbles?', 'to allow the plant to settle down;so the rate becomes steady;to acclimatise;so respiration and photosynthesis stabilise', 'Waiting lets the pondweed settle so the bubble rate becomes steady and the reading is reliable.', 'The plant has just been moved or the lamp switched on.']
      ],
      calcs: [
        ['A pondweed gives a mean of 18 bubbles in 2 minutes. Calculate the bubble rate per minute.', 9, 'bubbles/min', 0.05, '9', 'Rate = 18 / 2 = 9 bubbles per minute.', 'Divide the count by the time in minutes.'],
        ['Light intensity is proportional to 1 / distance squared. At 20 cm the intensity is 100 units. Calculate the intensity at 40 cm.', 25, 'units', 0.1, '25', 'Moving from 20 cm to 40 cm doubles the distance, so intensity falls by 2 squared = 4. Intensity = 100 / 4 = 25 units.', 'Double the distance means divide intensity by 4.']
      ],
      choice: ['The student moves the lamp from 10 cm to 20 cm from the pondweed. What happens to the light intensity and bubble rate?', ['Light intensity falls to one quarter and bubble rate falls', 'Light intensity doubles and bubble rate doubles', 'Light intensity falls to one half and bubble rate stays the same', 'Light intensity rises and bubble rate rises'], 0, 'Light intensity is inversely proportional to distance squared. Doubling distance divides intensity by 2 squared = 4, so the rate of photosynthesis falls.', 'Distance doubled: square the factor 2 to get 4.'],
      written: ['Describe how to investigate the effect of light intensity on the rate of photosynthesis using pondweed. Include the variables and how to make the results reliable. (6 marks)', [
        ['place pondweed in water with sodium hydrogencarbonate', ['pondweed', 'sodium hydrogencarbonate', 'carbon dioxide']],
        ['vary distance from lamp or light intensity', ['distance', 'lamp', 'light intensity']],
        ['measure bubbles per minute or oxygen volume per minute', ['bubbles', 'oxygen volume', 'per minute', 'dependent variable']],
        ['control temperature using a water beaker heat screen', ['temperature', 'water bath', 'heat screen', 'beaker']],
        ['keep carbon dioxide, pondweed and time the same', ['carbon dioxide', 'same pondweed', 'same time', 'control variable']],
        ['repeat readings and calculate a mean', ['repeat', 'mean', 'average']],
        ['wait for the rate to stabilise before counting', ['wait', 'settle', 'equilibrate', 'steady']]
      ], 5, 'Place a pondweed shoot in water containing sodium hydrogencarbonate to supply carbon dioxide. Put the lamp at a measured distance and leave it for 2 minutes so the rate settles. Change the distance from the lamp as the independent variable, which changes light intensity. Measure the number of bubbles released per minute or the volume of oxygen collected per minute as the dependent variable. Keep temperature constant with a beaker of water as a heat screen, use the same pondweed and same time, and repeat the measurements three times to calculate a mean.', 'Method, independent variable, dependent variable, two controls, repeat and mean.', 'Include the sodium hydrogencarbonate and heat screen.'],
      recap: 'In the pondweed practical, change light intensity by moving the lamp, measure bubbles or oxygen per minute, control temperature and carbon dioxide, and repeat for a mean.'
    },
    {
      id: 'balanced-diet', sec: 'nutrition', sp: ['2.24', '2.26'], diff: 'core',
      title: 'Balanced diet and energy requirements',
      summary: 'Describe what makes a balanced diet and explain how energy requirements change with age, activity, pregnancy and gender.',
      teach: 'A balanced diet contains the right amounts of all the nutrient groups: carbohydrates, proteins, lipids, vitamins, minerals, fibre and water. The amounts needed depend on factors such as age, gender, physical activity and pregnancy. Growing children and teenagers need more protein for growth and more energy than very young children per kilogram of body mass. Active people need more carbohydrates to supply energy for muscle contraction. Pregnant and breastfeeding women need extra protein, iron, calcium and energy. Men usually have higher energy requirements than women because they tend to have greater muscle mass. If energy intake is greater than energy used, excess food is stored as fat and body mass increases. If energy intake is less than energy used, body mass falls. A diet lacking a nutrient can cause a deficiency disease, such as scurvy from lack of vitamin C.',
      examples: [
        'A 15-year-old athlete trains for 2 hours a day. Step 1 exercise increases energy demand from muscle contraction. Step 2 her diet needs more carbohydrate to supply glucose for respiration. Step 3 she also needs protein for muscle repair and minerals such as iron for haemoglobin.',
        'A pregnant woman is advised to eat more iron and folic acid. Step 1 the developing fetus needs iron to make haemoglobin, and the mother s blood volume increases. Step 2 the fetus needs protein for growth and calcium for bones. Step 3 extra energy and nutrients support the mother and baby, but excess energy can still lead to weight gain.',
        'A man and a woman of the same age and activity eat the same diet. Step 1 the man has a higher basal metabolic rate because of greater muscle mass. Step 2 his energy requirement is higher. Step 3 if both eat more energy than they use, both gain fat, but the man needs more energy to maintain the same body mass.'
      ],
      terms: [
        ['balanced diet', 'A diet containing all the required nutrient groups in the right proportions for the body s needs.', ''],
        ['deficiency disease', 'A disease caused by not having enough of a particular nutrient, such as scurvy from lack of vitamin C.', 'deficiency'],
        ['basal metabolic rate', 'The minimum rate of energy use by the body at rest to keep vital processes working.', 'BMR'],
        ['energy requirement', 'The amount of energy a person needs from food per day, depending on age, activity, gender and pregnancy.', 'energy requirements']
      ],
      facts: [
        ['Name the seven nutrient groups needed in a balanced diet.', 'carbohydrates, proteins, lipids, vitamins, minerals, fibre and water;carbohydrates, proteins, fats, vitamins, minerals, fibre and water', 'A balanced diet contains carbohydrates, proteins, lipids, vitamins, minerals, fibre and water.', 'There are three macronutrients, two micronutrient groups, fibre and water.'],
        ['Why do active people need more carbohydrates?', 'for energy;to supply energy for exercise;energy for muscle contraction', 'Carbohydrates provide glucose for respiration and energy for muscle contraction.', 'Exercise uses more energy.'],
        ['Why do pregnant women need extra iron?', 'to make haemoglobin;for red blood cells;to make blood', 'Iron is needed to make haemoglobin for red blood cells, and the mother s blood volume increases during pregnancy.', 'Think about the mineral in red blood cells.'],
        ['What happens to excess energy intake?', 'stored as fat;gains body mass;stored as fat and body mass increases', 'Excess energy is stored as fat, so body mass increases.', 'The body stores the extra energy.']
      ],
      calcs: [
        ['A student needs 9 000 kJ of energy per day and eats food providing 10 800 kJ. How much extra energy is eaten?', 1800, 'kJ', 0.5, '1800', 'Extra energy = 10 800 - 9 000 = 1 800 kJ.', 'Subtract the energy needed from the energy eaten.'],
        ['A 60 kg person uses 8 kJ per kg per hour while resting. Calculate the energy used in 5 hours.', 2400, 'kJ', 0.5, '2400', 'Energy per hour = 60 x 8 = 480 kJ. In 5 hours = 480 x 5 = 2 400 kJ.', 'Multiply by mass, by hours, and check units.']
      ],
      choice: ['A 14-year-old boy starts training for cross-country running. Which change to his balanced diet is most appropriate?', ['More carbohydrates for energy and more protein for muscle repair', 'Less water to reduce body mass', 'Fewer minerals because he is growing', 'Only lipids, because fat is the main fuel'], 0, 'Exercise raises energy demand, so more carbohydrate is needed for energy, and more protein is needed to repair and build muscle.', 'Think energy for exercise plus growth and repair.'],
      written: ['Explain what is meant by a balanced diet and describe how age, activity and pregnancy affect a person s energy and nutrient requirements. (5 marks)', [
        ['a balanced diet has all nutrient groups in correct proportions', ['balanced diet', 'all nutrient groups', 'correct proportions', 'right amounts']],
        ['includes carbohydrates, proteins, lipids, vitamins, minerals, fibre and water', ['carbohydrates', 'proteins', 'lipids', 'vitamins', 'minerals', 'fibre', 'water']],
        ['active people need more energy or carbohydrates', ['active', 'activity', 'more energy', 'more carbohydrate']],
        ['growing children need extra protein for growth', ['growth', 'growing', 'protein']],
        ['pregnant women need extra protein, iron, calcium and energy', ['pregnant', 'iron', 'calcium', 'extra protein']],
        ['men generally need more energy than women due to greater muscle mass', ['men', 'muscle mass', 'higher energy']]
      ], 4, 'A balanced diet contains all the nutrient groups in the correct proportions: carbohydrates, proteins, lipids, vitamins, minerals, fibre and water. Active people need more carbohydrate to supply energy for exercise. Growing children and teenagers need extra protein for growth, and pregnant women need extra protein, iron, calcium and energy for the developing baby. Men generally have higher energy requirements than women because they tend to have greater muscle mass.', 'Define balanced diet, then link each factor to a specific nutrient or energy need.', 'Name the nutrient groups too.'],
      recap: 'A balanced diet supplies all nutrient groups in the right proportions; energy and nutrient needs rise with activity, growth and pregnancy.'
    },
    {
      id: 'macronutrients', sec: 'nutrition', sp: ['2.25'], diff: 'foundation',
      title: 'Carbohydrates, proteins and lipids',
      summary: 'State sources and roles of carbohydrates, proteins and lipids, and explain why the body needs them in large amounts.',
      teach: 'Carbohydrates, proteins and lipids are macronutrients: the body needs them in relatively large amounts. Carbohydrates are found in foods such as bread, rice, potatoes and sugar. They are the main source of energy: glucose is used in respiration, and excess carbohydrate is stored as glycogen in the liver and muscles or converted to fat. Proteins are found in meat, fish, eggs, pulses, soya and nuts. They are needed for growth and repair of tissues, to make enzymes, hormones and antibodies, and can be used for energy if other reserves are low. Lipids (fats and oils) are found in butter, oil, nuts and fatty meat. They are used for energy storage, as insulation under the skin, to protect organs, and to make cell membranes and some hormones. One gram of lipid releases more energy than one gram of carbohydrate or protein, so lipid is an efficient long-term energy store.',
      examples: [
        'A marathon runner eats pasta the night before a race. Step 1 pasta is rich in carbohydrate. Step 2 carbohydrates are digested to glucose, which is stored as glycogen in muscles and liver. Step 3 during the race glucose is used in respiration to release energy for muscle contraction.',
        'A child has slow wound healing and poor growth. Step 1 protein is needed for growth and repair. Step 2 the child may be lacking protein in the diet. Step 3 foods such as eggs, fish, milk, beans and meat supply amino acids to build new proteins.',
        'A seal has a thick layer of blubber under its skin. Step 1 blubber is mainly lipid. Step 2 lipid is a poor conductor of heat, so it insulates the body and reduces heat loss to cold water. Step 3 lipid also stores energy for when food is scarce.'
      ],
      terms: [
        ['carbohydrate', 'A nutrient group such as starch and sugars that is the main energy source for the body.', 'carbohydrates'],
        ['protein', 'A nutrient made of amino acids, needed for growth, repair and making enzymes and antibodies.', 'proteins'],
        ['lipid', 'A nutrient group of fats and oils used for energy storage, insulation, protection and cell membranes.', 'lipids;fat;fats'],
        ['glycogen', 'The storage carbohydrate formed from glucose in the liver and muscles.', '']
      ],
      facts: [
        ['Which nutrient is the main source of energy in the diet?', 'carbohydrate;carbohydrates', 'Carbohydrates are digested to glucose, which is used in respiration for energy.', 'It includes starch and sugars.'],
        ['What are proteins needed for?', 'growth and repair;growth and repair of tissues;making enzymes and antibodies', 'Proteins are needed for growth and repair, and to make enzymes, hormones and antibodies.', 'Think building and repairing the body.'],
        ['Name one function of lipids in the body.', 'energy storage;insulation;protection of organs;making cell membranes', 'Lipids store energy, insulate the body, protect organs and form cell membranes.', 'Think long-term energy store and keeping warm.'],
        ['In which food would you find plenty of protein?', 'eggs;fish;meat;beans;pulses;nuts;soya', 'Eggs, fish, meat, pulses, soya and nuts are rich in protein.', 'Not bread or oil.']
      ],
      calcs: [
        ['A 50 g portion of food contains 12 g of carbohydrate. How many grams of carbohydrate are in a 200 g portion?', 48, 'g', 0.1, '48', '200 g is 4 times 50 g, so carbohydrate = 12 x 4 = 48 g.', 'Scale up from 50 g to 200 g.'],
        ['A meal contains 30 g carbohydrate and 10 g protein. Using 17 kJ/g for carbohydrate and 17 kJ/g for protein, calculate the total energy from these two nutrients.', 680, 'kJ', 0.5, '680', 'Energy = (30 x 17) + (10 x 17) = 510 + 170 = 680 kJ.', 'Multiply each mass by its energy per gram, then add.']
      ],
      choice: ['Which food is the best source of protein for growth and repair?', ['Lentils and beans', 'White bread', 'Cooking oil', 'Table sugar'], 0, 'Lentils and beans are pulses rich in protein; bread and sugar are mainly carbohydrate and oil is lipid.', 'Look for the protein-rich pulse.'],
      written: ['State one dietary source and one function of carbohydrates, proteins and lipids. (3 marks)', [
        ['carbohydrate source such as bread, rice, potato or sugar', ['bread', 'rice', 'potato', 'sugar', 'pasta', 'cereal']],
        ['carbohydrate for energy', ['energy', 'respiration', 'glycogen']],
        ['protein source such as meat, fish, eggs, pulses or nuts', ['meat', 'fish', 'eggs', 'pulses', 'beans', 'nuts', 'soya']],
        ['protein for growth and repair or making enzymes', ['growth', 'repair', 'enzymes', 'antibodies', 'hormones']],
        ['lipid source such as butter, oil or nuts', ['butter', 'oil', 'nuts', 'cheese', 'fatty meat']],
        ['lipid for energy storage, insulation or protection', ['energy storage', 'insulation', 'protect', 'cell membrane']]
      ], 3, 'Carbohydrates come from bread, rice, potatoes and sugar and provide energy for respiration. Proteins come from meat, fish, eggs, pulses and nuts and are needed for growth, repair and making enzymes and antibodies. Lipids come from butter, oil and nuts and are used for energy storage, insulation, protection of organs and making cell membranes.', 'Give three nutrient groups, each with a food and a job.', 'One mark for each nutrient role and source.'],
      recap: 'Carbohydrates provide energy, proteins are for growth and repair, and lipids store energy, insulate and protect organs.'
    },
    {
      id: 'vitamins-minerals-fibre-water', sec: 'nutrition', sp: ['2.25'], diff: 'foundation',
      title: 'Vitamins, minerals, fibre and water',
      summary: 'State sources and roles of vitamins A, C and D, minerals calcium and iron, fibre and water, and the deficiency diseases.',
      teach: 'Vitamins and minerals are micronutrients needed in small amounts. Vitamin A is found in liver, fish oil and carrots and is needed for vision and healthy skin; deficiency causes night blindness. Vitamin C is found in citrus fruit and fresh vegetables and is needed for connective tissue and healing; deficiency causes scurvy with bleeding gums and poor wound healing. Vitamin D is made in skin in sunlight and found in fish oil and dairy foods; it helps absorb calcium for bones, and deficiency causes rickets in children. Calcium is found in milk, cheese and leafy greens and is needed for bones and teeth; deficiency causes weak bones and teeth. Iron is found in red meat, liver and beans and is needed to make haemoglobin in red blood cells; deficiency causes anaemia with tiredness and pale skin. Fibre (roughage) from wholemeal bread, fruit and vegetables adds bulk to faeces and prevents constipation. Water is needed for chemical reactions, transport and temperature control; too little causes dehydration.',
      examples: [
        'A sailor on a long voyage eats no fresh fruit or vegetables for months and develops bleeding gums. Step 1 vitamin C is found in fresh fruit and vegetables. Step 2 vitamin C is needed for healthy connective tissue and healing. Step 3 a lack causes scurvy, so the sailor should eat citrus fruit.',
        'A child kept indoors without sunlight develops bowed legs. Step 1 vitamin D is made when skin is exposed to sunlight. Step 2 vitamin D helps the body absorb calcium for strong bones. Step 3 lack of vitamin D causes rickets, so the child needs sunlight and vitamin D-rich foods.',
        'A teenage girl feels tired and looks pale. Step 1 iron is needed to make haemoglobin, which carries oxygen. Step 2 without enough iron, fewer red blood cells or less haemoglobin form, causing anaemia. Step 3 eating iron-rich foods such as red meat, liver, beans and leafy greens helps.'
      ],
      terms: [
        ['vitamin C', 'A vitamin found in citrus fruit and fresh vegetables, needed for connective tissue and healing; deficiency causes scurvy.', 'ascorbic acid'],
        ['vitamin D', 'A vitamin made in skin in sunlight and found in fish oil, needed for calcium absorption; deficiency causes rickets.', ''],
        ['iron', 'A mineral needed to make haemoglobin in red blood cells; deficiency causes anaemia.', 'iron ions;Fe2+'],
        ['fibre', 'Indigestible plant material such as cellulose that adds bulk to faeces and prevents constipation.', 'roughage']
      ],
      facts: [
        ['Which vitamin deficiency causes scurvy?', 'vitamin C;vitamin c;lack of vitamin C', 'Scurvy is caused by a lack of vitamin C, found in fresh fruit and vegetables.', 'It is in citrus fruit.'],
        ['Which mineral is needed to make haemoglobin?', 'iron', 'Iron is needed to form haemoglobin, which carries oxygen in red blood cells.', 'A lack causes anaemia.'],
        ['What is the deficiency disease caused by lack of vitamin D?', 'rickets', 'Lack of vitamin D causes rickets, with weak or bowed bones in children.', 'It affects bones.'],
        ['What is the main role of fibre in the diet?', 'prevents constipation;adds bulk to faeces;keeps food moving through the gut', 'Fibre adds bulk to faeces and prevents constipation.', 'Think about the gut and faeces.']
      ],
      calcs: [
        ['A 100 g serving of spinach contains 2.7 mg of iron. How many milligrams of iron are in 250 g?', 6.75, 'mg', 0.05, '6.75', '250 / 100 = 2.5 servings. Iron = 2.7 x 2.5 = 6.75 mg.', 'Scale from 100 g to 250 g by multiplying by 2.5.'],
        ['An adult needs 700 mg of calcium per day. A 200 cm3 glass of milk contains 240 mg. How many mg short of the requirement is one glass?', 460, 'mg', 0.5, '460', 'Shortfall = 700 - 240 = 460 mg.', 'Subtract the amount supplied from the daily need.']
      ],
      choice: ['Which food is the best source of vitamin C?', ['Oranges', 'White rice', 'Cooking oil', 'Sugar'], 0, 'Citrus fruit such as oranges is rich in vitamin C; rice, oil and sugar supply little vitamin C.', 'Fresh fruit prevents scurvy.'],
      written: ['State the source and role of vitamin A, iron and calcium, and describe one deficiency disease for each. (6 marks)', [
        ['vitamin A from liver, fish oil or carrots', ['vitamin A', 'liver', 'fish oil', 'carrots']],
        ['vitamin A needed for vision or healthy skin', ['vision', 'sight', 'skin', 'night blindness']],
        ['iron from red meat, liver or beans', ['iron', 'red meat', 'liver', 'beans', 'spinach']],
        ['iron needed for haemoglobin or red blood cells', ['haemoglobin', 'red blood cells']],
        ['calcium from milk, cheese or leafy greens', ['calcium', 'milk', 'cheese', 'leafy greens']],
        ['calcium needed for bones and teeth', ['bones', 'teeth']],
        ['deficiency examples: night blindness, anaemia, rickets or weak bones', ['night blindness', 'anaemia', 'rickets', 'weak bones']]
      ], 5, 'Vitamin A comes from liver, fish oil and carrots and is needed for vision and healthy skin; its deficiency causes night blindness. Iron comes from red meat, liver and beans and is needed to make haemoglobin in red blood cells; deficiency causes anaemia. Calcium comes from milk, cheese and leafy greens and is needed for strong bones and teeth; deficiency causes rickets or weak bones.', 'For each nutrient give a food, a job and what goes wrong without it.', 'Use named deficiency diseases where possible.'],
      recap: 'Vitamins and minerals are needed in small amounts: vitamin C prevents scurvy, vitamin D and calcium build bones, iron prevents anaemia, fibre prevents constipation and water prevents dehydration.'
    },
    {
      id: 'alimentary-canal-enzymes', sec: 'nutrition', sp: ['2.27', '2.28'], diff: 'core',
      title: 'The alimentary canal and digestive enzymes',
      summary: 'Describe the organs of the digestive system and how amylase, protease and lipase break food molecules into absorbable products.',
      teach: 'The alimentary canal runs from mouth to anus: mouth, oesophagus, stomach, small intestine (duodenum and ileum), large intestine (colon), rectum and anus. Accessory organs are the salivary glands, liver, gall bladder and pancreas, which add secretions through ducts. Digestion is mechanical (chewing and churning) and chemical (enzymes). Carbohydrase enzymes such as salivary and pancreatic amylase break starch into maltose and then glucose. Proteases such as pepsin in the stomach and trypsin in the small intestine break proteins into amino acids. Lipase from the pancreas and small intestine breaks lipids into fatty acids and glycerol. Bile emulsifies fats into small droplets, increasing the surface area for lipase; bile is not an enzyme. The products of digestion are absorbed in the ileum and the undigested remains pass into the colon, where water is reabsorbed.',
      examples: [
        'Starch is eaten in bread. Step 1 salivary amylase in the mouth begins starch -> maltose. Step 2 pancreatic amylase in the duodenum continues starch -> maltose, then maltase on the intestinal lining makes glucose. Step 3 glucose is small enough to be absorbed into capillaries in the villi.',
        'A protein meal reaches the stomach. Step 1 hydrochloric acid in gastric juice kills bacteria and gives a low pH. Step 2 pepsin (a protease) works at this low pH to break proteins into shorter peptides. Step 3 pancreatic proteases in the small intestine finish the job, giving amino acids that are absorbed.',
        'Fat enters the duodenum. Step 1 bile from the liver and gall bladder is released into the duodenum. Step 2 bile salts emulsify large fat drops into many tiny droplets. Step 3 lipase can now act on a much larger surface area, breaking fat into fatty acids and glycerol.'
      ],
      terms: [
        ['amylase', 'A carbohydrase enzyme that breaks starch down into maltose and glucose.', ''],
        ['protease', 'An enzyme that breaks proteins down into amino acids.', 'proteases;pepsin;trypsin'],
        ['lipase', 'An enzyme that breaks lipids down into fatty acids and glycerol.', ''],
        ['emulsification', 'The breaking up of large fat droplets into many smaller droplets by bile, increasing surface area for lipase.', 'emulsify;emulsifies']
      ],
      facts: [
        ['Which enzyme breaks down starch?', 'amylase;carbohydrase', 'Amylase breaks starch into maltose and then glucose.', 'It is found in saliva.'],
        ['Which enzyme breaks down proteins?', 'protease;pepsin;trypsin', 'Proteases such as pepsin and trypsin break proteins into amino acids.', 'It acts in the stomach and small intestine.'],
        ['Which enzyme breaks down lipids?', 'lipase', 'Lipase breaks lipids into fatty acids and glycerol.', 'It works in the small intestine.'],
        ['Where does most absorption of digested food happen?', 'small intestine;ileum', 'Most absorption happens in the ileum of the small intestine through villi.', 'It has villi.']
      ],
      calcs: [
        ['A 20 g sample of food contains 8 g of starch. If 75% of the starch is digested, how many grams remain undigested?', 2, 'g', 0.05, '2', 'Digested starch = 75% of 8 = 6 g. Undigested = 8 - 6 = 2 g.', 'Find 75% of 8 g, then subtract.'],
        ['An enzyme breaks down 5 g of protein in 10 minutes. Calculate the rate of digestion in g per minute.', 0.5, 'g/min', 0.01, '0.5', 'Rate = 5 g / 10 min = 0.5 g per minute.', 'Divide mass by time.']
      ],
      choice: ['Which statement about digestion is correct?', ['Amylase breaks starch into glucose, while lipase breaks lipids into fatty acids and glycerol', 'Lipase breaks proteins into amino acids, while protease breaks starch', 'Amylase is produced in the stomach and works at low pH', 'Digestion of starch happens only in the stomach'], 0, 'Amylase digests starch to glucose, and lipase digests lipids to fatty acids and glycerol. Amylase works in the mouth and small intestine, not the stomach.', 'Match each enzyme to its substrate and product.'],
      written: ['Describe the roles of amylase, protease and lipase in digestion. State the products formed in each case. (6 marks)', [
        ['amylase digests starch', ['amylase', 'starch']],
        ['products are maltose and then glucose', ['maltose', 'glucose']],
        ['amylase is secreted by salivary glands and pancreas', ['salivary', 'pancreas']],
        ['protease digests proteins', ['protease', 'proteins']],
        ['products are amino acids', ['amino acids']],
        ['lipase digests lipids', ['lipase', 'lipids', 'fats']],
        ['products are fatty acids and glycerol', ['fatty acids', 'glycerol']],
        ['enzymes work in the mouth, stomach and small intestine', ['stomach', 'small intestine', 'duodenum', 'ileum']]
      ], 4, 'Amylase from the salivary glands and pancreas digests starch into maltose and then glucose. Proteases such as pepsin in the stomach and trypsin in the small intestine digest proteins into amino acids. Lipase from the pancreas and small intestine digests lipids into fatty acids and glycerol.', 'For each enzyme: substrate, product, where it works.', 'Three enzymes, three products.'],
      recap: 'Amylase digests starch to sugars, protease digests proteins to amino acids, and lipase digests lipids to fatty acids and glycerol.'
    },
    {
      id: 'peristalsis', sec: 'nutrition', sp: ['2.29'], diff: 'core',
      title: 'Peristalsis and movement through the gut',
      summary: 'Explain how circular and longitudinal muscles produce peristalsis to move food along the alimentary canal.',
      teach: 'Peristalsis is the wave of muscular contraction that pushes food through the alimentary canal. In the oesophagus and intestine, the wall contains two muscle layers: an inner circular muscle and an outer longitudinal muscle. Behind the food bolus, circular muscles contract and longitudinal muscles relax, narrowing the gut and squeezing the food forward. In front of the bolus, circular muscles relax and longitudinal muscles contract, so the gut widens to receive the food. These coordinated waves move the bolus from the mouth to the stomach, and move chyme along the small intestine. In the stomach, muscular walls churn food and mix it with gastric juice. In the large intestine, peristalsis moves undigested material slowly towards the rectum, allowing water to be reabsorbed. Sphincters are rings of muscle that control entry and exit, such as the pyloric sphincter between stomach and duodenum and the anal sphincter.',
      examples: [
        'A bolus of food is in the oesophagus. Step 1 circular muscles contract just behind it. Step 2 longitudinal muscles in the same region relax, so the lumen becomes narrower and pushes the bolus down. Step 3 just in front, circular muscles relax and longitudinal muscles contract, widening the lumen. Step 4 the coordinated wave carries food towards the stomach.',
        'A student swallows food while lying flat. Step 1 gravity does not push food down. Step 2 peristalsis still moves the bolus because the muscular wave is independent of gravity. Step 3 the food reaches the stomach safely.',
        'In the stomach, walls churn food. Step 1 three muscle layers contract to mix food. Step 2 gastric juice adds protease and hydrochloric acid. Step 3 the mixture becomes chyme and passes through the pyloric sphincter into the duodenum.'
      ],
      terms: [
        ['peristalsis', 'Waves of muscular contraction that move food along the alimentary canal.', ''],
        ['circular muscle', 'Muscle in the gut wall that contracts to narrow the lumen and squeeze food onward.', 'circular muscles'],
        ['longitudinal muscle', 'Muscle in the gut wall that contracts to shorten and widen the gut in front of food.', 'longitudinal muscles'],
        ['sphincter', 'A ring of muscle that controls the opening and closing of a passage in the gut.', 'sphincters']
      ],
      facts: [
        ['What is peristalsis?', 'waves of muscular contraction that move food along the gut;muscular contractions moving food along the alimentary canal', 'Peristalsis is waves of contraction of circular and longitudinal muscles that push food along the gut.', 'Think waves of muscle squeeze.'],
        ['What do circular muscles do behind a food bolus?', 'contract;they contract', 'Circular muscles contract behind the bolus, narrowing the gut and pushing food forward.', 'They squeeze the lumen smaller.'],
        ['What do longitudinal muscles do in front of a food bolus?', 'contract;they contract', 'Longitudinal muscles contract in front of the bolus, shortening and widening the gut to receive it.', 'They widen the lumen.'],
        ['Which muscle controls the exit of food from the stomach?', 'pyloric sphincter;pyloric', 'The pyloric sphincter controls the passage of chyme from the stomach into the duodenum.', 'It is a ring of muscle between stomach and duodenum.']
      ],
      calcs: [
        ['A peristaltic wave travels 2 cm along the oesophagus in 4 seconds. Calculate the wave speed in cm per second.', 0.5, 'cm/s', 0.01, '0.5', 'Speed = distance / time = 2 / 4 = 0.5 cm per second.', 'Divide distance by time.'],
        ['A meal takes 4 hours to pass through the small intestine, which is 6 m long. On average, how many metres does it travel per hour?', 1.5, 'm/hour', 0.05, '1.5', 'Speed = 6 m / 4 hours = 1.5 m per hour.', 'Divide 6 m by 4 hours.']
      ],
      choice: ['Which sequence correctly moves a bolus down the oesophagus?', ['Circular muscles contract behind the bolus and longitudinal muscles contract in front of it', 'Circular muscles relax behind the bolus and longitudinal muscles relax in front of it', 'Only gravity moves the bolus down the oesophagus', 'The diaphragm contracts and pulls the bolus into the stomach'], 0, 'Peristalsis pushes the bolus down: circular muscles contract behind it to narrow the tube, and longitudinal muscles contract in front to widen the tube and receive it.', 'Squeeze behind, widen in front.'],
      written: ['Explain how peristalsis moves food along the oesophagus. (4 marks)', [
        ['circular muscles behind the bolus contract', ['circular', 'contract', 'behind']],
        ['longitudinal muscles behind the bolus relax', ['longitudinal', 'relax']],
        ['lumen narrows behind the bolus and squeezes food forward', ['narrows', 'squeezes', 'pushes food']],
        ['in front of the bolus longitudinal muscles contract and circular muscles relax', ['in front', 'longitudinal', 'widen']],
        ['this produces a wave of contraction along the gut', ['wave', 'peristalsis']],
        ['movement does not depend on gravity', ['gravity']]
      ], 4, 'Behind the bolus, circular muscles contract and longitudinal muscles relax, narrowing the gut and squeezing the food forward. In front of the bolus, circular muscles relax and longitudinal muscles contract, widening the gut to receive the food. This coordinated wave of contraction is peristalsis, and it moves food along the oesophagus even without gravity.', 'Use behind and in front to describe the two muscle layers.', 'Say which muscle contracts and which relaxes in each region.'],
      recap: 'Peristalsis moves food by circular muscles contracting behind the bolus and longitudinal muscles contracting in front, creating a wave of squeezing.'
    },
    {
      id: 'bile-liver-gallbladder', sec: 'nutrition', sp: ['2.30', '2.31'], diff: 'stretch', rich: true,
      title: 'Bile: emulsifying fat, not an enzyme',
      summary: 'Explain how the liver produces bile, the gall bladder stores it, and bile emulsifies fats and neutralises stomach acid without being an enzyme.',
      teach: 'Bile is produced by the liver and stored in the gall bladder before being released through the bile duct into the duodenum. Bile is alkaline, so it neutralises the acidic chyme from the stomach, raising the pH to the level that pancreatic enzymes such as lipase need. Bile contains bile salts, which emulsify large drops of fat into many tiny droplets. Emulsification is a physical process, not chemical digestion: it increases the surface area of fat exposed to lipase, so lipase breaks down fat faster into fatty acids and glycerol. Bile is NOT an enzyme because it is not made of protein, it is not a catalyst, it does not have an active site and it is not used up in the reaction; it does not chemically break any bond. A common exam trick is to say bile digests fat - it does not; it only emulsifies it, and lipase digests it. Bile also helps absorption of fat-soluble vitamins A, D, E and K.',
      examples: [
        'A student says bile is an enzyme that digests fat. Step 1 identify the error: bile does not chemically break fat into smaller molecules. Step 2 bile salts emulsify fat, breaking large droplets into smaller droplets, which is a physical change. Step 3 the enzyme lipase then digests the fat into fatty acids and glycerol; the larger surface area speeds up lipase action.',
        'Fat enters the duodenum with acidic chyme from the stomach. Step 1 bile is alkaline and neutralises the acid. Step 2 the pH in the duodenum rises towards neutral, which is the optimum for pancreatic lipase. Step 3 bile salts emulsify the fat, so lipase can break it down faster.',
        'A patient has a blocked bile duct and their faeces contain undigested fat. Step 1 bile cannot reach the duodenum, so fat is not emulsified. Step 2 large fat droplets have a small surface area, so lipase acts slowly and some fat is not digested. Step 3 fatty acids are not absorbed properly and fat appears in the faeces; fat-soluble vitamin absorption can also be reduced.'
      ],
      terms: [
        ['bile', 'An alkaline liquid made by the liver, stored in the gall bladder and released into the duodenum; it emulsifies fats but is not an enzyme.', ''],
        ['emulsification', 'The physical breakdown of large fat droplets into many small droplets by bile, increasing surface area for lipase.', 'emulsify;emulsifies;emulsified'],
        ['gall bladder', 'The organ that stores bile before releasing it into the duodenum.', 'gallbladder'],
        ['lipase', 'The enzyme that chemically digests lipids into fatty acids and glycerol.', '']
      ],
      facts: [
        ['Which organ makes bile?', 'liver', 'Bile is produced by the liver and stored in the gall bladder.', 'It is the large organ in the upper abdomen.'],
        ['Which organ stores bile?', 'gall bladder;gallbladder', 'Bile is stored in the gall bladder before being released into the duodenum.', 'It is a small sac under the liver.'],
        ['How does bile help with fat digestion?', 'emulsifies fat;breaks fat into small droplets;increases surface area for lipase', 'Bile emulsifies fat into small droplets, increasing surface area so lipase digests it faster.', 'Think about surface area.'],
        ['Why is bile not an enzyme?', 'it does not chemically digest fat;it is not a catalyst;it is not made of protein;it has no active site', 'Bile is not made of protein, is not a catalyst, has no active site and only emulsifies fat physically.', 'What does it do to fat: physical or chemical?']
      ],
      calcs: [
        ['A fat droplet has a surface area of 4 mm2. After emulsification it is broken into 25 small droplets with a total surface area of 100 mm2. Calculate the percentage increase in surface area.', 2400, '%', 0.5, '2400', 'Increase = 100 - 4 = 96 mm2. Percentage increase = 96 / 4 x 100 = 2400%.', 'Divide the increase by the original surface area.'],
        ['Bile is stored in a gall bladder of volume 40 cm3 and released at 5 cm3 per minute. How many minutes does it take to empty a full gall bladder?', 8, 'minutes', 0.05, '8', 'Time = volume / rate = 40 / 5 = 8 minutes.', 'Divide volume by rate.']
      ],
      choice: ['Which statement best describes bile?', ['It emulsifies fat and neutralises stomach acid, but it is not an enzyme', 'It is an enzyme that digests fat into fatty acids and glycerol', 'It is an enzyme produced by the gall bladder that digests protein', 'It makes fat molecules smaller by chemically breaking their bonds'], 0, 'Bile emulsifies fat into small droplets and neutralises stomach acid, but it is not an enzyme and does not chemically digest fat; lipase does that.', 'Look for emulsifies and not an enzyme.'],
      written: ['Explain the role of bile in digestion. Include why bile is not an enzyme. (5 marks)', [
        ['bile is produced by the liver', ['liver']],
        ['stored in the gall bladder and released into the duodenum', ['gall bladder', 'gallbladder', 'duodenum']],
        ['bile is alkaline and neutralises stomach acid', ['alkaline', 'neutralises', 'stomach acid', 'pH']],
        ['bile salts emulsify large fat droplets into small droplets', ['emulsifies', 'emulsify', 'small droplets']],
        ['this increases surface area for lipase to digest fat', ['surface area', 'lipase']],
        ['bile is not an enzyme because it does not chemically digest fat and is not a protein catalyst', ['not an enzyme', 'does not chemically', 'physical', 'not a catalyst', 'no active site']]
      ], 4, 'Bile is made by the liver and stored in the gall bladder, then released into the duodenum. It is alkaline, so it neutralises acidic stomach contents and raises the pH for pancreatic enzymes. Bile salts emulsify large fat droplets into many small droplets, increasing the surface area for lipase to digest fat into fatty acids and glycerol. Bile is not an enzyme because it does not chemically digest fat; it is not a protein catalyst, has no active site and is only a physical emulsifying agent.', 'Include where bile comes from, its two jobs, and the not-an-enzyme point.', 'Bile: alkaline, emulsifier, no active site.'],
      recap: 'Bile from the liver and gall bladder neutralises stomach acid and emulsifies fat to increase surface area for lipase, but it is not an enzyme.'
    },
    {
      id: 'villi-absorption', sec: 'nutrition', sp: ['2.32'], diff: 'core',
      title: 'Villi and absorption in the ileum',
      summary: 'Describe how villi and microvilli are adapted for efficient absorption of digested food into blood and lymph.',
      teach: 'The ileum is the main site of absorption. Its lining is folded, and the folds are covered with tiny finger-like projections called villi. Villi give a very large surface area to volume ratio for absorption. Each villus has a thin wall, only one cell thick, so dissolved food molecules have a short diffusion distance. Villi contain a dense network of blood capillaries that carry away absorbed glucose and amino acids, keeping the concentration gradient steep. They also contain a central lacteal, a vessel of the lymphatic system that absorbs fatty acids and glycerol as fatty droplets. The epithelial cells have microvilli on their surface, increasing surface area further, and many mitochondria to supply energy for active transport, for example of glucose and amino acids. Digested food can be absorbed by diffusion, facilitated diffusion and active transport.',
      examples: [
        'A villus is like a finger projecting into the gut lumen. Step 1 the epithelium is one cell thick, so glucose diffuses a short distance into the capillary. Step 2 the capillary has a thin wall and carries glucose away, maintaining a steep concentration gradient. Step 3 the villus has many mitochondria to power active transport of remaining glucose.',
        'Fatty acids and glycerol are absorbed differently from glucose. Step 1 they pass into the epithelial cells and are reassembled into fats. Step 2 these fats enter the central lacteal inside the villus. Step 3 they travel in the lymphatic system and later enter the bloodstream, bypassing the liver at first.',
        'A patient has a condition that destroys villi. Step 1 the surface area for absorption is greatly reduced. Step 2 digestion may be normal, but nutrients cannot be absorbed efficiently. Step 3 the patient loses mass and may have diarrhoea and nutrient deficiencies.'
      ],
      terms: [
        ['villus', 'A finger-like projection of the ileum lining that increases surface area for absorption.', 'villi'],
        ['microvillus', 'A tiny fold of the cell membrane on a villus that further increases surface area.', 'microvilli'],
        ['lacteal', 'A central lymphatic vessel in a villus that absorbs fatty acids and glycerol.', 'lacteals'],
        ['active transport', 'Movement of substances against a concentration gradient using energy from respiration, as in glucose uptake in the ileum.', '']
      ],
      facts: [
        ['What is the main function of a villus?', 'absorption;increase surface area for absorption', 'Villi vastly increase the surface area for absorption of digested food.', 'Think surface area and absorption.'],
        ['Which vessel in the villus absorbs fatty acids and glycerol?', 'lacteal;lymphatic vessel', 'Fatty acids and glycerol are absorbed into the central lacteal.', 'It carries lymph, not blood.'],
        ['How thick is the wall of a villus and why is this useful?', 'one cell thick;thin for short diffusion distance;one cell thick for short diffusion path', 'The wall is one cell thick, giving a short diffusion distance for faster absorption.', 'Think about diffusion distance.'],
        ['Which organ contains villi?', 'ileum;small intestine', 'Villi are found in the ileum of the small intestine.', 'It is the second part of the small intestine.']
      ],
      calcs: [
        ['A villus has a surface area of 0.02 mm2. Calculate the total surface area of 500 villi in mm2.', 10, 'mm2', 0.05, '10', 'Total = 0.02 x 500 = 10 mm2.', 'Multiply the surface area per villus by the number of villi.'],
        ['A gut lining has a surface area of 30 m2 and an inner volume of 0.3 m3. Calculate its surface area to volume ratio in m2 per m3.', 100, 'm2/m3', 0.5, '100', 'Ratio = surface area / volume = 30 / 0.3 = 100 m2 per m3.', 'Divide surface area by volume.']
      ],
      choice: ['Which feature of a villus most directly speeds up absorption of glucose by diffusion?', ['A one-cell-thick wall', 'A thick layer of muscle', 'A large central vein', 'Presence of bile'], 0, 'A one-cell-thick wall gives a short diffusion distance, so glucose diffuses faster into the capillary.', 'Diffusion needs a short path.'],
      written: ['Explain how the structure of villi adapts the ileum for absorption. (5 marks)', [
        ['villi are finger-like projections that give a large surface area', ['villi', 'surface area']],
        ['microvilli on epithelial cells increase surface area further', ['microvilli', 'microvillus']],
        ['thin one-cell-thick wall gives short diffusion distance', ['thin', 'one cell', 'diffusion distance']],
        ['dense capillary network carries glucose and amino acids away', ['capillary', 'capillaries', 'blood']],
        ['lacteal absorbs fatty acids and glycerol', ['lacteal', 'fatty acids', 'glycerol']],
        ['mitochondria supply energy for active transport', ['mitochondria', 'active transport', 'energy']]
      ], 4, 'Villi are finger-like projections that give the ileum a very large surface area for absorption, and microvilli on the epithelial cells increase it further. Their wall is one cell thick, giving a short diffusion distance. A dense network of capillaries carries away glucose and amino acids, maintaining a concentration gradient, and a central lacteal absorbs fatty acids and glycerol. Many mitochondria supply energy for active transport.', 'Name the structures and link each to faster absorption.', 'Surface area, thin wall, capillaries, lacteal, mitochondria.'],
      recap: 'Villi increase surface area and have thin walls, capillaries, lacteals and mitochondria for fast absorption by diffusion and active transport.'
    },
    {
      id: 'energy-in-food-practical', sec: 'nutrition', sp: ['2.33B'], diff: 'stretch', practical: true,
      title: 'Core practical: energy content of food (Triple Award only)',
      summary: 'Describe the burning food core practical to measure energy released, using the temperature rise of water, and evaluate its accuracy.',
      teach: 'Core practical (Triple Award only, B): investigate the energy content of different foods by burning them and heating water. Method: measure 20 cm3 of water into a boiling tube and record its starting temperature with a thermometer. Weigh a known mass of food, for example 1 g of crisps, nuts or bread, on a balance. Impale the food on a mounted needle and hold it in the flame of a Bunsen burner until it catches fire. Hold the burning food under the boiling tube, close to the base, until it stops burning. Stir the water and record the highest temperature reached. Calculate the energy gained by the water using energy = mass of water x 4.2 J/g/C x temperature rise. Then calculate energy per gram of food = energy gained by water / mass of food burned. Independent variable: type of food. Dependent variable: temperature rise of water, used to calculate energy released. Control variables: volume of water, mass of food, distance from boiling tube and starting temperature. Repeat each food and calculate a mean. Safety: wear goggles, tie hair back, keep flammable materials away and handle hot equipment with tongs. Results: foods high in lipid, such as nuts, give a larger temperature rise and a higher energy value per gram than carbohydrate foods. Evaluation: the value is an underestimate because much heat is lost to the air and apparatus, and some food may burn incompletely; using a draught shield improves accuracy. Likely exam questions ask for the equation, why the value is lower than the true value, how to control variables, and why repeat readings are taken.',
      examples: [
        '20 cm3 of water rises from 20 C to 45 C when 1.0 g of peanut burns. Step 1 temperature rise = 45 - 20 = 25 C. Step 2 energy gained by water = 20 x 4.2 x 25 = 2100 J. Step 3 energy per gram of peanut = 2100 J / 1.0 g = 2100 J/g.',
        'A student finds 1 g of bread raises 20 cm3 of water by 8 C, while 1 g of peanut raises it by 25 C. Step 1 use the same water volume and mass of food, so the comparison is fair. Step 2 peanut gives the bigger temperature rise. Step 3 peanut contains more lipid, which releases more energy per gram than bread, which is mainly carbohydrate.',
        'Why is the calculated energy lower than the value on the food packet? Step 1 some heat escapes from the flame and boiling tube to the air. Step 2 the boiling tube absorbs some heat. Step 3 some food may not burn completely. Step 4 all these losses mean less heat reaches the water, so the calculated value underestimates energy content.'
      ],
      terms: [
        ['energy content', 'The amount of energy released per gram of food when it is burned, usually measured in J/g or kJ/g.', ''],
        ['independent variable', 'The variable changed by the experimenter, here the type of food burned.', 'independent variables'],
        ['control variable', 'A variable kept constant for a fair test, such as the volume of water or mass of food.', 'controlled variable;control variables'],
        ['draught shield', 'A screen placed around the burning food to reduce heat loss to the air and improve accuracy.', 'draft shield']
      ],
      facts: [
        ['Which equation calculates the energy gained by water?', 'energy = mass x 4.2 x temperature rise;mass x 4.2 x temperature rise;mass x specific heat capacity x temperature rise', 'Energy gained by water = mass of water in g x 4.2 J/g/C x temperature rise in C.', 'Use mass, 4.2 and temperature change.'],
        ['Why is the result an underestimate of the food s energy content?', 'heat is lost to the air;heat is lost to surroundings and apparatus;incomplete burning;heat loss', 'Heat is lost to the surroundings, apparatus and through incomplete burning, so less energy reaches the water.', 'Where does the missing heat go?'],
        ['What is the independent variable in the burning food practical?', 'type of food;food type;the food', 'The type of food is changed to compare energy content.', 'What does the student swap between runs?'],
        ['Why repeat each food and calculate a mean?', 'to reduce random error;to improve reliability;to spot anomalies', 'Repeating reduces the effect of random errors and gives a more reliable mean.', 'Think reliability and anomalies.']
      ],
      calcs: [
        ['A burning food raises the temperature of 20 cm3 of water from 20 C to 50 C. Calculate the energy gained by the water. Use 4.2 J/g/C.', 2520, 'J', 0.5, '2520', 'Temperature rise = 50 - 20 = 30 C. Energy = 20 x 4.2 x 30 = 2520 J.', 'First find the temperature rise, then multiply by 20 and 4.2.'],
        ['Burning 0.5 g of food raises 20 cm3 of water by 15 C. Calculate the energy released per gram of food. Use 4.2 J/g/C.', 2520, 'J/g', 0.5, '2520', 'Energy to water = 20 x 4.2 x 15 = 1260 J. Energy per gram = 1260 / 0.5 = 2520 J/g.', 'Work out the energy gained by the water, then divide by the mass of food.']
      ],
      choice: ['A student burns 1 g of each food and heats 20 cm3 of water. Which food giving the largest temperature rise has the highest energy content per gram?', ['The food that gives the largest temperature rise', 'The food that burns most quickly', 'The food with the smallest mass of ash', 'The food that gives the smallest temperature rise'], 0, 'With the same mass of water and food, a larger temperature rise means more energy was transferred to the water, so the food has a higher energy content per gram.', 'More temperature rise means more energy per gram.'],
      written: ['Describe the core practical to compare the energy content of two foods, including method, variables and why the result is an underestimate. (6 marks)', [
        ['measure a fixed volume of water and record starting temperature', ['volume of water', 'starting temperature', 'measure']],
        ['weigh a known mass of food', ['weigh', 'mass of food']],
        ['burn the food under the boiling tube until it stops burning', ['burn', 'boiling tube', 'under']],
        ['record the highest water temperature and repeat for each food', ['highest temperature', 'temperature rise', 'repeat']],
        ['calculate energy using mass x 4.2 x temperature rise per gram of food', ['4.2', 'energy', 'per gram', 'temperature rise']],
        ['control water volume, food mass and distance from tube', ['control', 'same volume', 'same mass', 'distance']],
        ['underestimate because heat is lost to air or apparatus and incomplete burning', ['heat loss', 'lost to air', 'lost to surroundings', 'incomplete burning', 'underestimate']]
      ], 5, 'Measure a fixed volume of water into a boiling tube and record its starting temperature. Weigh a known mass of food, burn it under the tube until it stops burning, then record the highest water temperature. Repeat for the other food. Calculate energy gained by the water using mass of water x 4.2 x temperature rise, then divide by the mass of food to get energy per gram. Keep the volume of water, mass of food and distance from the tube constant. The result is an underestimate because heat is lost to the air and apparatus and some food burns incompletely.', 'Method: water, food mass, burn, temperature rise, calculation, controls and heat loss.', 'Use energy = mass x 4.2 x temperature rise.'],
      recap: 'Burning food heats a known volume of water; energy per gram = water mass x 4.2 x temperature rise / food mass, but heat loss makes it an underestimate.'
    }
  ];
});
