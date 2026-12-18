/* AQA GCSE Geography 8035 course, data file 2: Paper 1 The living world. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskGeoParts = root.OnTaskGeoParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskGeoParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'ecosystems-components', sec: 'p1-living', sp: ['3.1.2.1'], diff: 'foundation',
      title: 'Ecosystems: components, nutrient cycles and food webs',
      summary: 'Learn the biotic and abiotic parts of an ecosystem, producers, consumers, decomposers, the nutrient cycle and food webs.',
      teach: 'An ecosystem is a community of plants and animals that interact with each other and their non-living environment. The biotic part includes producers (plants that make food by photosynthesis), consumers (herbivores, carnivores and omnivores) and decomposers (bacteria and fungi that break down dead material). The abiotic part includes climate, water, soil, air, light, temperature and nutrients. Energy flows from the Sun through a food chain or food web, but nutrients are recycled in the nutrient cycle: fallen leaves and dead animals are broken down by decomposers, nutrients enter the soil and are taken up by plant roots. A food web diagram shows how species depend on each other. If one population changes, other populations in the web can be affected, so ecosystems are interdependent. A world map can show the distribution of major ecosystems and a climate graph can explain why each one is found there.',
      examples: [
        'Reading a food web diagram. Step 1 find the producer, such as oak leaves. Step 2 follow the arrows: oak leaves -> caterpillar -> blue tit -> sparrowhawk. Step 3 explain interdependence: if caterpillars fall because of disease, blue tits have less food and their numbers may fall, while oak leaves may be eaten less.',
        'Using a table of abiotic factors. Step 1 read soil moisture and light levels in two parts of a woodland. Step 2 compare the data: the open clearing has more light and less moisture than the shaded forest floor. Step 3 explain the effect: plants adapted to shade grow under the trees, while sun-loving plants grow in the clearing.'
      ],
      terms: [
        ['ecosystem', 'A community of plants and animals that interact with each other and their non-living environment.', 'ecosystems'],
        ['biotic', 'The living parts of an ecosystem, such as plants, animals and bacteria.', 'biotic factors'],
        ['abiotic', 'The non-living parts of an ecosystem, such as climate, soil, water and light.', 'abiotic factors'],
        ['decomposer', 'An organism such as a fungus or bacterium that breaks down dead plant and animal material and returns nutrients to the soil.', 'decomposers']
      ],
      facts: [
        ['Describe what an ecosystem is.', 'a community of plants and animals interacting with each other and their non-living environment;living things and their environment interacting', 'An ecosystem is a community of plants and animals that interact with each other and their non-living environment.', 'Include living and non-living parts.'],
        ['Explain the difference between biotic and abiotic parts of an ecosystem.', 'biotic means living and abiotic means non-living;biotic are living parts such as plants and abiotic are non-living parts such as climate and soil', 'Biotic parts are living (plants, animals, bacteria) and abiotic parts are non-living (climate, soil, water, light).', 'Use the meaning of each word.'],
        ['Which organism is a producer in a woodland food web?', 'oak tree;oak;tree;green plant', 'An oak tree is a producer because it makes food by photosynthesis.', 'Producers make their own food.'],
        ['Name one decomposer found in a woodland soil.', 'bacteria;fungus;fungi', 'Bacteria and fungi are decomposers that break down dead material in the soil.', 'Think of organisms that break down dead leaves.']
      ],
      calcs: [
        ['A food web has 5 species. 2 species are producers. What percentage of the species are producers?', 40, '%', 0.1, '40', 'Percentage = 2 / 5 x 100 = 40%.', 'Divide the producers by the total species.'],
        ['A woodland plot has 120 g of leaf litter. Decomposers break down 30 g in a month. What percentage of the leaf litter is broken down?', 25, '%', 0.1, '25', 'Percentage = 30 / 120 x 100 = 25%.', 'Divide the mass broken down by the starting mass.']
      ],
      choice: ['Evaluate which statement best explains why a food web is more useful than a single food chain for describing an ecosystem.', ['It shows multiple feeding relationships and how a change to one species can affect several others', 'It shows that decomposers do not need nutrients', 'It proves that energy is recycled in the ecosystem', 'It lists only the abiotic factors in the woodland'], 0, 'A food web shows many connected feeding relationships, so it shows interdependence and how a change in one population can affect others.', 'Look for the answer that shows multiple links.'],
      written: ['Explain how a change in one plant population could affect other organisms in a food web. (4 marks)', [
        ['A change in plants affects consumers that feed on them', ['consumers', 'herbivores', 'organisms that eat', 'feed on']],
        ['Fewer plants mean less food for herbivores', ['less food', 'fewer herbivores', 'herbivore numbers fall', 'starve']],
        ['Consumers higher up the food chain are affected too', ['higher up', 'carnivores', 'predators', 'secondary consumers']],
        ['Decomposers and the nutrient cycle also return fewer nutrients', ['decomposers', 'nutrient cycle', 'nutrients', 'soil fertility']]
      ], 4, 'If a plant population changes, consumers that feed on those plants are affected. Fewer plants mean less food for herbivores, so their numbers may fall. Carnivores and other predators higher up the food web then have less food too. Fewer plants also mean less dead material for decomposers, so fewer nutrients are returned to the soil.', 'Trace changes along the arrows in a food web.', 'Use the words producer, consumer and decomposer.'],
      recap: 'Ecosystems are made of biotic and abiotic parts; energy flows through food webs and nutrients are recycled by decomposers.'
    },
    {
      id: 'epping-forest-ecosystem-case-study', sec: 'p1-living', sp: ['3.1.2.1'], diff: 'core',
      title: 'Epping Forest case study: a UK deciduous woodland ecosystem',
      summary: 'UK case study of a deciduous woodland ecosystem: location, physical and human characteristics, food web and management by the City of London Corporation.',
      caseStudy: true, rich: true, caseStudyName: 'Epping Forest, UK',
      teach: 'Location: Epping Forest is an ancient deciduous woodland in Essex and greater London, about 20 km north-east of central London. It covers about 2,400 hectares and lies on London Clay with gravel hills, between Epping and London. Causes: the temperate maritime climate has warm summers and mild, wet winters, and the heavy clay soil holds water. These conditions support oak, beech, hornbeam and holly, with a rich food web of insects, birds, small mammals and fungi. The ecosystem is shaped by human history: centuries of coppicing, pollarding and grazing created open wood-pasture and old trees. Effects: the forest stores carbon, reduces flood risk, cools the local area and provides recreation for about one million visits a year; its many ancient trees are an important habitat. Responses: the City of London Corporation has managed the forest as a conservator since 1878. Its management includes a Site of Special Scientific Interest (SSSI) and nature reserve, pollarding old trees, coppicing, path and visitor management, and balancing conservation with recreation. Use a map of the forest, a climate graph for London and a food web diagram to support your answers.',
      examples: [
        'Location map. Step 1 find Epping Forest on a map of south-east England and mark central London to its south-west. Step 2 describe the location using distance and direction: about 20 km north-east of London. Step 3 explain what the map shows about the ecosystem: the forest is a green corridor close to a dense urban area, so many people use it.',
        'Food web diagram. Step 1 identify the producer, such as oak leaves and grass. Step 2 follow the arrows to insects, birds, voles and foxes. Step 3 explain interdependence: if a fungus disease reduces oak leaves, insects and the birds that eat them decline, while decomposers also have less dead material.',
        'Data table of visitor use. Step 1 read the number of visits and the months when they peak. Step 2 describe the pattern: visits are highest in summer when the weather is warm and dry. Step 3 explain the management response: paths, signs and wardens reduce trampling and litter at busy times.'
      ],
      terms: [
        ['deciduous', 'Tree that loses its leaves in autumn and grows them again in spring, such as oak and beech.', 'deciduous woodland'],
        ['food web', 'A network of interconnected food chains that shows feeding relationships in an ecosystem.', 'food webs'],
        ['interdependence', 'The way organisms in an ecosystem depend on each other for food, shelter and nutrients.', 'interdependent'],
        ['pollarding', 'A traditional woodland management method that cuts a tree above ground level so that new shoots grow and the tree lives longer.', 'pollard']
      ],
      facts: [
        ['Describe the location of Epping Forest.', 'about 20 km north-east of central London;in Essex and greater London;between Epping and London', 'Epping Forest is in Essex and greater London, about 20 km north-east of central London.', 'Use the map detail.'],
        ['Explain why Epping Forest supports a rich deciduous woodland ecosystem.', ['Warm, wet climate plus clay soil', 'temperate climate', 'clay soil holds water', 'warm summers and mild wet winters'], 'The temperate maritime climate and heavy clay soil give the woodland enough warmth and water for oak, beech and hornbeam.', 'Link climate and soil to plant growth.'],
        ['State one way the City of London Corporation manages Epping Forest.', 'pollarding;coppicing;visitor management;path management;SSSI protection', 'Management includes pollarding, coppicing, path and visitor management and SSSI protection.', 'Think about conservation work.'],
        ['Explain how Epping Forest benefits people who live in London.', 'recreation;exercise;tourism;flood risk reduction;cooling;carbon storage;wellbeing', 'People use the forest for recreation and exercise, and it also stores carbon, cools the area and reduces flood risk.', 'Think of ecosystem services.']
      ],
      calcs: [
        ['Epping Forest covers 2,400 hectares. A survey found that 96% is protected as SSSI. How many hectares is that?', 2304, 'hectares', 1, '2304', 'SSSI area = 2,400 x 0.96 = 2,304 hectares.', 'Multiply the total area by 0.96.'],
        ['A visitor survey recorded 1,200 visitors in a day. 35% arrived by public transport. How many arrived by public transport?', 420, 'visitors', 1, '420', 'Visitors by public transport = 1,200 x 0.35 = 420.', 'Find 35% of 1,200.']
      ],
      choice: ['Evaluate the best explanation of how the food web in Epping Forest shows interdependence.', ['Insects feed on oak leaves and birds feed on insects, so a fall in oak leaves affects several populations', 'Foxes make their own food from the Sun', 'Oak trees do not depend on decomposers', 'Food webs only show abiotic factors'], 0, 'A food web shows connected feeding relationships; if oak leaves decrease, insects and the birds that eat them are affected, which shows interdependence.', 'Follow the arrows to see who depends on whom.'],
      written: ['Evaluate how effectively Epping Forest is managed to protect its ecosystem while allowing people to use it. (9 marks)', [
        ['Location and characteristics: about 2,400 ha of ancient deciduous woodland north-east of London on heavy clay', ['epping', '2,400', 'deciduous', 'north-east', 'clay']],
        ['Ecosystem value: oak, beech and hornbeam, rich food web, carbon storage and flood risk reduction', ['oak', 'beech', 'food web', 'carbon', 'flood']],
        ['Management: City of London Corporation since 1878, SSSI, pollarding, coppicing and path management', ['city of london corporation', '1878', 'sssi', 'pollarding', 'coppicing', 'path']],
        ['Recreation pressure: about one million visits a year cause trampling, litter and path erosion', ['million', 'trampling', 'litter', 'erosion', 'visitors']],
        ['Evaluation: protection and visitor management reduce damage, but high visitor numbers and climate change still bring pressure', ['however', 'pressure', 'high visitor', 'climate change', 'still']]
      ], 4, 'Epping Forest is about 2,400 hectares of ancient deciduous woodland in Essex and greater London, about 20 km north-east of London on heavy clay. It supports oak, beech and hornbeam and a rich food web, stores carbon, reduces flood risk and cools the local area. The City of London Corporation has managed it since 1878, using its SSSI status, pollarding, coppicing and path and visitor management. However, about one million visits a year cause trampling, litter and path erosion, and climate change brings further pressure. Management is effective at balancing conservation and recreation, but high visitor numbers mean damage continues and more resources are needed.', 'Use point, evidence, explain and link. Finish with a clear judgement.', 'Give both management successes and pressures.'],
      recap: 'Epping Forest is an ancient deciduous woodland near London managed by the City of London Corporation for conservation, recreation and ecosystem services.'
    },
    {
      id: 'global-ecosystems-biomes', sec: 'p1-living', sp: ['3.1.2.1'], diff: 'core',
      title: 'Global ecosystems and biomes',
      summary: 'Learn what biomes are, the main global biomes and how latitude, climate and rainfall control their distribution.',
      teach: 'A biome is a large-scale ecosystem found across a broad region with a similar climate, such as tropical rainforest, hot desert, savanna, Mediterranean, temperate deciduous forest, coniferous forest or boreal forest, and tundra. The distribution of biomes is shown on a world map and is controlled mainly by climate. Latitude affects temperature: the tropics receive strong sunshine all year, while polar regions receive weak, slanting rays. Rainfall depends on pressure, winds and distance from the sea. Tropical rainforests occur near the Equator where the Intertropical Convergence Zone brings heavy rain. Hot deserts occur around 15 to 30 degrees north and south where sinking dry air causes low rainfall, including the Sahara and the Thar Desert. Temperate deciduous forests, such as Epping Forest, occur in mid-latitudes with warm summers and cold winters. Tundra and ice occur near the poles where temperatures are low and the ground is frozen. A climate graph for each biome links its temperature and rainfall to the vegetation and animals found there.',
      examples: [
        'Using a world biome map. Step 1 find the Equator and locate the band of tropical rainforest across South America, Africa and South-East Asia. Step 2 describe the pattern: rainforests form a belt near the Equator. Step 3 explain it: strong heating causes rising air and heavy rainfall, which supports dense forest.',
        'Reading a climate graph for a hot desert. Step 1 read the temperature line: summer is above 30 degrees C. Step 2 read the rainfall bars: most months have almost no rain. Step 3 link to the biome: low rainfall and high evaporation limit vegetation to sparse shrubs and drought-adapted plants.'
      ],
      terms: [
        ['biome', 'A large-scale ecosystem found across a broad region with a similar climate and vegetation.', 'biomes'],
        ['altitude', 'The height of a place above sea level; temperature falls as altitude increases.', 'altitudinal'],
        ['latitude', 'The distance north or south of the Equator, measured in degrees; it affects temperature and day length.', 'lines of latitude'],
        ['climate graph', 'A graph showing average monthly temperature and rainfall for a place.', 'climate graphs']
      ],
      facts: [
        ['Describe the pattern of tropical rainforest biomes on a world map.', 'a belt near the Equator;between the Tropics;near the Equator in South America Africa and South-East Asia', 'Tropical rainforests form a belt near the Equator, across South America, Africa and South-East Asia.', 'Use the equator as your reference line.'],
        ['Explain why hot deserts are found around 15 to 30 degrees north and south of the Equator.', 'sinking dry air;high pressure;little rainfall;dry descending air', 'Sinking dry air at high pressure reduces cloud formation and rainfall, creating hot deserts.', 'Think about high pressure and dry air.'],
        ['Which biome is found near the poles where the ground is permanently frozen?', 'tundra;polar;ice', 'Tundra and polar ice are cold biomes where the ground is frozen for much of the year.', 'Think of a cold treeless biome.'],
        ['Name one biome found in the UK.', 'temperate deciduous forest;temperate deciduous woodland;deciduous forest', 'The UK is mainly temperate deciduous forest, with some upland areas of moorland and mountains.', 'Think of oak and beech woodlands.']
      ],
      calcs: [
        ['A place receives 1,200 mm of rain in a year. 75% falls in the wet season. How many mm fall in the wet season?', 900, 'mm', 0.5, '900', 'Wet season rain = 1,200 x 0.75 = 900 mm.', 'Find 75% of 1,200.'],
        ['A climate graph shows 6 months with average temperatures above 20 degrees C. Express this as a percentage of the year.', 50, '%', 0.1, '50', '6 / 12 x 100 = 50%.', 'Out of 12 months, what fraction is 6?']
      ],
      choice: ['Evaluate which factor is the main reason why tundra has few trees.', ['Low temperatures and frozen ground limit tree growth and the growing season is short', 'There is too much sunlight for trees', 'The soil is too warm and dry', 'Tundra has too many grazing animals'], 0, 'Tundra has low temperatures, permafrost and a short growing season, so trees cannot grow.', 'Match the biome to its climate.'],
      written: ['Explain how latitude and rainfall influence the distribution of two different biomes. (4 marks)', [
        ['Latitude affects temperature and sunlight', ['latitude', 'temperature', 'sunlight', 'tropics', 'poles']],
        ['Tropical rainforests near the Equator have high rainfall all year', ['tropical rainforest', 'equator', 'heavy rain', 'high rainfall']],
        ['Hot deserts occur where sinking dry air gives low rainfall', ['hot desert', 'sinking dry air', 'low rainfall', 'high pressure']],
        ['Climate controls the type of vegetation and wildlife that can survive', ['vegetation', 'wildlife', 'climate', 'adapt']]
      ], 4, 'Latitude affects temperature and sunlight: the tropics receive strong sun all year while polar regions are cold. Near the Equator, rising air brings heavy rain all year, so tropical rainforests grow. Around 15 to 30 degrees north and south of the Equator, sinking dry air gives low rainfall, so hot deserts form. Climate therefore controls the vegetation and wildlife that can survive in each biome.', 'Name two biomes and link each to latitude or rainfall.', 'Use named place examples.'],
      recap: 'Biomes are large ecosystems controlled by climate; latitude and rainfall explain the pattern of rainforests, deserts, temperate forests and tundra.'
    },
    {
      id: 'tropical-rainforest-characteristics', sec: 'p1-living', sp: ['3.1.2.2'], diff: 'foundation',
      title: 'Tropical rainforest characteristics',
      summary: 'Learn the climate, soil, layered structure and biodiversity of tropical rainforest ecosystems.',
      teach: 'Tropical rainforests are found near the Equator, for example in the Amazon Basin, Congo Basin and South-East Asia. They have a hot, wet climate all year: temperatures stay around 25 to 28 degrees C and rainfall is high, often over 2,000 mm a year. A climate graph shows a straight temperature line and tall rainfall bars in every month. The soil, such as oxisol or latosol, is often leached by heavy rain, so nutrients are taken up quickly by plants or held in the litter and living biomass rather than in the soil. The forest is layered: emergents rise above the canopy, the canopy forms a dense roof, the understorey has smaller shade-tolerant trees, and the forest floor is dark and damp. There is high biodiversity, with more species per hectare than any other land biome. A nutrient cycle diagram shows rapid transfer between biomass, litter and soil, so nutrients are recycled quickly.',
      examples: [
        'Climate graph. Step 1 read the temperature line: it is almost flat at about 27 degrees C every month. Step 2 read the rainfall bars: every month has heavy rain. Step 3 explain the effect: continuous warmth and moisture allow plants to grow all year and support a dense evergreen forest.',
        'A forest structure diagram. Step 1 label the emergent layer, canopy, understorey and forest floor. Step 2 compare light levels: the most light is above the canopy and the least reaches the forest floor. Step 3 explain the effect: tall trees compete for light, and plants on the forest floor need adaptations for deep shade.'
      ],
      terms: [
        ['tropical rainforest', 'A dense, evergreen forest found near the Equator with high temperatures and heavy rainfall all year.', 'tropical rainforests'],
        ['biodiversity', 'The number and variety of living species in a particular area.', 'biodiverse'],
        ['canopy', 'The dense upper layer of a tropical rainforest formed by the crowns of tall trees.', 'canopies'],
        ['leaching', 'The process where heavy rain dissolves and washes nutrients out of the soil down into deeper layers.', 'leached']
      ],
      facts: [
        ['Describe the climate of a tropical rainforest.', 'hot and wet all year;high temperature and high rainfall every month;about 25 to 28 degrees C and over 2,000 mm rain a year', 'Tropical rainforests are hot and wet all year, often 25 to 28 degrees C with heavy rain every month.', 'Think about temperature and rainfall.'],
        ['Explain why rainforest soil is often low in nutrients.', 'heavy rain leaches nutrients out of the soil;nutrients are stored in the biomass;leaching by heavy rainfall', 'Heavy rain leaches nutrients out of the soil and plants quickly take up what remains, so most nutrients are stored in living biomass.', 'Link rainfall to leaching.'],
        ['Name one layer of a tropical rainforest.', 'emergent layer;canopy;understorey;forest floor', 'The layers are the emergent layer, canopy, understorey and forest floor.', 'Think from top to bottom.'],
        ['State one reason why tropical rainforests have high biodiversity.', 'hot and wet climate all year;many layers and habitats;plenty of light and water;long growing season', 'A warm, wet climate and many layers provide many habitats and food sources, supporting high biodiversity.', 'Think of climate and habitats.']
      ],
      calcs: [
        ['A rainforest receives 2,400 mm of rain in a year. If rain fell evenly, how many mm would fall each month on average?', 200, 'mm', 0.5, '200', 'Monthly rain = 2,400 / 12 = 200 mm.', 'Divide the annual rainfall by 12 months.'],
        ['A 1 hectare plot has 250 tree species. 40% are found in the canopy. How many species is that?', 100, 'species', 0.5, '100', 'Canopy species = 250 x 0.40 = 100.', 'Find 40% of 250.']
      ],
      choice: ['Evaluate why the canopy is important in a tropical rainforest ecosystem.', ['It blocks much of the sunlight, creating shaded habitats below and shelter for many species', 'It stops all rainfall from reaching the forest', 'It is where most nutrients are stored in the soil', 'It prevents trees from competing for light'], 0, 'The canopy forms a dense roof that blocks sunlight, creating shaded understorey habitats and shelter for wildlife.', 'Think about light and habitats.'],
      written: ['Describe the main characteristics of a tropical rainforest ecosystem. (4 marks)', [
        ['Hot, wet climate all year', ['hot and wet', 'high temperature', 'high rainfall', 'all year']],
        ['Layered structure with emergent, canopy, understorey and forest floor', ['emergent', 'canopy', 'understorey', 'forest floor', 'layers']],
        ['High biodiversity with many species', ['high biodiversity', 'many species', 'biodiversity']],
        ['Nutrient cycle is rapid; soils are leached and nutrients stored in biomass', ['leaching', 'leached', 'biomass', 'nutrient cycle']]
      ], 4, 'Tropical rainforests have a hot, wet climate all year. They have a layered structure with emergents, a dense canopy, an understorey and a dark forest floor. They have very high biodiversity, with many plant and animal species. Heavy rain leaches nutrients from the soil, so nutrients are recycled quickly and stored mainly in living biomass and litter.', 'Cover climate, structure, biodiversity and soils.', 'Use precise key terms.'],
      recap: 'Tropical rainforests are hot and wet all year, layered, biodiverse and have leached soils with a rapid nutrient cycle.'
    },
    {
      id: 'rainforest-interdependence-adaptations', sec: 'p1-living', sp: ['3.1.2.2'], diff: 'core',
      title: 'Rainforest interdependence and plant and animal adaptations',
      summary: 'Learn how plants and animals adapt to rainforest conditions and how organisms depend on each other.',
      teach: 'Rainforest organisms are closely interdependent: plants provide food and shelter, animals pollinate flowers and spread seeds, and decomposers recycle nutrients. Plants have adaptations to compete for light and survive heavy rain. Emergent trees grow very tall with straight trunks; the canopy spreads wide; lianas climb trees using them as support; epiphytes such as orchids grow on branches to reach light; leaves have drip tips so heavy rain runs off quickly; buttress roots support tall, shallow-rooted trees. Animals adapt in different ways: some are nocturnal to avoid heat and predators; some live high in the canopy and have strong limbs or gliding membranes; camouflage helps them hide among leaves; toucans have large beaks for reaching fruit. Removing one species or cutting trees can break these links. A diagram of the nutrient cycle and a table of adaptations help explain interdependence.',
      examples: [
        'Matching adaptations to problems. Step 1 state the challenge: heavy rain and low nutrients in the soil. Step 2 link the adaptation: buttress roots give support on shallow soil and drip-tip leaves shed water quickly. Step 3 explain the benefit: trees stay upright and leaves do not stay wet or break under the weight of water.',
        'Interdependence flow. Step 1 start with a fig tree producing fruit. Step 2 link to a toucan eating the fruit and spreading seeds in its droppings. Step 3 explain what happens if the tree is cut: the bird loses food and the seeds are not spread, so new trees may not grow.'
      ],
      terms: [
        ['adaptation', 'A feature of a plant or animal that helps it survive in its environment.', 'adaptations'],
        ['buttress root', 'A large, wing-like root at the base of a tall rainforest tree that gives support in shallow soil.', 'buttress roots'],
        ['epiphyte', 'A plant such as an orchid that grows on another plant to reach more light without taking nutrients from it.', 'epiphytes'],
        ['drip tip', 'A pointed leaf tip that lets heavy rain run off quickly, helping prevent damage and mould.', 'drip tips']
      ],
      facts: [
        ['Describe one adaptation of rainforest leaves to heavy rain.', 'drip tips;pointed tips;waxy surface;leaves shed water quickly', 'Drip tips let heavy rain run off leaves quickly, reducing damage and mould.', 'Think about water running off a leaf.'],
        ['Explain how buttress roots help a rainforest tree survive.', 'they support the tree on shallow soil;they hold the tall tree upright;support in shallow nutrient-poor soil', 'Buttress roots spread out widely to support tall trees that have shallow roots in nutrient-poor soil.', 'Think about support for a tall tree.'],
        ['Which adaptation helps a rainforest animal avoid the heat of the day?', 'being nocturnal;hiding in shade;moving at night', 'Many animals are nocturnal or rest in shade during the hottest part of the day.', 'Think about when it is cooler.'],
        ['Name one way animals help rainforest plants.', 'pollination;seed dispersal;eating fruit and spreading seeds', 'Animals pollinate flowers and spread seeds, helping plants reproduce.', 'Think about what animals do for flowers and seeds.']
      ],
      calcs: [
        ['A rainforest canopy is 35 m high and the understorey is 12 m high. How much higher is the canopy?', 23, 'm', 0.1, '23', 'Difference = 35 - 12 = 23 m.', 'Subtract the lower height from the higher height.'],
        ['A study found 80% of a sample of 150 rainforest animals were nocturnal. How many animals were nocturnal?', 120, 'animals', 1, '120', 'Nocturnal animals = 150 x 0.80 = 120.', 'Find 80% of 150.']
      ],
      choice: ['Evaluate which adaptation is most useful for a plant competing for light in the rainforest canopy.', ['Growing as an epiphyte on a branch to reach sunlight', 'Growing roots deep into the dark forest floor', 'Having very broad leaves on the forest floor', 'Staying dormant for most of the year'], 0, 'Epiphytes grow high on branches where they reach more light, which helps them compete in the canopy.', 'Which option gets the plant closer to sunlight?'],
      written: ['Explain how two adaptations help rainforest plants survive. (4 marks)', [
        ['Drip tips shed heavy rain quickly', ['drip tips', 'shed water', 'heavy rain', 'run off']],
        ['Buttress roots support tall trees in shallow soil', ['buttress roots', 'support', 'shallow soil', 'upright']],
        ['Epiphytes or lianas reach more light', ['epiphyte', 'liana', 'climb', 'reach light', 'more light']],
        ['Adaptations help survival and therefore maintain the ecosystem', ['survive', 'survival', 'ecosystem', 'compete']]
      ], 4, 'Drip tip leaves let heavy rain run off quickly, which helps prevent leaf damage and mould. Buttress roots spread widely and support tall trees in shallow, nutrient-poor soil. Epiphytes grow on branches and lianas climb trees to reach more light in the crowded canopy. These adaptations help plants survive and compete, which keeps the rainforest ecosystem working.', 'Name each adaptation and explain the problem it solves.', 'Use a plant adaptation for each point.'],
      recap: 'Rainforest plants and animals have adaptations for light, rain, shallow soils and predators, and are interdependent through food, pollination and seed dispersal.'
    },
    {
      id: 'rainforest-deforestation-causes', sec: 'p1-living', sp: ['3.1.2.2'], diff: 'core',
      title: 'Causes of tropical rainforest deforestation',
      summary: 'Learn the human and economic causes of rainforest deforestation, including logging, farming, oil palm, mining, roads, HEP and settlement.',
      teach: 'Deforestation is the permanent loss of forest cover, usually by cutting or burning trees. Tropical rainforest is cleared for several reasons. Commercial logging removes valuable timber such as mahogany and teak. Population growth and government resettlement schemes move people into the forest, where they clear land for small farms. Commercial cattle ranching needs large areas of pasture. Oil palm, soya and other cash-crop plantations replace forest with monoculture. Mining for gold, iron ore and other minerals clears land and pollutes rivers. Roads cut through the forest and open remote areas to loggers, miners and settlers. Hydroelectric power (HEP) schemes flood forest behind dams, and new settlements, ranches and quarries add to the loss. A graph of annual forest loss and a map of forest cover change can show the rate and location of deforestation. The causes are often linked, because a new road can lead to logging, then farming and settlement.',
      examples: [
        'Using a forest loss graph. Step 1 read the trend from 2000 to 2020: the line rises, showing more forest lost per year. Step 2 read the cause bars beside it: cattle and palm oil make up the largest share. Step 3 explain the pattern: growing global demand for meat and palm oil encourages more forest clearance.',
        'Cause chain for a new road. Step 1 start with a road built through the forest. Step 2 show the links: loggers and miners use the road, then settlers clear land along it for farms. Step 3 explain the outcome: forest is fragmented and deforestation spreads deeper into the forest.'
      ],
      terms: [
        ['deforestation', 'The permanent removal or cutting down of forest, often to use the land for something else.', 'clear forest'],
        ['logging', 'The cutting down of trees for their wood, either selectively or by clear-felling.', 'commercial logging'],
        ['monoculture', 'Growing only one crop type over a large area, such as an oil palm plantation.', 'monocultures'],
        ['cash crop', 'A crop grown to be sold for money rather than eaten by the farmer\'s family.', 'cash crops']
      ],
      facts: [
        ['Describe two causes of tropical rainforest deforestation.', 'logging and cattle ranching;oil palm plantations and mining;roads and settlement;population growth and farming', 'Causes include commercial logging, cattle ranching, oil palm plantations, mining, roads, HEP and settlement.', 'Think of big land uses.'],
        ['Explain why building roads can increase deforestation.', 'roads open up remote forest to loggers miners and farmers;roads give access to forest;settlers move along roads', 'Roads give loggers, miners and settlers access to remote forest and make it easier to remove timber and clear land.', 'Link transport to access.'],
        ['Which crop is a major cause of deforestation in South-East Asia?', 'oil palm;palm oil;soya;rubber', 'Oil palm plantations are a major cause of deforestation in Malaysia and Indonesia.', 'Think of a crop used in many foods and soaps.'],
        ['State one reason why governments encourage forest clearance.', 'to earn money from timber and exports;to make space for farms and jobs;to build roads and settle people;economic development', 'Governments may encourage clearance to earn export income, create jobs and make space for farming and infrastructure.', 'Think about economic development.']
      ],
      calcs: [
        ['A rainforest area was 50,000 km2. 15% was cleared. How many km2 were cleared?', 7500, 'km2', 1, '7500', 'Cleared area = 50,000 x 0.15 = 7,500 km2.', 'Find 15% of 50,000.'],
        ['A country lost 4,000 km2 of forest in 2010 and 5,000 km2 in 2011. Calculate the percentage increase.', 25, '%', 0.1, '25', 'Increase = 1,000 km2. Percentage increase = 1,000 / 4,000 x 100 = 25%.', 'Find the increase, divide by the original, then multiply by 100.']
      ],
      choice: ['Evaluate which cause is most directly linked to global demand for food.', ['Commercial cattle ranching and oil palm plantations', 'Building new national parks', 'Planting native trees in gaps', 'Reducing paper use in schools'], 0, 'Cattle ranching and oil palm plantations clear forest to produce meat and palm oil for global markets.', 'Which option produces food sold around the world?'],
      written: ['Explain the human causes of tropical rainforest deforestation. (6 marks)', [
        ['Commercial logging for valuable timber', ['logging', 'timber', 'mahogany', 'teak']],
        ['Farming, including cattle ranching and cash crops such as oil palm or soya', ['cattle', 'ranching', 'oil palm', 'soya', 'farming', 'cash crop']],
        ['Population growth and settlement put pressure on land', ['population growth', 'settlement', 'resettled', 'farmers']],
        ['Mining and energy projects such as HEP and roads open up the forest', ['mining', 'HEP', 'hydroelectric', 'roads', 'dams']],
        ['These causes are linked and driven by demand for timber, food and minerals', ['demand', 'profit', 'export', 'linked', 'money']]
      ], 4, 'Commercial logging clears valuable timber such as mahogany and teak. Farming is a major cause: cattle ranching and cash crops such as oil palm and soya need large areas of land. Population growth and government resettlement schemes bring more people into the forest to clear small farms. Mining, hydroelectric dams and new roads open up remote forest and encourage loggers, miners and settlers. These causes are linked and are driven by demand for timber, food, minerals and profit.', 'Group causes into logging, farming, mining, roads, HEP and settlement.', 'Add a named example for one cause.'],
      recap: 'Deforestation is caused by logging, farming, ranching, plantations, mining, roads, HEP and settlement, all driven by demand for land and resources.'
    },
    {
      id: 'malaysia-rainforest-case-study', sec: 'p1-living', sp: ['3.1.2.2'], diff: 'stretch',
      title: 'Malaysia tropical rainforest case study: deforestation and management',
      summary: 'Case study of tropical rainforest in Malaysia: location, causes of deforestation, effects on people and environment, and sustainable management.',
      caseStudy: true, rich: true, caseStudyName: 'Malaysia tropical rainforest',
      teach: 'Location: Malaysia is in South-East Asia and has two main parts: Peninsular Malaysia and East Malaysia on the island of Borneo (Sarawak and Sabah). Its equatorial climate supports ancient tropical rainforest with high biodiversity, including orangutans, proboscis monkeys and more than 1,000 tree species. Causes: since the 1970s rainforest has been cleared for commercial logging, oil palm and rubber plantations, mining, settlement and infrastructure. In Sarawak, hydroelectric dams such as Bakun flooded forest, while logging roads opened remote areas. Effects: logging and plantations destroy habitats and reduce biodiversity; orangutans lose forest homes. Removing trees exposes soil to heavy rain, causing soil erosion, landslides and silt in rivers, which increases flood risk. Forest clearance also releases carbon dioxide, worsening climate change, and affects indigenous Penan communities who rely on the forest. Responses: Malaysia has created national parks and protected areas, promoted selective logging rather than clear-felling, replanted native trees and used Sustainable Forest Management. Ecotourism, such as visits to national parks and wildlife reserves, provides income from living forest. International pressure and certification, such as the Forest Stewardship Council (FSC), encourage sustainable timber. Use a map of Malaysia, a graph of forest loss and a table of management methods in your answers.',
      examples: [
        'Location map. Step 1 find Malaysia on a map of South-East Asia. Step 2 identify Peninsular Malaysia and the states of Sarawak and Sabah on Borneo. Step 3 describe the pattern: rainforest covers both regions, and much clearance has occurred in lowland areas near roads and the coast.',
        'Deforestation cause and effect chain. Step 1 start with global demand for palm oil and timber. Step 2 link to clearance: forest is logged and burnt for plantations. Step 3 show effects: habitat loss for orangutans, soil erosion after heavy rain, silt in rivers and carbon release. Step 4 suggest a response: FSC certification and protected forest reserves limit damage.',
        'Evaluating management. Step 1 describe selective logging: only mature trees are cut and transport routes are planned. Step 2 explain benefits: canopy cover remains and fewer trees are damaged. Step 3 evaluate limits: oil palm still offers high profits, and illegal logging and forest fires still damage forest.'
      ],
      terms: [
        ['selective logging', 'Cutting only selected mature trees in an area while leaving most of the forest canopy standing.', 'selective felling'],
        ['ecotourism', 'Low-impact tourism that conserves the environment and benefits local people, often using wildlife and landscapes.', 'eco-tourism'],
        ['sustainable forest management', 'Managing forest so that timber and other products are used without long-term damage to the ecosystem.', 'sustainable management'],
        ['reservoir', 'An artificial lake created behind a dam to store water for hydroelectric power or supply.', 'reservoirs']
      ],
      facts: [
        ['Describe where Malaysia is located.', 'South-East Asia;Peninsular Malaysia and Borneo;Sarawak and Sabah', 'Malaysia is in South-East Asia, with Peninsular Malaysia and East Malaysia on Borneo (Sarawak and Sabah).', 'Name the region and the island of Borneo.'],
        ['Explain why deforestation in Malaysia causes soil erosion.', 'removing trees exposes soil to heavy rain;roots no longer hold soil;heavy rainfall washes soil away', 'Removing tree cover exposes soil to heavy equatorial rain and roots no longer hold it, so soil is washed away.', 'Link tree removal to heavy rain.'],
        ['State one effect of deforestation on wildlife in Malaysia.', 'habitat loss;orangutans lose homes;loss of biodiversity;species become endangered', 'Deforestation destroys habitats and reduces biodiversity, threatening orangutans and other species.', 'Think about loss of habitat.'],
        ['Name one management method used to make Malaysian forestry more sustainable.', 'selective logging;ecotourism;replanting;FSC certification;national parks;protected areas', 'Management includes selective logging, national parks, replanting, ecotourism and FSC certification.', 'Think about using forest without destroying it.']
      ],
      calcs: [
        ['A Malaysian state has 120,000 km2 of land. 25% is protected forest. How many km2 is protected?', 30000, 'km2', 1, '30000', 'Protected forest = 120,000 x 0.25 = 30,000 km2.', 'Find 25% of 120,000.'],
        ['A wildlife survey found 90 orangutans before logging and 54 after logging. Calculate the percentage decrease.', 40, '%', 0.1, '40', 'Decrease = 90 - 54 = 36. Percentage decrease = 36 / 90 x 100 = 40%.', 'Find the decrease, divide by the original number, then multiply by 100.']
      ],
      choice: ['Evaluate which management strategy is most likely to protect biodiversity in Malaysian rainforest while still providing income.', ['Ecotourism in protected national parks, because it earns money from wildlife without clear-felling forest', 'Clear-felling all old trees and replanting with oil palm', 'Building more logging roads through remote forest', 'Flooding more forest behind new hydroelectric dams'], 0, 'Ecotourism in protected parks can earn income from wildlife and forest while keeping the forest standing, unlike clear-felling, roads or dams.', 'Look for an option that keeps forest alive and earns money.'],
      written: ['Evaluate the effectiveness of Malaysia\'s strategies for managing tropical rainforest sustainably. (9 marks)', [
        ['Location: Malaysia in South-East Asia, Peninsular Malaysia and Sarawak and Sabah on Borneo', ['malaysia', 'south-east asia', 'borneo', 'sarawak', 'sabah']],
        ['Causes: logging, oil palm and rubber plantations, mining, HEP dams and roads', ['logging', 'oil palm', 'rubber', 'mining', 'bakun', 'roads']],
        ['Effects: habitat and biodiversity loss, soil erosion, landslides, flooding and carbon release', ['orangutan', 'habitat', 'soil erosion', 'flood', 'carbon', 'biodiversity']],
        ['Responses: national parks, selective logging, replanting, ecotourism and FSC certification', ['national park', 'selective logging', 'replant', 'ecotourism', 'fsc']],
        ['Evaluation: these reduce damage, but demand for palm oil and timber and illegal logging still cause loss', ['however', 'still', 'demand', 'illegal', 'profit']]
      ], 4, 'Malaysia is in South-East Asia, with Peninsular Malaysia and Sarawak and Sabah on Borneo. Rainforest is cleared for logging, oil palm and rubber plantations, mining, roads and hydroelectric dams such as Bakun. Effects include habitat loss for orangutans, reduced biodiversity, soil erosion, landslides, flooding and carbon release. Responses include national parks, selective logging, replanting, ecotourism and FSC certification. These strategies reduce damage because they keep forest standing and earn income from it, but demand for palm oil and timber, along with illegal logging, still causes loss, so management is only partly effective.', 'Cover location, causes, effects, responses and a judgement.', 'Use specific named examples and evaluate both successes and limits.'],
      recap: 'Malaysia has cleared rainforest for logging, plantations, mining and HEP, causing habitat loss and erosion; national parks, selective logging, ecotourism and FSC certification aim to manage it sustainably.'
    },
    {
      id: 'rainforest-deforestation-impacts', sec: 'p1-living', sp: ['3.1.2.2'], diff: 'core',
      title: 'Impacts of tropical rainforest deforestation',
      summary: 'Learn the local, national and global effects of rainforest loss on soil, water, biodiversity, climate and people.',
      teach: 'Deforestation has effects at local, national and global scales. Locally, removing trees exposes soil to heavy rain, so soil erosion increases and nutrients are washed away. Without roots and leaf litter, rainwater runs quickly into rivers, raising flood risk and causing landslides on steep slopes. Rivers carry more silt, which damages water quality and can clog dams. Habitats are destroyed, so biodiversity falls and species such as orangutans and jaguars are threatened. Indigenous people lose homes, food, medicine and culture. Nationally, countries may gain income from timber, palm oil and minerals, but lose long-term forest resources and face damage to farming and water supplies. Globally, forests absorb carbon dioxide; burning and decay release stored carbon, adding to greenhouse gases and climate change. Rainforests also influence rainfall and local climate. A before-and-after photograph, a table of effects and a graph of carbon emissions help describe and explain these impacts.',
      examples: [
        'Scales table. Step 1 list local effects: soil erosion, floods, lost habitat. Step 2 list national effects: income from timber, but lost resources and damaged farms. Step 3 list global effects: carbon dioxide release and climate change. Step 4 explain why the same clearance can be positive for some people and negative for others.',
        'Interpreting a before-and-after photograph. Step 1 describe the change: dense forest cover in the first image, bare brown slopes in the second. Step 2 infer the process: exposed soil is eroded by heavy rain. Step 3 explain the consequence: muddy rivers and higher flood risk downstream.'
      ],
      terms: [
        ['soil erosion', 'The wearing away and removal of fertile topsoil by water, wind or gravity.', 'eroded'],
        ['silt', 'Fine soil particles carried in river water and deposited on the river bed or on land.', 'siltation'],
        ['carbon sink', 'A store such as a forest or ocean that absorbs more carbon dioxide than it releases.', 'carbon sinks'],
        ['indigenous people', 'The original inhabitants of an area, who often depend on the forest for food, shelter and culture.', 'indigenous communities']
      ],
      facts: [
        ['Describe one local effect of rainforest deforestation on soil.', 'soil erosion;nutrients washed away;exposed soil is eroded by heavy rain;landslides', 'Deforestation exposes soil to heavy rain, causing soil erosion, loss of nutrients and landslides.', 'Think about soil on bare slopes.'],
        ['Explain why deforestation can increase flood risk.', 'fewer trees means less water is taken up by roots;rainwater runs quickly into rivers;exposed soil cannot absorb water', 'Trees take up water and slow runoff. Without them, rainwater runs quickly into rivers and floods are more likely.', 'Link rainfall, roots and runoff.'],
        ['Give one global effect of tropical deforestation.', 'release of carbon dioxide;climate change;loss of biodiversity;reduced carbon storage', 'Deforestation releases carbon dioxide into the atmosphere and reduces carbon storage, adding to climate change.', 'Think about greenhouse gases.'],
        ['State one effect of deforestation on indigenous people.', 'loss of homes and land;loss of food sources;loss of medicine;loss of culture', 'Indigenous people can lose their homes, food sources, medicinal plants and culture when forest is cleared.', 'Think about people who live in the forest.']
      ],
      calcs: [
        ['A cleared forest area of 2,000 km2 was storing 150 tonnes of carbon per km2. How many tonnes of carbon were stored there?', 300000, 'tonnes', 1, '300000', 'Total carbon = 2,000 x 150 = 300,000 tonnes.', 'Multiply area by carbon stored per km2.'],
        ['A river normally carries 20 units of sediment. After deforestation it carries 55 units. Calculate the percentage increase.', 175, '%', 0.1, '175', 'Increase = 55 - 20 = 35. Percentage increase = 35 / 20 x 100 = 175%.', 'Find the increase, divide by the original, then multiply by 100.']
      ],
      choice: ['Evaluate which group is most likely to lose food, medicine and culture when rainforest is cleared.', ['Indigenous people who live in the forest', 'International buyers of palm oil', 'Timber companies that sell logs', 'Tourists visiting a nearby city'], 0, 'Indigenous people rely directly on forest plants and animals for food, medicine, shelter and culture, so clearance threatens those resources.', 'Who depends most directly on the living forest?'],
      written: ['Evaluate the effects of tropical rainforest deforestation on people and the environment. (9 marks)', [
        ['Soil erosion and nutrient loss on cleared land', ['soil erosion', 'nutrients', 'exposed soil', 'landslides']],
        ['Increased flood risk and silt in rivers', ['flood', 'silt', 'runoff', 'rivers']],
        ['Biodiversity loss and habitat destruction', ['biodiversity', 'habitat', 'extinct', 'orangutan', 'species']],
        ['Indigenous people lose homes, food and culture', ['indigenous', 'homes', 'food', 'culture', 'penan']],
        ['Global carbon release and climate change, plus economic gains for some', ['carbon', 'climate change', 'income', 'economic', 'timber', 'jobs']]
      ], 4, 'Deforestation exposes soil to heavy rain, causing soil erosion, nutrient loss and landslides. Fewer trees mean rainwater runs quickly into rivers, increasing flood risk and adding silt that damages water quality. Habitats are destroyed and biodiversity falls, while indigenous people lose homes, food sources, medicine and culture. Globally, burning and decaying trees release stored carbon, adding to climate change. However, clearance can bring income, jobs and exports from timber, palm oil and minerals, so the effects are mixed.', 'Organise effects into local, national and global, and for people and environment.', 'Add a judgement about who gains and who loses.'],
      recap: 'Deforestation causes soil erosion, floods, lost biodiversity and harm to indigenous people, and releases carbon globally.'
    },
    {
      id: 'rainforest-sustainable-management', sec: 'p1-living', sp: ['3.1.2.2'], diff: 'stretch',
      title: 'Sustainable management of tropical rainforests',
      summary: 'Learn strategies for managing rainforests sustainably: selective logging, replanting, ecotourism, conservation, certification and international action.',
      teach: 'Sustainable management means using a resource without damaging it for future generations. Rainforests can be managed in several ways. Selective logging cuts only mature trees and leaves the canopy mostly intact, reducing damage. Replanting and replanting native species helps regenerate forest. Ecotourism brings income from wildlife and landscapes while keeping forest standing, if visitor numbers are controlled. Conservation areas and national parks protect the most valuable habitats, and indigenous reserves give local people rights to manage their land. Certification such as the Forest Stewardship Council (FSC) label tells buyers that timber comes from responsibly managed forest. Agroforestry combines crops with trees, and reducing debt or paying for ecosystem services can make conservation more affordable. International agreements, such as REDD+ schemes that pay for reducing emissions from deforestation, also aim to protect forest. Each strategy has strengths and limits. Selective logging still damages some trees and soil, ecotourism can bring litter and disturbance, and certification can be hard to enforce.',
      examples: [
        'Evaluating selective logging. Step 1 describe it: only mature trees are felled and routes are planned to limit damage. Step 2 explain the advantage: canopy cover remains, so soil is protected and wildlife habitats are partly kept. Step 3 evaluate the limit: heavy machinery still compacts soil and opens tracks, and illegal logging can continue.',
        'Comparing management strategies in a table. Step 1 list ecotourism and its aim: earn income from wildlife. Step 2 list a strength: local people gain jobs. Step 3 list a weakness: too many visitors disturb animals. Step 4 make a judgement about which strategy depends most on effective regulation.'
      ],
      terms: [
        ['sustainable management', 'Using resources in a way that meets present needs without preventing future generations from using them.', 'sustainability'],
        ['agroforestry', 'Growing trees together with crops or livestock on the same land, which protects soil and provides income.', 'agroforestry systems'],
        ['FSC certification', 'A label showing that timber or paper comes from a forest managed to protect people and the environment.', 'forest stewardship council'],
        ['REDD+', 'An international scheme that pays countries to reduce carbon emissions by protecting and restoring forests.', 'reducing emissions from deforestation']
      ],
      facts: [
        ['Describe what selective logging involves.', 'cutting only selected mature trees;leaving most of the canopy;planning routes to reduce damage', 'Selective logging cuts only mature trees and leaves most of the canopy in place.', 'Think about cutting a few trees, not all.'],
        ['Explain how ecotourism can help protect rainforest.', 'it earns income from wildlife and landscape;local people gain jobs;forest is worth more standing than cleared', 'Ecotourism earns income from living forest and gives local people jobs, so the forest is worth more standing than cleared.', 'Link income to conservation.'],
        ['Name one way consumers can help protect rainforest.', 'buy FSC certified wood or paper;avoid unsustainable palm oil;reduce paper use;support sustainable products', 'Consumers can buy FSC-certified wood and sustainable palm oil, and reduce paper use.', 'Think about labels on products.'],
        ['State one limitation of sustainable forest management.', 'hard to enforce;illegal logging continues;costs money;monitoring is difficult', 'Sustainable management can be expensive and hard to enforce, and illegal logging can continue.', 'Think about why rules are hard to apply.']
      ],
      calcs: [
        ['A forest reserve of 5,000 km2 has 30% set aside as strict conservation. How many km2 is that?', 1500, 'km2', 1, '1500', 'Conservation area = 5,000 x 0.30 = 1,500 km2.', 'Find 30% of 5,000.'],
        ['A timber company logs 240 trees. 25% are left as seed trees. How many trees are left?', 60, 'trees', 0, '60', 'Seed trees left = 240 x 0.25 = 60.', 'Find 25% of 240.']
      ],
      choice: ['Evaluate which strategy best combines protecting wildlife with providing local income.', ['Ecotourism in a community-managed reserve', 'Clear-felling forest for a single palm oil estate', 'Building a new road through untouched forest', 'Burning forest to create cattle pasture'], 0, 'Community-managed ecotourism can protect wildlife while providing local income and jobs, unlike the destructive options.', 'Look for a strategy that earns money without clearing forest.'],
      written: ['Evaluate the effectiveness of strategies used to manage tropical rainforests sustainably. (9 marks)', [
        ['Selective logging and replanting reduce damage and help forest recovery', ['selective logging', 'replant', 'canopy']],
        ['Ecotourism and conservation areas protect forest and provide income', ['ecotourism', 'conservation', 'national park', 'income', 'jobs']],
        ['FSC certification, agroforestry and REDD+ encourage responsible use', ['fsc', 'agroforestry', 'redd', 'certification']],
        ['Limitations include cost, illegal logging, weak enforcement and visitor damage', ['cost', 'illegal logging', 'enforcement', 'expensive', 'limit', 'damage']],
        ['Overall, a combination of strategies is needed because no single method is enough', ['combination', 'range', 'however', 'judgement', 'most effective']]
      ], 4, 'Selective logging and replanting reduce damage and help forest recovery, while ecotourism and conservation areas protect forest and provide income and jobs. FSC certification, agroforestry and REDD+ encourage responsible use. However, these strategies cost money and can be hard to enforce, and illegal logging and visitor pressure can still cause damage. Overall, sustainable management works best when several strategies are combined with strong laws, local involvement and support from consumers.', 'Describe strategies, then evaluate strengths and limits.', 'Finish with a judgement about a combination of strategies.'],
      recap: 'Rainforests can be managed sustainably through selective logging, replanting, ecotourism, conservation, certification and REDD+, though enforcement and cost limit success.'
    },
    {
      id: 'hot-desert-characteristics-adaptations', sec: 'p1-living', sp: ['3.1.2.3'], diff: 'foundation',
      title: 'Hot desert characteristics and adaptations',
      summary: 'Learn the climate, soil, vegetation and animal adaptations of hot desert ecosystems.',
      teach: 'Hot deserts are found around 15 to 30 degrees north and south of the Equator, where sinking dry air causes high pressure and very low rainfall. They have less than 250 mm of rain a year, hot days and cold nights, and a large daily temperature range because clear skies let heat escape at night. A climate graph shows a high temperature line and very short or absent rainfall bars. Soils are thin, sandy or stony, often salty and low in organic matter. Vegetation is sparse and adapted to drought: cacti have thick stems that store water and spines instead of leaves to reduce water loss; some plants have long roots or grow quickly after rain and flower before the ground dries. Animals adapt too: camels store fat in humps and can go days without water; kangaroo rats stay underground by day and come out at night; many animals have pale colouring for camouflage and to reflect heat. A map of hot deserts and a climate graph help explain these conditions.',
      examples: [
        'Climate graph. Step 1 read the temperature line: summer temperatures are above 35 degrees C and winters are mild. Step 2 read the rainfall bars: almost every month has very little rain. Step 3 explain the ecosystem: plants need deep roots or water storage to survive drought, and animals shelter from daytime heat.',
        'Adaptation table. Step 1 state the challenge: extreme heat and little water by day. Step 2 link the adaptation: a kangaroo rat lives in a burrow and is nocturnal. Step 3 explain the benefit: it avoids heat and loses less water, so it survives in the desert.'
      ],
      terms: [
        ['hot desert', 'A dry ecosystem with very low rainfall, high daytime temperatures and sparse, drought-adapted vegetation.', 'hot deserts'],
        ['drought', 'A long period with much less rainfall than normal, causing water shortages.', 'droughts'],
        ['nocturnal', 'Active at night rather than during the day, often to avoid heat and predators.', 'nocturnal animals'],
        ['succulent', 'A plant with thick, fleshy parts that store water, such as a cactus.', 'succulents']
      ],
      facts: [
        ['Describe the climate of a hot desert.', 'very low rainfall;less than 250 mm rain a year;hot days and cold nights;high temperatures', 'Hot deserts have very low rainfall, often under 250 mm a year, hot days and cold nights.', 'Think about rain and temperature range.'],
        ['Explain how a cactus is adapted to survive in a hot desert.', 'thick stems store water;spines reduce water loss;spines protect from animals;long roots take up water', 'A cactus stores water in its thick stem and has spines instead of leaves to reduce water loss.', 'Think about storing water and reducing loss.'],
        ['Why do many desert animals come out at night?', 'to avoid daytime heat;to reduce water loss;it is cooler at night', 'Many desert animals are nocturnal to avoid the extreme daytime heat and reduce water loss.', 'Think about when it is cooler.'],
        ['State one reason why desert soils are poor for plants.', 'thin soil;low in organic matter;salty;little water;nutrients are scarce', 'Desert soils are thin, sandy or stony, low in organic matter and often salty, with little water.', 'Think about soil and water.']
      ],
      calcs: [
        ['A desert has 180 mm of rain in a year. 60% falls in one month. How many mm falls in that month?', 108, 'mm', 0.5, '108', 'Rain in that month = 180 x 0.60 = 108 mm.', 'Find 60% of 180.'],
        ['A desert has a daytime temperature of 42 degrees C and a night temperature of 18 degrees C. What is the daily temperature range?', 24, 'degrees C', 0.1, '24', 'Range = 42 - 18 = 24 degrees C.', 'Subtract the night temperature from the day temperature.']
      ],
      choice: ['Evaluate which adaptation is most useful for a desert plant that must survive a long drought.', ['Storing water in a thick succulent stem', 'Growing very wide, thin leaves', 'Growing only in the shade of tall trees', 'Flowering every day of the year'], 0, 'A thick succulent stem stores water during rain so the plant can survive long dry periods.', 'Which option keeps water for later?'],
      written: ['Describe the characteristics of a hot desert ecosystem and explain one plant or animal adaptation. (4 marks)', [
        ['Very low rainfall and high temperatures', ['low rainfall', 'less than 250 mm', 'hot', 'high temperature']],
        ['Thin, sandy or stony soils and sparse vegetation', ['thin soil', 'sandy', 'stony', 'sparse']],
        ['Plant adaptation such as cactus spines or water storage', ['cactus', 'spines', 'store water', 'succulent']],
        ['Animal adaptation such as nocturnal behaviour or pale colouring', ['nocturnal', 'burrow', 'pale', 'camel', 'camouflage']]
      ], 4, 'Hot deserts have very low rainfall, high daytime temperatures and cold nights. Soils are thin, sandy or stony and vegetation is sparse. Cacti are adapted with thick stems that store water and spines that reduce water loss. Many animals are nocturnal or burrow underground to escape the heat, and some have pale colouring for camouflage.', 'Describe climate and soils, then explain one adaptation.', 'Use named examples such as a cactus or camel.'],
      recap: 'Hot deserts have under 250 mm of rain a year, thin soils and sparse vegetation; plants and animals are adapted to heat and drought.'
    },
    {
      id: 'thar-desert-case-study', sec: 'p1-living', sp: ['3.1.2.3'], diff: 'core',
      title: 'Thar Desert case study: opportunities, challenges and management',
      summary: 'Case study of the Thar Desert in India and Pakistan: location, development opportunities, pressures, desertification and management responses.',
      caseStudy: true, rich: true, caseStudyName: 'Thar Desert, India and Pakistan',
      teach: 'Location: the Thar Desert lies mainly in north-west India (Rajasthan) and south-east Pakistan. It covers about 200,000 km2 and has fewer than 250 mm of rain a year, with very hot summers, cool winters and sandy soils. About 30 million people live there, making it one of the most densely populated deserts in the world. Causes: the desert has valuable resources and development opportunities. Farming is possible with irrigation, especially from the Indira Gandhi Canal. Minerals such as gypsum, lignite and limestone are mined, and the desert has wind and solar energy potential. Tourism, including Jaisalmer fort and desert safaris, brings income, and roads and railways link settlements. Effects: extreme heat, water scarcity and unreliable rainfall make farming difficult. Overgrazing by cattle and goats, overcultivation, tree cutting for fuel and climate change strip vegetation and cause desertification, turning land into desert. Responses: irrigation and water harvesting, such as johads and tanks, store rainwater; sand fences and shelterbelts of trees reduce wind erosion; terraces and grazing controls protect soil; renewable energy and sustainable tourism diversify income. Use a map of the Thar Desert, a climate graph and a table of opportunities and challenges.',
      examples: [
        'Location map and climate graph. Step 1 locate the Thar Desert across the India-Pakistan border in Rajasthan and Sindh. Step 2 read the climate graph: very low rainfall and temperatures above 35 degrees C in summer. Step 3 link to opportunities: strong sunshine suits solar power, but low rainfall means farming needs irrigation.',
        'Opportunity and challenge table. Step 1 list opportunities: mining, farming with canal irrigation, tourism, wind and solar energy. Step 2 list challenges: water scarcity, extreme heat, desertification and poor transport. Step 3 explain the link: the same resources that bring income can damage soil and vegetation if managed poorly.',
        'Management evaluation. Step 1 describe the Indira Gandhi Canal and rainwater harvesting. Step 2 explain benefits: more water for crops and drinking. Step 3 evaluate limits: canals can raise the water table and make soil salty, and water harvesting depends on erratic rain.'
      ],
      terms: [
        ['desertification', 'The process by which fertile land becomes desert, usually because of drought, overgrazing, overcultivation or deforestation.', 'land degradation'],
        ['water harvesting', 'Collecting and storing rainwater, for example in tanks, ponds or johads, for later use.', 'rainwater harvesting'],
        ['shelterbelt', 'A line or belt of trees planted to reduce wind speed and protect soil from wind erosion.', 'shelterbelts'],
        ['irrigation', 'Supplying water to farmland by canals, pipes or other methods to help crops grow.', 'irrigated']
      ],
      facts: [
        ['Describe the location of the Thar Desert.', 'north-west India and south-east Pakistan;Rajasthan and Sindh;across the India-Pakistan border', 'The Thar Desert is mainly in north-west India (Rajasthan) and south-east Pakistan (Sindh).', 'Name the two countries and region.'],
        ['Explain one opportunity for development in the Thar Desert.', 'irrigation provides water for farming;mining for minerals such as gypsum and lignite;tourism brings income;wind and solar energy;roads and railways', 'Irrigation provides water for farming, and minerals, renewable energy, tourism and transport also provide opportunities.', 'Think about resources and jobs.'],
        ['State one cause of desertification in the Thar Desert.', 'overgrazing;overcultivation;cutting trees for fuel;drought;climate change', 'Overgrazing, overcultivation, fuel wood cutting and drought strip vegetation and cause desertification.', 'Think about pressures on soil and plants.'],
        ['Name one management response to desertification in the Thar Desert.', 'water harvesting;johads;sand fences;shelterbelts;grazing control;tree planting;canal irrigation', 'Responses include water harvesting, johads, sand fences, shelterbelts, grazing control and tree planting.', 'Think about storing water and protecting soil.']
      ],
      calcs: [
        ['The Thar Desert covers 200,000 km2. If 12% is irrigated farmland, how many km2 is that?', 24000, 'km2', 1, '24000', 'Irrigated area = 200,000 x 0.12 = 24,000 km2.', 'Find 12% of 200,000.'],
        ['A village needs 60,000 litres of water a day. A johad stores 450,000 litres. For how many days could it supply the village?', 7.5, 'days', 0.1, '7.5', 'Days = 450,000 / 60,000 = 7.5 days.', 'Divide the stored water by the daily need.']
      ],
      choice: ['Evaluate which strategy best helps farmers in the Thar Desert reduce the risk of desertification.', ['Planting shelterbelts and controlling grazing to protect soil', 'Increasing the number of goats on sparse grassland', 'Cutting more trees for fuel and cooking', 'Removing all vegetation to grow more crops'], 0, 'Shelterbelts reduce wind speed and soil erosion, and controlling grazing lets vegetation recover, which protects soil.', 'Which option protects soil and plants?'],
      written: ['Evaluate how effectively the Thar Desert can be developed without causing environmental damage. (9 marks)', [
        ['Location: north-west India and south-east Pakistan, about 200,000 km2 and under 250 mm rain a year', ['thar', 'rajasthan', 'pakistan', '200,000', '250 mm']],
        ['Opportunities: farming with irrigation, mining, tourism and wind and solar energy', ['irrigation', 'mining', 'tourism', 'solar', 'wind']],
        ['Challenges: water scarcity, extreme heat, desertification from overgrazing and overcultivation', ['water scarcity', 'heat', 'desertification', 'overgrazing', 'overcultivation']],
        ['Responses: water harvesting, johads, sand fences, shelterbelts, grazing control and renewable energy', ['water harvesting', 'johad', 'sand fence', 'shelterbelt', 'grazing control']],
        ['Evaluation: development brings income and water but can damage soil and water supplies without careful management', ['however', 'damage', 'sustainable', 'careful', 'still']]
      ], 4, 'The Thar Desert is in north-west India and south-east Pakistan and covers about 200,000 km2 with under 250 mm of rain a year. Opportunities include farming with irrigation such as the Indira Gandhi Canal, mining gypsum and lignite, tourism, and wind and solar energy. Challenges include water scarcity, extreme heat and desertification caused by overgrazing, overcultivation and tree cutting. Responses include water harvesting, johads, sand fences, shelterbelts, grazing control and renewable energy. Development brings income and water, but irrigation can make soil salty and overuse can cause desertification. Careful management is therefore needed so development does not damage the desert environment.', 'Use opportunities, challenges and management with a judgement.', 'Give named examples such as the Indira Gandhi Canal or johads.'],
      recap: 'The Thar Desert has development opportunities in farming, mining, energy and tourism, but faces water scarcity and desertification; water harvesting, shelterbelts and grazing control manage the risk.'
    },
    {
      id: 'desertification-causes', sec: 'p1-living', sp: ['3.1.2.3'], diff: 'core',
      title: 'Desertification: causes and impacts',
      summary: 'Learn what desertification is and how climate change, overgrazing, overcultivation, deforestation and population growth cause it.',
      teach: 'Desertification is the process by which land becomes more desert-like and loses fertility and vegetation. It is a serious problem on the edges of hot deserts, especially in the Sahel, the dry belt south of the Sahara. Causes are a mix of natural and human factors. Drought and climate change reduce rainfall and raise temperatures, so plants struggle to grow. Population growth increases demand for food, fuel and land. Overgrazing by too many cattle, goats and sheep removes grass and exposes soil. Overcultivation grows crops too often on the same land, exhausting nutrients and leaving soil bare between harvests. Cutting trees for fuel removes roots that hold soil. Poor irrigation can raise the water table and make soil salty. Once vegetation is lost, wind and rain wash or blow away topsoil, and the land becomes even less able to recover. A map of desertification risk and a graph of rainfall or population change can show the causes. Impacts include crop failure, food shortages, loss of livelihoods, migration and conflict over remaining water.',
      examples: [
        'Cause web. Step 1 put drought at the centre. Step 2 add human pressures: more people need food, so farmers keep more animals and cultivate marginal land. Step 3 show effects: vegetation is stripped, soil erodes and fertile land becomes desert, so people have less food and may move away.',
        'Reading a rainfall graph for the Sahel. Step 1 read the bars from 1970 to 1990: rainfall is low and variable. Step 2 compare with population growth over the same period. Step 3 explain the risk: more people with less reliable rain leads to overgrazing and overcultivation on fragile land.'
      ],
      terms: [
        ['desertification', 'The spread of desert-like conditions into fertile land because of drought, overuse and soil erosion.', 'land degradation'],
        ['overgrazing', 'Keeping too many animals on an area of land so that grass and vegetation are eaten away and cannot recover.', 'overgraze'],
        ['overcultivation', 'Growing crops too intensively or too often on the same land so that soil nutrients are exhausted.', 'overcultivated'],
        ['Sahel', 'A semi-arid belt of Africa south of the Sahara where desertification is a major problem.', 'sahelian']
      ],
      facts: [
        ['Describe what desertification is.', 'the process where fertile land becomes desert-like;loss of vegetation and soil fertility;land becomes dry and infertile', 'Desertification is the process where fertile land becomes desert-like and loses vegetation and soil fertility.', 'Think about land turning to desert.'],
        ['Explain how overgrazing causes desertification.', 'too many animals eat all the grass;exposed soil erodes;roots are lost;vegetation cannot recover', 'Too many animals eat the grass and expose soil, so wind and rain erode it and vegetation cannot recover.', 'Link too many animals to bare soil.'],
        ['Which region south of the Sahara is badly affected by desertification?', 'Sahel;the Sahel', 'The Sahel, a semi-arid belt south of the Sahara, is badly affected by desertification.', 'Think of the dry belt in Africa.'],
        ['State one human cause of desertification.', 'overgrazing;overcultivation;cutting trees for fuel;population growth;poor irrigation', 'Human causes include overgrazing, overcultivation, cutting trees for fuel, population growth and poor irrigation.', 'Think about how people use land.']
      ],
      calcs: [
        ['A region has 4 million people. Population grows by 3% in a year. What is the increase in people?', 120000, 'people', 1, '120000', 'Increase = 4,000,000 x 0.03 = 120,000 people.', 'Find 3% of 4 million.'],
        ['Land produced 500 kg of grain per hectare. After degradation it produced 350 kg per hectare. Calculate the percentage decrease.', 30, '%', 0.1, '30', 'Decrease = 150 kg. Percentage decrease = 150 / 500 x 100 = 30%.', 'Find the decrease, divide by the original, then multiply by 100.']
      ],
      choice: ['Evaluate which combination of causes is most likely to lead to desertification in the Sahel.', ['Drought plus overgrazing and overcultivation on marginal land', 'Heavy rainfall plus protected woodland', 'Low population growth plus rotational grazing', 'Irrigation using careful water management'], 0, 'Drought combined with overgrazing and overcultivation strips vegetation and exposes soil, which leads to desertification.', 'Look for climate stress plus land overuse.'],
      written: ['Explain the causes of desertification. (6 marks)', [
        ['Drought and climate change reduce rainfall', ['drought', 'climate change', 'low rainfall', 'higher temperature']],
        ['Population growth increases demand for food, fuel and land', ['population growth', 'more people', 'demand for food', 'fuel']],
        ['Overgrazing and overcultivation remove vegetation and exhaust soil', ['overgrazing', 'overcultivation', 'too many animals', 'soil nutrients']],
        ['Cutting trees and poor irrigation damage soil', ['cutting trees', 'deforestation', 'fuel wood', 'salty', 'irrigation']],
        ['Exposed topsoil is eroded by wind and rain, so land cannot recover', ['soil erosion', 'exposed', 'topsoil', 'wind', 'cannot recover']]
      ], 4, 'Drought and climate change reduce rainfall, making it harder for plants to grow. Population growth increases demand for food, fuel and land. Overgrazing and overcultivation remove vegetation and exhaust soil nutrients, while cutting trees for fuel leaves soil exposed. Poor irrigation can make soil salty. Once the topsoil is eroded by wind and rain, the land cannot recover and becomes desert.', 'Link natural causes such as drought to human causes.', 'Use the Sahel as an example.'],
      recap: 'Desertification is land becoming desert-like, caused by drought and climate change combined with overgrazing, overcultivation, tree cutting, population growth and poor irrigation.'
    },
    {
      id: 'desertification-management', sec: 'p1-living', sp: ['3.1.2.3'], diff: 'stretch',
      title: 'Managing desertification',
      summary: 'Learn how water and soil management, tree planting, grazing control and appropriate technology can reduce desertification.',
      teach: 'Desertification can be reduced by protecting vegetation and soil and by using water carefully. Water management includes rainwater harvesting, dams and tanks, drip irrigation and contour bunds that slow runoff and help water soak into the soil. In Burkina Faso and Niger, zai pits and half-moon basins catch rainwater and hold manure around seedlings. Soil management includes terracing on slopes, planting shelterbelts and sand fences to reduce wind erosion, and adding mulch or manure to improve soil. Tree planting and regeneration, such as farmer-managed natural regeneration, restore shade and roots. Controlling grazing with enclosures and rotational grazing lets grassland recover. Appropriate technology, such as fuel-efficient stoves, reduces the need to cut trees for firewood. The Great Green Wall across the Sahel aims to restore land through tree planting and better farming. Management is more likely to succeed when local people are involved and have secure rights to land. A photograph or before-and-after satellite image can show how restored land looks greener and holds more water.',
      examples: [
        'Evaluating zai pits. Step 1 describe the method: dig shallow planting pits, fill them with manure and catch rainwater. Step 2 explain the benefit: seedlings get water and nutrients, so crops survive dry spells. Step 3 evaluate the limits: the work is labour-intensive and a severe drought can still destroy crops.',
        'Interpreting before-and-after satellite images. Step 1 describe the change: brown bare land in the first image, patches of green vegetation in the second. Step 2 link the change to management: tree regeneration and water harvesting have increased vegetation. Step 3 evaluate the evidence: the images show recovery, but more data on crop yields and time period is needed before judging success.'
      ],
      terms: [
        ['zai pit', 'A shallow planting pit filled with manure and compost that catches rainwater and helps crops grow in dry soil.', 'zai pits'],
        ['contour bund', 'A low line of stones or earth built along a slope to slow runoff and help water soak into the soil.', 'contour bunds'],
        ['rotational grazing', 'Moving livestock between different areas so that grass can recover before it is grazed again.', 'grazing management'],
        ['appropriate technology', 'Technology that is simple, cheap and suited to local needs and resources, such as fuel-efficient stoves.', 'appropriate technologies']
      ],
      facts: [
        ['Describe one way water can be harvested to reduce desertification.', 'zai pits;half-moon basins;rainwater tanks;contour bunds;dams', 'Rainwater harvesting methods include zai pits, half-moon basins, tanks and contour bunds.', 'Think about catching and storing rain.'],
        ['Explain how planting trees can reduce desertification.', 'roots hold soil;trees reduce wind speed;shade reduces evaporation;leaves add organic matter', 'Tree roots hold soil, trees reduce wind speed and shade reduces evaporation, so soil is protected.', 'Link roots and shade to soil protection.'],
        ['What is the aim of the Great Green Wall?', 'to restore land across the Sahel;to plant trees and improve farming;to stop desertification', 'The Great Green Wall aims to restore degraded land across the Sahel by planting trees and improving farming.', 'Think of a belt of restored land in Africa.'],
        ['State one way grazing can be managed sustainably.', 'rotational grazing;enclosures;limit the number of animals;grazing control', 'Rotational grazing, enclosures and limits on animal numbers allow grass to recover.', 'Think about giving grass time to grow.']
      ],
      calcs: [
        ['A village plants 1,500 tree seedlings. 80% survive after one year. How many trees survive?', 1200, 'trees', 1, '1200', 'Surviving trees = 1,500 x 0.80 = 1,200.', 'Find 80% of 1,500.'],
        ['A zai pit scheme covers 3 hectares and costs £450 per hectare. What is the total cost?', 1350, 'pounds', 1, '1350', 'Total cost = 3 x 450 = 1,350 pounds.', 'Multiply the area by the cost per hectare.']
      ],
      choice: ['Evaluate which approach is most likely to be sustainable for farmers facing desertification.', ['A combination of zai pits, tree planting and controlled grazing that local people run themselves', 'Moving all farmers away and leaving the land bare', 'Only building a large dam far away from the farms', 'Ignoring the problem until the next drought'], 0, 'Locally run water harvesting, tree planting and grazing control work together to protect soil and are more likely to continue.', 'Which option involves local people and several protecting methods?'],
      written: ['Evaluate the effectiveness of strategies used to manage desertification. (9 marks)', [
        ['Water harvesting such as zai pits, half-moon basins and contour bunds catches rain', ['zai', 'half-moon', 'water harvesting', 'contour bund', 'tanks']],
        ['Tree planting and shelterbelts reduce wind erosion and provide shade', ['tree planting', 'shelterbelt', 'sand fence', 'roots', 'shade']],
        ['Grazing control and appropriate technology reduce pressure on vegetation', ['grazing', 'rotational', 'enclosure', 'fuel-efficient stove', 'appropriate technology']],
        ['Local involvement and land rights help schemes continue', ['local people', 'community', 'land rights', 'involvement']],
        ['Limitations include labour and cost, and severe drought can still reverse progress', ['labour', 'cost', 'drought', 'expensive', 'still']]
      ], 4, 'Water harvesting such as zai pits, half-moon basins and contour bunds catches rainwater and helps it soak into the soil. Tree planting and shelterbelts reduce wind erosion and provide shade, while grazing control and fuel-efficient stoves reduce pressure on vegetation. Local involvement and land rights help schemes continue. However, these methods can be labour-intensive and expensive, and a severe drought can still reverse progress. Overall, a combination of low-cost methods run by local people is most effective, supported by national and international funding.', 'Describe methods, evaluate strengths and limits, then judge which combination works best.', 'Use examples such as zai pits, shelterbelts or the Great Green Wall.'],
      recap: 'Desertification is managed by water harvesting, tree planting, shelterbelts, grazing control and appropriate technology, with local involvement improving success.'
    },
    {
      id: 'cold-environment-characteristics-adaptations', sec: 'p1-living', sp: ['3.1.2.4'], diff: 'foundation',
      title: 'Cold environments: characteristics and adaptations',
      summary: 'Learn the climate, soils and vegetation of tundra and polar environments, and how plants and animals adapt to cold conditions.',
      teach: 'Cold environments include polar regions and tundra. Tundra is found in high latitudes near the Arctic, for example in northern Canada, Russia, Norway and Greenland. It has very cold winters, short cool summers, low precipitation and permafrost, which is ground that stays frozen for most of the year. In summer the top layer thaws, but water cannot drain through the frozen ground, so the surface becomes boggy. A climate graph shows temperatures below freezing for much of the year and short, cool summer months with low rainfall. Vegetation is low and sparse: mosses, lichens, grasses, sedges and small shrubs. Trees cannot grow because of cold, permafrost and a short growing season. Plants adapt with shallow roots, low cushion shapes that stay out of the wind, dark colouring to absorb sunlight and the ability to flower quickly in summer. Animals adapt with thick fur or blubber, small ears and limbs to reduce heat loss, migration in winter, and hibernation. Many live in the sea, such as ringed seals and polar bears, because the ocean is warmer than the air.',
      examples: [
        'Climate graph for tundra. Step 1 read the temperature line: most months are below 0 degrees C and only a few summer months rise above it. Step 2 read the rainfall bars: annual precipitation is low. Step 3 explain the biome: cold temperatures, permafrost and a short growing season limit trees and keep vegetation low.',
        'Adaptation table. Step 1 state the challenge: extreme cold and wind. Step 2 give an animal adaptation: a musk ox has thick fur and a compact body. Step 3 explain the benefit: thick fur traps warm air and a compact shape reduces heat loss.',
        'Using a photo sketch. Step 1 sketch the main features of a tundra photograph: flat or gently rolling ground, patches of moss and low shrubs, no tall trees, snow in hollows. Step 2 annotate: permafrost below the surface stops water draining. Step 3 explain: waterlogged summer ground and cold temperatures limit plant height.'
      ],
      terms: [
        ['tundra', 'A treeless cold biome with low vegetation, permafrost and a short growing season, found in high northern latitudes.', 'tundra biome'],
        ['permafrost', 'Ground, rock or soil that stays frozen for two or more years.', 'permanently frozen ground'],
        ['polar', 'Describing the very cold regions around the North and South Poles.', 'polar regions'],
        ['hibernation', 'A state like deep sleep in which an animal lowers its body activity to save energy through cold winters.', 'hibernate']
      ],
      facts: [
        ['Describe the climate of a tundra ecosystem.', 'very cold winters;short cool summers;low precipitation;permafrost', 'Tundra has very cold winters, short cool summers, low precipitation and permafrost.', 'Think about temperature, rain and frozen ground.'],
        ['Explain why trees find it hard to grow in tundra.', 'low temperatures;permafrost prevents deep roots;short growing season;strong winds', 'Low temperatures, permafrost, a short growing season and strong winds stop trees from growing.', 'Think about roots in frozen ground.'],
        ['Which layer of ground stays frozen for much of the year in tundra?', 'permafrost;permanently frozen ground', 'Permafrost is ground that stays frozen for two or more years.', 'Think of the word for permanently frozen ground.'],
        ['State one animal adaptation to cold environments.', 'thick fur;blubber;small ears;migration;hibernation;compact body', 'Animals adapt with thick fur or blubber, small ears and limbs, migration or hibernation.', 'Think about keeping warm.']
      ],
      calcs: [
        ['A tundra site has a mean January temperature of -25 degrees C and a mean July temperature of 8 degrees C. What is the annual temperature range?', 33, 'degrees C', 0.1, '33', 'Range = 8 - (-25) = 33 degrees C.', 'Subtract the colder temperature from the warmer one; the difference is 33.'],
        ['A cold environment has 6 months with average temperature below 0 degrees C. What percentage of the year is that?', 50, '%', 0.1, '50', '6 / 12 x 100 = 50%.', 'Out of 12 months, what fraction is 6?']
      ],
      choice: ['Evaluate which adaptation is most important for a plant in a windy tundra environment.', ['Growing low and close to the ground in a cushion shape', 'Growing very tall, thin trunks', 'Having large leaves that hold snow', 'Growing deep roots into permafrost'], 0, 'Low cushion plants stay out of the strongest wind and avoid damage from blowing ice and snow.', 'Which option avoids the wind?'],
      written: ['Describe the characteristics of a cold environment and explain one plant or animal adaptation. (4 marks)', [
        ['Very cold climate with short summers and low precipitation', ['cold', 'short summer', 'low precipitation', 'below freezing']],
        ['Permafrost and waterlogged summer ground', ['permafrost', 'frozen ground', 'waterlogged', 'boggy']],
        ['Low vegetation such as mosses, lichens and small shrubs', ['moss', 'lichen', 'shrubs', 'low vegetation', 'treeless']],
        ['Adaptation such as thick fur, blubber, migration or low cushion plants', ['thick fur', 'blubber', 'migration', 'hibernation', 'cushion', 'shallow roots']]
      ], 4, 'Cold environments have very cold winters, short cool summers, low precipitation and permafrost. Low vegetation such as mosses, lichens and small shrubs covers the ground because trees cannot survive the cold and frozen ground. Animals adapt with thick fur or blubber, compact bodies and migration or hibernation. Plants grow low in cushion shapes and have shallow roots to survive wind and frozen soil.', 'Cover climate, permafrost, vegetation and one adaptation.', 'Name a plant or animal example.'],
      recap: 'Cold environments have low temperatures, permafrost, a short growing season and low vegetation; plants and animals adapt to cold, wind and frozen ground.'
    },
    {
      id: 'cold-environment-development', sec: 'p1-living', sp: ['3.1.2.4'], diff: 'core',
      title: 'Opportunities and challenges for development in cold environments',
      summary: 'Learn the economic opportunities and challenges of developing cold environments for minerals, energy, fishing, tourism and research.',
      teach: 'Cold environments offer economic opportunities. Minerals such as iron ore, gold, diamonds and coal can be mined, as in northern Canada, Alaska and Siberia. Oil and gas are extracted in places such as Alaska and the Arctic coast. Fishing provides food and export income, and whaling and sealing have a long history. Tourism offers wildlife watching, hunting, skiing and the northern lights. Hydroelectric power can be produced from rivers in mountainous cold regions. Scientific research, including climate research and the Svalbard Global Seed Vault, also brings investment and jobs. Development is difficult, however. Extreme cold and permafrost make construction slow and expensive; buildings and roads can damage the ground when it thaws. Remote locations need long supply lines, and sea ice, avalanches and winter darkness make transport dangerous. There are few services and skilled workers, and oil spills or mining waste are hard to clean up in cold conditions. Development also threatens fragile ecosystems and indigenous communities. A map of the Arctic and a table of opportunities and challenges help structure an answer.',
      examples: [
        'Opportunities and challenges table. Step 1 list opportunities: oil and gas, minerals, fishing, tourism and research. Step 2 list challenges: extreme cold, permafrost, remote transport and environmental risk. Step 3 explain why both matter: a resource may be valuable, but high costs and damage may make it better to protect the environment.',
        'Photo interpretation. Step 1 describe the photo: an oil pipeline on metal supports above snow-covered ground. Step 2 explain why the pipeline is raised: it prevents heat from the pipe melting the permafrost and damaging the ground. Step 3 evaluate: engineering reduces damage, but an oil spill would still be difficult to clean up in the cold.'
      ],
      terms: [
        ['economic development', 'The process of improving a country or region\'s wealth, jobs and standard of living.', 'developing'],
        ['infrastructure', 'Basic structures and services such as roads, pipelines, power supplies and buildings that support economic activity.', 'infrastructural'],
        ['sustainable development', 'Development that meets present needs without damaging the environment or resources for future generations.', 'sustainability'],
        ['wilderness', 'A natural area with little human development, valued for wildlife and conservation.', 'wilderness areas']
      ],
      facts: [
        ['Describe two economic opportunities in cold environments.', 'mining for minerals;oil and gas extraction;fishing;tourism;hydroelectric power;research', 'Opportunities include mining, oil and gas, fishing, tourism, hydroelectric power and research.', 'Think about resources and jobs.'],
        ['Explain why building in cold environments is difficult.', 'extreme cold;permafrost freezes and thaws and damages buildings;remote transport;short building season;expensive', 'Extreme cold and permafrost make construction slow and expensive, and remote locations make transport difficult.', 'Think about frozen ground and distance.'],
        ['Give one reason why oil extraction in the Arctic is controversial.', 'risk of oil spills;hard to clean up;damages fragile ecosystems;disturbs wildlife;affects indigenous people', 'Oil extraction risks spills that are hard to clean up in cold conditions and can damage fragile ecosystems and indigenous communities.', 'Think about environmental risk.'],
        ['State one group that might benefit from cold environment development.', 'mining companies;local workers;national governments;tourists;indigenous communities with jobs', 'Mining companies, workers, governments and some local communities can gain jobs and income.', 'Think about jobs and income.']
      ],
      calcs: [
        ['A mining company spends £120 million on infrastructure in a cold region and produces £300 million of minerals. What is the profit before other costs?', 180, 'million pounds', 0.1, '180', 'Profit = 300 - 120 = 180 million pounds.', 'Subtract the cost from the income.'],
        ['A pipeline is 800 km long and costs £1.5 million per km. What is the total cost?', 1200, 'million pounds', 1, '1200', 'Total cost = 800 x 1.5 = 1,200 million pounds.', 'Multiply length by cost per km.']
      ],
      choice: ['Evaluate which group is most likely to gain most from building a new mine in a sparsely populated cold region.', ['The mining company and national government through tax and export income', 'Local wildlife through increased habitat', 'The permafrost through faster thawing', 'Nearby indigenous people who rely on undisturbed hunting land'], 0, 'A mining company earns profit and the national government gains tax and exports, while wildlife and indigenous hunters may lose out.', 'Who receives the money from mining?'],
      written: ['Evaluate the advantages and disadvantages of developing oil and gas resources in cold environments. (9 marks)', [
        ['Advantages: jobs, income, tax revenue and energy supplies', ['jobs', 'income', 'tax', 'energy', 'money', 'employment']],
        ['Advantages: infrastructure and scientific or technological investment', ['infrastructure', 'pipeline', 'technology', 'research']],
        ['Disadvantages: risk of oil spills that are hard to clean up', ['oil spill', 'pollution', 'clean up', 'leak']],
        ['Disadvantages: damage to permafrost, wildlife and indigenous communities', ['permafrost', 'wildlife', 'indigenous', 'habitat', 'disturb']],
        ['Evaluation: energy demand must be balanced against environmental risk and sustainable alternatives', ['balance', 'however', 'risk', 'sustainable', 'alternative', 'judgement']]
      ], 4, 'Developing oil and gas in cold environments brings jobs, income, tax revenue and energy supplies, and attracts infrastructure and technology. However, it risks oil spills that are difficult to clean up in cold conditions. Pipelines and roads can damage permafrost, disturb wildlife and affect indigenous communities who depend on undisturbed land. Development is therefore a balance between energy demand and environmental protection, and careful planning, regulation and alternative energy sources are needed to reduce the risks.', 'Give both advantages and disadvantages, then a balanced judgement.', 'Use named examples such as Arctic oil or northern Canada mining.'],
      recap: 'Cold environments offer minerals, energy, fishing, tourism and research, but extreme cold, permafrost, remoteness and environmental risk make development difficult.'
    },
    {
      id: 'svalbard-cold-environment-case-study', sec: 'p1-living', sp: ['3.1.2.4'], diff: 'stretch',
      title: 'Svalbard case study: development and conservation in a cold environment',
      summary: 'Case study of Svalbard, Norway: location, opportunities and challenges of development, and management for conservation and sustainable tourism.',
      caseStudy: true, rich: true, caseStudyName: 'Svalbard, Norway',
      teach: 'Location: Svalbard is a group of islands in the Arctic Ocean, north of mainland Norway, between Norway and the North Pole. It is about 60,000 km2, and more than half is covered by glaciers; much of the rest is tundra over permafrost. About 2,500 people live there, mainly in Longyearbyen. Causes: coal mining was the main reason for settlements, and today tourism, scientific research, fishing and the Global Seed Vault bring income and jobs. The northern lights, polar bears, glaciers and snowmobiling attract visitors, while the ice, cold and clean air support climate and Arctic research. Effects: extreme cold, avalanches, sea ice and permafrost make construction and travel difficult and dangerous. Rapid Arctic warming is melting glaciers and sea ice, causing landslides and affecting wildlife such as polar bears. Mining has left scars and pollution, and tourists can disturb animals and vegetation. Responses: Norway protects Svalbard through the Svalbard Environmental Protection Act. National parks and nature reserves cover much of the land, and rules limit snowmobile use, hunting, fishing and building. Polar bear safety rules protect both people and bears, and tourism is managed through permits and guidelines. Coal mining has largely ended, and the economy is shifting to research and sustainable tourism. Use a map of the Arctic, a climate graph for Longyearbyen and a table of opportunities and challenges.',
      examples: [
        'Location map. Step 1 find Svalbard north of mainland Norway on a map of the Arctic. Step 2 describe its position using latitude and the North Pole. Step 3 explain why location matters: remoteness and cold affect transport, research and tourism.',
        'Climate graph for Longyearbyen. Step 1 read the temperature line: months from November to April are well below 0 degrees C. Step 2 read the rainfall bars: precipitation is low in all months. Step 3 explain the effects: permafrost, short summer and low vegetation, plus sea ice that affects travel and wildlife.',
        'Management evaluation. Step 1 describe the Svalbard Environmental Protection Act and national parks. Step 2 explain the benefit: habitats and wilderness are protected from building and hunting. Step 3 evaluate the limit: tourism and climate change still bring pressure, and rules must be balanced with local jobs and access.'
      ],
      terms: [
        ['longyearbyen', 'The main settlement of Svalbard, home to most of the population, used as the base for mine tours, tourism and Arctic research.', 'longyearbyen settlement'],
        ['global seed vault', 'A secure store inside a frozen mountain on Svalbard that keeps seeds from crops around the world safe for future use.', 'seed vault'],
        ['nature reserve', 'An area protected by law to conserve wildlife, habitats and landscapes, with limits on human activity.', 'nature reserves'],
        ['environmental protection act', 'A law that sets rules to protect Svalbard\'s environment, including limits on building, hunting and vehicle use.', 'svalbard environmental protection act']
      ],
      facts: [
        ['Describe the location of Svalbard.', 'Arctic Ocean north of mainland Norway;between Norway and the North Pole;an Arctic island group', 'Svalbard is an Arctic island group north of mainland Norway, between Norway and the North Pole.', 'Think of the Arctic and Norway.'],
        ['Explain why Svalbard is important for scientific research.', 'it has ice and cold conditions;clean air;climate change is visible there;polar bears and glaciers;Global Seed Vault', 'Its ice, cold, clean air and wildlife make Svalbard valuable for climate, Arctic and environmental research.', 'Think about climate change and the seed vault.'],
        ['State one challenge faced by people living on Svalbard.', 'extreme cold;avalanches;permafrost;remoteness;limited transport;sea ice', 'Residents face extreme cold, avalanches, permafrost, remoteness and difficult transport.', 'Think about dangers of the Arctic.'],
        ['Name one way Svalbard\'s environment is protected.', 'Svalbard Environmental Protection Act;national parks;nature reserves;limits on snowmobiles and hunting;tourism permits', 'protection includes the Svalbard Environmental Protection Act, national parks, nature reserves and limits on vehicles, hunting and tourism.', 'Think of laws and protected areas.']
      ],
      calcs: [
        ['Svalbard is about 60,000 km2. About 60% is covered by glacier. How many km2 is glacier?', 36000, 'km2', 1, '36000', 'Glacier area = 60,000 x 0.60 = 36,000 km2.', 'Find 60% of 60,000.'],
        ['A tourist ship is permitted 40 landings a season. Each landing carries 60 passengers. How many passengers can land in total over the season?', 2400, 'passengers', 1, '2400', 'Total passengers = 40 x 60 = 2,400.', 'Multiply the number of landings by passengers per landing.']
      ],
      choice: ['Evaluate which approach is best for Svalbard\'s future economy and environment.', ['Limit tourism and mining while investing in research and low-impact tourism', 'Clear more tundra for large hotels and snowmobile tracks', 'Reopen all coal mines without environmental rules', 'Ban all human activity, including research and local services'], 0, 'Limiting heavy industry and high-impact tourism while investing in research and low-impact tourism protects the environment and keeps a sustainable economy.', 'Look for a balance between economy and protection.'],
      written: ['Evaluate how effectively Svalbard is managed to balance development with conservation. (9 marks)', [
        ['Location: Arctic island group north of Norway, about 60,000 km2, mostly glacier and permafrost', ['svalbard', 'arctic', 'norway', '60,000', 'glacier', 'permafrost']],
        ['Opportunities: tourism, research, Global Seed Vault, fishing and former coal mining', ['tourism', 'research', 'seed vault', 'fishing', 'coal']],
        ['Challenges: extreme cold, avalanches, melting ice and climate change, disturbance to wildlife', ['extreme cold', 'avalanche', 'melting', 'climate change', 'polar bear', 'wildlife']],
        ['Management: Environmental Protection Act, national parks and reserves, limits on snowmobiles and hunting', ['environmental protection act', 'national park', 'reserve', 'snowmobile', 'hunting', 'permit']],
        ['Evaluation: protection is strong, but tourism growth and warming still create pressure and need careful management', ['however', 'tourism', 'warming', 'pressure', 'still', 'balance']]
      ], 4, 'Svalbard is an Arctic island group north of Norway, covering about 60,000 km2, mostly glacier and permafrost. Opportunities include tourism, research, the Global Seed Vault, fishing and formerly coal mining. Challenges include extreme cold, avalanches, melting ice and climate change, and disturbance to wildlife such as polar bears. Management includes the Svalbard Environmental Protection Act, national parks and reserves, and limits on snowmobiles, hunting and fishing. This protection is strong and has reduced the damage from mining and unchecked tourism, but tourism growth and rapid Arctic warming still create pressure, so management must keep adapting.', 'Describe location, opportunities, challenges and management, then judge the balance.', 'Use named examples such as Longyearbyen, the Seed Vault or the Environmental Protection Act.'],
      recap: 'Svalbard is an Arctic island group with tourism, research and the Global Seed Vault; extreme cold and fragile habitats are managed through laws, national parks and limits on activity.'
    },
    {
      id: 'cold-environment-conservation', sec: 'p1-living', sp: ['3.1.2.4'], diff: 'core',
      title: 'Conservation and sustainable management of cold environments',
      summary: 'Learn how cold environments can be protected through national parks, limits on exploitation, sustainable tourism and international cooperation.',
      teach: 'Cold environments are fragile. Plants grow slowly, soil forms very slowly, and oil spills or vehicle tracks can remain for decades. Conservation aims to protect these environments while allowing some sustainable use. National parks and nature reserves protect large areas, for example in Svalbard, northern Canada and Alaska. Laws limit hunting, fishing, mining and vehicle use, and environmental impact assessments check large projects before they are approved. Sustainable tourism uses guides, small groups, marked routes and permits so that visitors do not disturb wildlife or damage vegetation. Indigenous communities are involved in management because they have long experience of living in cold regions and rights to the land. International agreements, such as the Arctic Council and agreements on polar bears and whaling, encourage countries to cooperate. Conservation also includes scientific monitoring of ice, wildlife and climate. However, protection can be expensive and can limit jobs and energy supplies, so governments must balance conservation with economic development. A map of protected areas and a table of management methods help evaluate these choices.',
      examples: [
        'Evaluating national parks. Step 1 describe the method: a large area is protected by law and development is limited. Step 2 explain the strength: habitats and wildlife are conserved and scientific research can continue. Step 3 evaluate the weakness: protection may restrict mining and jobs, and tourism may still cause damage if visitor numbers rise.',
        'Data interpretation of wildlife numbers. Step 1 read a table of polar bear sightings before and after hunting limits. Step 2 describe the trend: numbers rose after protection. Step 3 evaluate the evidence: other factors such as sea ice and prey may also affect numbers, so the data does not prove that one rule caused the change.'
      ],
      terms: [
        ['conservation', 'Protecting and managing the natural environment so that habitats, species and resources are not damaged or lost.', 'conserve'],
        ['national park', 'A large area protected by law for its landscape, wildlife and recreation, with limits on development.', 'national parks'],
        ['environmental impact assessment', 'A study carried out before a major project to predict its effects on the environment and suggest ways to reduce them.', 'environmental impact assessments'],
        ['indigenous rights', 'The rights of original inhabitants to use, manage and benefit from their traditional land and resources.', 'land rights']
      ],
      facts: [
        ['Describe one way a cold environment can be conserved.', 'national parks;nature reserves;limits on hunting and fishing;tourism permits;environmental protection laws', 'Conservation methods include national parks, reserves, limits on hunting and fishing, tourism permits and protection laws.', 'Think about protected areas and rules.'],
        ['Explain why cold environments are fragile and slow to recover.', 'plants grow slowly;short growing season;soil forms slowly;cold slows decomposition;oil spills and tracks last for decades', 'Cold slows plant growth, soil formation and decomposition, so damage from tracks or spills can last for decades.', 'Think about the short growing season.'],
        ['State one way tourists can reduce their impact in a cold environment.', 'stay on marked routes;use a guide;travel in small groups;do not disturb wildlife;follow permits', 'Tourists can stay on marked routes, use guides, travel in small groups and avoid disturbing wildlife.', 'Think about how to visit without damage.'],
        ['Which group should be involved in managing cold environments because of their long experience and land rights?', 'indigenous communities;indigenous people;local communities', 'Indigenous communities should be involved because they have long experience and rights to their traditional land.', 'Think about the original inhabitants.']
      ],
      calcs: [
        ['A protected area covers 12,000 km2. Rangers patrol 25% of it each month. How many km2 do they patrol?', 3000, 'km2', 1, '3000', 'Patrolled area = 12,000 x 0.25 = 3,000 km2.', 'Find 25% of 12,000.'],
        ['A tourist group size is reduced from 20 people to 12 people. Calculate the percentage decrease.', 40, '%', 0.1, '40', 'Decrease = 8 people. Percentage decrease = 8 / 20 x 100 = 40%.', 'Find the decrease, divide by the original, then multiply by 100.']
      ],
      choice: ['Evaluate which management approach best protects a fragile cold environment while allowing local people to earn a living.', ['Strictly protected parks combined with guided, permit-controlled tourism and local jobs', 'Allowing unlimited snowmobile tours across tundra', 'Building large open-cast mines in every valley', 'Removing all rules on hunting and fishing'], 0, 'Protected parks plus controlled, guided tourism can conserve habitats while local people earn income from visitors.', 'Which option protects the environment and supports local income?'],
      written: ['Evaluate the strategies used to conserve cold environments while allowing economic development. (9 marks)', [
        ['National parks and reserves protect habitats from development', ['national park', 'reserve', 'protected area', 'conservation']],
        ['Laws and environmental impact assessments limit hunting, mining and damaging projects', ['law', 'environmental impact assessment', 'hunting', 'mining', 'limit']],
        ['Sustainable tourism with guides and permits reduces visitor damage', ['sustainable tourism', 'guide', 'permit', 'marked route', 'small group']],
        ['Indigenous involvement and international cooperation help management succeed', ['indigenous', 'international', 'arctic council', 'cooperation', 'local people']],
        ['Evaluation: conservation limits damage but can restrict jobs and energy, so a balance is needed', ['however', 'jobs', 'balance', 'restrict', 'development', 'limit']]
      ], 4, 'National parks and reserves protect habitats, while laws and environmental impact assessments limit hunting, mining and damaging projects. Sustainable tourism with guides, permits and marked routes reduces visitor damage, and involving indigenous people and international agreements helps management succeed. However, conservation can restrict jobs and energy supplies, so a balance is needed between protecting fragile environments and allowing economic development. Careful planning and monitoring can help keep this balance.', 'Cover protection, regulation, tourism and local involvement, then judge the balance.', 'Use the words conservation, development and sustainability.'],
      recap: 'Cold environments are conserved through national parks, laws, environmental impact assessments, sustainable tourism and indigenous involvement, balancing protection with development.'
    }
  ];
});
