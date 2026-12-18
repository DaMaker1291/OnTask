/* Edexcel IGCSE Biology 4BI1 course, data file 9: Section 5 Use of biological resources. */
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
      id: 'glasshouses', sec: 'resources', sp: ['5.1'], diff: 'stretch', rich: true,
      title: 'Glasshouses and polythene tunnels',
      summary: 'Explain how glasshouses and polythene tunnels increase crop yields by controlling temperature, carbon dioxide and pests.',
      teach: 'A glasshouse has transparent glass walls and roof; a polythene tunnel is a cheaper structure covered with clear polythene. Both let light energy reach the plants for photosynthesis and trap heat, raising the air temperature. They protect crops from wind, rain, frost, pests and some diseases, and they keep carbon dioxide released by the plants inside. Growers can add carbon dioxide enrichment, heaters, artificial lighting, irrigation and pest control. These controlled conditions keep plants near their optimum temperature and carbon dioxide concentration, so the rate of photosynthesis stays high and crops grow faster. Protected cultivation also extends the growing season: tomatoes and cucumbers can be grown in cool countries for more months of the year. The main disadvantages are the cost of building the structure, fuel for heating, electricity for lighting and the need to ventilate the glasshouse so plants do not overheat. Growers must balance the extra income from a higher yield against these costs.',
      examples: [
        'A field of outdoor tomatoes yields 8 kg per square metre. The same crop in a heated glasshouse yields 12 kg per square metre. Step 1 find the increase: 12 - 8 = 4 kg per square metre. Step 2 divide by the original yield and multiply by 100: 4 / 8 x 100 = 50% increase. Step 3 the higher yield must pay for the glasshouse and heating costs.',
        'A lettuce grower covers a field with a polythene tunnel in early spring. Step 1 the clear polythene lets light through for photosynthesis. Step 2 it traps warm air and protects the seedlings from frost and wind. Step 3 the lettuce grows earlier and can be sold at a higher price before outdoor lettuce is ready.',
        'A glasshouse is 50 m long and 20 m wide, and produces 12 kg of tomatoes per square metre. Step 1 area = 50 x 20 = 1000 m2. Step 2 total yield = 1000 x 12 = 12000 kg. Step 3 if tomatoes sell for 2 pounds per kg, total income is 12000 x 2 = 24000 pounds before costs.'
      ],
      terms: [
        ['glasshouse', 'A glass building that lets light in and traps heat to provide controlled conditions for growing crops.', 'greenhouse'],
        ['polythene tunnel', 'A cheaper growing structure covered with clear polythene that gives crops warmth and protection.', 'polytunnel;polythene tunnel'],
        ['carbon dioxide enrichment', 'Adding extra carbon dioxide to the air inside a glasshouse so the rate of photosynthesis increases.', 'CO2 enrichment;enriching carbon dioxide'],
        ['growing season', 'The part of the year when crops have enough light and warmth to grow well.', 'growing period']
      ],
      facts: [
        ['Why are glasshouse walls and roofs made of transparent glass?', 'to let light in for photosynthesis;let light in;light for photosynthesis', 'Transparent glass allows light energy to reach the leaves for photosynthesis.', 'Think about what plants need from sunlight.'],
        ['Why must a glasshouse be ventilated on a sunny day?', 'to prevent overheating;to cool the plants;remove excess heat', 'Without ventilation the trapped heat can raise the temperature above the optimum and enzymes may denature.', 'Too much trapped heat is harmful.'],
        ['Why is carbon dioxide added to a glasshouse?', 'to increase the rate of photosynthesis;for photosynthesis;increases photosynthesis', 'Carbon dioxide is a reactant in photosynthesis, so extra carbon dioxide can increase the rate of photosynthesis.', 'Carbon dioxide is a reactant in photosynthesis.'],
        ['Give one main disadvantage of using a glasshouse for crop production.', 'high cost of building and heating;expensive;cost of fuel and electricity', 'Glasshouses and heating are expensive, so the extra yield must pay for the costs.', 'Think about money and energy.']
      ],
      calcs: [
        ['Outdoor tomatoes yield 8 kg per m2 and glasshouse tomatoes yield 12 kg per m2. Calculate the percentage increase in yield.', 50, '%', 0.5, '50', 'Increase = 12 - 8 = 4 kg per m2. Percentage increase = 4 / 8 x 100 = 50%.', 'Find the increase, divide by the original yield, then multiply by 100.'],
        ['A glasshouse is 50 m long and 20 m wide and yields 12 kg of tomatoes per m2. Calculate the total yield in kg.', 12000, 'kg', 1, '12000', 'Area = 50 x 20 = 1000 m2. Total yield = 1000 x 12 = 12000 kg.', 'First find the area, then multiply by the yield per square metre.']
      ],
      choice: ['Which statement best explains why a polythene tunnel can increase crop yield?', ['It traps heat and protects plants while letting light through', 'It blocks all light so weeds cannot grow', 'It removes carbon dioxide from the air', 'It stops plants from transpiring'], 0, 'Clear polythene lets light in for photosynthesis, traps warmth and protects plants from weather and pests.', 'A tunnel must still allow light in for photosynthesis.'],
      written: ['Explain how growing tomatoes in a glasshouse can increase the yield compared with growing them outdoors. (4 marks)', [
        ['transparent walls let light reach the plants for photosynthesis', ['transparent', 'light', 'photosynthesis']],
        ['traps heat so temperature stays nearer the optimum for enzymes', ['traps heat', 'warmer', 'optimum temperature', 'temperature']],
        ['extra carbon dioxide can be added for photosynthesis', ['carbon dioxide', 'CO2']],
        ['protects crops from pests, disease and bad weather', ['pests', 'disease', 'weather', 'frost', 'wind']],
        ['growers can ventilate, water and heat to control conditions', ['ventilate', 'irrigate', 'water', 'heater', 'control']],
        ['extends the growing season so crops grow for longer', ['growing season', 'longer', 'earlier']]
      ], 4, 'Transparent glass lets light reach the plants for photosynthesis, and the structure traps heat so the temperature stays nearer the optimum for plant enzymes. Growers can add extra carbon dioxide to increase the rate of photosynthesis. The glasshouse protects crops from pests, disease, wind and frost, and growers can ventilate it to stop overheating. These controlled conditions extend the growing season, so the crop grows faster and yields more.', 'Give four different ways the glasshouse increases growth, and link each to photosynthesis or enzymes.', 'Use points about light, heat, carbon dioxide and protection.'],
      recap: 'Glasshouses and polythene tunnels let light in, trap heat, allow carbon dioxide enrichment and protect crops, so photosynthesis stays near the optimum and yields rise.'
    },
    {
      id: 'greenhouse-control', sec: 'resources', sp: ['5.2'], diff: 'core',
      title: 'Controlling carbon dioxide, temperature and light',
      summary: 'Explain how carbon dioxide concentration, temperature and light affect plant growth, and how growers control them.',
      teach: 'The rate of photosynthesis can be limited by light intensity, carbon dioxide concentration or temperature. In a glasshouse, the grower tries to keep all three close to the optimum, because the factor in shortest supply slows photosynthesis down. Carbon dioxide is normally only about 0.04% of air; adding more, for example from a burner or a cylinder, increases the rate of photosynthesis until another factor becomes limiting. Temperature affects the enzymes that control photosynthesis: as temperature rises, enzyme activity increases up to an optimum, but above the optimum the enzymes denature and photosynthesis falls. Heaters raise the temperature in winter and ventilation or shading cools the air in summer. Artificial lamps can increase light intensity in winter or extend the day length. Every control costs money, so growers must choose the conditions that give the best profit, not simply the highest possible growth.',
      examples: [
        'A glasshouse has carbon dioxide concentration raised from 400 ppm to 1000 ppm while light and temperature stay constant. Step 1 the increase is 1000 - 400 = 600 ppm. Step 2 percentage increase = 600 / 400 x 100 = 150%. Step 3 the higher carbon dioxide concentration gives more reactant for photosynthesis, so the plants grow faster if light is not limiting.',
        'On a hot sunny afternoon the temperature inside a glasshouse rises from 25 C to 31 C. Step 1 the rise is 31 - 25 = 6 C. Step 2 above the optimum, plant enzymes begin to denature, so the grower opens vents or switches on fans to cool the air back towards the optimum.',
        'A grower compares two winter conditions for lettuce: no extra light gives 4 leaves per plant, while supplementary lighting gives 6 leaves per plant. Step 1 increase = 6 - 4 = 2 leaves. Step 2 percentage increase = 2 / 4 x 100 = 50%. Step 3 the grower checks whether the extra income from 50% more leaves covers the electricity bill.'
      ],
      terms: [
        ['limiting factor', 'A factor such as light, carbon dioxide or temperature that is in shortest supply and therefore limits the rate of photosynthesis.', 'limiting factors'],
        ['optimum temperature', 'The temperature at which an enzyme works fastest, giving the maximum rate of reaction.', 'optimum'],
        ['ventilation', 'The movement of fresh air through a glasshouse to remove excess heat and provide carbon dioxide.', 'ventilating'],
        ['supplementary lighting', 'Extra lamps used to increase light intensity or day length for plants, especially in winter.', 'artificial lighting;supplementary light']
      ],
      facts: [
        ['Why does adding carbon dioxide increase the rate of photosynthesis?', 'carbon dioxide is a reactant;it is a reactant;more carbon dioxide for photosynthesis', 'Carbon dioxide is a reactant in photosynthesis, so more of it allows more glucose to be made.', 'Look at the photosynthesis equation.'],
        ['What happens to plant enzymes above the optimum temperature?', 'they denature;denature;denatured', 'High temperature changes the shape of enzymes and denatures them, so photosynthesis slows or stops.', 'Think about enzyme shape.'],
        ['How does ventilation help plants in a hot glasshouse?', 'removes excess heat and cools the air;cools the air;reduces temperature', 'Ventilation lets trapped heat escape, preventing overheating above the optimum temperature.', 'Hot air is allowed to leave.'],
        ['What is the main cost of using artificial lighting in a glasshouse?', 'electricity;cost of electricity;energy cost', 'Lamps use electricity, which is expensive, so the extra growth must pay for it.', 'It uses mains power.']
      ],
      calcs: [
        ['A glasshouse is enriched from 400 ppm carbon dioxide to 1000 ppm. Calculate the percentage increase in carbon dioxide concentration.', 150, '%', 0.5, '150', 'Increase = 1000 - 400 = 600 ppm. Percentage increase = 600 / 400 x 100 = 150%.', 'Divide the increase by the original 400 ppm.'],
        ['A glasshouse is heated from 18 C to 25 C. Calculate the temperature rise in degrees Celsius.', 7, 'C', 0.05, '7', 'Rise = 25 - 18 = 7 C.', 'Subtract the starting temperature from the final temperature.']
      ],
      choice: ['Why does photosynthesis slow down at very high temperatures?', ['Enzymes controlling the reaction denature', 'There is too much carbon dioxide', 'Chlorophyll changes into glucose', 'Stomata make extra light'], 0, 'Above the optimum temperature, the shape of the enzymes changes and they denature, so the rate of photosynthesis falls.', 'Enzymes are proteins and are damaged by high heat.'],
      written: ['Explain how a grower could use carbon dioxide concentration and temperature to increase the yield of tomatoes in a glasshouse. (4 marks)', [
        ['add carbon dioxide to raise its concentration', ['add carbon dioxide', 'carbon dioxide concentration', 'CO2 enrichment', 'extra carbon dioxide']],
        ['carbon dioxide is a reactant in photosynthesis so more glucose is made', ['reactant', 'photosynthesis', 'glucose']],
        ['heat the glasshouse to keep temperature near the optimum for enzymes', ['optimum', 'heat', 'temperature']],
        ['but do not overheat because enzymes denature above the optimum', ['denature', 'overheat', 'too high']],
        ['ventilate to cool the glasshouse on sunny days', ['ventilate', 'cool', 'open vents']],
        ['the grower must balance fuel cost against extra income', ['cost', 'profit', 'money', 'fuel']]
      ], 4, 'The grower adds carbon dioxide to the air because carbon dioxide is a reactant in photosynthesis, so more glucose can be made. The glasshouse is heated in cool weather to keep the temperature near the optimum for the enzymes controlling photosynthesis. However, it must not overheat, because above the optimum the enzymes denature and photosynthesis slows. Ventilation cools the air on hot days, and the grower checks that the extra income from the higher yield is greater than the cost of heating and carbon dioxide.', 'Link each control to the rate of photosynthesis, and mention the cost or the risk of overheating.', 'Carbon dioxide is a reactant; temperature affects enzymes.'],
      recap: 'Light, carbon dioxide concentration and temperature can limit photosynthesis; growers raise carbon dioxide and keep temperature near the optimum without overheating.'
    },
    {
      id: 'fertiliser', sec: 'resources', sp: ['5.3'], diff: 'core',
      title: 'Fertilisers and mineral ions for crops',
      summary: 'Explain why crops need mineral ions such as nitrate, magnesium, phosphate and potassium, and how fertilisers increase yield.',
      teach: 'Plants need mineral ions from the soil to make important molecules. Nitrate ions are used to make amino acids, which are joined to make proteins for growth. Magnesium ions are needed to make chlorophyll, so a shortage causes yellow leaves and less photosynthesis. Phosphate ions are needed for DNA and cell membranes, and potassium ions help enzymes and the transport of substances. Intensive farming removes crops from the land, so the minerals taken up are not returned to the soil. Fertilisers supply these mineral ions, either as organic manure or as artificial NPK fertilisers containing nitrogen, phosphorus and potassium. With enough mineral ions, crops build more protein, chlorophyll and DNA, so they grow larger and yield more. However, fertilisers cost money, and if too much is applied it can be washed out of the soil by rain (leached) into rivers and lakes, causing eutrophication.',
      examples: [
        'A farmer has a 20-hectare field and applies 150 kg of nitrate fertiliser per hectare. Step 1 total mass = 20 x 150 = 3000 kg. Step 2 if the fertiliser costs 0.50 pounds per kg, total cost = 3000 x 0.50 = 1500 pounds. Step 3 the farmer checks that the extra grain income is greater than 1500 pounds.',
        'A 25 kg bag of fertiliser contains 20% nitrogen by mass. Step 1 mass of nitrogen = 20 / 100 x 25 = 5 kg. Step 2 the rest of the bag is other nutrients and filler. Step 3 nitrogen supplies nitrate for making amino acids and proteins in the crop.',
        'A wheat crop removes 120 kg of nitrogen per hectare. Step 1 the farmer applies 150 kg per hectare, which is enough to replace the loss plus a little extra. Step 2 too much extra fertiliser would not be taken up and could be leached into a nearby stream, feeding algae and causing eutrophication.'
      ],
      terms: [
        ['mineral ions', 'Charged particles from the soil, such as nitrate and magnesium, that plants absorb for growth.', 'mineral ion'],
        ['NPK fertiliser', 'A fertiliser containing nitrogen, phosphorus and potassium compounds to supply essential mineral ions.', 'NPK;artificial fertiliser'],
        ['leaching', 'The washing of soluble mineral ions from the soil into groundwater or rivers by rain.', 'leached'],
        ['eutrophication', 'The enrichment of water with nutrients, leading to excessive algal growth and oxygen depletion.', 'eutrophic']
      ],
      facts: [
        ['Which mineral ion do plants use to make amino acids and proteins?', 'nitrate;nitrates;nitrogen', 'Nitrate ions are combined into amino acids, which form proteins for growth.', 'It is the nitrogen-containing ion.'],
        ['Which mineral ion is needed to make chlorophyll?', 'magnesium;Mg2+', 'Magnesium is part of the chlorophyll molecule, so a shortage causes yellow leaves.', 'It is found in the centre of the chlorophyll molecule.'],
        ['What is the main benefit of applying fertiliser to a crop?', 'increases yield;more growth;supplies mineral ions for growth', 'Fertilisers replace mineral ions removed by crops, so plants make more protein and chlorophyll and grow larger.', 'Think about replacing lost nutrients.'],
        ['What environmental problem can excessive fertiliser cause?', 'eutrophication;pollution of rivers;algal blooms', 'Excess fertiliser is leached into water, causing algal blooms and oxygen depletion, which is eutrophication.', 'It starts with nutrient enrichment of water.']
      ],
      calcs: [
        ['A farmer applies 150 kg of nitrate fertiliser per hectare to a 20-hectare field. Calculate the total mass of fertiliser applied in kg.', 3000, 'kg', 1, '3000', 'Total mass = 20 x 150 = 3000 kg.', 'Multiply the rate per hectare by the number of hectares.'],
        ['A 25 kg bag of fertiliser is 20% nitrogen by mass. Calculate the mass of nitrogen in the bag in kg.', 5, 'kg', 0.05, '5', 'Mass of nitrogen = 20 / 100 x 25 = 5 kg.', 'Change 20% to 0.20 and multiply by 25 kg.']
      ],
      choice: ['A crop has yellow leaves and grows slowly because it cannot make enough chlorophyll. Which mineral ion is most likely deficient?', ['Magnesium', 'Nitrate', 'Phosphate', 'Potassium'], 0, 'Magnesium is needed to make chlorophyll, so magnesium deficiency causes yellow leaves and less photosynthesis.', 'Which ion is part of the chlorophyll molecule?'],
      written: ['Explain why applying fertiliser increases crop yield and describe one environmental problem caused by applying too much fertiliser. (4 marks)', [
        ['fertiliser supplies mineral ions such as nitrate and magnesium', ['mineral ions', 'nitrate', 'magnesium']],
        ['nitrate is used to make amino acids and proteins for growth', ['amino acids', 'proteins', 'nitrate']],
        ['magnesium is needed to make chlorophyll for photosynthesis', ['chlorophyll', 'magnesium', 'photosynthesis']],
        ['more protein and chlorophyll means more growth and higher yield', ['grow', 'growth', 'yield', 'more photosynthesis']],
        ['excess fertiliser is leached into rivers or lakes', ['leached', 'leaching', 'washed into', 'rivers', 'lakes']],
        ['this causes eutrophication: algae grow, then decompose and use up oxygen', ['eutrophication', 'algal bloom', 'algae', 'oxygen']],
        ['fish and other organisms may die from lack of oxygen', ['fish die', 'oxygen', 'organisms die']]
      ], 4, 'Fertiliser supplies mineral ions such as nitrate and magnesium. Nitrate is used to make amino acids and proteins for growth, and magnesium is needed to make chlorophyll for photosynthesis. With more protein and chlorophyll the crop grows faster and yields more. However, excess fertiliser can be leached from the soil into rivers and lakes. This causes eutrophication: algae grow rapidly, then decomposers use up oxygen as they break down the dead algae, so fish may die.', 'Explain the benefit to the plant using named mineral ions, then describe the pathway from leaching to oxygen depletion.', 'Say what each mineral ion makes, and follow the fertiliser into the water.'],
      recap: 'Fertilisers supply nitrate for amino acids and proteins, magnesium for chlorophyll, phosphate for DNA and membranes, and potassium to support enzyme activity and growth.'
    },
    {
      id: 'pest-control', sec: 'resources', sp: ['5.4'], diff: 'core',
      title: 'Pest control: pesticides and biological control',
      summary: 'Compare chemical pesticides with biological control and explain how integrated pest management limits crop damage.',
      teach: 'Pests are organisms that damage crops or reduce yield. Growers can use pesticides, which are chemicals that kill pests: insecticides kill insects, fungicides kill fungi and herbicides kill weeds. Pesticides act quickly and are easy to spray over large areas, but they can kill useful insects such as bees, contaminate water and accumulate in food chains (bioaccumulation). Pests can also evolve resistance, so the pesticide stops working. Biological control uses a living organism to reduce a pest, for example ladybirds that eat aphids, or a virus or bacterium that infects a pest. It is specific to the pest and does not leave chemical residues, but it acts more slowly and the control organism may eat non-target species, escape or become a pest itself. Integrated pest management (IPM) combines several methods: crop rotation, pest-resistant varieties, encouraging natural predators, removing infected plants, and using pesticides only when pest numbers cross a threshold.',
      examples: [
        'A crop field has 500 aphids. The grower releases 8 ladybirds, and each ladybird eats 25 aphids per day. Step 1 aphids eaten = 8 x 25 = 200. Step 2 percentage eaten = 200 / 500 x 100 = 40%. Step 3 300 aphids remain, so the grower monitors the crop and decides whether another control method is needed.',
        'A farmer sprays a pesticide that costs 1200 pounds and saves 800 kg of fruit that sells for 2 pounds per kg. Step 1 value of saved fruit = 800 x 2 = 1600 pounds. Step 2 net benefit = 1600 - 1200 = 400 pounds. Step 3 if the pesticide also kills bees, the farmer should consider biological control or IPM instead.',
        'A pest population is exposed to the same insecticide for many generations. Step 1 a few individuals have a natural mutation that makes them resistant. Step 2 these survive and reproduce, passing on the resistance allele. Step 3 the proportion of resistant pests rises, so the insecticide becomes less effective.'
      ],
      terms: [
        ['pesticide', 'A chemical substance used to kill organisms that damage crops or spread disease.', 'pesticides'],
        ['biological control', 'Using a living organism, such as a predator or pathogen, to reduce the number of a pest.', 'biocontrol'],
        ['bioaccumulation', 'The build-up of a substance such as a pesticide along a food chain to harmful concentrations in top predators.', 'biological magnification'],
        ['integrated pest management', 'A combination of control methods, including biological, cultural and limited chemical methods, to keep pests below a damaging level.', 'IPM;integrated pest control']
      ],
      facts: [
        ['What is biological control?', 'using a living organism to reduce a pest;using a biological agent to control pests;using natural predators or pathogens', 'Biological control uses a living organism such as a predator, parasite or pathogen to reduce pest numbers.', 'It uses a living organism, not a chemical.'],
        ['Give one advantage of biological control over pesticides.', 'specific to the pest;does not leave chemical residues;less pollution;no bioaccumulation', 'Biological control usually targets one pest and does not leave harmful chemical residues.', 'Think about non-target species and residues.'],
        ['Why can a pesticide stop working after many generations?', 'pests develop resistance;resistance;resistant pests survive and reproduce', 'Resistant individuals survive the pesticide and pass resistance alleles to their offspring, so resistance spreads.', 'Natural selection acts on variation.'],
        ['Name one method used in integrated pest management besides pesticides.', 'crop rotation;biological control;resistant varieties;removing infected plants;barriers', 'IPM combines cultural methods, resistant varieties, natural predators and limited pesticide use.', 'Think of farming practices that reduce pests without chemicals.']
      ],
      calcs: [
        ['A field has 500 aphids and 8 ladybirds are released. Each ladybird eats 25 aphids. Calculate the percentage of the aphid population that is eaten.', 40, '%', 0.5, '40', 'Aphids eaten = 8 x 25 = 200. Percentage eaten = 200 / 500 x 100 = 40%.', 'Find how many aphids are eaten first, then divide by 500.'],
        ['Pests destroy 15% of a 4000 kg crop. Calculate the mass of crop lost in kg.', 600, 'kg', 0.5, '600', 'Mass lost = 15 / 100 x 4000 = 600 kg.', 'Change 15% to 0.15 and multiply by 4000 kg.']
      ],
      choice: ['A grower releases a non-native beetle to eat a crop pest. Which is the main risk of this biological control?', ['The beetle may escape and eat non-target species', 'It will leave toxic chemical residues', 'It will cause bioaccumulation of plastic', 'It will increase the pest population immediately'], 0, 'A non-native control organism may escape, become a pest itself or eat useful non-target species.', 'Biological control is a living organism, so it can behave unexpectedly.'],
      written: ['Compare using a pesticide with using biological control to reduce a crop pest. Give one advantage and one disadvantage of each method. (4 marks)', [
        ['pesticide acts quickly and is easy to apply over large areas', ['pesticide', 'quick', 'easy to spray', 'large area']],
        ['pesticide disadvantage: can kill non-target organisms such as bees', ['non-target', 'bees', 'useful insects']],
        ['pesticide disadvantage: can contaminate water or bioaccumulate', ['contaminate', 'bioaccumulate', 'residue', 'resistance']],
        ['biological control is specific and leaves no chemical residue', ['biological control', 'specific', 'no chemical', 'residue']],
        ['biological control disadvantage: acts slowly', ['slow', 'takes time']],
        ['biological control disadvantage: control organism may eat non-target species or become a pest', ['non-target', 'escape', 'become a pest', 'unexpected']],
        ['both need monitoring and may not remove every pest', ['monitor', 'not remove', 'repeat']]
      ], 4, 'A pesticide acts quickly and is easy to apply over a large area, but it may kill non-target organisms such as bees, contaminate water and bioaccumulate along food chains, and pests may evolve resistance. Biological control uses a specific living organism, such as a predator or pathogen, so it leaves no chemical residues and usually targets only the pest. However, biological control acts more slowly, and the control organism may eat non-target species, escape or become a pest itself.', 'Give one clear advantage and one clear disadvantage for each method.', 'Structure your answer: chemical first, then biological.'],
      recap: 'Pesticides are quick and easy but can harm non-target species, pollute water and lead to resistance; biological control is specific but slower and less predictable.'
    },
    {
      id: 'yeast-bread', sec: 'resources', sp: ['5.5'], diff: 'foundation',
      title: 'Yeast and bread making',
      summary: 'Explain how anaerobic respiration in yeast produces carbon dioxide to raise bread dough and ethanol that evaporates during baking.',
      teach: 'Yeast is a single-celled fungus. When yeast respires without oxygen, it carries out anaerobic respiration. Glucose is broken down to ethanol and carbon dioxide, releasing a small amount of energy: glucose -> ethanol + carbon dioxide. In bread making, flour is mixed with water, yeast, sugar and salt to make a dough. The sugar gives the yeast glucose for respiration. Carbon dioxide bubbles are produced and get trapped in the sticky gluten network formed when the dough is kneaded. The trapped gas makes the dough rise. The dough is then baked in a hot oven. The heat kills the yeast, so fermentation stops, the gluten sets to give the bread its structure, and the ethanol evaporates. The carbon dioxide already trapped in the dough expands, helping the bread become light and spongy. Warmth speeds up the yeast enzymes, but water that is too hot can denature them and kill the yeast.',
      examples: [
        'A dough has a volume of 400 cm3 before rising and 800 cm3 after rising. Step 1 increase = 800 - 400 = 400 cm3. Step 2 percentage increase = 400 / 400 x 100 = 100%. Step 3 the rise is caused by carbon dioxide from anaerobic respiration trapped in the gluten.',
        'A bread recipe uses 500 g of flour per loaf. A baker makes 3 identical loaves. Step 1 total flour = 3 x 500 = 1500 g. Step 2 the same proportion of yeast, water and salt is used for each loaf. Step 3 each loaf rises because yeast produces carbon dioxide while the dough is warm.',
        'A baker mixes yeast with very hot water at 80 C instead of warm water at 30 C. Step 1 the high temperature denatures the yeast enzymes. Step 2 anaerobic respiration stops, so no carbon dioxide is made. Step 3 the dough does not rise and the bread is dense.'
      ],
      terms: [
        ['yeast', 'A single-celled fungus that respires anaerobically to produce ethanol and carbon dioxide.', ''],
        ['fermentation', 'The anaerobic breakdown of sugar by microorganisms such as yeast, producing ethanol and carbon dioxide.', 'fermenting'],
        ['anaerobic respiration', 'The release of energy from glucose without oxygen, producing less energy than aerobic respiration.', 'anaerobic'],
        ['gluten', 'An elastic protein network in wheat dough that traps carbon dioxide bubbles so the dough rises.', 'gluten network']
      ],
      facts: [
        ['Which gas produced by yeast makes bread dough rise?', 'carbon dioxide;CO2', 'Carbon dioxide bubbles are trapped in the dough and make it rise.', 'It is the gas produced in both aerobic and anaerobic respiration.'],
        ['Which alcohol is produced by anaerobic respiration in yeast?', 'ethanol;alcohol', 'Yeast converts glucose to ethanol and carbon dioxide during anaerobic respiration.', 'It evaporates during baking.'],
        ['Why does the dough rise?', 'carbon dioxide bubbles are trapped in the gluten;gas bubbles trapped in gluten;carbon dioxide trapped', 'Carbon dioxide produced by yeast is trapped in the stretchy gluten network, so the dough expands.', 'Think about bubbles and gluten.'],
        ['Why is the dough baked in a hot oven?', 'to kill the yeast and set the gluten;to evaporate ethanol and kill yeast;to stop fermentation', 'Baking kills the yeast, evaporates the ethanol and sets the gluten, so the bread keeps its risen shape.', 'Three things happen in the oven: yeast dies, ethanol leaves, gluten sets.']
      ],
      calcs: [
        ['A dough rises from 400 cm3 to 800 cm3. Calculate the percentage increase in volume.', 100, '%', 0.5, '100', 'Increase = 800 - 400 = 400 cm3. Percentage increase = 400 / 400 x 100 = 100%.', 'Divide the increase by the original volume.'],
        ['A recipe uses 500 g of flour per loaf. Calculate the total flour needed for 3 loaves in grams.', 1500, 'g', 0.5, '1500', 'Total flour = 3 x 500 = 1500 g.', 'Multiply the flour per loaf by the number of loaves.']
      ],
      choice: ['Why does bread dough rise when yeast is added?', ['Carbon dioxide from anaerobic respiration is trapped in the gluten', 'Ethanol turns into glucose and fills the dough', 'Yeast cells absorb water and swell up', 'Oxygen from the air makes the dough expand'], 0, 'Yeast respires anaerobically, producing carbon dioxide that is trapped in the stretchy gluten network.', 'Identify the gas and the trapping material.'],
      written: ['Explain how yeast makes bread rise and why the bread is baked in a hot oven. (4 marks)', [
        ['yeast respires anaerobically', ['anaerobic respiration', 'anaerobically', 'fermentation']],
        ['glucose is converted to ethanol and carbon dioxide', ['glucose', 'ethanol', 'carbon dioxide']],
        ['carbon dioxide bubbles are trapped in the gluten network', ['carbon dioxide', 'trapped', 'gluten']],
        ['the trapped gas makes the dough rise', ['rise', 'expands', 'light']],
        ['baking kills the yeast and stops fermentation', ['kills the yeast', 'stops fermentation', 'yeast dies']],
        ['baking evaporates the ethanol', ['evaporates', 'ethanol']],
        ['baking sets the gluten so the bread keeps its shape', ['sets the gluten', 'sets', 'structure']]
      ], 4, 'Yeast respires anaerobically, converting glucose to ethanol and carbon dioxide. The carbon dioxide bubbles are trapped in the gluten network, so the dough rises. Baking in a hot oven kills the yeast and stops fermentation, evaporates the ethanol, and sets the gluten so the bread keeps its light, risen shape.', 'Include the respiration equation, the trapped gas and two jobs of the hot oven.', 'Gas raises the dough; heat stops the yeast and sets the structure.'],
      recap: 'Yeast respires anaerobically to make ethanol and carbon dioxide; trapped carbon dioxide raises the dough, and baking kills the yeast, evaporates ethanol and sets the gluten.'
    },
    {
      id: 'yeast-practical', sec: 'resources', sp: ['5.6'], diff: 'core', practical: true,
      title: 'Core practical: anaerobic respiration in yeast',
      summary: 'Carry out the core practical on yeast fermentation, with method, variables, results and exam-style questions.',
      teach: 'Core practical 5.6 investigates anaerobic respiration in yeast. Method: dissolve a known mass of glucose in warm water in a conical flask, add a known mass of yeast and stir. Carefully pour a thin layer of oil over the surface to exclude oxygen from the air. Fit a bung with a delivery tube leading into a test tube of limewater, or collect the gas with a gas syringe. Keep the flask at a chosen temperature using a water bath. The yeast ferments glucose to ethanol and carbon dioxide: glucose -> ethanol + carbon dioxide. The limewater turns milky (cloudy), showing carbon dioxide is produced; a gas syringe records the volume of gas. To investigate rate, change the independent variable, such as temperature, glucose concentration or yeast mass. Measure the dependent variable, such as gas volume produced in a set time, bubble rate or mass loss. Control variables include yeast mass, glucose volume and concentration, time, and excluding oxygen with the oil layer. A control with boiled and cooled yeast should produce no gas because the enzymes are denatured. Results: gas production is slow at low temperature, fastest near the optimum, and falls at high temperature as enzymes denature. Likely exam questions ask why the oil layer is used, why the dead yeast control is needed, how to calculate rate, and why the limewater goes cloudy.',
      examples: [
        'A yeast mixture produces 4.8 cm3 of gas per minute. Step 1 in 5 minutes the volume is 4.8 x 5 = 24 cm3. Step 2 limewater turns cloudy because the gas is carbon dioxide. Step 3 the oil layer stops oxygen entering, so the yeast continues anaerobic respiration.',
        'A live yeast set-up collects 38 cm3 of gas in 10 minutes, while a boiled yeast control collects 6 cm3. Step 1 subtract the control to find gas from yeast respiration: 38 - 6 = 32 cm3. Step 2 the control accounts for gas expanding as the flask warms. Step 3 rate from yeast = 32 / 10 = 3.2 cm3 per minute.',
        'A student tests yeast at 20 C, 35 C and 55 C for 10 minutes. Step 1 gas volume is low at 20 C because the enzymes work slowly. Step 2 the volume is highest at 35 C near the optimum. Step 3 at 55 C the enzymes denature, so little or no gas is produced.'
      ],
      terms: [
        ['anaerobic respiration', 'The release of energy from glucose without oxygen; in yeast it makes ethanol and carbon dioxide.', 'fermentation'],
        ['limewater', 'A clear solution of calcium hydroxide that turns milky or cloudy in the presence of carbon dioxide.', 'lime water'],
        ['independent variable', 'The variable that is changed on purpose in an experiment, for example the temperature of the yeast.', ''],
        ['control variable', 'A variable that is kept the same to make an experiment fair, for example the mass of yeast.', 'controlled variable']
      ],
      facts: [
        ['Why is a layer of oil placed on top of the yeast and glucose mixture?', 'to exclude oxygen;to stop oxygen entering;to keep it anaerobic', 'The oil layer stops oxygen dissolving in the mixture, so the yeast respires anaerobically.', 'Think about which gas the mixture should lack.'],
        ['What happens to limewater when carbon dioxide is bubbled through it?', 'it turns milky;goes cloudy;turns cloudy', 'Carbon dioxide reacts with limewater to form a white precipitate that makes it look milky or cloudy.', 'It becomes cloudy white.'],
        ['Why is boiled and cooled yeast used in a control?', 'enzymes are denatured so no respiration occurs;to show gas comes from living yeast;dead yeast produces no gas', 'Boiling denatures the yeast enzymes, so a control with boiled yeast shows that gas production needs living yeast.', 'The enzymes no longer work.'],
        ['Name the independent variable when investigating temperature and yeast respiration.', 'temperature', 'Temperature is the variable the student changes between experiments.', 'It is the variable being tested.']
      ],
      calcs: [
        ['Yeast produces gas at 4.8 cm3 per minute. Calculate the volume of gas produced in 5 minutes in cm3.', 24, 'cm3', 0.05, '24', 'Volume = rate x time = 4.8 x 5 = 24 cm3.', 'Multiply the rate by the time in minutes.'],
        ['A live yeast tube collects 38 cm3 of gas and a boiled yeast control collects 6 cm3. Calculate the volume of gas due to yeast respiration in cm3.', 32, 'cm3', 0.05, '32', 'Gas from yeast = 38 - 6 = 32 cm3.', 'Subtract the control value from the live yeast value.']
      ],
      choice: ['A student sets up yeast and glucose under a layer of oil with a delivery tube into limewater. Why does the limewater turn cloudy?', ['Carbon dioxide from anaerobic respiration reacts with limewater', 'Oxygen from the oil dissolves and turns it cloudy', 'Ethanol evaporates and bubbles through the limewater', 'The yeast cells make the limewater cloudy directly'], 0, 'Yeast produces carbon dioxide during anaerobic respiration, and carbon dioxide turns limewater milky or cloudy.', 'Which gas reacts with limewater?'],
      written: ['Describe how you would investigate the effect of temperature on anaerobic respiration in yeast, and explain how you would know carbon dioxide is produced. (5 marks)', [
        ['mix known mass of yeast with glucose solution in a flask', ['yeast', 'glucose solution', 'flask']],
        ['add a layer of oil to exclude oxygen', ['oil', 'exclude oxygen', 'anaerobic']],
        ['connect delivery tube to limewater or gas syringe', ['delivery tube', 'limewater', 'gas syringe']],
        ['place flask in water baths at different temperatures', ['water bath', 'different temperatures', 'temperatures']],
        ['measure gas volume collected in a set time as the dependent variable', ['gas volume', 'set time', 'measure']],
        ['keep yeast mass, glucose concentration and time constant', ['keep', 'same', 'constant']],
        ['limewater turns milky or cloudy to show carbon dioxide', ['limewater', 'milky', 'cloudy', 'carbon dioxide']],
        ['use boiled yeast as a control with no gas production', ['boiled yeast', 'control', 'dead yeast']]
      ], 5, 'Mix a known mass of yeast with glucose solution in a flask and add a layer of oil to exclude oxygen. Connect a delivery tube to limewater or a gas syringe. Place the flask in water baths at different temperatures and measure the volume of gas collected in a set time. Keep the mass of yeast, glucose concentration and time the same. The limewater turns milky or cloudy, showing that carbon dioxide is produced. A control with boiled yeast produces no gas because its enzymes are denatured.', 'Include the apparatus, oil layer, variable changed and measured, control, and the limewater result.', 'Method first, variables second, result last.'],
      recap: 'Yeast respires anaerobically to produce ethanol and carbon dioxide; the oil layer excludes oxygen, limewater turns milky for carbon dioxide, and boiled yeast gives a zero-gas control.'
    },
    {
      id: 'yoghurt-lactobacillus', sec: 'resources', sp: ['5.7'], diff: 'foundation',
      title: 'Making yoghurt with Lactobacillus',
      summary: 'Describe how the bacterium Lactobacillus ferments lactose in milk to lactic acid, thickening the yoghurt.',
      teach: 'Yoghurt is made from milk using the bacterium Lactobacillus. First, the milk is pasteurised by heating it to about 90 C for 15 minutes, then cooling it. Pasteurisation kills unwanted microorganisms that could spoil the yoghurt or make it unsafe. The milk is then inoculated with a starter culture of Lactobacillus under sterile conditions. The mixture is incubated at about 40 to 45 C, which is near the optimum temperature for the bacterial enzymes. Lactobacillus respires anaerobically and converts lactose, the sugar in milk, into lactic acid: lactose -> lactic acid. As lactic acid builds up, the pH of the milk falls. The acid causes the milk proteins to denature and clump together, so the milk thickens and sets into yoghurt. The yoghurt is then cooled to slow down the bacteria and stop the process. Equipment must be sterile so that other bacteria or fungi do not contaminate the product and change its taste or make it unsafe.',
      examples: [
        'A factory ferments 2.5 dm3 of milk. Each pot holds 0.5 dm3. Step 1 number of pots = 2.5 / 0.5 = 5 pots. Step 2 each pot contains the same yoghurt made by Lactobacillus fermentation. Step 3 sterile equipment keeps out contaminating microbes.',
        'Milk starts at pH 6.6. After fermentation the yoghurt has pH 4.2. Step 1 the pH change is 6.6 - 4.2 = 2.4 pH units. Step 2 the lower pH shows that lactic acid has been produced. Step 3 the acid also denatures the milk proteins so the yoghurt thickens.',
        'A student forgets to pasteurise the milk before adding Lactobacillus. Step 1 unwanted bacteria already in the milk are still alive. Step 2 they compete with Lactobacillus and may produce gas, off flavours or toxins. Step 3 the yoghurt may fail to set properly or be unsafe to eat.'
      ],
      terms: [
        ['Lactobacillus', 'A bacterium used to ferment lactose in milk into lactic acid during yoghurt production.', 'lactobacillus'],
        ['lactose', 'The sugar naturally present in milk that Lactobacillus converts into lactic acid.', 'milk sugar'],
        ['lactic acid', 'The acid produced when Lactobacillus ferments lactose; it lowers pH and thickens milk proteins.', ''],
        ['pasteurisation', 'Heating milk to kill unwanted microorganisms while keeping the milk usable for fermentation.', 'pasteurised;pasteurization']
      ],
      facts: [
        ['Which microorganism is used to make yoghurt from milk?', 'Lactobacillus;lactobacillus;bacteria', 'Lactobacillus is the bacterium that ferments lactose into lactic acid.', 'It is a rod-shaped bacterium.'],
        ['Which sugar in milk is used by Lactobacillus?', 'lactose;milk sugar', 'Lactobacillus converts lactose into lactic acid.', 'It is the sugar found in milk.'],
        ['Which acid makes yoghurt thicken?', 'lactic acid', 'Lactic acid lowers the pH and causes milk proteins to denature and set.', 'It is produced from lactose.'],
        ['Why is milk pasteurised before making yoghurt?', 'to kill unwanted microorganisms;to kill harmful bacteria;to prevent contamination', 'Pasteurisation kills microorganisms that could spoil the milk or make the yoghurt unsafe.', 'Think about unwanted microbes in raw milk.']
      ],
      calcs: [
        ['A factory ferments 2.5 dm3 of milk into yoghurt. Each pot holds 0.5 dm3. Calculate the number of pots that can be filled.', 5, 'pots', 0.01, '5', 'Number of pots = 2.5 / 0.5 = 5 pots.', 'Divide the total volume by the volume of one pot.'],
        ['Milk at pH 6.6 is fermented to yoghurt at pH 4.2. Calculate the fall in pH in pH units.', 2.4, 'pH units', 0.05, '2.4', 'Fall in pH = 6.6 - 4.2 = 2.4 pH units.', 'Subtract the final pH from the starting pH.']
      ],
      choice: ['Why does milk thicken and set when Lactobacillus is added?', ['Lactic acid lowers the pH and denatures milk proteins', 'Lactobacillus produces carbon dioxide bubbles that trap milk', 'Lactose freezes and forms a solid', 'The bacteria use up all the water in the milk'], 0, 'Lactobacillus produces lactic acid, which lowers pH and causes milk proteins to denature and clump together.', 'Acid changes protein shape.'],
      written: ['Describe how yoghurt is made from milk using Lactobacillus. (4 marks)', [
        ['milk is pasteurised to kill unwanted microorganisms', ['pasteurised', 'pasteurised milk', 'kill unwanted', 'kill harmful']],
        ['cool the milk and inoculate with a starter culture of Lactobacillus', ['Lactobacillus', 'starter culture', 'inoculate']],
        ['incubate at about 40 to 45 C', ['40', '45', 'incubate', 'warm']],
        ['Lactobacillus anaerobically converts lactose to lactic acid', ['lactose', 'lactic acid', 'anaerobic', 'ferment']],
        ['the acid lowers pH', ['pH', 'acidic', 'acid']],
        ['acid denatures milk proteins so the yoghurt thickens and sets', ['denature', 'milk proteins', 'thicken', 'sets']],
        ['cool the yoghurt to slow the bacteria and stop the process', ['cool', 'stop', 'slow']]
      ], 4, 'Milk is first pasteurised to kill unwanted microorganisms, then cooled and inoculated with a starter culture of Lactobacillus. The mixture is incubated at about 40 to 45 C. Lactobacillus respires anaerobically and converts lactose into lactic acid. The acid lowers the pH and denatures the milk proteins, so the yoghurt thickens and sets. Finally the yoghurt is cooled to slow down the bacteria and stop fermentation.', 'Put the stages in order: pasteurise, inoculate, incubate, ferment, thicken, cool.', 'Pasteurise, add Lactobacillus, warm, lactose to lactic acid, thicken, cool.'],
      recap: 'Pasteurised milk is inoculated with Lactobacillus and incubated warm; it ferments lactose to lactic acid, which lowers pH and denatures milk proteins to thicken yoghurt.'
    },
    {
      id: 'industrial-fermenter', sec: 'resources', sp: ['5.8'], diff: 'stretch', rich: true,
      title: 'The industrial fermenter',
      summary: 'Explain how an industrial fermenter provides optimum, sterile conditions for microorganisms to make products such as antibiotics and enzymes.',
      teach: 'An industrial fermenter is a large sterile vessel used to grow microorganisms such as bacteria or fungi so that they produce useful products. Examples include penicillin from the fungus Penicillium, enzymes such as protease and lipase, and human insulin from genetically modified bacteria. The fermenter must be aseptic: it is sterilised with steam and all air, nutrients and equipment entering it are sterile, so unwanted microorganisms cannot grow, compete for nutrients or contaminate the product. The vessel contains a sterile nutrient broth with a carbon source such as glucose, nitrogen for amino acids, minerals and water. For aerobic organisms, sterile air is pumped in and an impeller (stirrer) mixes the culture so oxygen and nutrients reach all the cells and temperature is even. Respiration releases heat, so a water jacket or cooling coil removes excess heat and keeps the temperature at the optimum for the microorganism enzymes. Sensors monitor temperature and pH; acid or alkali is added automatically to keep pH near the optimum, and anti-foaming agents may be added. The stirrer also helps break up foam. A sample tap allows the grower to check the culture, and a drain tap empties the fermenter at the end so the product can be extracted and purified. Continuous fermentation adds fresh nutrients and removes product continuously, while batch fermentation runs one culture at a time.',
      examples: [
        'A batch fermenter holds 2000 dm3 of broth and produces 3 g of antibiotic per dm3. Step 1 total mass = 2000 x 3 = 6000 g. Step 2 convert to kg: 6000 / 1000 = 6 kg. Step 3 the antibiotic is then extracted and purified from the broth.',
        'A 5000 dm3 fermenter is started with 200 dm3 of inoculum containing the microorganism. Step 1 percentage inoculum = 200 / 5000 x 100 = 4%. Step 2 the remaining 4800 dm3 is sterile nutrient broth. Step 3 the culture multiplies using the nutrients and oxygen supplied.',
        'A fungal culture releases heat during respiration and the temperature rises from 25 C to 31 C. Step 1 the rise is 31 - 25 = 6 C. Step 2 if this is above the optimum, the water jacket circulates cold water to remove 6 C of heat and return the culture to 25 C. Step 3 keeping the temperature steady prevents the fungal enzymes from denaturing and gives the maximum yield.'
      ],
      terms: [
        ['fermenter', 'A large sterile vessel in which microorganisms are grown to produce useful products on an industrial scale.', 'fermentor;fermentation vessel'],
        ['aseptic', 'Free from unwanted microorganisms, using sterile equipment, air and nutrients.', 'aseptic conditions;sterile'],
        ['water jacket', 'A layer around a fermenter through which cold water flows to remove heat released by respiration and keep the temperature at the optimum.', 'cooling jacket;cooling coil'],
        ['impeller', 'The rotating stirrer inside a fermenter that mixes nutrients and oxygen and keeps the temperature even.', 'stirrer;stirring paddle']
      ],
      facts: [
        ['Why must a fermenter be kept aseptic?', 'to prevent contamination by unwanted microorganisms;to stop unwanted microbes competing;to keep the product pure', 'Sterile conditions stop unwanted microorganisms growing, competing for nutrients and contaminating the product.', 'Think about competition and contamination.'],
        ['Why does a fermenter have a water jacket?', 'to remove heat from respiration and keep an optimum temperature;to cool the fermenter;to control temperature', 'Respiration releases heat; cold water in the jacket removes it so the temperature stays at the optimum for enzymes.', 'Microbes release heat when they respire.'],
        ['What is the job of the impeller or stirrer?', 'mix nutrients and oxygen and keep temperature even;mixes the culture;stirring', 'The impeller mixes the broth so nutrients and oxygen reach all the microorganisms and the temperature is uniform.', 'It keeps everything moving.'],
        ['Why is sterile air pumped into the fermenter for aerobic microorganisms?', 'to supply oxygen for aerobic respiration;for respiration;so they can respire aerobically', 'Aerobic microorganisms need oxygen to release energy by aerobic respiration and grow.', 'They need oxygen for respiration.']
      ],
      calcs: [
        ['A fermenter holds 2000 dm3 of broth and produces 3 g of antibiotic per dm3. Calculate the total mass of antibiotic produced in kg.', 6, 'kg', 0.05, '6', 'Total mass = 2000 x 3 = 6000 g. Convert to kg: 6000 / 1000 = 6 kg.', 'Multiply concentration by volume, then divide by 1000 to change g to kg.'],
        ['A 5000 dm3 fermenter is started with 200 dm3 of inoculum. Calculate the percentage of the fermenter volume that is inoculum.', 4, '%', 0.1, '4', 'Percentage = 200 / 5000 x 100 = 4%.', 'Divide the inoculum volume by the total volume and multiply by 100.']
      ],
      choice: ['Why is steam passed through a fermenter before it is used?', ['To sterilise it so unwanted microorganisms are killed', 'To warm the nutrients so they dissolve faster', 'To add carbon dioxide for the microorganisms', 'To reduce the pressure inside the vessel'], 0, 'Steam sterilises the vessel and kills unwanted microorganisms, preventing contamination of the culture.', 'The fermenter must be aseptic.'],
      written: ['Explain how an industrial fermenter is designed and controlled to produce a high yield of a product from microorganisms. (5 marks)', [
        ['sterile/aseptic conditions using steam so no unwanted microorganisms grow', ['sterile', 'aseptic', 'steam', 'contamination']],
        ['nutrient broth supplies glucose, nitrogen, minerals and water', ['nutrient', 'glucose', 'nitrogen', 'minerals']],
        ['sterile air is supplied for aerobic respiration', ['air', 'oxygen', 'aerobic']],
        ['impeller/stirrer mixes culture so nutrients and oxygen reach all cells', ['impeller', 'stirrer', 'mixes', 'stirring']],
        ['water jacket/cooling keeps temperature at the optimum for enzymes', ['water jacket', 'cooling', 'optimum temperature', 'temperature']],
        ['pH probe monitors and acid or alkali is added to keep pH near optimum', ['pH', 'acid', 'alkali']],
        ['product is extracted and purified from a sample or drain tap', ['extract', 'purified', 'tap', 'drain']],
        ['batch or continuous operation is chosen for efficient production', ['batch', 'continuous']]
      ], 5, 'The fermenter is sterilised with steam and all nutrients and air are sterile, so unwanted microorganisms do not contaminate the culture. Nutrient broth supplies glucose, nitrogen, minerals and water. Sterile air is pumped in for aerobic respiration, and an impeller mixes the culture so oxygen and nutrients reach every cell and the temperature is even. Respiration releases heat, so a water jacket removes excess heat to keep the temperature at the optimum for the enzymes. Sensors monitor pH and acids or alkalis are added to keep it near the optimum. At the end the broth is drained and the product is extracted and purified.', 'Choose five features, and for each one say how it helps the microorganisms grow or make product.', 'Design features: sterile, nutrients, oxygen, stirring, temperature, pH.'],
      recap: 'A fermenter keeps microorganisms in sterile, well-mixed nutrient broth with oxygen, optimum temperature and optimum pH so they make useful products efficiently.'
    },
    {
      id: 'fish-farming', sec: 'resources', sp: ['5.9B'], diff: 'stretch',
      title: 'Fish farming and aquaculture (Triple Award)',
      summary: 'Explain intensive fish farming, the conditions fish need, and the advantages and environmental problems of aquaculture.',
      teach: 'Fish farming, or aquaculture, is the breeding and rearing of fish in cages, pens or ponds for food. In intensive fish farming, a large number of fish are kept in a small volume of water at high stocking density. The fish are fed protein-rich food, sometimes including antibiotics or vaccines to control disease, and the water is monitored for oxygen, temperature, pH and waste such as ammonia from faeces and uneaten food. Intensive farming gives a high yield of cheap protein in a small area and reduces pressure on wild fish populations. However, high stocking density can stress fish and spread parasites such as sea lice and diseases quickly. Waste and uneaten food sink to the seabed, where decomposers use oxygen, so oxygen levels can fall and the water can become polluted. Fish may escape and interbreed with wild fish, and antibiotics used on farms can lead to antibiotic resistance. Fish farmers reduce these problems by controlling stocking density, monitoring oxygen and temperature, improving feed so less is wasted, removing waste, vaccinating fish, using biological control such as cleaner fish to eat parasites, and leaving cages fallow between crops.',
      examples: [
        'A fish cage has a volume of 5000 m3 and holds 120000 fish. Step 1 stocking density = 120000 / 5000 = 24 fish per m3. Step 2 if disease spreads quickly, the farmer may reduce stocking density by moving fish to another cage. Step 3 lower density also reduces waste and stress.',
        'A fish farm has 200000 fish and a disease kills 15% of them. Step 1 number lost = 15 / 100 x 200000 = 30000 fish. Step 2 number surviving = 200000 - 30000 = 170000 fish. Step 3 vaccination and lower stocking density can reduce losses.',
        'Uneaten fish food and faeces contain nitrogen and phosphorus. Step 1 bacteria decompose the waste and use up dissolved oxygen. Step 2 low oxygen can kill fish and other organisms in the water. Step 3 the farmer reduces feeding and removes waste to protect water quality.'
      ],
      terms: [
        ['aquaculture', 'The farming of fish and other aquatic organisms for food, also called fish farming.', 'fish farming'],
        ['stocking density', 'The number of fish kept in a given volume of water, for example fish per cubic metre.', 'stocking densities'],
        ['water quality', 'The condition of water, including oxygen level, pH, temperature and waste concentration, which affects fish health.', ''],
        ['antibiotic resistance', 'The ability of bacteria to survive antibiotics, which can spread when antibiotics are overused in farming.', '']
      ],
      facts: [
        ['What is meant by intensive fish farming?', 'keeping fish at high density in cages or ponds;high stocking density;large numbers of fish in a small area', 'Intensive fish farming keeps many fish in a small volume of water and controls feeding and water conditions.', 'Think about high stocking density.'],
        ['Give one environmental problem caused by waste from fish farms.', 'oxygen depletion;pollution of water;eutrophication;ammonia', 'Decomposers breaking down fish waste use oxygen, which can lower oxygen levels and pollute the water.', 'Bacteria break down waste and use oxygen.'],
        ['Why can disease spread quickly in an intensive fish farm?', 'fish are kept close together at high density;high stocking density;fish are crowded', 'High stocking density makes it easy for pathogens and parasites to pass from fish to fish.', 'Think about crowding.'],
        ['Give one advantage of fish farming over catching wild fish.', 'provides a reliable supply of cheap protein;reduces overfishing;high yield in a small area', 'Fish farming provides a reliable, high yield of protein and reduces pressure on wild fish stocks.', 'Think about food supply and wild populations.']
      ],
      calcs: [
        ['A fish cage holds 120000 fish in 5000 m3 of water. Calculate the stocking density in fish per m3.', 24, 'fish/m3', 0.1, '24', 'Stocking density = 120000 / 5000 = 24 fish per m3.', 'Divide the number of fish by the volume of water.'],
        ['A fish farm has 200000 fish. A disease kills 15% of them. Calculate the number of fish killed.', 30000, 'fish', 1, '30000', 'Number killed = 15 / 100 x 200000 = 30000 fish.', 'Change 15% to 0.15 and multiply by 200000.']
      ],
      choice: ['Which is the main reason a fish farmer should avoid keeping too many fish in one cage?', ['Waste and disease spread more easily and oxygen can be used up', 'Fish grow larger when crowded', 'The cage becomes heavier than water', 'Fish stop respiring when close together'], 0, 'High stocking density increases waste, oxygen demand and the spread of disease and parasites, so fish health and water quality suffer.', 'Think about crowding, waste and oxygen.'],
      written: ['Discuss the advantages and disadvantages of intensive fish farming. (5 marks)', [
        ['advantage: produces a large yield of cheap protein in a small area', ['yield', 'cheap protein', 'small area', 'high yield']],
        ['advantage: reduces pressure on wild fish populations', ['reduces overfishing', 'wild fish', 'pressure on wild']],
        ['advantage: feeding and water conditions can be controlled', ['control', 'feeding', 'water conditions']],
        ['disadvantage: waste can pollute water and lower oxygen', ['waste', 'pollution', 'oxygen', 'eutrophication']],
        ['disadvantage: disease and parasites spread quickly at high density', ['disease', 'parasites', 'high density', 'spread']],
        ['disadvantage: antibiotics can lead to antibiotic resistance', ['antibiotic', 'resistance']],
        ['disadvantage: escaped fish may interbreed with wild fish or become pests', ['escape', 'interbreed', 'wild fish']],
        ['management: lower stocking density, vaccinate fish, remove waste', ['lower density', 'vaccinate', 'remove waste', 'monitor']]
      ], 5, 'Intensive fish farming produces a large yield of cheap protein in a small area and reduces pressure on wild fish populations, and the farmer can control feeding and water conditions. However, waste and uneaten food can pollute the water and lower oxygen levels as decomposers break it down. High stocking density helps diseases and parasites spread quickly, and antibiotics used on farms can lead to antibiotic resistance. Escaped fish may also interbreed with wild fish. These problems can be reduced by lowering stocking density, vaccinating fish, removing waste and monitoring water quality.', 'Give at least two advantages and two disadvantages, plus a management method.', 'Balance benefits for food supply against pollution, disease and welfare.'],
      recap: 'Intensive fish farming gives high yields of cheap protein but can pollute water, spread disease, lower oxygen and encourage antibiotic resistance unless carefully managed.'
    },
    {
      id: 'selective-breeding-plants', sec: 'resources', sp: ['5.10'], diff: 'core',
      title: 'Selective breeding in plants',
      summary: 'Describe the steps of selective breeding in crops, desired characteristics, and the risks of inbreeding.',
      teach: 'Selective breeding, also called artificial selection, is used to improve crop plants over many generations. The grower chooses parent plants that show the desired characteristics, for example high yield, disease resistance, drought tolerance, fast growth, good flavour or a uniform size. These plants are crossed by pollination, and the seeds are collected and grown. From the offspring, the plants that show the best combination of desired characteristics are selected and crossed again. This process is repeated over many generations, so the frequency of the desirable alleles increases in the population. Modern breeders may also use marker-assisted selection to identify desirable genes sooner. Selective breeding has disadvantages: it takes many generations and years, and it reduces genetic variation because only a few plants are used as parents. Inbreeding can lead to weaker plants, poor germination, infertility and greater susceptibility to new diseases because the population is genetically uniform.',
      examples: [
        'A wheat breeder chooses plants that produce 10 kg of grain per plot instead of the average 12 kg? Step 1 choose the highest-yielding plants, for example those producing 12 kg of grain while the mean is 10 kg. Step 2 percentage increase = (12 - 10) / 10 x 100 = 20%. Step 3 these high-yielding plants are crossed, and the best offspring are selected again next season.',
        'A farmer grows 1000 tomato plants and finds that 15% have good disease resistance. Step 1 number selected = 15 / 100 x 1000 = 150 plants. Step 2 these 150 plants are crossed with each other or with high-yielding plants. Step 3 after several generations, more of the population carries the resistance alleles.',
        'Two inbred disease-resistant tomato varieties are crossed to introduce new genetic variation. Step 1 the offspring may combine resistance with high yield. Step 2 the breeder selects the best offspring for the next cross. Step 3 this reduces the risk of inbreeding depression compared with crossing close relatives repeatedly.'
      ],
      terms: [
        ['selective breeding', 'The process of choosing and breeding parents with desired characteristics so those characteristics become more common over generations.', 'artificial selection'],
        ['inbreeding', 'Breeding closely related organisms, which reduces genetic variation and can increase health problems.', 'inbred'],
        ['genetic variation', 'Differences in the genes of individuals in a population, which provides the raw material for selection.', 'genetic diversity'],
        ['disease resistance', 'The ability of a plant or animal to resist infection or limit damage by a pathogen.', 'resistant variety']
      ],
      facts: [
        ['What is selective breeding?', 'choosing parents with desired characteristics to breed;artificial selection;breeding organisms with desirable traits', 'Selective breeding chooses parents with useful characteristics and repeats the process over generations.', 'It is also called artificial selection.'],
        ['Give one characteristic of a crop that a breeder might select for.', 'high yield;disease resistance;drought tolerance;fast growth;good flavour', 'Crop breeders select traits such as high yield, disease resistance, drought tolerance or good flavour.', 'Think about what makes a crop valuable.'],
        ['Why is inbreeding a problem?', 'reduces genetic variation;can cause health problems or infertility;offspring are weaker', 'Inbreeding reduces genetic variation, so harmful recessive alleles pair up and plants may be weaker or less fertile.', 'Think about genetic uniformity.'],
        ['Why is the process repeated over many generations?', 'to increase the frequency of desirable alleles;to combine and fix the desired characteristics', 'Repeating selection increases the proportion of alleles for the desired traits in each generation.', 'Each generation makes the trait more common.']
      ],
      calcs: [
        ['A farmer selects wheat plants that yield 12 kg per plot while the average is 10 kg per plot. Calculate the percentage increase in yield of the selected plants.', 20, '%', 0.5, '20', 'Increase = 12 - 10 = 2 kg. Percentage increase = 2 / 10 x 100 = 20%.', 'Find the increase above the average, then divide by 10.'],
        ['A farmer tests 1000 tomato plants and finds 15% have disease resistance. Calculate the number of resistant plants.', 150, 'plants', 0.5, '150', 'Number = 15 / 100 x 1000 = 150 plants.', 'Change 15% to 0.15 and multiply by 1000.']
      ],
      choice: ['Which is a disadvantage of selective breeding in crop plants?', ['It reduces genetic variation, so the crop may be vulnerable to new diseases', 'It makes every plant produce different yields', 'It always takes only one generation', 'It increases genetic variation too much'], 0, 'Selective breeding uses a small number of parents, so genetic variation falls and the uniform crop can be vulnerable to new diseases.', 'Uniform crops share the same weaknesses.'],
      written: ['Describe the process of selective breeding in a crop plant and explain one disadvantage of the process. (4 marks)', [
        ['choose parent plants with the desired characteristics', ['choose', 'parent plants', 'desired characteristics']],
        ['cross the selected plants by pollination', ['cross', 'pollination', 'breed']],
        ['grow the offspring and select those with the best traits', ['offspring', 'select', 'best traits']],
        ['repeat the process over many generations', ['repeat', 'many generations', 'generations']],
        ['frequency of desirable alleles increases in the population', ['alleles', 'frequency', 'more common']],
        ['disadvantage: reduces genetic variation', ['genetic variation', 'variation']],
        ['disadvantage: inbreeding can cause weakness, infertility or disease susceptibility', ['inbreeding', 'infertility', 'weak', 'disease']]
      ], 4, 'The breeder chooses parent plants that show the desired characteristics, such as high yield or disease resistance, and crosses them by pollination. The seeds are grown, and the offspring with the best combination of traits are selected and crossed again. This is repeated over many generations, so the desirable alleles become more common. A disadvantage is that it reduces genetic variation, and inbreeding can make plants weaker, less fertile or more vulnerable to new diseases.', 'Give the selection steps in order, then one disadvantage with its cause.', 'Choose, cross, select, repeat; then explain the risk of low variation.'],
      recap: 'Selective breeding chooses and crosses plants with desired traits over many generations, increasing useful alleles but reducing genetic variation and risking inbreeding problems.'
    },
    {
      id: 'selective-breeding-animals', sec: 'resources', sp: ['5.11'], diff: 'core',
      title: 'Selective breeding in animals',
      summary: 'Describe selective breeding in farm animals, how artificial insemination helps, and the welfare problems caused by inbreeding.',
      teach: 'Selective breeding in animals works in the same way as in plants. The farmer chooses parent animals that have the desired characteristics, for example high milk yield in dairy cattle, lean meat and fast growth in pigs and chickens, good wool quality in sheep, or disease resistance. The best male and female are mated, and from their offspring the animals showing the best traits are selected to breed in the next generation. This is repeated over many generations. Artificial insemination (AI) is often used: semen from a chosen bull or other male is collected and inserted into many females, so one male with excellent genes can father a very large number of offspring without the risks of transport or injury. Selective breeding can produce high-yielding, uniform livestock, but it has disadvantages. Repeated use of a few related animals reduces genetic variation and causes inbreeding, which can lead to health problems, lower fertility, birth difficulties and welfare issues. Examples include hip problems in some dog breeds and leg weakness in fast-growing chickens.',
      examples: [
        'A dairy cow produces 8400 litres of milk per year, while the herd average is 7000 litres. Step 1 increase = 8400 - 7000 = 1400 litres. Step 2 percentage increase = 1400 / 7000 x 100 = 20%. Step 3 the farmer uses this cow or her sons in the breeding programme to pass on the high-yield alleles.',
        'A bull naturally serves about 30 cows per year. With artificial insemination, semen from one bull can father about 450 calves per year. Step 1 ratio = 450 / 30 = 15 times. Step 2 AI lets one desirable bull have far more offspring. Step 3 it must be used carefully to avoid related animals mating and causing inbreeding.',
        'A chicken breeder selects only the fastest-growing chickens for breeding over many generations. Step 1 the average growth rate rises and meat yield increases. Step 2 because all breeding birds are closely related, genetic variation is low. Step 3 some chickens develop weak legs and heart problems, showing an inbreeding welfare disadvantage.'
      ],
      terms: [
        ['selective breeding', 'Choosing parent animals with desirable characteristics and breeding them so those traits become more common over generations.', 'artificial selection'],
        ['artificial insemination', 'Collecting semen from a chosen male and inserting it into females so one male can father many offspring.', 'AI'],
        ['inbreeding', 'Breeding closely related animals, which reduces genetic variation and can cause inherited health problems.', 'inbred'],
        ['genetic variation', 'The range of different alleles in a population, which is reduced when only a few animals are bred.', 'genetic diversity']
      ],
      facts: [
        ['What is artificial insemination?', 'inserting semen from a chosen male into females to father offspring;collecting semen and inserting it into females;AI', 'Artificial insemination uses collected semen to fertilise many females, so one male can have many offspring.', 'It involves collecting semen and inserting it artificially.'],
        ['Give one desired characteristic that farmers select for in dairy cattle.', 'high milk yield;milk yield;disease resistance;good temperament', 'Dairy farmers select cows with high milk yield and desirable health and temperament traits.', 'Think about what dairy cows produce.'],
        ['Why does inbreeding cause health problems?', 'it reduces genetic variation and harmful recessive alleles may pair up;reduces genetic variation;related animals carry the same harmful alleles', 'Inbreeding makes harmful recessive alleles more likely to be inherited from both parents, causing inherited defects.', 'Think about recessive alleles in related animals.'],
        ['Why does artificial insemination increase the rate of selective breeding?', 'one male can father many offspring;more offspring from a chosen male;spreads desirable alleles faster', 'AI allows a single male with desirable alleles to father many offspring quickly.', 'Think about how many females one male can fertilise.']
      ],
      calcs: [
        ['One bull naturally serves 30 cows per year. With artificial insemination, one bull fathers 450 calves per year. Calculate how many times more offspring this is.', 15, 'times', 0.1, '15', 'Ratio = 450 / 30 = 15 times.', 'Divide the AI number by the natural number.'],
        ['A selected dairy cow produces 8400 litres of milk per year, while the herd average is 7000 litres. Calculate the percentage increase in milk yield.', 20, '%', 0.5, '20', 'Increase = 8400 - 7000 = 1400 litres. Percentage increase = 1400 / 7000 x 100 = 20%.', 'Divide the extra milk by the herd average, then multiply by 100.']
      ],
      choice: ['Which is a welfare problem caused by selective breeding in animals?', ['Inbreeding reduces genetic variation and can cause inherited health problems', 'Artificial insemination always produces weaker offspring', 'Selective breeding removes all alleles from a population', 'Animals no longer need to respire'], 0, 'Breeding close relatives reduces genetic variation, so harmful recessive alleles can cause inherited conditions and welfare problems.', 'Think about the effect of breeding closely related animals.'],
      written: ['Describe how a farmer uses selective breeding and artificial insemination to increase milk yield in cattle, and explain one disadvantage of the process. (4 marks)', [
        ['choose cows and bulls with high milk yield', ['high milk yield', 'choose', 'desired characteristic']],
        ['breed the best male and female', ['breed', 'mate', 'cross']],
        ['select the best offspring to breed in the next generation', ['select', 'offspring', 'next generation']],
        ['repeat over many generations', ['repeat', 'many generations', 'generations']],
        ['artificial insemination lets one high-yield bull father many offspring', ['artificial insemination', 'AI', 'many offspring', 'father']],
        ['disadvantage: reduced genetic variation and inbreeding', ['genetic variation', 'inbreeding', 'variation']],
        ['disadvantage: inherited health or welfare problems, e.g. lower fertility', ['health', 'welfare', 'infertility', 'weakness', 'disease']]
      ], 4, 'The farmer chooses dairy cows and a bull with high milk yield and breeds them. From the offspring, the animals with the highest yield are selected and bred in the next generation, and the process is repeated over many generations. Artificial insemination lets one high-yield bull father many offspring. A disadvantage is that using a small number of related animals reduces genetic variation and causes inbreeding, which can lead to health problems, lower fertility and welfare issues.', 'Include the repeated selection and AI, then explain the genetic reason for the disadvantage.', 'Select, breed, repeat; AI multiplies one male; inbreeding lowers variation.'],
      recap: 'Selective breeding and artificial insemination increase desirable traits such as milk yield, but repeated use of related animals reduces genetic variation and causes inbreeding problems.'
    },
    {
      id: 'genetic-engineering-basics', sec: 'resources', sp: ['5.12', '5.13'], diff: 'stretch',
      title: 'Genetic engineering: genes, enzymes and vectors',
      summary: 'Describe how restriction enzymes, DNA ligase and plasmids are used to transfer a gene from one organism to another.',
      teach: 'Genetic engineering is the transfer of a gene from one organism to another. The gene is cut out using restriction enzymes, which recognise specific base sequences and cut the DNA at those sites, leaving short single-stranded ends called sticky ends. A vector is used to carry the gene into the recipient cell. The most common vector is a plasmid, a small circular ring of DNA from a bacterium. The same restriction enzyme cuts the plasmid so that it has sticky ends complementary to the donor gene. The donor gene and opened plasmid are mixed, and their sticky ends base pair. The enzyme DNA ligase then joins the sugar-phosphate backbones, forming a recombinant plasmid containing DNA from two different organisms. The recombinant plasmid is introduced into a host bacterium, for example by treating the bacteria so they take up plasmids. Marker genes, such as genes for antibiotic resistance, help identify the bacteria that have taken up the plasmid. The bacteria divide rapidly and use their ribosomes to make the protein coded by the inserted gene. Genetic engineering can produce useful proteins such as human insulin, enzymes for washing powders, and crops with resistance to pests or herbicides.',
      examples: [
        'A plasmid has 4000 base pairs. A donor gene of 1200 base pairs is inserted into it. Step 1 recombinant plasmid size = 4000 + 1200 = 5200 base pairs. Step 2 the gene was cut with a restriction enzyme and joined by DNA ligase. Step 3 the bacterium carrying this plasmid produces the donor protein.',
        'A sample of 200 bacteria is treated to take up a recombinant plasmid, and 5% of the bacteria succeed. Step 1 number transformed = 5 / 100 x 200 = 10 bacteria. Step 2 marker genes help identify these 10 bacteria because only transformed cells show the marker trait. Step 3 each transformed bacterium multiplies rapidly and makes copies of the desired protein.',
        'A donor gene and plasmid are cut with different restriction enzymes. Step 1 the sticky ends are not complementary, so they cannot base pair. Step 2 DNA ligase cannot join the gene into the plasmid. Step 3 the experiment fails because the same restriction enzyme must be used to make matching sticky ends.'
      ],
      terms: [
        ['genetic engineering', 'The transfer of a gene from one organism to another using enzymes and a vector.', 'genetic modification;genetic manipulation'],
        ['restriction enzyme', 'An enzyme that cuts DNA at a specific base sequence, leaving sticky ends.', 'restriction endonuclease'],
        ['DNA ligase', 'An enzyme that joins the sugar-phosphate backbones of DNA strands, sealing a gene into a plasmid.', 'ligase'],
        ['vector', 'A carrier such as a plasmid used to transfer a gene into a recipient cell.', 'plasmid vector']
      ],
      facts: [
        ['Which enzyme cuts DNA at specific base sequences?', 'restriction enzyme;restriction enzymes;restriction endonuclease', 'Restriction enzymes recognise specific sequences and cut DNA there, producing sticky ends.', 'It cuts the DNA.'],
        ['Which enzyme joins a gene into a plasmid?', 'DNA ligase;ligase', 'DNA ligase joins the sugar-phosphate backbones, sealing the gene into the plasmid.', 'It forms the bonds in the backbone.'],
        ['What is a vector in genetic engineering?', 'a carrier used to transfer a gene into a cell;plasmid;something that carries DNA into a cell', 'A vector such as a plasmid carries the donor gene into the recipient organism.', 'Think of something that carries a gene in.'],
        ['Why are bacteria often used as host cells in genetic engineering?', 'they reproduce rapidly;they can make the protein;they are easy to grow in fermenters', 'Bacteria multiply quickly and can be grown in fermenters, so they make large amounts of the desired protein.', 'Think about how fast bacteria grow.']
      ],
      calcs: [
        ['A plasmid has 4000 base pairs and a 1200 base pair gene is inserted. Calculate the number of base pairs in the recombinant plasmid.', 5200, 'base pairs', 1, '5200', 'Recombinant plasmid size = 4000 + 1200 = 5200 base pairs.', 'Add the length of the gene to the length of the plasmid.'],
        ['A sample contains 200 bacteria and 5% take up a recombinant plasmid. Calculate the number of transformed bacteria.', 10, 'bacteria', 0.5, '10', 'Transformed bacteria = 5 / 100 x 200 = 10 bacteria.', 'Change 5% to 0.05 and multiply by 200.']
      ],
      choice: ['What is the role of DNA ligase in genetic engineering?', ['It joins the sticky ends of the gene and plasmid to form a recombinant plasmid', 'It cuts DNA into sticky ends', 'It separates the two strands of the double helix', 'It converts DNA into amino acids'], 0, 'DNA ligase joins the sugar-phosphate bonds between the gene and plasmid after their sticky ends have base paired.', 'One enzyme cuts, the other joins.'],
      written: ['Describe how a human gene can be inserted into a plasmid to make a recombinant plasmid. (4 marks)', [
        ['identify and cut out the desired gene using a restriction enzyme', ['restriction enzyme', 'cut', 'desired gene']],
        ['the restriction enzyme leaves sticky ends', ['sticky ends', 'sticky end']],
        ['cut the plasmid vector with the same restriction enzyme', ['plasmid', 'vector', 'same restriction enzyme']],
        ['mix the gene and plasmid so complementary sticky ends base pair', ['complementary', 'base pair', 'mix']],
        ['add DNA ligase to join the backbone', ['DNA ligase', 'ligase', 'join']],
        ['the result is a recombinant plasmid containing DNA from two organisms', ['recombinant plasmid', 'recombinant', 'two organisms']]
      ], 4, 'The desired gene is identified and cut out using a restriction enzyme, which leaves sticky ends. A plasmid vector is cut with the same restriction enzyme so that its sticky ends are complementary. The gene and plasmid are mixed so the sticky ends base pair, and DNA ligase joins the sugar-phosphate backbones. The result is a recombinant plasmid containing DNA from two different organisms.', 'Name both enzymes, the sticky ends and the plasmid vector.', 'Cut with restriction enzyme, pair sticky ends, join with ligase.'],
      recap: 'Restriction enzymes cut out a gene and open a plasmid to make matching sticky ends; DNA ligase joins them into a recombinant plasmid that can be put into a host cell.'
    },
    {
      id: 'genetic-engineering-insulin', sec: 'resources', sp: ['5.14'], diff: 'stretch', rich: true,
      title: 'Genetic engineering: producing human insulin',
      summary: 'Explain the full process of making human insulin with genetically modified bacteria and evaluate its advantages and concerns.',
      teach: 'People with type 1 diabetes cannot produce enough insulin, so they need insulin injections to control their blood glucose. Insulin used to be extracted from pigs and cows, but animal insulin is not identical to human insulin, can cause immune reactions and had a limited supply. Human insulin is now made by genetic engineering. First, the human insulin gene is identified and obtained, either by using reverse transcriptase to make a DNA copy from insulin mRNA or by synthesising the gene from known base sequence. A restriction enzyme cuts at either side of the insulin gene, producing sticky ends. The same restriction enzyme cuts a bacterial plasmid vector so its sticky ends are complementary. The insulin gene and plasmid are mixed, their sticky ends base pair, and DNA ligase joins the backbones, forming a recombinant plasmid. The recombinant plasmid is introduced into a host bacterium such as Escherichia coli, usually after treating the bacteria to make them take up plasmids. Marker genes, such as antibiotic resistance genes, are used to identify the bacteria that contain the plasmid. The transformed bacteria are grown in sterile fermenters with nutrients and oxygen, so they multiply and express the insulin gene, producing human insulin protein. The insulin is extracted from the culture and purified for use. Advantages include an unlimited supply of insulin that is identical to human insulin, so it is less likely to cause an immune reaction, and production is not dependent on animals. Concerns include the cost and ethical issues of genetic modification, the risk of contamination in fermenters, and questions about releasing GM organisms or patenting genes.',
      examples: [
        'A 1000 dm3 culture produces 0.25 g of insulin per dm3. Step 1 total insulin = 1000 x 0.25 = 250 g. Step 2 the insulin is extracted and purified from the broth. Step 3 one gram of pure insulin can treat many patients, so the yield must be checked against production costs.',
        'A bacterial plasmid has 5000 base pairs. The human insulin gene has 1500 base pairs. Step 1 recombinant plasmid size = 5000 + 1500 = 6500 base pairs. Step 2 the same restriction enzyme was used to cut the gene and the plasmid. Step 3 DNA ligase sealed the insulin gene into the plasmid.',
        'A patient needs 40 units of insulin per day. A vial contains 1000 units. Step 1 number of days the vial lasts = 1000 / 40 = 25 days. Step 2 the supply must be reliable every day. Step 3 GM bacteria in fermenters can make large, consistent amounts of human insulin.',
        'The human insulin gene has the same base sequence as the human gene inserted into the plasmid. Step 1 the bacterium reads the gene using its ribosomes and tRNA. Step 2 it links the correct amino acids in the correct order. Step 3 the resulting protein has the same amino acid sequence as human insulin, so it works effectively in patients.'
      ],
      terms: [
        ['recombinant DNA', 'DNA made by joining DNA from two different sources, such as a human gene inserted into a bacterial plasmid.', 'recombinant plasmid'],
        ['restriction enzyme', 'An enzyme that cuts DNA at a specific sequence, used to cut out the insulin gene and open the plasmid.', 'restriction endonuclease'],
        ['plasmid vector', 'A small circular bacterial DNA molecule used to carry the human insulin gene into a bacterium.', 'plasmid'],
        ['insulin', 'A hormone produced by the pancreas that lowers blood glucose concentration; people with type 1 diabetes need insulin injections.', '']
      ],
      facts: [
        ['Why is the human insulin gene inserted into bacteria rather than using pig insulin?', 'human insulin is identical to human insulin so it is less likely to cause an immune response;identical to human insulin;unlimited supply;less immune reaction', 'Human insulin made by GM bacteria is identical to human insulin, so it is less likely to trigger an immune reaction, and it can be made in unlimited amounts.', 'Think about immune reactions and supply.'],
        ['Which enzyme joins the insulin gene into the plasmid?', 'DNA ligase;ligase', 'DNA ligase seals the sugar-phosphate backbone after the sticky ends base pair.', 'It joins the pieces together.'],
        ['Why are the bacteria grown in a fermenter?', 'to multiply and produce large amounts of insulin;to produce insulin on a large scale;to grow the bacteria rapidly', 'A sterile fermenter provides nutrients and oxygen so GM bacteria multiply and make large amounts of insulin.', 'Think about large-scale production.'],
        ['What is used to identify bacteria that have taken up the recombinant plasmid?', 'marker genes;marker gene;antibiotic resistance gene', 'Marker genes such as antibiotic resistance genes show which bacteria contain the plasmid.', 'A gene that gives a recognisable trait.']
      ],
      calcs: [
        ['A fermenter contains 1000 dm3 of culture and produces 0.25 g of insulin per dm3. Calculate the total mass of insulin produced in grams.', 250, 'g', 0.5, '250', 'Total insulin = 1000 x 0.25 = 250 g.', 'Multiply concentration per dm3 by total volume.'],
        ['A bacterial plasmid has 5000 base pairs and the human insulin gene has 1500 base pairs. Calculate the number of base pairs in the recombinant plasmid.', 6500, 'base pairs', 1, '6500', 'Recombinant plasmid size = 5000 + 1500 = 6500 base pairs.', 'Add the plasmid and gene lengths.']
      ],
      choice: ['Why is human insulin made by genetically modified bacteria less likely to cause an immune reaction than pig insulin?', ['Its amino acid sequence is identical to human insulin', 'It contains bacterial cell walls', 'It is much larger than pig insulin', 'It is not a protein'], 0, 'The human insulin gene gives human insulin with the same amino acid sequence, so the immune system recognises it as self.', 'Antibodies react to proteins that have a different shape.'],
      written: ['Describe how human insulin is produced using genetically modified bacteria. (5 marks)', [
        ['identify and isolate the human insulin gene', ['insulin gene', 'identify', 'isolate']],
        ['cut the gene and plasmid with the same restriction enzyme to give complementary sticky ends', ['restriction enzyme', 'sticky ends', 'plasmid']],
        ['mix gene and plasmid and join with DNA ligase to make a recombinant plasmid', ['DNA ligase', 'ligase', 'recombinant']],
        ['introduce the recombinant plasmid into bacteria', ['bacteria', 'introduce', 'take up']],
        ['use marker genes to identify transformed bacteria', ['marker', 'identify', 'antibiotic resistance']],
        ['grow the bacteria in a sterile fermenter with nutrients and oxygen', ['fermenter', 'sterile', 'nutrients', 'oxygen']],
        ['bacteria produce insulin, which is extracted and purified', ['produce insulin', 'extracted', 'purified']]
      ], 5, 'The human insulin gene is identified and cut out using a restriction enzyme, leaving sticky ends. A bacterial plasmid is cut with the same restriction enzyme, and the gene and plasmid are mixed. DNA ligase joins their sticky ends to form a recombinant plasmid, which is introduced into bacteria such as E. coli. Marker genes identify bacteria that have taken up the plasmid. The bacteria are grown in a sterile fermenter with nutrients and oxygen, so they multiply and produce human insulin, which is then extracted and purified.', 'Include the enzymes, sticky ends, vector, host bacterium, fermenter and purification. Give at least five steps in order.', 'Cut, join, transform, select, ferment, purify.'],
      recap: 'The human insulin gene is joined to a bacterial plasmid with restriction enzymes and DNA ligase, put into bacteria, and expressed in fermenters to make identical human insulin.'
    },
    {
      id: 'micropropagation-process', sec: 'resources', sp: ['5.17B'], diff: 'stretch', rich: true,
      title: 'Micropropagation: the tissue culture process (Triple Award)',
      summary: 'Explain the steps of micropropagation, including explants, aseptic technique, nutrient media and plant hormones.',
      teach: 'Micropropagation, or tissue culture, is a method of cloning plants. Small pieces of plant tissue, called explants, are taken from a healthy parent plant that has the desired characteristics. Meristem tissue from shoot tips is often chosen because it divides rapidly and is usually free of viruses. The explant and all equipment are sterilised, and the work is done under aseptic conditions so that bacteria and fungi cannot contaminate the nutrient medium. The explant is placed on a sterile nutrient medium, usually a gel containing water, mineral ions, sucrose or glucose, amino acids, vitamins and plant growth regulators (hormones). The cells divide by mitosis to form a mass of undifferentiated cells called a callus, or directly form tiny shoots. The ratios of plant hormones are adjusted: cytokinins stimulate shoot formation and auxins stimulate root formation. The tiny plantlets are separated and transferred to rooting medium. When they have developed shoots and roots, they are hardened off and planted in sterile compost in a greenhouse, where humidity is gradually reduced so they can grow in normal conditions. All the plantlets are clones, genetically identical to the parent plant, because they are produced by mitosis.',
      examples: [
        'One explant produces 5 new shoots per culture cycle. Step 1 after 1 cycle there are 5 plantlets. Step 2 after 2 cycles there are 5 x 5 = 25 plantlets. Step 3 after 3 cycles there are 25 x 5 = 125 plantlets.',
        'A laboratory starts with 25 explants and each produces 30 plantlets. Step 1 total plantlets = 25 x 30 = 750 plantlets. Step 2 this large number comes from one parent plant by mitosis. Step 3 the plantlets are hardened off before sale.',
        'A student places an unsterilised explant on nutrient agar with sucrose. Step 1 bacteria and fungal spores on the explant grow quickly on the nutrients. Step 2 they compete with the plant tissue and may kill it. Step 3 sterilising the explant and equipment prevents this contamination.'
      ],
      terms: [
        ['micropropagation', 'The production of many genetically identical plants from small pieces of plant tissue using tissue culture.', 'tissue culture;micropropagation'],
        ['explant', 'A small piece of plant tissue taken from a parent plant and grown in tissue culture.', 'explants'],
        ['callus', 'A mass of undifferentiated cells formed when plant tissue divides by mitosis in culture.', 'callus tissue'],
        ['aseptic technique', 'Methods that keep equipment, tissue and media sterile so unwanted microorganisms cannot grow.', 'aseptic;sterile technique']
      ],
      facts: [
        ['Why are explants taken from the meristem?', 'meristem cells divide rapidly and are usually virus-free;rapid division and free of viruses;virus-free', 'Meristem tissue divides quickly and is usually free of viruses, so the plantlets are healthy.', 'Think about where plants grow and which part lacks viruses.'],
        ['Why must micropropagation be carried out under aseptic conditions?', 'to prevent contamination by bacteria and fungi;to stop microorganisms growing;sterile conditions', 'Unwanted microorganisms would grow on the nutrient medium, compete with the explant and kill it.', 'The nutrient gel also feeds microbes.'],
        ['What is the role of cytokinins in micropropagation?', 'stimulate shoot formation;promote shoots;make shoots', 'Cytokinins stimulate the development of shoots from the callus.', 'They help shoots grow.'],
        ['What is the role of auxins in micropropagation?', 'stimulate root formation;promote roots;make roots', 'Auxins stimulate roots to grow on the plantlets.', 'They help roots grow.']
      ],
      calcs: [
        ['One explant produces 5 new shoots each culture cycle. Starting with one explant, calculate the number of plantlets after 3 cycles.', 125, 'plantlets', 0.5, '125', 'After 1 cycle: 5. After 2 cycles: 5 x 5 = 25. After 3 cycles: 25 x 5 = 125 plantlets.', 'Multiply by 5 for each cycle.'],
        ['A laboratory starts with 25 explants and each explant produces 30 plantlets. Calculate the total number of plantlets.', 750, 'plantlets', 0.5, '750', 'Total plantlets = 25 x 30 = 750 plantlets.', 'Multiply the number of explants by plantlets per explant.']
      ],
      choice: ['Why is meristem tissue often chosen for micropropagation?', ['It divides rapidly and is usually free of viruses', 'It contains no DNA so it cannot mutate', 'It already has roots and flowers', 'It does not need any nutrients'], 0, 'Meristem cells divide rapidly and are usually virus-free, so healthy plantlets can be produced.', 'Meristems are growing tips and are often virus-free.'],
      written: ['Describe the steps of micropropagation from taking an explant to planting out the plantlets. (5 marks)', [
        ['take a small explant from a healthy parent plant, preferably meristem tissue', ['explant', 'healthy parent', 'meristem']],
        ['sterilise the explant and equipment and work aseptically', ['sterilise', 'aseptic', 'sterile']],
        ['place the explant on a sterile nutrient medium with sucrose, minerals, vitamins and hormones', ['nutrient medium', 'nutrient agar', 'sucrose', 'minerals', 'hormones']],
        ['cells divide by mitosis to form a callus or tiny shoots', ['mitosis', 'callus', 'shoots']],
        ['adjust hormones: cytokinins for shoots and auxins for roots', ['cytokinin', 'auxin', 'shoots', 'roots']],
        ['separate plantlets and transfer to rooting medium or compost', ['plantlets', 'rooting', 'compost']],
        ['acclimatise and harden off before planting out', ['acclimatise', 'harden', 'greenhouse']]
      ], 5, 'A small explant is taken from a healthy parent plant, preferably from meristem tissue, and sterilised. Under aseptic conditions it is placed on a sterile nutrient medium containing sucrose, minerals, vitamins and plant hormones. The cells divide by mitosis to form a callus and tiny shoots. Cytokinins are used to stimulate shoots and auxins to stimulate roots. The plantlets are separated, transferred to rooting medium or compost, and hardened off in a greenhouse before planting out.', 'Write the steps in order and mention sterile technique, mitosis, hormones and hardening off.', 'Take, sterilise, nutrient medium, mitosis/callus, shoots and roots, harden off.'],
      recap: 'Micropropagation uses sterile explants, nutrient media and hormones (cytokinins for shoots, auxins for roots) to clone many plants by mitosis.'
    },
    {
      id: 'micropropagation-commercial', sec: 'resources', sp: ['5.18B'], diff: 'stretch',
      title: 'Commercial micropropagation and plant cloning (Triple Award)',
      summary: 'Evaluate the commercial advantages and disadvantages of micropropagation compared with growing plants from cuttings or seeds.',
      teach: 'Micropropagation is used commercially to produce millions of identical plants quickly. It is especially useful for ornamental plants such as orchids, for soft fruit such as strawberries, and for crops such as bananas and oil palms that are grown as uniform clones. It also allows rare or endangered plants to be propagated, and it can produce virus-free stock when meristem tissue is used. Commercial advantages include fast, large-scale production from one parent plant, plants that are genetically uniform so they grow and ripen together, disease-free planting material, and production all year round in controlled laboratory conditions without depending on weather or pollinators. Commercial disadvantages include the high cost of laboratories, sterile equipment, skilled staff and energy, the risk that contamination can destroy a whole batch of cultures, and losses when plantlets are hardened off. Because all the plantlets are clones, they have very low genetic variation: if a disease or pest attacks one plant, it may attack the whole crop. Compared with taking cuttings, micropropagation is faster and produces disease-free plants, but it needs more specialised equipment and is more expensive. Growers often choose it for high-value crops where uniform, healthy plants are worth the cost.',
      examples: [
        'A commercial laboratory produces 250000 plantlets per week. Step 1 in 52 weeks it produces 250000 x 52 = 13000000 plantlets per year. Step 2 the plantlets are sold in batches to growers. Step 3 the high output justifies the cost of the laboratory only if there is demand for the plants.',
        'A laboratory starts 10000 cultures and 2% are lost to contamination. Step 1 number lost = 2 / 100 x 10000 = 200 cultures. Step 2 number surviving = 10000 - 200 = 9800 cultures. Step 3 strict aseptic technique reduces such losses.',
        'A grower wants 50000 disease-free strawberry plants that all produce fruit at the same time. Step 1 micropropagation can supply uniform, virus-free clones quickly. Step 2 if a new disease arrives, all the clones may be equally susceptible because they have the same alleles. Step 3 the grower keeps some genetic variation in other fields to reduce that risk.'
      ],
      terms: [
        ['clone', 'An organism or group of cells genetically identical to a parent organism, produced by mitosis or asexual reproduction.', 'clones'],
        ['genetic uniformity', 'All individuals having the same alleles because they are clones of one parent.', 'uniform crop'],
        ['acclimatisation', 'The gradual hardening off of plantlets from humid laboratory conditions so they can survive in compost and normal air.', 'hardening off;acclimatise'],
        ['disease-free stock', 'Plants or plant material that do not carry the pathogens that can reduce yield or spread between crops.', 'virus-free stock;disease-free plants']
      ],
      facts: [
        ['Give one commercial advantage of micropropagation over taking cuttings.', 'faster production of many plants;disease-free plants;can produce all year round;large numbers quickly', 'Micropropagation produces large numbers of disease-free plants quickly, all year round.', 'Think about speed, scale and disease.'],
        ['Why is a genetically uniform crop risky?', 'all plants have the same alleles so a disease could destroy the whole crop;low genetic variation;all are equally susceptible to disease', 'Clones have low genetic variation, so a new pathogen could affect every plant.', 'Think about what happens if one clone is vulnerable.'],
        ['Give one commercial disadvantage of micropropagation.', 'high cost of equipment and skilled staff;risk of contamination;expensive;losses when hardening off', 'Micropropagation needs expensive sterile facilities, skilled workers and careful hardening off, and contamination can ruin a batch.', 'Think about cost and contamination.'],
        ['Why is meristem tissue used to produce disease-free stock?', 'meristem tissue is usually free of viruses;it contains no virus;virus-free', 'Meristems grow rapidly and are usually not infected by viruses, so plantlets grown from them are healthier.', 'Viruses often do not reach the growing tips.']
      ],
      calcs: [
        ['A micropropagation laboratory produces 250000 plantlets per week. Calculate the number of plantlets produced in 52 weeks.', 13000000, 'plantlets', 100, '13000000', 'Plantlets per year = 250000 x 52 = 13000000 plantlets.', 'Multiply the weekly output by 52.'],
        ['A laboratory starts 10000 cultures and 2% are lost to contamination. Calculate the number of cultures lost.', 200, 'cultures', 0.5, '200', 'Number lost = 2 / 100 x 10000 = 200 cultures.', 'Change 2% to 0.02 and multiply by 10000.']
      ],
      choice: ['Which is the main advantage of using micropropagation to produce a rare orchid commercially?', ['Many identical disease-free plants can be produced quickly from one parent', 'Every plant has different alleles so the crop is more varied', 'It requires no sterile equipment or skilled workers', 'The plants need no acclimatisation before sale'], 0, 'Micropropagation produces many genetically identical, disease-free plantlets quickly, which is ideal for valuable or rare plants.', 'Cloning gives rapid, uniform, disease-free plants.'],
      written: ['Evaluate the use of micropropagation for commercial plant production. Include two advantages and two disadvantages. (5 marks)', [
        ['advantage: produces large numbers of plants quickly from one parent', ['large numbers', 'quickly', 'fast', 'one parent']],
        ['advantage: all plants are clones so crop is uniform', ['uniform', 'clones', 'identical']],
        ['advantage: produces disease-free or virus-free plants', ['disease-free', 'virus-free', 'healthy']],
        ['advantage: can be carried out all year round without weather or pollinators', ['all year', 'weather', 'pollinator']],
        ['disadvantage: expensive equipment, labs and skilled staff', ['expensive', 'cost', 'equipment', 'skilled']],
        ['disadvantage: contamination can destroy a whole batch', ['contamination', 'destroy', 'batch']],
        ['disadvantage: low genetic variation so all plants may be vulnerable to the same disease', ['genetic variation', 'vulnerable', 'same disease', 'uniform']],
        ['disadvantage: plantlets may die when hardened off or acclimatised', ['hardened', 'acclimatised', 'die', 'loss']]
      ], 5, 'Micropropagation produces large numbers of plants quickly from one parent, and all the plants are uniform clones. It can provide disease-free stock and can run all year round without depending on weather or pollinators. However, it is expensive because it needs laboratories, sterile equipment and skilled staff. Contamination can destroy a whole batch, and hardening off can cause losses. Because the plants have low genetic variation, a new disease could attack the whole crop. It is therefore best for high-value crops where uniform healthy plants repay the cost.', 'Give two advantages and two disadvantages, and finish with a judgement about when it is worthwhile.', 'Weigh speed, uniformity and disease-free stock against cost, contamination and low variation.'],
      recap: 'Commercial micropropagation gives fast, uniform, disease-free clones all year round, but costs are high and low genetic variation makes whole crops vulnerable to disease.'
    },
    {
      id: 'dolly-cloning', sec: 'resources', sp: ['5.19B'], diff: 'stretch',
      title: 'Adult cell cloning and Dolly the sheep (Triple Award)',
      summary: 'Describe how Dolly the sheep was cloned by somatic cell nuclear transfer and discuss the uses and ethical concerns of cloning.',
      teach: 'Dolly was the first mammal cloned from an adult body cell. The method is called adult cell cloning or somatic cell nuclear transfer. First, a body cell (a somatic cell, such as a mammary cell) is taken from the adult animal to be cloned, sheep A. Its nucleus is removed. Next, an egg cell is taken from another sheep, sheep B, and its nucleus is removed to make an enucleated egg cell. The nucleus from sheep A is placed into the enucleated egg cell, or the cell is fused with it using a small electric shock. The electric shock also stimulates the egg to start dividing by mitosis, forming an embryo. The embryo is implanted into the uterus of a surrogate mother sheep, sheep C. The surrogate gives birth to a lamb that is genetically identical to sheep A, the animal that donated the nucleus, because carries sheep A nuclear DNA. Dolly showed that the DNA in an adult body cell still contains all the instructions needed to make a whole organism. Cloning could be used to preserve rare breeds, produce identical high-yield farm animals or research genetic diseases, and embryonic cloning could provide stem cells for medicine. Concerns include the very low success rate, miscarriage and abnormal development, ageing or health problems in clones, animal welfare, and the ethical objection that humans should not create genetically identical animals or babies. Cloning also reduces genetic variation.',
      examples: [
        'In a cloning experiment 200 egg cells are used, and 3% develop into healthy offspring. Step 1 number of offspring = 3 / 100 x 200 = 6 offspring. Step 2 the low success rate explains why cloning is difficult and expensive. Step 3 most cloned embryos fail to develop or die before birth.',
        'A cloned embryo divides every 12 hours. Step 1 in 72 hours there are 72 / 12 = 6 divisions. Step 2 number of cells = 2^6 = 64 cells. Step 3 the cells are genetically identical because they are produced by mitosis.',
        'Dolly was cloned from three sheep. Step 1 sheep A donated the body cell nucleus, so Dolly has sheep A nuclear DNA. Step 2 sheep B donated the enucleated egg cell, including its mitochondria. Step 3 sheep C was the surrogate mother that carried and gave birth to Dolly. Dolly is a clone of sheep A.'
      ],
      terms: [
        ['clone', 'An organism genetically identical to another organism, produced by asexual reproduction or nuclear transfer.', 'cloning'],
        ['somatic cell nuclear transfer', 'A cloning method in which the nucleus of a body cell is transferred into an enucleated egg cell.', 'SCNT;adult cell cloning'],
        ['enucleated egg cell', 'An egg cell that has had its nucleus removed, ready to receive a nucleus from a body cell.', 'enucleated egg'],
        ['surrogate mother', 'The female animal that carries and gives birth to an embryo cloned from another animal.', 'surrogate']
      ],
      facts: [
        ['Which sheep is Dolly genetically identical to?', 'the sheep that donated the body cell nucleus;sheep A;the nuclear donor', 'Dolly carries the nuclear DNA of the sheep that donated the body cell, so she is a clone of that sheep.', 'Think about which nucleus was used.'],
        ['Why is the nucleus removed from the egg cell before nuclear transfer?', 'so the cloned animal gets its nuclear DNA only from the donor body cell;to remove the egg nucleus DNA;so the egg does not contribute nuclear DNA', 'Removing the egg nucleus means the embryo nuclear DNA comes only from the donor body cell.', 'The egg nucleus would add unwanted DNA.'],
        ['What is the job of the surrogate mother?', 'to carry the embryo and give birth to the clone;carry the embryo;give birth', 'The surrogate mother provides the uterus for the embryo to develop and gives birth to the clone.', 'She is not the genetic mother.'],
        ['Give one ethical concern about cloning animals.', 'low success rate and health problems;animal welfare;clones may be abnormal;reduces genetic variation;playing God', 'Cloning causes suffering because success rates are low and clones may be abnormal, and some people object on ethical grounds.', 'Think about animal welfare and unnatural reproduction.']
      ],
      calcs: [
        ['In a cloning experiment 200 egg cells are used and 3% develop into healthy offspring. Calculate the number of healthy offspring.', 6, 'offspring', 0.05, '6', 'Number = 3 / 100 x 200 = 6 offspring.', 'Change 3% to 0.03 and multiply by 200.'],
        ['A cloned embryo divides every 12 hours. Starting from one cell, calculate the number of cells after 72 hours.', 64, 'cells', 0.05, '64', 'Number of divisions = 72 / 12 = 6. Number of cells = 2^6 = 64 cells.', 'Find the number of divisions, then double six times.']
      ],
      choice: ['In the cloning of Dolly the sheep, which sheep supplied the nuclear DNA of the clone?', ['The adult sheep that donated the body cell', 'The sheep that donated the egg cell', 'The surrogate mother', 'All three sheep equally'], 0, 'The nucleus came from the body cell of the donor sheep, so Dolly nuclear DNA is identical to that sheep.', 'Only one sheep donated the nucleus.'],
      written: ['Describe the steps used to clone an adult sheep and give one ethical concern about cloning animals. (5 marks)', [
        ['take a body cell from the sheep to be cloned and remove its nucleus', ['body cell', 'nucleus', 'donor']],
        ['take an egg cell from another sheep and remove its nucleus', ['egg cell', 'enucleated', 'remove its nucleus']],
        ['put the body cell nucleus into the enucleated egg cell', ['nucleus', 'enucleated egg', 'transfer']],
        ['give an electric shock to fuse the cells and start division', ['electric shock', 'fuse', 'division']],
        ['the embryo divides by mitosis', ['embryo', 'mitosis']],
        ['implant the embryo into a surrogate mother', ['surrogate', 'implant', 'uterus']],
        ['the surrogate gives birth to a clone of the nuclear donor', ['clone', 'identical', 'donor', 'gives birth']],
        ['ethical concern: low success rate or animal welfare or abnormal clones', ['welfare', 'success rate', 'abnormal', 'ethical', 'suffering']]
      ], 5, 'A body cell is taken from the sheep to be cloned and its nucleus is removed. An egg cell from another sheep is enucleated, and the donor nucleus is placed into it. An electric shock fuses the cells and stimulates the egg to divide by mitosis to form an embryo. The embryo is implanted into a surrogate mother, which gives birth to a lamb genetically identical to the nuclear donor. An ethical concern is the low success rate and animal welfare, because many cloned embryos die and some clones develop abnormalities.', 'Include the three sheep, nuclear transfer, electric shock, embryo, surrogate and one ethical concern.', 'Body cell nucleus into enucleated egg, shock, embryo, surrogate, clone.'],
      recap: 'Dolly was cloned by transferring a body cell nucleus into an enucleated egg, stimulating division and implanting the embryo in a surrogate; the clone is genetically identical to the nuclear donor.'
    }
  ];
});
