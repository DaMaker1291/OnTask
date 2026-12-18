/* Edexcel IGCSE Biology 4BI1 course, data file 6: Reproduction in plants and humans (3.1 to 3.13). */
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
      id: 'flower-structure', sec: 'reproduction', sp: ['3.1'], diff: 'foundation',
      title: 'Flower structure and plant gametes',
      summary: 'Label the parts of a flower, identify the male and female gametes, and explain why flowers are organs of sexual reproduction.',
      teach: 'A flower is the organ of sexual reproduction in a flowering plant. The female parts are the carpels (also called pistils). Each carpel has a stigma at the top, a style, and an ovary at the base containing one or more ovules. Each ovule contains a female gamete (an egg cell). The male parts are the stamens. Each stamen has an anther, which produces pollen grains (the male gamete), and a filament that holds the anther out to release pollen. Petals attract pollinators, and sepals protect the flower bud. Both male and female gametes are haploid. Pollination is the transfer of pollen from an anther to a stigma; fertilisation is the fusion of the male and female nuclei and happens later, inside the ovule. After fertilisation, each ovule becomes a seed and the ovary becomes a fruit.',
      examples: [
        'A flower has six stamens and one carpel. Step 1 the stamens are the male organs, and each anther makes pollen. Step 2 the carpel is the female organ, containing an ovary with ovules. Step 3 the male gamete is the pollen nucleus, and the female gamete is the egg cell inside an ovule.',
        'A gardener removes all the petals but leaves the stamens and carpel intact. Step 1 the flower can no longer attract insects as well. Step 2 pollination may be reduced, but the male and female organs are still present. Step 3 if pollination and fertilisation happen, ovules still become seeds and the ovary becomes a fruit.'
      ],
      terms: [
        ['sepal', 'A leaf-like structure that protects the flower bud before it opens.', 'sepals'],
        ['stamen', 'The male part of a flower, made of an anther and a filament, which produces pollen.', 'stamens'],
        ['carpel', 'The female part of a flower, consisting of a stigma, style and ovary containing ovules.', 'carpels;pistil'],
        ['ovule', 'A structure inside the ovary that contains the female gamete and develops into a seed after fertilisation.', 'ovules']
      ],
      facts: [
        ['Which part of a flower produces pollen?', 'anther;the anther;stamen', 'The anther is the part of the stamen that produces pollen grains.', 'It sits at the end of the filament.'],
        ['Which part of a flower contains the ovules?', 'ovary;the ovary', 'The ovary contains one or more ovules, each with a female gamete.', 'It is at the base of the carpel.'],
        ['What is the male gamete of a flowering plant?', 'pollen nucleus;pollen;pollen grain;male nucleus in pollen', 'The male gamete is the nucleus inside a pollen grain.', 'It is carried inside a pollen grain.'],
        ['What is the female gamete of a flowering plant called?', 'egg cell;egg;ovum;egg nucleus', 'The female gamete is the egg cell inside an ovule.', 'It is inside the ovule.']
      ],
      calcs: [
        ['A flower has 5 carpels and each ovary contains 4 ovules. If every ovule is fertilised, how many seeds can develop?', 20, 'seeds', 0.01, '20', 'Number of seeds = 5 carpels x 4 ovules = 20 seeds.', 'Multiply the number of carpels by the number of ovules in each.'],
        ['A flower has 24 stamens. If 6 stamens are damaged and produce no pollen, how many stamens still produce pollen?', 18, 'stamens', 0.01, '18', 'Remaining stamens = 24 - 6 = 18 stamens.', 'Subtract the damaged stamens from the total.']
      ],
      choice: ['Which sequence correctly lists the female parts of a flower from the top of the carpel downwards?', ['Stigma, style, ovary, ovule', 'Anther, filament, ovary, ovule', 'Stigma, anther, style, sepal', 'Ovary, style, stigma, ovule'], 0, 'The carpel has a stigma at the top, then a style, then an ovary containing ovules.', 'Start at the pollen-receiving surface and move down towards the ovules.'],
      written: ['Describe the functions of the anther, stigma, ovary and ovule in a flowering plant. (4 marks)', [
        ['anther produces pollen grains containing the male gamete', ['anther', 'pollen', 'male gamete']],
        ['stigma receives pollen grains during pollination', ['stigma', 'receives pollen', 'landing']],
        ['ovary contains ovules and becomes the fruit after fertilisation', ['ovary', 'fruit', 'ovules']],
        ['ovule contains the egg cell and becomes the seed after fertilisation', ['ovule', 'egg', 'seed']]
      ], 4, 'The anther produces pollen grains, which contain the male gamete. The stigma is the surface that receives pollen grains during pollination. The ovary contains the ovules and develops into the fruit after fertilisation. Each ovule contains the female gamete (egg cell) and develops into a seed after fertilisation.', 'Give one function for each named structure and say what it becomes after fertilisation where relevant.', 'Anther and pollen, stigma receives pollen, ovule to seed, ovary to fruit.'],
      recap: 'A flower has male stamens (anther produces pollen) and female carpels (stigma, style, ovary containing ovules with egg cells); ovules become seeds and the ovary becomes the fruit.'
    },
    {
      id: 'pollination', sec: 'reproduction', sp: ['3.2'], diff: 'core',
      title: 'Pollination and fertilisation in flowering plants',
      summary: 'Distinguish pollination from fertilisation and compare self-pollination with cross-pollination.',
      teach: 'Pollination is the transfer of pollen grains from an anther to a stigma. It is not the same as fertilisation: pollination moves the pollen grain, while fertilisation is the fusion of the male and female gamete nuclei inside the ovule. In self-pollination, pollen from a flower lands on the stigma of the same flower or another flower on the same plant. In cross-pollination, pollen is transferred from the anther of one plant to the stigma of a flower on a different plant of the same species. Cross-pollination produces more genetic variation, while self-pollination is useful if no pollinator is available but can increase the chance of harmful recessive alleles combining. Pollen is carried by insects, wind, birds, bats or water, and some plants are pollinated by humans in agriculture. After pollination, a pollen tube grows down the style so that fertilisation can take place.',
      examples: [
        'Pollen is carried by a bee from flower A to the stigma of flower B. Step 1 pollen moves from an anther to a stigma, so this is pollination. Step 2 flower B is on a different plant of the same species, so it is cross-pollination. Step 3 fertilisation has not happened yet; that needs the pollen tube and fusion of nuclei.',
        'A pea plant self-pollinates. Step 1 pollen lands on the stigma of the same plant. Step 2 the offspring are genetically more similar to the parent than in cross-pollination. Step 3 a plant breeder may use self-pollination to keep a desirable variety pure.'
      ],
      terms: [
        ['pollination', 'The transfer of pollen grains from an anther to a stigma.', ''],
        ['cross-pollination', 'The transfer of pollen from the anther of one plant to the stigma of a flower on a different plant of the same species.', 'cross pollination'],
        ['self-pollination', 'The transfer of pollen from an anther to a stigma on the same plant.', 'self pollination'],
        ['fertilisation', 'The fusion of the male and female gamete nuclei to form a diploid zygote.', 'fertilization']
      ],
      facts: [
        ['What is pollination?', 'the transfer of pollen from an anther to a stigma;transfer of pollen from anther to stigma;pollen transfer from anther to stigma', 'Pollination is the transfer of pollen grains from an anther to a stigma.', 'Pollen moves from anther to stigma.'],
        ['How does fertilisation differ from pollination?', 'fertilisation is the fusion of the male and female gamete nuclei;fusion of nuclei;gamete nuclei fuse', 'Pollination only moves pollen; fertilisation is the fusion of the male and female nuclei inside the ovule.', 'Fertilisation involves the joining of nuclei.'],
        ['Which type of pollination involves two different plants of the same species?', 'cross-pollination;cross pollination', 'Cross-pollination transfers pollen between two different plants of the same species.', 'Cross means between different plants.'],
        ['What structure grows from a pollen grain down the style after pollination?', 'pollen tube', 'A pollen tube grows down the style towards the ovary so that fertilisation can occur.', 'It is a tube that carries the male nucleus.']
      ],
      calcs: [
        ['A flower receives 200 pollen grains on its stigma. If 25% of them grow a pollen tube to the ovary, how many pollen tubes reach the ovary?', 50, 'pollen tubes', 0.01, '50', 'Number = 25% of 200 = 0.25 x 200 = 50 pollen tubes.', 'Change 25% to 0.25 and multiply by 200.'],
        ['A farmer cross-pollinates 40 flowers. If 75% of the flowers develop fruit, how many fruits form?', 30, 'fruits', 0.01, '30', 'Number of fruits = 75% of 40 = 0.75 x 40 = 30 fruits.', 'Find three quarters of 40.']
      ],
      choice: ['Which statement describes cross-pollination?', ['Pollen is transferred from an anther of one plant to a stigma of a different plant of the same species', 'Pollen is transferred from an anther to a stigma on the same flower', 'A pollen tube grows down the style into the ovary', 'Two gamete nuclei fuse inside an ovule'], 0, 'Cross-pollination is pollen transfer between two different plants of the same species. The other options describe self-pollination, a later stage, or fertilisation.', 'Cross-pollination needs two different parent plants.'],
      written: ['Explain the difference between pollination and fertilisation, and give one advantage of cross-pollination. (3 marks)', [
        ['pollination is the transfer of pollen from anther to stigma', ['pollination', 'transfer of pollen', 'anther to stigma']],
        ['fertilisation is the fusion of male and female gamete nuclei', ['fertilisation', 'fertilization', 'fusion', 'gamete nuclei']],
        ['fertilisation forms a diploid zygote inside the ovule', ['zygote', 'inside the ovule']],
        ['cross-pollination increases genetic variation among offspring', ['genetic variation', 'variation', 'different alleles', 'more variation']],
        ['cross-pollination may reduce the chance of harmful recessive alleles combining', ['harmful recessive', 'recessive alleles']]
      ], 3, 'Pollination is the transfer of pollen grains from an anther to a stigma, while fertilisation is the fusion of the male and female gamete nuclei to form a diploid zygote inside the ovule. Cross-pollination increases genetic variation among the offspring because the gametes come from two different plants of the same species. This variation may help the population survive environmental change.', 'Define both terms, then link cross-pollination to variation.', 'Pollination moves pollen; fertilisation joins nuclei.'],
      recap: 'Pollination moves pollen from an anther to a stigma; fertilisation fuses the male and female nuclei inside an ovule; cross-pollination increases variation.'
    },
    {
      id: 'insect-wind-pollination', sec: 'reproduction', sp: ['3.3'], diff: 'stretch', rich: true,
      title: 'Insect-pollinated and wind-pollinated flowers',
      summary: 'Give the richest comparison of insect-pollinated and wind-pollinated flowers, including every structural adaptation and exam table question.',
      teach: 'Insect-pollinated flowers are adapted to attract insects that carry pollen from flower to flower. They usually have large, brightly coloured petals; scented flowers or nectar-producing glands; anthers positioned inside the flower so pollen brushes onto the insect; and a sticky stigma inside the flower so pollen from the insect sticks to it. They make relatively few, large, spiky or sticky pollen grains, because each insect visit can carry many grains directly to another flower. Wind-pollinated flowers are adapted to release and catch pollen carried by moving air. They usually have small, dull-coloured petals, often reduced or absent; no scent or nectar; anthers hanging outside the flower on long filaments so wind shakes pollen out; and large, feathery stigmas outside the flower to catch airborne pollen. They make huge numbers of small, light, smooth pollen grains because most are wasted. Neither type needs showy petals when wind carries the pollen. In an exam table, always compare the same feature for both flowers: petals, scent/nectar, anthers, stigma, pollen and numbers.',
      examples: [
        'A flower has dangling anthers and feathery stigmas outside small green petals. Step 1 dangling external anthers release pollen into the air. Step 2 feathery external stigmas catch airborne pollen. Step 3 dull petals with no nectar point to wind pollination.',
        'A flower is large, white and strongly scented, and makes sticky pollen. Step 1 the visual and scent cues attract insects. Step 2 sticky pollen clings to the insect body. Step 3 the flower is insect-pollinated and can invest energy in attraction rather than in millions of pollen grains.',
        'Exam compare question: wind pollination produces 20,000 pollen grains per flower and insect pollination produces 500. Step 1 calculate the ratio: 20,000 / 500 = 40. Step 2 wind pollination needs far more pollen because most grains miss a stigma. Step 3 in your answer link the difference to the method of pollen transport, not just to numbers.'
      ],
      terms: [
        ['insect-pollinated flower', 'A flower adapted to transfer pollen by insects, with bright petals, scent or nectar and sticky pollen.', 'entomophilous flower'],
        ['wind-pollinated flower', 'A flower adapted to release light pollen into the air, with exposed anthers and feathery stigmas.', 'anemophilous flower'],
        ['nectar', 'A sugary liquid produced by many insect-pollinated flowers to attract insects.', 'nectar-producing gland'],
        ['feathery stigma', 'A large, branched, sticky or hairy stigma outside a wind-pollinated flower that catches airborne pollen.', 'feathery stigmas']
      ],
      facts: [
        ['Which type of flower usually has large, brightly coloured petals and nectar?', 'insect-pollinated;insect pollinated', 'Insect-pollinated flowers use colour and nectar to attract insects.', 'Attraction matters when an animal carries the pollen.'],
        ['Where are the anthers of a wind-pollinated flower usually found?', 'hanging outside the flower;outside the flower;exposed', 'Wind-pollinated flowers have anthers hanging outside the flower so wind can shake pollen into the air.', 'They need to be in moving air.'],
        ['What is the stigma of a wind-pollinated flower like?', 'large and feathery;feathery;large;feathery outside the flower', 'A large feathery stigma outside the flower catches airborne pollen.', 'It needs a big surface area to catch pollen from the air.'],
        ['Are pollen grains from insect-pollinated flowers usually large and sticky or small and light?', 'large and sticky;large, sticky and spiky;sticky;large', 'Insect-pollinated flowers make fewer, larger, sticky or spiky pollen grains that cling to insects.', 'Think about sticking to an insect.']
      ],
      calcs: [
        ['A wind-pollinated flower produces 20,000 pollen grains. If 0.01% of them reach a stigma, how many pollen grains reach a stigma?', 2, 'pollen grains', 0.01, '2', 'Number = 0.01% of 20,000 = 0.0001 x 20,000 = 2 pollen grains.', 'Change 0.01% to 0.0001, then multiply.'],
        ['An insect-pollinated flower produces 500 pollen grains and a wind-pollinated flower produces 20,000 pollen grains. How many times more pollen grains does the wind-pollinated flower produce?', 40, 'times', 0.1, '40', 'Ratio = 20,000 / 500 = 40 times more pollen grains.', 'Divide the larger number by the smaller number.']
      ],
      choice: ['Which feature is adapted for wind pollination rather than insect pollination?', ['Anthers hanging outside the flower on long filaments', 'Large, brightly coloured petals', 'Nectar-producing glands', 'Large, sticky pollen grains'], 0, 'Hanging anthers outside the flower let the wind shake pollen out; the other features attract insects or cling to them.', 'Wind-pollinated flowers put their anthers in the moving air.'],
      written: ['Compare insect-pollinated and wind-pollinated flowers in terms of petals, anthers, stigmas and pollen grains. (4 marks)', [
        ['insect-pollinated flowers have large, brightly coloured petals and scent or nectar; wind-pollinated flowers have small, dull or no petals and no scent or nectar', ['large', 'bright', 'colour', 'scent', 'nectar', 'small', 'dull']],
        ['insect-pollinated anthers are inside the flower; wind-pollinated anthers hang outside on long filaments', ['anther', 'inside', 'outside', 'long filament', 'hanging']],
        ['insect-pollinated stigmas are sticky and inside; wind-pollinated stigmas are large and feathery and outside', ['stigma', 'sticky', 'feathery', 'outside']],
        ['insect-pollinated pollen is large, sticky or spiky and fewer; wind-pollinated pollen is small, light, smooth and made in huge numbers', ['pollen', 'large', 'small', 'light', 'sticky', 'spiky', 'huge numbers', 'many']],
        ['insect-pollinated flowers attract insects to carry pollen; wind-pollinated flowers release pollen into moving air', ['insect', 'attract', 'carry', 'wind', 'air']]
      ], 4, 'Insect-pollinated flowers have large, brightly coloured petals, scent or nectar to attract insects, whereas wind-pollinated flowers have small, dull or no petals and no scent or nectar. Insect-pollinated anthers are inside the flower so pollen brushes onto the insect; wind-pollinated anthers hang outside on long filaments so wind shakes pollen out. Insect-pollinated stigmas are sticky and inside the flower, while wind-pollinated stigmas are large, feathery and outside to catch airborne pollen. Insect-pollinated flowers make fewer large, sticky or spiky pollen grains, whereas wind-pollinated flowers make huge numbers of small, light, smooth pollen grains because most are wasted.', 'Compare the same feature for both flower types, and always say which type has the feature.', 'Use paired sentences: insect flowers have X, wind flowers have Y.'],
      recap: 'Insect-pollinated flowers attract insects with colour and nectar, have internal sticky stigmas and anthers, and make few sticky pollen grains; wind-pollinated flowers have exposed hanging anthers, feathery stigmas and huge numbers of light pollen.'
    },
    {
      id: 'pollen-tube-fertilisation', sec: 'reproduction', sp: ['3.4'], diff: 'stretch', rich: true,
      title: 'Pollen tube growth, fertilisation, seeds and dispersal',
      summary: 'Trace pollen from landing on a stigma to fertilisation and seed formation, then explain how seeds are dispersed and why.',
      teach: 'After pollination, a pollen grain lands on the stigma and absorbs water and nutrients from it. The pollen grain germinates and produces a pollen tube. The pollen tube grows down through the style into the ovary, typically entering an ovule through a small opening called the micropyle. The male gamete nucleus travels along the pollen tube and fuses with the female gamete (egg cell) nucleus inside the ovule. This fusion is fertilisation and forms a diploid zygote. The zygote divides by mitosis to form an embryo. The ovule develops into a seed: the fertilised egg becomes the embryo, the ovule wall becomes the seed coat (testa), and stored food supports germination. The ovary develops into the fruit. Seeds must then be dispersed away from the parent plant to reduce competition for light, water, space and mineral ions. Methods include wind dispersal (light seeds or wings, e.g. dandelion), animal dispersal (hooks to cling to fur or fleshy edible fruits), and water dispersal (air-filled seeds floating, e.g. coconut). A seed needs water, oxygen and a suitable temperature to germinate.',
      examples: [
        'Pollen from a fruit tree lands on a stigma. Step 1 the pollen grain germinates. Step 2 a pollen tube grows down the style into the ovary and reaches an ovule. Step 3 the male nucleus passes along the tube and fuses with the egg nucleus to form a diploid zygote.',
        'A fertilised ovule is followed as it develops. Step 1 the zygote divides by mitosis to form an embryo. Step 2 the ovule becomes a seed with a seed coat and stored food. Step 3 the ovary around it becomes a fruit, which may be eaten by an animal and the seeds dispersed in faeces.',
        'A dandelion seed has a parachute of hairs and is very light. Step 1 its mass is small compared with its surface area. Step 2 air resistance slows its fall so wind carries it far away. Step 3 this reduces competition between the seedling and its parent plant.'
      ],
      terms: [
        ['pollen tube', 'A tube grown by a pollen grain down the style towards the ovary, carrying the male gamete nucleus.', 'pollen tubes'],
        ['fertilisation', 'The fusion of the male and female gamete nuclei to form a diploid zygote.', 'fertilization'],
        ['zygote', 'The diploid cell formed when the male and female gamete nuclei fuse.', 'zygotes'],
        ['dispersal', 'The movement of seeds or fruits away from the parent plant so that seedlings have less competition.', 'seed dispersal']
      ],
      facts: [
        ['Along which structure does the male gamete nucleus travel to reach the ovule?', 'pollen tube', 'The male gamete nucleus travels down the pollen tube to the ovule.', 'It is grown by the pollen grain down the style.'],
        ['What is formed when the male and female gamete nuclei fuse?', 'zygote;diploid zygote', 'Fusion of the two haploid nuclei forms a diploid zygote.', 'It is the first cell of the new plant.'],
        ['Which part of a flower becomes the seed after fertilisation?', 'ovule;the ovule', 'After fertilisation the ovule develops into a seed.', 'It contains the egg cell before fertilisation.'],
        ['Which part of a flower becomes the fruit after fertilisation?', 'ovary;the ovary', 'The ovary develops into the fruit, which may help disperse the seeds.', 'It surrounds the ovules.']
      ],
      calcs: [
        ['A pollen tube grows at 0.5 mm per hour. How far does it grow in 24 hours?', 12, 'mm', 0.01, '12', 'Distance = 0.5 mm per hour x 24 hours = 12 mm.', 'Multiply the growth rate by the time in hours.'],
        ['An ovary contains 12 ovules. If 3 ovules are not fertilised, what percentage of the ovules can develop into seeds?', 75, '%', 0.1, '75', 'Fertilised ovules = 12 - 3 = 9. Percentage = 9 / 12 x 100 = 75%.', 'Find the number fertilised first, then divide by 12.']
      ],
      choice: ['Which sequence shows the correct order of events after a pollen grain lands on a stigma?', ['Pollen tube grows down the style, male nucleus fuses with egg nucleus, zygote forms, ovule becomes a seed', 'Zygote forms, pollen tube grows down the style, ovule becomes a fruit, seed forms', 'Male nucleus fuses with egg nucleus, pollen tube grows up the style, ovary becomes a seed', 'Pollen tube grows down the style, ovule becomes a fruit, fertilisation occurs, seed forms'], 0, 'The pollen tube grows down the style first, then the nuclei fuse to form a zygote, and the ovule develops into a seed.', 'Growth of the tube must happen before the nuclei can fuse.'],
      written: ['Describe how a pollen grain leads to fertilisation and how the ovule and ovary develop afterwards. (4 marks)', [
        ['pollen grain lands on stigma and germinates', ['pollen', 'stigma', 'germinates']],
        ['pollen tube grows down the style to the ovary and ovule', ['pollen tube', 'style', 'ovary', 'ovule']],
        ['male gamete nucleus travels along the pollen tube and fuses with the egg nucleus', ['male gamete', 'nucleus', 'fuses', 'egg']],
        ['fertilisation forms a diploid zygote', ['fertilisation', 'fertilization', 'zygote', 'diploid']],
        ['ovule develops into a seed containing an embryo and food store', ['ovule', 'seed', 'embryo', 'food store']],
        ['ovary develops into a fruit', ['ovary', 'fruit']]
      ], 4, 'The pollen grain lands on the stigma and germinates, producing a pollen tube that grows down the style into the ovary and reaches an ovule. The male gamete nucleus travels along the pollen tube and fuses with the egg nucleus inside the ovule, forming a diploid zygote. This is fertilisation. The zygote divides by mitosis to form an embryo. The ovule develops into a seed containing the embryo and a food store, and the ovary develops into a fruit.', 'Include the structure the pollen tube grows through and what each part becomes after fertilisation.', 'Pollen tube down the style, nuclei fuse, ovule to seed, ovary to fruit.'],
      recap: 'A pollen tube carries the male nucleus down the style to the ovule; fertilisation forms a diploid zygote; the ovule becomes a seed and the ovary becomes a fruit.'
    },
    {
      id: 'seed-germination-practical', sec: 'reproduction', sp: ['3.5'], diff: 'core', practical: true,
      title: 'Core practical: conditions needed for seed germination',
      summary: 'Investigate the conditions seeds need to germinate, with a full method, variables, results table, graph and likely exam questions.',
      teach: 'Core practical: investigate the conditions required for seed germination. Method: place equal numbers of viable seeds of the same species, for example cress or mustard, in four labelled dishes on cotton wool. Set up four conditions: (A) dry cotton wool at room temperature (no water); (B) moist cotton wool at room temperature (water, oxygen, suitable temperature); (C) seeds covered with boiled water that has been cooled, with a layer of oil on top, at room temperature (no oxygen); and (D) moist cotton wool in a refrigerator at about 4 degrees C (too cold). Keep all dishes for the same time, for example 7 days, and count the seeds that have germinated each day. Independent variable: the germination condition (water, oxygen or temperature). Dependent variable: number or percentage of seeds that germinate. Control variables: same species and number of seeds, same size of dish, same volume of water where water is present, same light level and same observation times. Results: seeds germinate only in dish B, with water, oxygen and a suitable temperature. Dish A has water missing; dish C has oxygen missing because the oil layer prevents oxygen dissolving in the water; dish D is too cold for enzymes to work. Likely exam questions: why boil and cool the water for dish C (boiling removes dissolved oxygen; cooling prevents heat killing the seeds); why add oil (forms a barrier so oxygen cannot re-enter); why use a control (to show germination needs the missing condition); why use many seeds (to reduce the effect of anomalous or non-viable seeds); a control to show seeds are viable might be dish B or a test with tetrazolium. Calculate percentage germination = number germinated / total seeds x 100.',
      examples: [
        'Exam question: why are the seeds in dish C covered with a layer of oil? Step 1 dish C tests the need for oxygen. Step 2 oil forms a barrier on the water surface so oxygen from the air cannot dissolve in the water. Step 3 the seeds are alive but cannot respire aerobically, so they do not germinate.',
        'Results: 40 seeds were placed in dish B and 34 germinated. Step 1 percentage germination = 34 / 40 x 100. Step 2 34 / 40 = 0.85. Step 3 percentage = 85%. Dish B is the positive control showing the seeds are viable under all three conditions.',
        'A student puts all four dishes on a sunny windowsill and waters them with different volumes. Step 1 temperature and light are kept the same. Step 2 water volume is not controlled, so differences in germination could be due to water amount rather than the tested condition. Step 3 improve the method by measuring equal volumes of water with a measuring cylinder for dishes A, B and D.'
      ],
      terms: [
        ['germination', 'The development of a seed into a seedling when it absorbs water and begins to grow.', 'germinate'],
        ['independent variable', 'The variable that is changed or chosen in an investigation, here the germination condition.', ''],
        ['dependent variable', 'The variable that is measured in an investigation, here the number or percentage of seeds that germinate.', ''],
        ['control variable', 'A variable kept constant to make the investigation a fair test.', 'control variables;controlled variable']
      ],
      facts: [
        ['Which three conditions are needed for most seeds to germinate?', 'water, oxygen and a suitable temperature;water oxygen and suitable temperature;water oxygen temperature', 'Most seeds need water, oxygen for aerobic respiration and a suitable temperature for enzymes.', 'One is a liquid, one is a gas, one is measured in degrees C.'],
        ['Why is boiled, cooled water with oil used in the no-oxygen dish?', 'to remove dissolved oxygen and stop air entering;no oxygen;to exclude oxygen', 'Boiling removes dissolved oxygen and the oil layer prevents more oxygen dissolving from the air.', 'Boiling drives off a gas and oil blocks the surface.'],
        ['What is the dependent variable in the germination practical?', 'number of seeds that germinate;percentage germination;number germinated', 'The dependent variable is the number or percentage of seeds that germinate.', 'It is what you count.'],
        ['Why use a large number of seeds?', 'to reduce the effect of anomalous or non-viable seeds;to make results more reliable;to reduce the effect of chance', 'A larger sample reduces the effect of individual non-viable or damaged seeds and makes the result more reliable.', 'Think about one bad seed among many.']
      ],
      calcs: [
        ['In the germination practical, 40 seeds were placed in dish B and 34 germinated. Calculate the percentage germination.', 85, '%', 0.1, '85', 'Percentage = 34 / 40 x 100 = 85%.', 'Divide the number germinated by the total and multiply by 100.'],
        ['A student uses 50 seeds and 38 germinate. How many seeds failed to germinate?', 12, 'seeds', 0.01, '12', 'Failed seeds = 50 - 38 = 12 seeds.', 'Subtract the germinated seeds from the total.']
      ],
      choice: ['A student wants to test whether oxygen is needed for germination. Which set of seeds is the correct experimental dish?', ['Boiled water that has been cooled, with a layer of oil on top', 'Dry cotton wool at room temperature', 'Moist cotton wool in a refrigerator at 4 degrees C', 'Moist cotton wool at room temperature with light'], 0, 'Boiled, cooled water with an oil layer removes dissolved oxygen and prevents more oxygen entering, while keeping water and a suitable temperature.', 'Change only oxygen and keep water and warmth available.'],
      written: ['Describe how you would investigate whether water is needed for seed germination. Include the variables and a control. (4 marks)', [
        ['set up two dishes with equal numbers of viable seeds of the same species', ['two dishes', 'equal numbers', 'same species', 'viable']],
        ['experimental dish has moist cotton wool; control dish has dry cotton wool', ['moist cotton wool', 'dry cotton wool', 'water']],
        ['keep temperature, light and time the same', ['temperature', 'light', 'same time', 'control variables']],
        ['independent variable is presence or absence of water; dependent variable is number or percentage germinated', ['independent variable', 'dependent variable', 'percentage germinated', 'number germinated']],
        ['count germinated seeds after the same number of days', ['count', 'germinated', 'days']],
        ['expect only the moist dish to germinate if water is required', ['moist', 'germinate', 'water is needed']]
      ], 4, 'Set up two dishes with equal numbers of viable seeds of the same species on cotton wool. The experimental dish has moist cotton wool and the control dish has dry cotton wool. Keep temperature, light and time the same. The independent variable is the presence or absence of water, and the dependent variable is the number or percentage of seeds that germinate. Count germinated seeds after the same number of days. Only the moist dish should germinate, showing that water is needed.', 'Name the two dishes, state how only water differs, and say what you count.', 'One dish moist, one dry, everything else identical.'],
      recap: 'Seeds germinate only with water, oxygen and a suitable temperature; the practical compares dry, no-oxygen and cold conditions with a moist room-temperature control.'
    },
    {
      id: 'germination-conditions', sec: 'reproduction', sp: ['3.6'], diff: 'core',
      title: 'Germination and seedling growth',
      summary: 'Explain how water, oxygen and temperature allow germination, and how food reserves support the seedling until it photosynthesises.',
      teach: 'A seed contains an embryo and a food store inside a protective seed coat (testa). When a seed absorbs water, the seed swells and enzymes are activated. These enzymes break down insoluble food reserves (often starch, protein and lipid) into soluble substances that can be respired or used to build new cells. Oxygen is needed for aerobic respiration, which releases the ATP needed for cell division and growth. A suitable temperature keeps enzymes near their optimum rate; if it is too cold the enzymes work slowly, and if it is too hot they denature. The testa splits and the radicle (embryonic root) emerges first, followed by the shoot. The seedling grows using the stored food reserves until its first green leaves can photosynthesise. Once photosynthesis supplies enough glucose, the plant no longer relies on the seed food store, which shrinks. Dormancy is a period in which a seed remains alive but does not germinate, even if conditions are suitable, which can help the plant survive unfavourable seasons.',
      examples: [
        'A seed is planted too deeply and has moist soil but little oxygen. Step 1 water is available, so enzymes begin to break down food reserves. Step 2 oxygen is limited, so aerobic respiration cannot release enough ATP for growth. Step 3 germination is slow or fails until the soil is loosened or water drains and air enters.',
        'A bean seed is kept in a warm oven at 60 degrees C. Step 1 water may be present and oxygen is available. Step 2 the high temperature denatures the enzymes that break down food reserves. Step 3 germination does not occur even though the seed contains food.',
        'A seedling grows in the dark and its leaves are yellow. Step 1 it uses food stores from the seed to grow tall quickly. Step 2 without light it cannot make chlorophyll or photosynthesise enough. Step 3 once the food store is used up, the seedling starves unless it reaches light.'
      ],
      terms: [
        ['dormancy', 'A period when a seed is alive but does not germinate, helping the plant survive unfavourable conditions.', 'dormant'],
        ['radicle', 'The embryonic root that emerges from the seed first during germination.', 'radicle root'],
        ['testa', 'The protective outer seed coat.', 'seed coat'],
        ['cotyledon', 'A seed leaf that often stores food for the developing embryo.', 'cotyledons']
      ],
      facts: [
        ['Why do seeds need oxygen for germination?', 'for aerobic respiration to release energy;for aerobic respiration;respiration', 'Oxygen is needed for aerobic respiration to release ATP for growth.', 'Link it to energy release in cells.'],
        ['What breaks down the food store inside a germinating seed?', 'enzymes;digestive enzymes', 'Enzymes break down stored starch, protein and lipid into soluble substances.', 'They are biological catalysts.'],
        ['Which part of the embryo emerges first during germination?', 'radicle;the radicle;embryonic root', 'The radicle emerges first and becomes the root.', 'It becomes the root.'],
        ['What happens to enzymes at too high a temperature?', 'they denature;denatured', 'High temperature denatures enzymes, changing the active site so they stop working.', 'The active site loses its shape.']
      ],
      calcs: [
        ['A seed has a mass of 0.8 g. After germination the seedling has a mass of 6.4 g. Calculate the percentage increase in mass.', 700, '%', 0.5, '700', 'Increase = 6.4 - 0.8 = 5.6 g. Percentage increase = 5.6 / 0.8 x 100 = 700%.', 'Find the increase first, then divide by the original mass.'],
        ['A packet contains 120 seeds. If 85% germinate, how many seeds germinate?', 102, 'seeds', 0.1, '102', 'Number = 85% of 120 = 0.85 x 120 = 102 seeds.', 'Multiply 120 by 0.85.']
      ],
      choice: ['Why does a seed kept in boiled water with an oil layer fail to germinate?', ['It lacks oxygen for aerobic respiration', 'It lacks water for enzyme activity', 'It is too warm for enzymes', 'It lacks stored food'], 0, 'The oil layer stops oxygen entering the water, so the seed cannot respire aerobically to release energy for growth.', 'Boiled water with oil keeps water in but oxygen out.'],
      written: ['Explain how a seed uses its food store during germination. (3 marks)', [
        ['water activates enzymes in the seed', ['water', 'enzymes', 'activates']],
        ['enzymes break down insoluble stored food into soluble substances', ['enzymes', 'break down', 'soluble', 'stored food']],
        ['soluble products are used for respiration to release energy', ['respiration', 'energy', 'ATP']],
        ['soluble products are used to build new cells for growth', ['build', 'new cells', 'growth']],
        ['food store is used until leaves photosynthesise', ['photosynthesis', 'leaves', 'until', 'used up']]
      ], 3, 'When the seed absorbs water, enzymes are activated. These enzymes break down insoluble stored food into soluble substances. The soluble products are used for respiration to release energy and to build new cells for growth. The food store is used up during germination and growth until the first leaves can photosynthesise.', 'Link the food store to enzymes, respiration and growth.', 'Water activates enzymes; enzymes release soluble food for energy and growth.'],
      recap: 'Water activates enzymes that break down stored food; oxygen supports aerobic respiration and warmth keeps enzymes fast; the seedling grows on stored food until leaves photosynthesise.'
    },
    {
      id: 'runners-cuttings', sec: 'reproduction', sp: ['3.7'], diff: 'core',
      title: 'Asexual reproduction in plants: runners and cuttings',
      summary: 'Describe how runners and cuttings produce genetically identical new plants, and evaluate their advantages and disadvantages.',
      teach: 'Asexual reproduction in plants produces new individuals without the fusion of gametes. Because all the genetic information comes from one parent by mitosis, the offspring are genetically identical clones. Runners are horizontal stems that grow along the ground and produce new plantlets at nodes, for example in strawberry plants and spider plants. Once the plantlet has roots and leaves, the runner can be cut and the plantlet planted separately. Cuttings are pieces of a parent plant cut off and grown into new plants. A common method is a stem cutting: cut a healthy shoot just below a node, remove the lower leaves, dip the cut end in rooting powder (which contains plant hormones), and place it in moist compost in a warm, humid place. A plastic bag can keep humidity high and reduce water loss by transpiration. Advantages of asexual reproduction: rapid production of many plants, offspring identical to a good parent, and desirable characteristics are preserved. Disadvantages: no genetic variation, so all offspring are equally vulnerable to a new disease or pest, and overcrowding can occur if runners grow unchecked. Commercial growers use runners and cuttings to mass-produce uniform crops and ornamental plants.',
      examples: [
        'A strawberry plant sends out a runner 30 cm long and forms three plantlets. Step 1 each plantlet is a clone of the parent. Step 2 once roots and leaves have formed, the runner can be cut between plantlets. Step 3 each plantlet grows into a separate plant with the same fruit characteristics.',
        'A gardener takes stem cuttings from a prize rose. Step 1 the shoot is cut just below a node and the lower leaves are removed. Step 2 rooting powder is applied to encourage root growth. Step 3 the cuttings are kept warm and humid in moist compost, and the new plants are clones of the rose.',
        'A new fungal disease attacks a field of cloned banana plants. Step 1 all plants are genetically identical. Step 2 if one plant is susceptible, all are likely to be susceptible. Step 3 this is a disadvantage of asexual reproduction; farmers may need resistant varieties or wider genetic diversity.'
      ],
      terms: [
        ['asexual reproduction', 'Reproduction that produces offspring from one parent without the fusion of gametes.', 'asexual'],
        ['runner', 'A horizontal stem that grows along the ground and produces new plantlets at nodes.', 'runners;stolon'],
        ['cutting', 'A piece of a plant cut off and encouraged to grow roots and leaves to form a new plant.', 'cuttings;stem cutting'],
        ['clone', 'An organism genetically identical to its parent.', 'clones']
      ],
      facts: [
        ['Are offspring produced by runners genetically identical to the parent?', 'yes;genetically identical;they are clones', 'Asexual reproduction by runners uses mitosis, so offspring are clones of the parent.', 'No gametes are fused.'],
        ['What is a stem cutting?', 'a piece of stem cut from a parent plant and grown into a new plant;cut shoot grown into a new plant;piece of plant cut off', 'A stem cutting is a piece of shoot that is rooted to form a new plant.', 'It is a piece cut off a parent plant.'],
        ['What is rooting powder used for?', 'to encourage roots to grow;contains plant hormones;hormones stimulate roots', 'Rooting powder contains plant hormones that stimulate root growth at the cut end.', 'It stimulates root formation.'],
        ['Give one disadvantage of growing plants by runners or cuttings.', 'no genetic variation;all offspring identical;vulnerable to the same disease', 'All offspring are clones, so they are all equally vulnerable to the same disease or pest.', 'Think about a disease hitting a uniform crop.']
      ],
      calcs: [
        ['A strawberry plant produces 6 runners, and each runner forms 3 plantlets. How many plantlets are produced in total?', 18, 'plantlets', 0.01, '18', 'Total plantlets = 6 runners x 3 plantlets per runner = 18 plantlets.', 'Multiply runners by plantlets per runner.'],
        ['A grower takes 200 stem cuttings and 95% produce roots. How many new plants are produced?', 190, 'plants', 0.1, '190', 'Number = 95% of 200 = 0.95 x 200 = 190 plants.', 'Multiply 200 by 0.95.']
      ],
      choice: ['Which sequence describes the correct method for taking a stem cutting?', ['Cut a healthy shoot below a node, remove lower leaves, dip in rooting powder and plant in moist compost', 'Cut a shoot, dip in water only and leave in dry sun', 'Pull up the parent plant by the roots and divide the stem', 'Collect pollen and brush it onto the stigma of the same flower'], 0, 'A stem cutting is cut below a node, lower leaves are removed, rooting powder is applied and the cutting is planted in moist compost in warm, humid conditions.', 'Rooting powder and moist compost help the cutting form roots.'],
      written: ['Describe how a gardener could produce new strawberry plants using runners and explain one advantage and one disadvantage of this method. (4 marks)', [
        ['runners are horizontal stems that grow along the ground', ['runner', 'horizontal stem', 'along the ground']],
        ['plantlets form at nodes on the runner', ['plantlet', 'node']],
        ['plantlets are cut off once they have roots and leaves', ['cut off', 'roots', 'leaves', 'planted separately']],
        ['offspring are clones genetically identical to the parent', ['clone', 'genetically identical', 'identical']],
        ['advantage: rapid production of many plants with desirable characteristics', ['rapid', 'many plants', 'desirable', 'good characteristics']],
        ['disadvantage: no genetic variation so all are vulnerable to the same disease or pest', ['no genetic variation', 'genetic variation', 'disease', 'pest', 'same disease']]
      ], 4, 'The strawberry plant grows runners, which are horizontal stems along the ground. Plantlets develop at nodes on each runner. Once a plantlet has grown roots and leaves, it can be cut off the runner and planted separately. The new plants are clones, genetically identical to the parent, so an advantage is rapid production of many plants with desirable characteristics. A disadvantage is that there is no genetic variation, so all the plants are equally vulnerable to the same disease or pest.', 'Include the runner, plantlet, cutting off and clone; then state one advantage and one disadvantage.', 'Runners make plantlets; cut them off when rooted; clones are uniform but vulnerable.'],
      recap: 'Runners and cuttings grow new plants by asexual reproduction, so the offspring are clones; this is fast and uniform but gives no genetic variation.'
    },
    {
      id: 'human-reproductive-system', sec: 'reproduction', sp: ['3.8'], diff: 'foundation',
      title: 'Human reproductive systems and gametes',
      summary: 'Name the main organs of the male and female reproductive systems and describe sperm and egg cells.',
      teach: 'The human male reproductive system produces sperm in the testes, which are held outside the body in the scrotum at a temperature slightly below body temperature. Sperm pass through the sperm duct (vas deferens). The prostate gland adds fluid to make semen, which passes out through the urethra in the penis. The human female reproductive system has two ovaries, which release eggs (ova). Each egg travels into an oviduct (fallopian tube), where fertilisation usually occurs. The embryo then moves to the uterus (womb), which has a thick muscular wall and a lining where implantation occurs. The cervix is the narrow entrance to the uterus and the vagina is the birth canal. Sperm and egg cells are haploid gametes. A sperm cell is small and motile, with many mitochondria to release energy and an acrosome containing enzymes to digest through the egg coverings. An egg cell is much larger, non-motile, and contains a food store for the early embryo. Testosterone and oestrogen are the main sex hormones controlling sperm production and the female cycle and secondary sexual characteristics.',
      examples: [
        'A sperm cell is compared with an egg cell. Step 1 both are haploid gametes containing one set of chromosomes. Step 2 the sperm is small, has a tail and many mitochondria for swimming. Step 3 the egg is large, non-motile and has food reserves.',
        'A blockage occurs in one oviduct. Step 1 an egg released from the ovary on that side cannot be fertilised in the oviduct. Step 2 the other oviduct may still allow fertilisation. Step 3 a blocked oviduct is a cause of infertility that can sometimes be investigated or treated.',
        'Sperm are produced in the testes, which lie in the scrotum outside the body. Step 1 the scrotum keeps the testes about 2 to 3 degrees C cooler than the body core. Step 2 lower temperature is needed for healthy sperm production. Step 3 sperm then travel through the sperm duct and mix with seminal fluid from the prostate gland.'
      ],
      terms: [
        ['testis', 'The male organ that produces sperm and testosterone; the testes lie in the scrotum.', 'testes'],
        ['ovary', 'The female organ that produces egg cells and female sex hormones such as oestrogen.', 'ovaries'],
        ['oviduct', 'The tube that carries an egg from the ovary to the uterus and is the usual site of fertilisation.', 'oviducts;fallopian tube'],
        ['uterus', 'The muscular organ where an embryo implants and develops during pregnancy.', 'womb']
      ],
      facts: [
        ['Where are sperm produced?', 'testes;testis;in the testes', 'Sperm are produced in the testes.', 'They are held in the scrotum.'],
        ['Where are egg cells produced?', 'ovaries;ovary;in the ovaries', 'Egg cells are produced in the ovaries.', 'There are two of them in the pelvis.'],
        ['Where does fertilisation usually happen?', 'oviduct;fallopian tube;in the oviduct', 'Fertilisation usually happens in the oviduct (fallopian tube).', 'It is the tube between ovary and uterus.'],
        ['Which structure adds fluid to sperm to form semen?', 'prostate gland;prostate;seminal vesicles', 'The prostate gland and seminal vesicles add fluid to sperm to form semen.', 'It is a gland near the sperm duct.']
      ],
      calcs: [
        ['A semen sample has a volume of 5 cm3 and contains 60 million sperm per cm3. How many million sperm are in the sample?', 300, 'million sperm', 0.1, '300', 'Total sperm = 5 cm3 x 60 million per cm3 = 300 million sperm.', 'Multiply the volume by the sperm concentration.'],
        ['A woman has a 30-day menstrual cycle. If ovulation occurs 14 days before the next period, on which day of the cycle does ovulation occur?', 16, 'day', 0.1, '16', 'Ovulation day = 30 - 14 = day 16 of the cycle.', 'Count back 14 days from the end of a 30-day cycle.']
      ],
      choice: ['Which statement correctly describes an egg cell?', ['It is a large, non-motile haploid gamete with a food store', 'It is a small, motile haploid gamete with many mitochondria', 'It is a diploid cell produced in the testes', 'It is a motile cell that swims down the oviduct'], 0, 'The egg cell is large, non-motile and haploid, with a food store for the early embryo.', 'Sperm swim; eggs store food.'],
      written: ['Describe the functions of the testes, ovaries, oviducts and uterus. (4 marks)', [
        ['testes produce sperm and testosterone', ['testes', 'sperm', 'testosterone']],
        ['ovaries produce eggs and oestrogen', ['ovaries', 'egg', 'oestrogen']],
        ['oviducts carry the egg to the uterus and are where fertilisation happens', ['oviduct', 'fertilisation', 'fertilization', 'carry the egg']],
        ['uterus is where the embryo implants and develops', ['uterus', 'implant', 'develops', 'womb']]
      ], 4, 'The testes produce sperm and testosterone. The ovaries produce egg cells and oestrogen. Each oviduct carries an egg towards the uterus and is the usual site of fertilisation. The uterus is the muscular organ where the embryo implants and develops during pregnancy.', 'Give one function for each organ and link the oviduct to fertilisation.', 'Testes make sperm; ovaries make eggs; oviduct carries the egg and is where fertilisation happens; uterus is where the embryo develops.'],
      recap: 'Testes make sperm and testosterone; ovaries make eggs and oestrogen; oviducts carry eggs and are the usual site of fertilisation; the uterus is where the embryo implants and develops.'
    },
    {
      id: 'menstrual-cycle', sec: 'reproduction', sp: ['3.9'], diff: 'core',
      title: 'The menstrual cycle: stages and roles of oestrogen and progesterone',
      summary: 'Follow the 28-day menstrual cycle and explain how oestrogen and progesterone change the uterus lining and control ovulation.',
      teach: 'The menstrual cycle is a repeating cycle of about 28 days in which the uterus lining develops and is shed if pregnancy does not occur. Day 1 is the first day of menstruation. In days 1 to 5 the thickened lining breaks down and is lost as a period. From about day 6 to day 13, oestrogen released by the developing follicle in the ovary stimulates the repair and thickening of the uterus lining. On about day 14, ovulation occurs: a mature egg is released from the ovary into the oviduct. After ovulation, the follicle becomes the corpus luteum, which releases progesterone. Progesterone maintains the thick uterus lining and inhibits further ovulation. If the egg is not fertilised, the corpus luteum breaks down, progesterone falls, and the lining is shed, starting the next period. If fertilisation and implantation occur, progesterone remains high to maintain the lining during pregnancy. The cycle is controlled by hormones from the pituitary gland (FSH and LH) and the ovaries (oestrogen and progesterone).',
      examples: [
        'A woman has a 28-day cycle. Step 1 menstruation starts on day 1 and lasts about 5 days. Step 2 ovulation occurs around day 14. Step 3 if no fertilisation happens, the next period starts around day 28.',
        'Progesterone concentration falls sharply near day 28. Step 1 the corpus luteum has broken down because the egg was not fertilised. Step 2 low progesterone cannot maintain the uterus lining. Step 3 the lining breaks down and menstruation begins.',
        'Oestrogen rises from day 6 to day 13. Step 1 the growing follicle releases oestrogen. Step 2 oestrogen causes the uterus lining to thicken and repair. Step 3 the thickened lining is ready to receive an embryo after ovulation.'
      ],
      terms: [
        ['menstruation', 'The breakdown and shedding of the uterus lining during days 1 to 5 of the menstrual cycle.', 'period;menstrual period'],
        ['ovulation', 'The release of a mature egg from the ovary, usually around day 14 of a 28-day cycle.', ''],
        ['oestrogen', 'A female sex hormone released by the ovary that thickens the uterus lining and helps control the cycle.', 'estrogen'],
        ['progesterone', 'A hormone released by the corpus luteum that maintains the uterus lining after ovulation.', '']
      ],
      facts: [
        ['On which day of a typical 28-day cycle does ovulation occur?', 'day 14;14;around day 14', 'Ovulation usually occurs around day 14 of a 28-day cycle.', 'It is about halfway through the cycle.'],
        ['Which hormone thickens and repairs the uterus lining before ovulation?', 'oestrogen;estrogen', 'Oestrogen from the developing follicle stimulates thickening of the uterus lining.', 'It is released by the follicle before ovulation.'],
        ['Which hormone maintains the uterus lining after ovulation?', 'progesterone', 'Progesterone from the corpus luteum maintains the thick lining after ovulation.', 'It is released by the corpus luteum.'],
        ['What causes menstruation to begin?', 'a fall in progesterone;progesterone falls;low progesterone', 'If the egg is not fertilised, the corpus luteum breaks down, progesterone falls and the lining is shed.', 'The lining is maintained by progesterone, so its fall triggers a period.']
      ],
      calcs: [
        ['A woman has a 28-day cycle. If ovulation occurs on day 14, how many days are left before the next period starts?', 14, 'days', 0.1, '14', 'Days left = 28 - 14 = 14 days.', 'Subtract the ovulation day from the cycle length.'],
        ['A woman has a 35-day menstrual cycle. If ovulation occurs 14 days before the next period, on which day does ovulation occur?', 21, 'day', 0.1, '21', 'Ovulation day = 35 - 14 = day 21 of the cycle.', 'Count back 14 days from day 35.']
      ],
      choice: ['Which event happens between day 15 and day 28 if the egg is not fertilised?', ['The corpus luteum breaks down and progesterone falls', 'The corpus luteum releases more progesterone to keep the lining thick', 'Ovulation happens for a second time', 'The uterus lining grows even thicker for the next month'], 0, 'Without fertilisation the corpus luteum breaks down, progesterone falls and the lining is shed as the next period.', 'A period follows a fall in progesterone.'],
      written: ['Describe what happens during the menstrual cycle from day 1 to day 28, including the roles of oestrogen and progesterone. (4 marks)', [
        ['days 1 to 5: uterus lining breaks down and is shed as menstruation', ['day 1', 'menstruation', 'lining breaks down', 'shed']],
        ['days 6 to 13: oestrogen thickens and repairs the uterus lining', ['oestrogen', 'thickens', 'repairs', 'lining']],
        ['day 14: ovulation releases a mature egg from the ovary', ['day 14', 'ovulation', 'egg', 'ovary']],
        ['after ovulation progesterone maintains the uterus lining', ['progesterone', 'maintains', 'lining']],
        ['if no fertilisation, progesterone falls and the lining breaks down', ['no fertilisation', 'progesterone falls', 'lining breaks down', 'corpus luteum']]
      ], 4, 'Days 1 to 5: the uterus lining breaks down and is shed as menstruation. Days 6 to 13: oestrogen released by the developing follicle thickens and repairs the uterus lining. Day 14: ovulation releases a mature egg from the ovary. After ovulation, the corpus luteum releases progesterone, which maintains the thick lining. If the egg is not fertilised, the corpus luteum breaks down, progesterone falls and the lining breaks down, starting the next period.', 'Organise by phase and name the hormone active in each phase.', 'Days 1-5 period; days 6-13 oestrogen; day 14 ovulation; days 15-28 progesterone.'],
      recap: 'Oestrogen thickens the lining before ovulation on day 14; progesterone maintains the lining afterwards; falling progesterone starts menstruation if there is no pregnancy.'
    },
    {
      id: 'menstrual-hormones-fsh-lh', sec: 'reproduction', sp: ['3.10B'], diff: 'stretch', rich: true,
      title: 'Hormonal control of the menstrual cycle: FSH, LH, oestrogen and progesterone',
      summary: 'Give the richest explanation of FSH, LH, oestrogen and progesterone, feedback control, cycle graphs and fertility treatment.',
      teach: 'Four hormones control the menstrual cycle. FSH (follicle-stimulating hormone) is released from the pituitary gland. It stimulates a follicle in the ovary to develop and mature, and it stimulates the follicle to release oestrogen. As the follicle grows, oestrogen level rises. Oestrogen stimulates the repair and thickening of the uterus lining. It also inhibits the pituitary so that less FSH is released, which prevents too many follicles maturing at once. When oestrogen is high for about 36 to 48 hours, it switches to stimulating the pituitary to release a surge of LH (luteinising hormone). The LH surge causes ovulation: the mature egg is released from the follicle on about day 14. After ovulation, the remaining follicle becomes the corpus luteum, which releases progesterone. Progesterone maintains the thick uterus lining and inhibits both FSH and LH, preventing another egg maturing or being released during the same cycle. If the egg is not fertilised, the corpus luteum breaks down, progesterone falls and the uterus lining is shed as menstruation. The fall in progesterone and oestrogen allows FSH to rise again and a new cycle begins. If pregnancy occurs, the corpus luteum is maintained and progesterone stays high. On an exam graph, find the LH peak just before ovulation, the oestrogen peak just before the LH peak, and the progesterone peak after ovulation. FSH and LH can be used in fertility treatment, and hormones can also be used in contraceptive pills to stop ovulation.',
      examples: [
        'Exam graph question: LH concentration is low from day 6 to day 11, peaks sharply on day 13, and ovulation occurs on day 14. Step 1 the peak shows the LH surge. Step 2 LH causes the mature follicle to release its egg. Step 3 ovulation happens about 24 to 36 hours after the start of the LH surge.',
        'A blood test on day 21 shows a high progesterone level. Step 1 day 21 is after ovulation, in the luteal phase. Step 2 the corpus luteum is secreting progesterone. Step 3 progesterone is maintaining the uterus lining, preparing for possible implantation.',
        'FSH is given as a fertility drug. Step 1 extra FSH stimulates multiple follicles in the ovaries to mature. Step 2 more follicles produce more oestrogen. Step 3 this can lead to multiple births, so the dose is carefully monitored by ultrasound scans.'
      ],
      terms: [
        ['FSH', 'Follicle-stimulating hormone, released by the pituitary gland, which stimulates a follicle to develop and produce oestrogen.', 'follicle-stimulating hormone'],
        ['LH', 'Luteinising hormone, released by the pituitary gland, whose surge triggers ovulation.', 'luteinising hormone'],
        ['oestrogen', 'A hormone from the developing follicle that thickens the uterus lining and triggers the LH surge.', 'estrogen'],
        ['progesterone', 'A hormone from the corpus luteum that maintains the uterus lining and inhibits FSH and LH.', '']
      ],
      facts: [
        ['Which hormone stimulates the follicle in the ovary to develop?', 'FSH;follicle-stimulating hormone', 'FSH from the pituitary gland stimulates a follicle to develop and produce oestrogen.', 'Its name means follicle-stimulating hormone.'],
        ['Which hormone surge causes ovulation?', 'LH;luteinising hormone', 'A surge of LH from the pituitary gland causes ovulation.', 'It peaks just before day 14.'],
        ['Which hormone maintains the uterus lining after ovulation?', 'progesterone', 'Progesterone from the corpus luteum maintains the thick uterus lining.', 'It is high in the second half of the cycle.'],
        ['What effect does high oestrogen have on FSH release?', 'it inhibits FSH;inhibits;reduces FSH', 'High oestrogen inhibits the pituitary so less FSH is released, preventing too many follicles developing.', 'It is negative feedback on FSH.']
      ],
      calcs: [
        ['A woman has a 28-day cycle. If the LH surge starts 36 hours before ovulation on day 14, on which day does the LH surge start?', 12.5, 'day', 0.1, '12.5', '36 hours = 1.5 days. Day 14 - 1.5 days = day 12.5, halfway through day 12.', 'Convert 36 hours to days, then subtract from day 14.'],
        ['In a fertility test, LH concentration rises from 6 IU per litre to 54 IU per litre. How many times has it increased?', 9, 'times', 0.1, '9', 'Ratio = 54 / 6 = 9 times.', 'Divide the peak value by the starting value.']
      ],
      choice: ['Which sequence correctly describes the hormonal events around ovulation?', ['FSH stimulates follicle development, oestrogen thickens the lining, LH surge triggers ovulation, progesterone maintains the lining', 'LH stimulates follicle development, progesterone triggers ovulation, oestrogen maintains the lining', 'Oestrogen triggers ovulation, then FSH maintains the lining, then LH thickens the lining', 'Progesterone stimulates the follicle, FSH maintains the lining, LH causes menstruation'], 0, 'FSH develops the follicle; oestrogen thickens the lining; the LH surge causes ovulation; progesterone maintains the lining afterwards.', 'Match each hormone to its main job: FSH follicle, LH ovulation, oestrogen lining growth, progesterone lining maintenance.'],
      written: ['Explain the roles of FSH, LH, oestrogen and progesterone in controlling the menstrual cycle. (5 marks)', [
        ['FSH from the pituitary stimulates a follicle to develop and mature', ['FSH', 'pituitary', 'follicle', 'develop']],
        ['the follicle releases oestrogen which thickens and repairs the uterus lining', ['oestrogen', 'thickens', 'lining', 'follicle']],
        ['oestrogen inhibits FSH and stimulates the LH surge', ['inhibits FSH', 'LH surge', 'stimulates LH', 'positive feedback']],
        ['LH from the pituitary causes ovulation', ['LH', 'ovulation', 'pituitary']],
        ['progesterone from the corpus luteum maintains the uterus lining', ['progesterone', 'corpus luteum', 'maintains', 'lining']],
        ['progesterone inhibits FSH and LH; falling progesterone starts menstruation', ['inhibits', 'progesterone falls', 'menstruation', 'lining breaks down']]
      ], 5, 'FSH is released from the pituitary gland and stimulates a follicle in the ovary to develop and mature. The developing follicle releases oestrogen, which thickens and repairs the uterus lining. High oestrogen inhibits further FSH release and stimulates the pituitary to release a surge of LH. The LH surge triggers ovulation, releasing the mature egg from the ovary. After ovulation, the corpus luteum releases progesterone, which maintains the uterus lining and inhibits FSH and LH. If the egg is not fertilised, the corpus luteum breaks down, progesterone falls and the uterus lining is shed as menstruation.', 'Include the source of FSH and LH (pituitary), the follicle and corpus luteum, and the feedback effects.', 'FSH grows the follicle; oestrogen builds the lining; LH releases the egg; progesterone keeps the lining.'],
      recap: 'FSH matures the follicle; oestrogen thickens the lining and triggers the LH surge; LH causes ovulation; progesterone from the corpus luteum maintains the lining and blocks FSH and LH.'
    },
    {
      id: 'fertilisation-pregnancy', sec: 'reproduction', sp: ['3.11'], diff: 'core',
      title: 'Fertilisation, implantation and pregnancy',
      summary: 'Trace fertilisation in the oviduct, cleavage of the zygote, implantation in the uterus and development of the embryo and foetus.',
      teach: 'After ovulation, the egg is swept into the oviduct by the beating of cilia and the movement of the oviduct wall. If sperm are present, fertilisation usually occurs in the upper part of the oviduct within about 24 hours of ovulation. The sperm nucleus fuses with the egg nucleus to form a diploid zygote. The zygote divides by mitosis repeatedly as it travels down the oviduct, forming a ball of cells called an embryo. About 6 to 7 days after fertilisation, the embryo implants in the thickened uterus lining. The embryo develops into a foetus, surrounded by membranes and connected to the placenta by the umbilical cord. Pregnancy is divided into three stages called trimesters, each lasting about 12 to 13 weeks, with birth at about 40 weeks. During pregnancy, the ovaries and then the placenta secrete hormones, especially progesterone, which maintain the uterus lining and prevent menstruation. The developing foetus is protected and supported by the placenta and amniotic fluid.',
      examples: [
        'A zygote starts as one cell and divides by mitosis every 12 hours. Step 1 after 24 hours there are 2 divisions, giving 4 cells. Step 2 after 48 hours there are 4 divisions, giving 16 cells. Step 3 after 72 hours there are 6 divisions, giving 64 cells.',
        'An embryo is described as implanting on day 7. Step 1 the embryo is a hollow ball of cells. Step 2 it sinks into the thick uterus lining, which was prepared by progesterone. Step 3 implantation establishes pregnancy and the placenta will begin to form.',
        'A woman has a 30-day cycle and ovulates on day 16. Step 1 fertilisation can occur only if sperm are present around this time. Step 2 the egg is viable for about 24 hours after ovulation. Step 3 pregnancy is most likely if intercourse happens in the days just before or around ovulation.'
      ],
      terms: [
        ['fertilisation', 'The fusion of a sperm nucleus with an egg nucleus to form a diploid zygote.', 'fertilization'],
        ['zygote', 'The diploid cell formed when a sperm nucleus and an egg nucleus fuse.', 'zygotes'],
        ['implantation', 'The embedding of the early embryo into the thick lining of the uterus.', 'implant'],
        ['foetus', 'The developing human from about 8 weeks after fertilisation until birth.', 'fetus']
      ],
      facts: [
        ['Where does fertilisation usually happen?', 'oviduct;fallopian tube;in the oviduct', 'Fertilisation usually takes place in the oviduct (fallopian tube).', 'It is the tube between the ovary and uterus.'],
        ['What process does the zygote use to divide into many cells?', 'mitosis;cell division by mitosis', 'The zygote divides by mitosis to form an embryo.', 'It produces genetically identical cells.'],
        ['What is implantation?', 'the embedding of the embryo in the uterus lining;embryo attaches to the uterus lining;embeds in uterus lining', 'Implantation is the embedding of the embryo into the thickened uterus lining.', 'It happens about a week after fertilisation.'],
        ['Which structure connects the foetus to the placenta?', 'umbilical cord;the umbilical cord', 'The umbilical cord connects the foetus to the placenta.', 'It contains blood vessels.']
      ],
      calcs: [
        ['A zygote divides by mitosis every 12 hours. How many cells are present after 3 days (72 hours)?', 64, 'cells', 0.1, '64', 'Number of divisions = 72 / 12 = 6. Cells = 2^6 = 64 cells.', 'Find the number of divisions, then double that many times.'],
        ['A human pregnancy lasts about 40 weeks. If a woman is 12 weeks pregnant, how many weeks remain until the due date?', 28, 'weeks', 0.1, '28', 'Weeks remaining = 40 - 12 = 28 weeks.', 'Subtract the completed weeks from 40.']
      ],
      choice: ['Which sequence shows the correct order of early pregnancy events?', ['Ovulation, fertilisation in the oviduct, mitosis of the zygote, implantation in the uterus', 'Ovulation, implantation in the uterus, fertilisation in the uterus, mitosis of the zygote', 'Fertilisation in the ovary, ovulation, mitosis, implantation in the oviduct', 'Mitosis of the zygote, fertilisation in the oviduct, ovulation, implantation in the uterus'], 0, 'Ovulation releases the egg; fertilisation happens in the oviduct; the zygote divides by mitosis; the embryo implants in the uterus.', 'Fertilisation happens before the embryo implants.'],
      written: ['Describe what happens to the egg from ovulation until implantation. (4 marks)', [
        ['ovulation releases the egg from the ovary into the oviduct', ['ovulation', 'egg', 'ovary', 'oviduct']],
        ['fertilisation happens in the oviduct when a sperm nucleus fuses with the egg nucleus', ['fertilisation', 'fertilization', 'sperm', 'egg nucleus', 'oviduct']],
        ['a diploid zygote forms', ['zygote', 'diploid']],
        ['zygote divides repeatedly by mitosis to form an embryo', ['mitosis', 'embryo', 'divides']],
        ['embryo travels to the uterus and implants in the thickened lining', ['uterus', 'implant', 'lining']]
      ], 4, 'Ovulation releases the egg from the ovary into the oviduct. If sperm are present, fertilisation happens in the oviduct when a sperm nucleus fuses with the egg nucleus, forming a diploid zygote. The zygote divides repeatedly by mitosis to form a ball of cells called an embryo as it travels down the oviduct. About a week after fertilisation, the embryo implants in the thickened lining of the uterus.', 'Start at ovulation and end at implantation, naming the site of fertilisation.', 'Ovulation, fertilisation in oviduct, mitosis, implantation in uterus.'],
      recap: 'Ovulation releases the egg; fertilisation in the oviduct forms a diploid zygote; mitosis forms an embryo, which implants in the uterus lining.'
    },
    {
      id: 'placenta-amniotic-fluid', sec: 'reproduction', sp: ['3.12'], diff: 'core',
      title: 'The placenta, amniotic fluid and support for the foetus',
      summary: 'Explain how the placenta exchanges materials between mother and foetus and how amniotic fluid protects the developing foetus.',
      teach: 'The placenta is the organ of exchange between the mother and the foetus. It has a large surface area, thin membranes and a rich blood supply, giving a short diffusion distance. Maternal blood flows into spaces around the chorionic villi, which contain foetal capillaries; the two blood supplies normally do not mix. Oxygen, glucose, amino acids, fatty acids, water, antibodies and some vitamins pass from the mother to the foetus. Carbon dioxide and urea pass from the foetal blood to the mother to be excreted. Antibodies crossing the placenta give the foetus some passive immunity before birth. The umbilical cord contains the blood vessels that connect the foetus to the placenta. The foetus floats in amniotic fluid inside the amnion. Amniotic fluid protects the foetus from shock by cushioning it, keeps a constant temperature, allows freedom of movement and supports the foetus by buoyancy, and protects it from drying out. The placenta also produces hormones such as progesterone that maintain the pregnancy. The mother should avoid smoking, alcohol and recreational drugs because many harmful substances can cross the placenta and damage the developing foetus.',
      examples: [
        'Foetal blood has a lower oxygen concentration than maternal blood in the placenta. Step 1 oxygen moves from maternal blood across the thin placenta into foetal blood. Step 2 it does so by diffusion down its concentration gradient. Step 3 the smooth, large surface area of the villi and their dense capillaries maintain a steep gradient.',
        'A mother smokes during pregnancy. Step 1 carbon monoxide from cigarette smoke crosses the placenta and binds to haemoglobin. Step 2 less oxygen is carried to the foetus. Step 3 this can reduce foetal growth and increase the risk of premature birth or low birth mass.',
        'A foetus is surrounded by 800 cm3 of amniotic fluid. Step 1 the fluid cushions the foetus against knocks. Step 2 it keeps temperature steady and allows the foetus to move and exercise muscles. Step 3 the fluid is continuously replaced, and some is swallowed by the foetus.'
      ],
      terms: [
        ['placenta', 'The organ that allows exchange of materials between the maternal and foetal blood without the two blood supplies mixing.', 'placental'],
        ['amniotic fluid', 'The fluid inside the amnion that surrounds, cushions and protects the foetus.', 'amniotic'],
        ['umbilical cord', 'The cord containing blood vessels that connects the foetus to the placenta.', ''],
        ['villus', 'A finger-like projection of the placenta that increases the surface area for exchange.', 'villi;chorionic villus']
      ],
      facts: [
        ['Which blood vessel carries oxygen from the placenta to the foetus?', 'umbilical vein;the umbilical vein', 'The umbilical vein carries oxygenated blood from the placenta to the foetus.', 'In the umbilical cord, the vein carries oxygen to the foetus.'],
        ['Name two functions of amniotic fluid.', 'cushions the foetus and keeps temperature constant;shock absorption and temperature control;protects from shock;allows movement', 'Amniotic fluid cushions the foetus, keeps temperature steady, allows movement and prevents drying out.', 'Think protection from knocks and steady warmth.'],
        ['Through which structure do oxygen and glucose pass from mother to foetus?', 'placenta;the placenta;placental villi', 'Oxygen, glucose and amino acids diffuse across the placenta from maternal blood to foetal blood.', 'It is the exchange organ during pregnancy.'],
        ['Do maternal and foetal blood normally mix in the placenta?', 'no;they do not mix;not normally', 'Maternal and foetal blood are separated by thin membranes and normally do not mix.', 'Exchange happens across a barrier.']
      ],
      calcs: [
        ['A foetus has a heart rate of 140 beats per minute. How many times does the foetal heart beat in 20 minutes?', 2800, 'beats', 0.1, '2800', 'Beats = 140 beats per minute x 20 minutes = 2800 beats.', 'Multiply the heart rate by the time in minutes.'],
        ['Maternal blood has a glucose concentration of 5.6 mmol per dm3 and foetal blood has 4.2 mmol per dm3. What is the difference in glucose concentration?', 1.4, 'mmol/dm3', 0.01, '1.4', 'Difference = 5.6 - 4.2 = 1.4 mmol per dm3.', 'Subtract the foetal concentration from the maternal concentration.']
      ],
      choice: ['Why does the placenta have many villi?', ['To give a large surface area for exchange of materials between mother and foetus', 'To let maternal and foetal blood mix freely', 'To store all the foetus waste products until birth', 'To prevent oxygen reaching the foetus'], 0, 'Villi increase the surface area so oxygen and nutrients can diffuse efficiently between maternal and foetal blood.', 'Villi are folded structures that increase surface area.'],
      written: ['Explain how the placenta and amniotic fluid support the developing foetus. (4 marks)', [
        ['placenta has a large surface area and thin membranes for diffusion', ['placenta', 'surface area', 'thin', 'diffusion']],
        ['oxygen and glucose or amino acids pass from mother to foetus', ['oxygen', 'glucose', 'amino acids', 'mother to foetus']],
        ['carbon dioxide and urea pass from foetus to mother', ['carbon dioxide', 'urea', 'foetus to mother']],
        ['amniotic fluid cushions the foetus against shock', ['amniotic fluid', 'cushion', 'shock']],
        ['amniotic fluid keeps temperature constant and allows movement', ['temperature', 'movement', 'constant']]
      ], 4, 'The placenta has a large surface area and thin membranes so materials can diffuse between maternal and foetal blood. Oxygen, glucose and amino acids pass from the mother to the foetus, while carbon dioxide and urea pass from the foetus to the mother. Amniotic fluid surrounds the foetus, cushions it against shock, keeps its temperature constant and allows it to move freely.', 'Give one exchange function and one protection function with detail.', 'Placenta: exchange by diffusion; amniotic fluid: cushion, temperature, movement.'],
      recap: 'The placenta exchanges oxygen and nutrients for carbon dioxide and urea across thin villi without mixing blood; amniotic fluid cushions, warms and supports foetal movement.'
    },
    {
      id: 'secondary-sexual-characteristics', sec: 'reproduction', sp: ['3.13'], diff: 'core',
      title: 'Puberty and secondary sexual characteristics',
      summary: 'Describe the changes at puberty in males and females and explain the roles of testosterone and oestrogen.',
      teach: 'Puberty is the stage of life when sexual maturity develops, usually between about 9 and 16 years old. It is controlled by hormones released from the pituitary gland, which stimulate the testes to release testosterone and the ovaries to release oestrogen. These sex hormones stimulate the development of secondary sexual characteristics and the onset of gamete production. In males, testosterone causes the voice to deepen, facial and body hair to grow, shoulders and chest to broaden, muscle mass to increase, and sperm production to begin. In females, oestrogen causes breasts to develop, hips to widen, body hair to grow, fat to be deposited around the hips and thighs, and the menstrual cycle to begin. Other changes in both sexes include a growth spurt, development of pubic and underarm hair, and oilier skin leading to spots. Primary sexual characteristics are the reproductive organs present from birth, such as testes and ovaries; secondary sexual characteristics develop at puberty. The exact timing and pattern of changes vary between individuals and are influenced by genes and environment.',
      examples: [
        'A boy develops a deeper voice and facial hair. Step 1 these are secondary sexual characteristics. Step 2 testosterone from the testes stimulates their development during puberty. Step 3 the testes also begin producing sperm, which is a primary reproductive function.',
        'A girl begins menstruation and her hips widen. Step 1 oestrogen from the ovaries stimulates these changes at puberty. Step 2 oestrogen also causes the uterus lining to develop each cycle. Step 3 the menstrual cycle and ovulation are now possible, so pregnancy could occur.',
        'Puberty starts earlier in one girl than in her friend. Step 1 both eventually develop the same secondary sexual characteristics. Step 2 the timing varies because of differences in genes, nutrition and general health. Step 3 the sequence of changes is controlled by hormones, not by the environment alone.'
      ],
      terms: [
        ['puberty', 'The period during which a person develops sexual maturity and secondary sexual characteristics.', ''],
        ['secondary sexual characteristic', 'A feature that develops at puberty under the control of sex hormones but is not directly part of the reproductive organs.', 'secondary sexual characteristics'],
        ['testosterone', 'The male sex hormone produced by the testes that controls sperm production and male secondary sexual characteristics.', ''],
        ['oestrogen', 'The female sex hormone produced by the ovaries that controls female secondary sexual characteristics and the menstrual cycle.', 'estrogen']
      ],
      facts: [
        ['Which hormone causes male secondary sexual characteristics at puberty?', 'testosterone', 'Testosterone from the testes causes male secondary sexual characteristics such as voice deepening and facial hair.', 'It is produced by the testes.'],
        ['Which hormone causes female secondary sexual characteristics at puberty?', 'oestrogen;estrogen', 'Oestrogen from the ovaries causes breasts to develop and hips to widen at puberty.', 'It is produced by the ovaries.'],
        ['Which gland in the brain controls the onset of puberty?', 'pituitary gland;pituitary', 'The pituitary gland releases hormones that stimulate the testes and ovaries.', 'It is a small gland below the hypothalamus.'],
        ['Name one secondary sexual characteristic in males.', 'deep voice;facial hair;body hair;broad shoulders;increased muscle mass', 'Male secondary sexual characteristics include a deeper voice, facial and body hair, broader shoulders and greater muscle mass.', 'Choose a visible change that develops at puberty.']
      ],
      calcs: [
        ['A boy grows from 150 cm to 172 cm during puberty. Calculate the percentage increase in height.', 14.7, '%', 0.2, '14.7', 'Increase = 172 - 150 = 22 cm. Percentage increase = 22 / 150 x 100 = 14.7%.', 'Find the increase, then divide by the original height.'],
        ['A hormone concentration rises from 2 arbitrary units to 30 arbitrary units at puberty. How many times has the concentration increased?', 15, 'times', 0.1, '15', 'Ratio = 30 / 2 = 15 times.', 'Divide the new concentration by the original concentration.']
      ],
      choice: ['Which pair of changes is caused by oestrogen during puberty?', ['Breasts develop and hips widen', 'Voice deepens and facial hair grows', 'Shoulders broaden and muscle mass increases', 'Sperm production begins in the testes'], 0, 'Oestrogen causes female secondary sexual characteristics such as breast development and widening of the hips.', 'Oestrogen acts on female reproductive organs and secondary sexual characteristics.'],
      written: ['Describe two male and two female secondary sexual characteristics and name the hormone responsible in each sex. (4 marks)', [
        ['testosterone is the male hormone', ['testosterone']],
        ['male: voice deepens', ['deep voice', 'voice deepens', 'deeper voice']],
        ['male: facial or body hair grows, or shoulders broaden or muscle mass increases', ['facial hair', 'body hair', 'shoulders', 'muscle']],
        ['oestrogen is the female hormone', ['oestrogen', 'estrogen']],
        ['female: breasts develop', ['breasts']],
        ['female: hips widen or body hair grows or fat is deposited on hips and thighs', ['hips widen', 'body hair', 'fat', 'thighs']]
      ], 4, 'Testosterone from the testes controls male secondary sexual characteristics such as a deeper voice, facial and body hair growth, broader shoulders and increased muscle mass. Oestrogen from the ovaries controls female secondary sexual characteristics such as breast development, widening of the hips, body hair growth and fat deposition around the hips and thighs.', 'Name the hormone for each sex, then give two characteristics for that sex.', 'Testosterone: deep voice, facial hair, broad shoulders, muscles. Oestrogen: breasts, wider hips, body hair, fat on hips.'],
      recap: 'Pituitary hormones start puberty; testosterone drives male secondary sexual characteristics and sperm production, while oestrogen drives female secondary sexual characteristics and the menstrual cycle.'
    }
  ];
});
