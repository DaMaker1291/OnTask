/* Edexcel IGCSE Biology 4BI1 course, data file 8: Section 4 Ecology and the environment. */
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
      id: 'ecology-levels', sec: 'ecology', sp: ['4.1'], diff: 'foundation',
      title: 'Ecology: species, populations, communities and ecosystems',
      summary: 'Learn the ecological levels of organisation and the difference between biotic and abiotic factors.',
      teach: 'Ecology is the study of how organisms interact with each other and with their environment. A species is a group of organisms that can breed together to produce fertile offspring. A population is all the organisms of one species living in one area at one time. A community is all the populations of different species living together in one area. A habitat is the place where an organism lives, such as a pond or a woodland. An ecosystem is a community of organisms together with the non-living parts of their environment, such as soil, water, air and light. Ecologists also classify factors as biotic (living factors such as predators, competitors, food and disease) or abiotic (non-living factors such as temperature, light intensity, water and soil pH). These factors affect which species can survive in an ecosystem.',
      examples: [
        'A pond contains water, mud, light, algae, water fleas, small fish and herons. Step 1 the water, mud and light are abiotic parts. Step 2 all the living organisms together form the community. Step 3 the community plus the non-living parts is the pond ecosystem.',
        'There are 35 oak trees in one woodland. Step 1 this is one species in one area. Step 2 therefore 35 oak trees is a population of oak trees. Step 3 all the other species in the woodland together with the oaks form the woodland community.',
        'A student counts 12 daisies in a 0.5 m2 quadrat on a lawn. Step 1 12 daisies in 0.5 m2 means 24 daisies per 1 m2. Step 2 this is an estimate of the daisy population density. Step 3 the estimate is not the total population unless it is multiplied by the whole lawn area.'
      ],
      terms: [
        ['species', 'A group of organisms with similar characteristics that can breed together to produce fertile offspring.', ''],
        ['population', 'All the organisms of one species living in a particular area at a particular time.', 'populations'],
        ['community', 'All the populations of different species living together in the same area.', 'communities'],
        ['ecosystem', 'A community of organisms together with the non-living parts of their environment.', 'ecosystems']
      ],
      facts: [
        ['What name is given to all the organisms of one species in a given area?', 'population', 'A population is all the individuals of one species in one area at one time.', 'It is one species only.'],
        ['What is a habitat?', 'the place where an organism lives;the place an organism lives;place where an organism lives', 'A habitat is the place where an organism lives, for example a pond or a hedgerow.', 'It is where the organism lives.'],
        ['What is the difference between a community and an ecosystem?', 'an ecosystem includes the non-living environment as well as the community;ecosystem includes non-living parts;ecosystem has abiotic and biotic parts', 'A community is only the living populations, while an ecosystem includes both the community and the non-living environment.', 'Does it include water, soil and light?'],
        ['Give one example of a biotic factor.', 'predators;competition;disease;food availability;grazing', 'Biotic factors are living influences such as predators, competition, disease and food supply.', 'Is it something living?']
      ],
      calcs: [
        ['A quadrat has an area of 0.5 m2 and contains 12 daisies. What is the estimated number of daisies per m2?', 24, 'daisies/m2', 0.1, '24', 'Density = 12 / 0.5 = 24 daisies per m2.', 'Divide the count by the quadrat area.'],
        ['A population of 240 rabbits increases by 25%. What is the new population size?', 300, 'rabbits', 0.1, '300', 'Increase = 25% of 240 = 0.25 x 240 = 60. New population = 240 + 60 = 300 rabbits.', 'Find 25% of 240, then add it to the original number.']
      ],
      choice: ['Which list contains only abiotic factors?', ['Light intensity, temperature and soil pH', 'Predators, competitors and disease', 'Food supply, grazing and parasitism', 'Oak trees, daisies and earthworms'], 0, 'Abiotic factors are non-living: light intensity, temperature and soil pH are all physical or chemical factors. Predators, disease, food and organisms are biotic.', 'Abiotic means non-living.'],
      written: ['Explain the difference between a population, a community and an ecosystem, using an example of a pond. (4 marks)', [
        ['a population is all individuals of one species in an area', ['population', 'one species']],
        ['a community is all populations of different species living together', ['community', 'different species']],
        ['an ecosystem includes the community and the non-living environment', ['ecosystem', 'non-living', 'abiotic']],
        ['pond example, e.g. all water fleas form a population', ['water fleas', 'pond']],
        ['community example, e.g. water fleas, fish and algae living together', ['fish', 'algae', 'heron']],
        ['ecosystem example, e.g. the pond community plus water, mud and light', ['water', 'mud', 'light']]
      ], 4, 'A population is all the individuals of one species in an area, for example all the water fleas in a pond. A community is all the different populations living together in that area, for example the water fleas, small fish, algae and herons in the pond. An ecosystem includes the community and the non-living parts of the environment, such as the pond water, mud, light and temperature.', 'Define each term and attach a pond example to each one.', 'Go from one species to many species to living plus non-living.'],
      recap: 'A population is one species in an area; a community is all species living together; an ecosystem is the community plus the non-living environment.'
    },
    {
      id: 'quadrats-practical', sec: 'ecology', sp: ['4.2'], diff: 'core', practical: true,
      title: 'Core practical: estimating population size with quadrats',
      summary: 'Use random quadrat sampling to estimate the population of a plant, with method, variables, results and exam-style calculations.',
      teach: 'This core practical estimates the population size or density of a plant species in a habitat. Use a quadrat, usually a square frame with a known area such as 0.25 m2 or 1 m2. Method: 1 choose a sampling area and mark out its total area. 2 generate random coordinates using a random number generator or a grid of numbers for two axes. 3 place the quadrat at each coordinate without choosing spots deliberately. 4 count the individuals of the chosen species inside the quadrat, or estimate percentage cover if the plants are hard to count. 5 repeat for a large number of random quadrats, at least 10 to 20, to reduce the effect of chance. 6 record results in a table and calculate the mean number of individuals per quadrat. 7 estimate the total population by multiplying the mean per quadrat by the total area divided by the quadrat area. Independent variable: location of the quadrat (random coordinates). Dependent variable: number of individuals or percentage cover. Control variables: quadrat size, species identified, method of counting, same habitat and time of day. Results are recorded in a table and displayed as a bar chart or a map of counts. Exam questions often ask why sampling is random, why a large sample is better, how to calculate the estimate, and why the estimate may be inaccurate. Limitations include missed plants, plants on the frame edge, uneven distribution and small sample size.',
      examples: [
        'Four 1 m2 quadrats contain 8, 12, 10 and 10 dandelions. Step 1 add the counts: 8 + 12 + 10 + 10 = 40. Step 2 divide by 4: mean = 10 dandelions per m2. Step 3 if the field is 250 m2, estimated population = 10 x 250 = 2500 dandelions.',
        'A 0.25 m2 quadrat is used and the mean count is 6 plants per quadrat. Step 1 plants per m2 = 6 / 0.25 = 24. Step 2 total area = 40 m2. Step 3 estimated population = 24 x 40 = 960 plants.',
        'A student throws quadrats only where the flowers look thickest. Step 1 the sample is biased. Step 2 the estimate will be too high. Step 3 using random coordinates gives every point an equal chance of being chosen, so the estimate is more reliable.'
      ],
      terms: [
        ['quadrat', 'A square frame of known area used to sample the number or cover of organisms in a habitat.', 'quadrats'],
        ['random sampling', 'Choosing sample positions by chance, for example using random coordinates, so no area is favoured.', 'random'],
        ['population size', 'The total number of organisms of one species in a particular area.', 'population estimate'],
        ['percentage cover', 'The proportion of a quadrat covered by a species, estimated as a percentage and used for plants that are hard to count individually.', 'cover']
      ],
      facts: [
        ['Why must quadrat positions be chosen at random?', 'to avoid bias and make the sample representative;avoid bias;so the sample is representative;prevent bias', 'Random positions give every part of the habitat an equal chance of being sampled, so the estimate is not biased.', 'Think about choosing favourite spots.'],
        ['How do you calculate the total population from quadrat data?', 'multiply mean per quadrat by total area divided by quadrat area;mean per quadrat x total area / quadrat area;mean x total area / quadrat area', 'Estimated population = mean number per quadrat x (total area / area of quadrat).', 'Scale up from quadrat area to the whole area.'],
        ['Why is it better to use many quadrats?', 'it reduces the effect of chance and gives a more reliable estimate;reduces chance;more reliable;more representative', 'A larger number of samples reduces the effect of unusual quadrats and improves the reliability of the estimate.', 'One quadrat might land on an unusual patch.'],
        ['Why might counting quadrats give an inaccurate population estimate?', 'plants may be missed or counted twice, organisms may be unevenly distributed, or edge plants are hard to decide;uneven distribution;missed plants;small sample', 'Uneven distribution, small sample size and difficulty deciding whether to count plants on the frame can all make the estimate inaccurate.', 'Think of practical errors and distribution.']
      ],
      calcs: [
        ['Five 1 m2 quadrats contain 7, 9, 8, 10 and 6 plants. Calculate the mean number of plants per quadrat.', 8, 'plants', 0.01, '8', 'Sum = 7 + 9 + 8 + 10 + 6 = 40. Mean = 40 / 5 = 8 plants per quadrat.', 'Add the counts and divide by the number of quadrats.'],
        ['A 0.25 m2 quadrat is used in a habitat of total area 80 m2. The mean count is 5 plants per quadrat. Estimate the total population.', 1600, 'plants', 0.1, '1600', 'Plants per m2 = 5 / 0.25 = 20. Total population = 20 x 80 = 1600 plants.', 'First divide by the quadrat area, then multiply by the whole area.']
      ],
      choice: ['Which is the best way to choose where to place quadrats in a large field?', ['Use random number coordinates to select positions', 'Place them only where the species is easiest to see', 'Place all quadrats along the field edge', 'Choose the spots with the most flowers'], 0, 'Random coordinates avoid bias and give a representative sample. Choosing spots by convenience or flower density biases the estimate.', 'The key word is random.'],
      written: ['Describe how to use quadrats to estimate the population of daisies in a field. Include how you would make the estimate reliable. (5 marks)', [
        ['use a quadrat of known area, e.g. 0.25 m2 or 1 m2', ['quadrat', 'known area', '0.25', '1 m2']],
        ['choose positions randomly using random coordinates or random numbers', ['random', 'coordinates', 'random numbers']],
        ['count daisies in each quadrat and repeat for many quadrats', ['count', 'many quadrats', 'repeat', 'large number']],
        ['calculate mean number per quadrat', ['mean', 'average']],
        ['multiply by total area divided by quadrat area', ['total area', 'quadrat area', 'multiply']],
        ['keep quadrat size, counting method and habitat the same', ['same', 'control', 'quadrat size', 'method']],
        ['avoid counting plants on the edge twice or missing plants', ['edge', 'missed', 'counted twice']]
      ], 5, 'Use a quadrat of known area, such as 0.25 m2 or 1 m2. Choose positions randomly using random coordinates so the sample is not biased. Count the daisies in each quadrat and repeat for many quadrats, for example 20, to improve reliability. Calculate the mean number of daisies per quadrat, then multiply by the total field area divided by the quadrat area. Keep the quadrat size, counting method and habitat the same each time, and decide in advance how to treat plants on the edge of the frame.', 'Write the method in order, then add how to make the estimate reliable.', 'Method: random positions, count, repeat, mean, scale up; reliability: many quadrats and consistent method.'],
      recap: 'Random quadrat sampling estimates population size by counting in several quadrats, taking the mean and scaling up by total area divided by quadrat area.'
    },
    {
      id: 'biodiversity', sec: 'ecology', sp: ['4.3B'], diff: 'stretch',
      title: 'Biodiversity and why it matters',
      summary: 'Understand species, genetic and ecosystem diversity, why biodiversity is important and how human activities reduce it.',
      teach: 'Biodiversity is the variety of living organisms in an area. It includes species diversity, which is the number of different species and their relative abundance; genetic diversity, which is the variation of alleles within a species; and ecosystem diversity, which is the range of habitats and ecosystems. High biodiversity makes ecosystems more stable because many species and many alleles can survive changes such as drought or disease. Biodiversity provides humans with food, medicines, raw materials, clean air, fertile soil and pollination, and it supports tourism and scientific research. Biodiversity is reduced by habitat destruction and fragmentation, pollution, climate change, overexploitation such as overfishing and hunting, and the introduction of invasive species. Conservation measures include protecting habitats, breeding programmes, seed banks, replanting and sustainable use of resources.',
      examples: [
        'A rainforest contains thousands of plant species, many insects and birds, and huge genetic variation within each species. Step 1 species diversity is high. Step 2 genetic diversity is high because there are many alleles. Step 3 ecosystem diversity is also high because there are many microhabitats.',
        'A disease spreads through a crop field where all plants are genetically identical. Step 1 there is very low genetic diversity. Step 2 the disease may kill every plant. Step 3 a wild population with many alleles is more likely to contain resistant individuals and survive.',
        'A road is built through a woodland. Step 1 the habitat is split into smaller patches. Step 2 populations become isolated and less able to migrate or find mates. Step 3 biodiversity falls because some species cannot survive in the small patches.'
      ],
      terms: [
        ['biodiversity', 'The variety of living organisms in an area, including species, genetic and ecosystem diversity.', ''],
        ['species diversity', 'The number of different species in an area and their relative abundance.', 'species richness'],
        ['genetic diversity', 'The range of different alleles found within a species or population.', 'genetic variation'],
        ['conservation', 'The protection and careful management of habitats and species so biodiversity is maintained.', 'conserving']
      ],
      facts: [
        ['What does biodiversity measure?', 'the variety of living organisms in an area;variety of living organisms;range of species and alleles', 'Biodiversity is the variety of living organisms in an area, including species, genetic and ecosystem diversity.', 'It is about variety at several levels.'],
        ['Give one reason why high biodiversity makes an ecosystem more stable.', 'many species can survive changes;more resistant to change;more resilient;food webs are more complex', 'With more species and more alleles, an ecosystem is more likely to contain organisms that survive a change such as disease or drought.', 'Think about surviving change.'],
        ['Name one human activity that reduces biodiversity.', 'deforestation;habitat destruction;pollution;overfishing;hunting;climate change;introducing invasive species', 'Habitat destruction, pollution, overexploitation, climate change and invasive species all reduce biodiversity.', 'Think about habitat or pollution.'],
        ['Give one way biodiversity can be conserved.', 'protecting habitats;breeding programmes;seed banks;replanting;national parks;laws against hunting', 'Protecting habitats, breeding threatened species, storing seeds and using resources sustainably help conserve biodiversity.', 'Think about protecting species or habitats.']
      ],
      calcs: [
        ['A survey finds 40 species in a woodland. After a fire, 10 species are lost. Calculate the percentage decrease in species number.', 25, '%', 0.1, '25', 'Decrease = 10 species. Percentage decrease = 10 / 40 x 100 = 25%.', 'Divide the number lost by the original number of species.'],
        ['A meadow has 24 species and a nearby monoculture field has 8 species. How many more species does the meadow have?', 16, 'species', 0.01, '16', 'Difference = 24 - 8 = 16 species.', 'Subtract the smaller number from the larger number.']
      ],
      choice: ['Which statement best describes high genetic diversity in a species?', ['There are many different alleles within the species', 'The species is found in many different ecosystems', 'The species has a large body size', 'The species has only one allele for each gene'], 0, 'Genetic diversity is the range of alleles within a species or population. Many different alleles means high genetic diversity and more chance some individuals survive a change.', 'Separate genetic diversity from species and ecosystem diversity.'],
      written: ['Explain why high biodiversity is important for an ecosystem and for humans. (4 marks)', [
        ['high biodiversity means many species and many alleles', ['many species', 'many alleles', 'variety of species', 'genetic diversity']],
        ['makes the ecosystem more stable and resistant to changes or disease', ['more stable', 'resistant', 'survive changes', 'disease']],
        ['provides food, medicines, raw materials or pollination', ['food', 'medicines', 'raw materials', 'pollination']],
        ['supports nutrient cycling, fertile soil, clean water or clean air', ['nutrient cycling', 'fertile soil', 'clean water', 'clean air', 'oxygen']],
        ['supports tourism, culture or scientific research', ['tourism', 'research', 'culture', 'employment']],
        ['loss of biodiversity may cause extinctions and reduce future uses', ['extinction', 'future uses', 'loss of species']]
      ], 4, 'High biodiversity means there are many species and many different alleles in each species. This makes the ecosystem more stable because it is more likely that some species will survive a change such as disease, drought or a new predator. For humans, biodiversity provides food, medicines, raw materials and pollination, and it helps maintain fertile soil, clean water, nutrient cycling and a stable climate. It also supports tourism and scientific research. Loss of biodiversity can cause extinctions and remove useful resources for the future.', 'Give one ecosystem benefit and one human benefit, and explain each with a reason.', 'Ecosystem benefit: stability. Human benefits: food, medicine, materials, services.'],
      recap: 'Biodiversity is the variety of species, alleles and ecosystems; it keeps ecosystems stable and provides resources and services for humans.'
    },
    {
      id: 'biodiversity-quadrats-practical', sec: 'ecology', sp: ['4.4B'], diff: 'stretch', practical: true,
      title: 'Core practical: investigating biodiversity and distribution with quadrats and transects',
      summary: 'Compare species richness or distribution in two areas using quadrats or a transect, with method, variables, results and exam-style questions.',
      teach: 'This core practical investigates biodiversity or the distribution of organisms using quadrats and, where there is a gradient, a transect. Method for comparing two areas: 1 choose two contrasting areas, for example a mown lawn and an unmown meadow, or a shaded and a sunny part of a woodland. 2 place quadrats randomly in each area using random coordinates. 3 identify each plant species and count individuals or estimate percentage cover for each species using a scale such as 0 to 5 or 0 to 100%. 4 repeat in at least 10 quadrats in each area so the mean is reliable. 5 record all species in a table. Species richness is the number of different species in a quadrat or area. To follow a gradient such as light or moisture, lay a tape measure along the ground and place quadrats at regular intervals along it; this is a belt transect. Independent variable: habitat area or distance along the transect. Dependent variable: number of species (species richness), abundance or percentage cover. Control variables: quadrat size, time of year and day, identification method, number of quadrats, and avoiding trampling. Results can be shown in a table and a bar chart of mean species richness or cover for each area. Exam questions ask why random sampling is used, how to make the comparison fair, what the results show about biodiversity, and limitations such as misidentifying species, uneven distribution or small sample size.',
      examples: [
        'Ten quadrats in an unmown meadow have a mean of 7.2 species and ten in a mown lawn have a mean of 3.4 species. Step 1 the meadow has higher species richness. Step 2 calculate the difference: 7.2 - 3.4 = 3.8 species per quadrat. Step 3 conclude that the unmown meadow has higher biodiversity in this sample, but repeat sampling would confirm reliability.',
        'A student samples along a path from a pond to dry ground, placing a quadrat every 2 m. Step 1 this is a belt transect. Step 2 the independent variable is distance from the pond. Step 3 the dependent variable could be the percentage cover of moisture-loving plants, which should be highest near the pond.',
        'A quadrat contains 25% grass, 10% clover, 5% bare soil and the rest is moss. Step 1 percentage cover totals 40% before moss. Step 2 moss cover = 100 - 40 = 60%. Step 3 most of the quadrat is moss, so moss has the highest percentage cover.'
      ],
      terms: [
        ['species richness', 'The number of different species present in a sample or habitat.', 'species number'],
        ['belt transect', 'A sampling method in which quadrats are placed at regular intervals along a tape measure to study a gradient.', 'transect'],
        ['percentage cover', 'An estimate of the proportion of a quadrat covered by a species, recorded as a percentage.', 'cover'],
        ['sampling bias', 'A systematic error caused by choosing sample positions that are not representative or by inconsistent counting.', 'bias']
      ],
      facts: [
        ['What is species richness?', 'the number of different species in an area or sample;number of species;number of different species', 'Species richness is simply the count of different species present.', 'It is a count of species, not individuals.'],
        ['When should a transect be used instead of random quadrats?', 'when investigating a change or gradient along a line;when there is a gradient;to study distribution along a line;across a habitat gradient', 'A transect samples at regular intervals along a line, so it shows how species change along a gradient such as distance from water or light.', 'Think of a gradient or a line.'],
        ['Why should the same number of quadrats be used in each area when comparing biodiversity?', 'to make the comparison fair;fair comparison;so the sample sizes are equal;increase reliability', 'Using the same number of quadrats and the same quadrat size in each area makes the comparison fair.', 'Keep the sampling effort the same.'],
        ['Give one limitation of using quadrats to measure biodiversity.', 'species may be misidentified;plants may be missed or counted twice;uneven distribution;small sample may not be representative', 'Misidentification, missed plants, uneven distribution and a small sample can all make the estimate unreliable.', 'Think of practical errors.']
      ],
      calcs: [
        ['A quadrat contains 6 different plant species. A second quadrat contains 9 different plant species. What is the mean species richness per quadrat?', 7.5, 'species', 0.01, '7.5', 'Mean = (6 + 9) / 2 = 15 / 2 = 7.5 species per quadrat.', 'Add the species counts and divide by 2.'],
        ['In a 1 m2 quadrat, grass covers 35%, moss covers 15% and the rest is bare soil. What percentage is bare soil?', 50, '%', 0.1, '50', 'Covered by plants = 35 + 15 = 50%. Bare soil = 100 - 50 = 50%.', 'The total percentage in the quadrat is 100%.']
      ],
      choice: ['A student wants to find out how plant species change from a wet pond edge to dry ground 20 m away. Which method is most suitable?', ['Place quadrats at regular intervals along a belt transect', 'Place all quadrats in the wettest spot', 'Choose one quadrat at random in the middle of the field', 'Count only the tallest plant species'], 0, 'A belt transect with quadrats at regular intervals along a tape measure shows how species change along the environmental gradient from wet to dry.', 'The question asks about change along a distance.'],
      written: ['Describe how a student could use quadrats to compare the biodiversity of a mown lawn with an unmown meadow. Include the variables and one way to improve reliability. (5 marks)', [
        ['use quadrats of the same known area in both areas', ['quadrat', 'same', 'known area']],
        ['place quadrats randomly using random coordinates in each area', ['random', 'coordinates', 'random numbers']],
        ['identify and count all plant species, or estimate percentage cover', ['identify', 'count', 'species', 'percentage cover']],
        ['use at least 10 quadrats in each area and calculate the mean species richness', ['10', 'many quadrats', 'mean', 'species richness']],
        ['independent variable is the area (mown or unmown)', ['independent', 'area', 'mown', 'unmown', 'meadow']],
        ['dependent variable is number of species or species richness', ['dependent', 'number of species', 'species richness']],
        ['control variables such as quadrat size, time of year and identification method stay the same', ['control', 'same', 'time', 'method', 'quadrat size']],
        ['repeat readings or use more quadrats to improve reliability', ['more quadrats', 'repeat', 'reliability', 'larger sample']]
      ], 5, 'Use quadrats of the same known area in both the mown lawn and the unmown meadow. Place the quadrat at random positions using random coordinates so the sample is not biased. Identify and count all the plant species in each quadrat, or estimate percentage cover for each species. Use at least 10 quadrats in each area and calculate the mean species richness. The independent variable is the area sampled (mown or unmown), the dependent variable is the number of species or species richness, and control variables such as quadrat size, time of year and identification method must stay the same. Using more quadrats and repeating the sample improves reliability.', 'State the method, the variables, and how reliability is improved.', 'Method: random quadrats, identify/count, repeat; variables: area vs species richness; reliability: more quadrats.'],
      recap: 'Random quadrats compare species richness or cover between areas, and belt transects sample how species change along a gradient.'
    },
    {
      id: 'biotic-abiotic-factors', sec: 'ecology', sp: ['4.5'], diff: 'core',
      title: 'Biotic and abiotic factors in communities',
      summary: 'Explain how living and non-living factors affect communities, and how indicator species show environmental conditions.',
      teach: 'The distribution and abundance of organisms in a community are affected by biotic and abiotic factors. Biotic factors are living influences: predators, competition for food, space, light or water, disease, parasites, grazing and food availability. Abiotic factors are non-living influences: light intensity, temperature, water availability, oxygen concentration, salinity, soil pH, soil minerals and mineral ions. Organisms are adapted to their abiotic factors, for example cacti have spines and thick stems for dry habitats, and fish have gills for low-oxygen water. Indicator species are organisms whose presence or absence shows the level of pollution or a particular environmental condition. Lichens are sensitive to sulfur dioxide and are scarce in polluted air. Mayfly nymphs need high dissolved oxygen and indicate clean, fast-flowing water. Bloodworms can tolerate low oxygen and indicate polluted or stagnant water. These factors are studied using quadrats, transects and measurements of physical conditions.',
      examples: [
        'A pond becomes shaded by trees. Step 1 light intensity at the water surface falls. Step 2 submerged pond plants cannot photosynthesise as fast and may die. Step 3 the organisms that depend on those plants decline, so the community changes.',
        'Mayfly nymphs are found in a stream, but no bloodworms are seen. Step 1 mayfly nymphs indicate water with a high oxygen concentration. Step 2 bloodworms tolerate low oxygen and indicate polluted water. Step 3 the stream is likely to be clean and well oxygenated.',
        'Two species of barnacle live on a rocky shore. Step 1 both compete for space on the rocks. Step 2 the species that is better adapted to the lower shore outcompetes the other there. Step 3 competition is a biotic factor that limits the upper shore distribution of that species.'
      ],
      terms: [
        ['biotic factor', 'A living influence on a community, such as predation, competition, disease or food supply.', 'biotic factors'],
        ['abiotic factor', 'A non-living influence on a community, such as temperature, light, water, oxygen or soil pH.', 'abiotic factors'],
        ['competition', 'The struggle between organisms for limited resources such as food, space, light or water.', 'compete'],
        ['indicator species', 'A species whose presence, absence or abundance indicates an environmental condition such as pollution.', 'indicator organism']
      ],
      facts: [
        ['Is competition a biotic or abiotic factor?', 'biotic', 'Competition involves living organisms struggling for resources, so it is a biotic factor.', 'Does it involve other organisms?'],
        ['Name one abiotic factor that affects plants in a habitat.', 'light intensity;temperature;water;soil pH;minerals;oxygen', 'Light, temperature, water, oxygen and soil pH are non-living conditions that affect plants.', 'It is non-living.'],
        ['What does the presence of many mayfly nymphs indicate about a stream?', 'high oxygen concentration;clean water;well oxygenated water;low pollution', 'Mayfly nymphs need high oxygen concentrations and are indicators of clean, well-oxygenated water.', 'They cannot tolerate low oxygen.'],
        ['What does the presence of lichens on trees indicate about air quality?', 'low sulfur dioxide;clean air;low air pollution', 'Lichens are sensitive to sulfur dioxide, so many lichens suggest relatively clean air.', 'They are sensitive to air pollution.']
      ],
      calcs: [
        ['A stream has 48 mayfly nymphs in a sample. A polluted stream has 12. Calculate the percentage decrease.', 75, '%', 0.1, '75', 'Decrease = 48 - 12 = 36. Percentage decrease = 36 / 48 x 100 = 75%.', 'Divide the decrease by the original count.'],
        ['A sheltered woodland has a temperature of 18 degrees C and an open field has 15 degrees C. Calculate the percentage increase from the field to the woodland.', 20, '%', 0.1, '20', 'Increase = 18 - 15 = 3 degrees C. Percentage increase = 3 / 15 x 100 = 20%.', 'Divide the temperature difference by the field temperature.']
      ],
      choice: ['Which pair contains only abiotic factors?', ['Soil pH and oxygen concentration', 'Predation and disease', 'Grazing and competition', 'Food supply and parasites'], 0, 'Soil pH and oxygen concentration are non-living conditions, so they are abiotic. Predation, disease, grazing, competition, food and parasites involve living organisms and are biotic.', 'Abiotic means non-living.'],
      written: ['Describe how one biotic factor and one abiotic factor can affect the distribution of organisms in a community. (4 marks)', [
        ['biotic factor named, e.g. predation, competition, disease or food supply', ['predation', 'competition', 'disease', 'food supply', 'grazing']],
        ['explain its effect on the community', ['eat', 'outcompeted', 'limits', 'reduces', 'changes']],
        ['abiotic factor named, e.g. light, temperature, water, oxygen or soil pH', ['light', 'temperature', 'water', 'oxygen', 'soil ph']],
        ['explain its effect on the community or adaptations', ['photosynthesis', 'survive', 'adapt', 'too hot', 'too dry', 'oxygen']]
      ], 4, 'A biotic factor such as predation can affect the distribution of organisms because predators eat particular prey, so prey numbers fall where predators are common. Competition for food or space can also limit a species to one part of a habitat. An abiotic factor such as light intensity affects where plants grow, because plants need light for photosynthesis. Water availability and soil pH also affect which plants survive, while oxygen concentration limits which animals can live in water. Organisms show adaptations to these factors, such as gills for low-oxygen water or spines for dry habitats.', 'Name one factor of each type and explain how it changes where organisms live.', 'Biotic: living interaction. Abiotic: physical or chemical condition.'],
      recap: 'Biotic factors such as predators, competitors and disease, and abiotic factors such as light, temperature, water and oxygen, shape communities.'
    },
    {
      id: 'trophic-levels-food-chains', sec: 'ecology', sp: ['4.6', '4.7'], diff: 'core',
      title: 'Trophic levels, food chains and food webs',
      summary: 'Learn producers, consumers, trophic levels, food chains, food webs and the role of decomposers in energy flow.',
      teach: 'Energy enters most ecosystems as sunlight, which producers trap by photosynthesis. A producer is an organism that makes its own food, such as a green plant or alga. A consumer feeds on other organisms. Primary consumers eat producers (herbivores), secondary consumers eat primary consumers, and tertiary consumers eat secondary consumers. A food chain shows the direction of energy flow, so the arrow points from the organism being eaten to the organism that eats it. Exam tip: the arrow shows energy transfer, not who eats whom in a backwards direction. A food web is several interconnected food chains showing feeding relationships in a community. Decomposers, such as bacteria and fungi, break down dead organisms and waste and return nutrients and carbon dioxide to the environment. A trophic level is the position an organism occupies in a food chain, for example producer is the first trophic level. Energy is lost at every transfer, mainly as heat from respiration.',
      examples: [
        'Grass -> rabbit -> fox. Step 1 grass is the producer and is at trophic level 1. Step 2 rabbit is the primary consumer at trophic level 2. Step 3 fox is the secondary consumer at trophic level 3. The arrows point in the direction the energy moves.',
        'A food web shows grass eaten by rabbits and insects, rabbits eaten by foxes and hawks, and insects eaten by birds. Step 1 there are several interconnected food chains. Step 2 if rabbits decrease, foxes may eat more birds or move away. Step 3 the web shows that organisms can have more than one food source.',
        'A fallen log is broken down by fungi and bacteria. Step 1 these decomposers digest dead material externally. Step 2 they respire and release carbon dioxide. Step 3 minerals return to the soil for plants to absorb, so nutrients are recycled.'
      ],
      terms: [
        ['producer', 'An organism that makes its own food by photosynthesis, such as a green plant.', 'producers'],
        ['consumer', 'An organism that obtains energy by feeding on other organisms.', 'consumers'],
        ['trophic level', 'The position an organism has in a food chain, such as producer or primary consumer.', 'trophic levels'],
        ['decomposer', 'An organism such as a bacterium or fungus that breaks down dead material and waste and recycles nutrients.', 'decomposers']
      ],
      facts: [
        ['What is a producer?', 'an organism that makes its own food by photosynthesis;organism that makes its own food;plant or alga that photosynthesises', 'Producers make their own food by photosynthesis and form the first trophic level.', 'It makes its own food using light.'],
        ['In a food chain, what does the arrow between two organisms represent?', 'the direction of energy flow;direction of energy transfer;energy passed to the consumer', 'The arrow points from the organism being eaten to the consumer and shows the direction of energy flow.', 'It shows where the energy goes.'],
        ['What is a primary consumer?', 'a consumer that eats a producer;herbivore that eats a producer;animal that eats plants', 'A primary consumer feeds directly on a producer and is at the second trophic level.', 'It eats the producer.'],
        ['What is the role of decomposers in an ecosystem?', 'break down dead organisms and waste and recycle nutrients;recycle nutrients;break down dead material;return minerals to soil', 'Decomposers break down dead material and waste, releasing carbon dioxide and returning mineral ions to the soil.', 'They recycle materials.']
      ],
      calcs: [
        ['A food chain has a producer, a primary consumer, a secondary consumer and a tertiary consumer. How many trophic levels are there?', 4, 'trophic levels', 0.01, '4', 'Producer = level 1, primary consumer = level 2, secondary consumer = level 3, tertiary consumer = level 4. Total = 4 trophic levels.', 'Count each organism position in the chain.'],
        ['Grass in a food chain contains 50,000 kJ of energy. If 20% is transferred to the primary consumer, how much energy does the primary consumer receive?', 10000, 'kJ', 1, '10000', 'Energy transferred = 20% of 50,000 = 0.20 x 50,000 = 10,000 kJ.', 'Change 20% to a decimal and multiply by the energy in grass.']
      ],
      choice: ['Which food chain correctly shows the direction of energy flow?', ['Grass -> rabbit -> fox', 'Fox -> rabbit -> grass', 'Rabbit -> grass -> fox', 'Grass <- rabbit <- fox'], 0, 'The arrow points from the organism being eaten to the consumer, so grass is eaten by a rabbit and the rabbit is eaten by a fox.', 'Follow the direction in which energy moves.'],
      written: ['Explain how energy enters a food chain and how decomposers are important in an ecosystem. (4 marks)', [
        ['energy enters as sunlight and is trapped by producers in photosynthesis', ['sunlight', 'photosynthesis', 'producer']],
        ['energy passes to consumers along food chains when they feed', ['consumers', 'food chain', 'feeding', 'eat']],
        ['decomposers break down dead organisms and waste', ['decomposers', 'break down', 'dead', 'waste']],
        ['decomposers recycle nutrients or mineral ions back to the soil', ['recycle', 'nutrients', 'mineral ions', 'soil']],
        ['decomposers release carbon dioxide by respiration for photosynthesis', ['carbon dioxide', 'respiration', 'photosynthesis']],
        ['arrows show direction of energy transfer, not the predator direction', ['arrows', 'energy transfer', 'direction']]
      ], 4, 'Energy enters a food chain as sunlight, which producers such as green plants trap by photosynthesis and store in glucose. When consumers eat producers or other consumers, energy passes along the food chain in the direction of the arrows. Decomposers such as bacteria and fungi break down dead organisms and waste. They release carbon dioxide by respiration and return mineral ions to the soil, so nutrients are recycled and producers can use them again.', 'Start with the source of energy and end with recycling by decomposers.', 'Sunlight -> producers -> consumers; decomposers recycle nutrients.'],
      recap: 'Producers trap sunlight and energy flows along food chains and webs; decomposers break down dead material and recycle nutrients.'
    },
    {
      id: 'pyramids-energy-transfer', sec: 'ecology', sp: ['4.7', '4.8'], diff: 'stretch',
      title: 'Pyramids of numbers, biomass and energy',
      summary: 'Interpret pyramids of numbers, biomass and energy and explain why energy is lost at each trophic level.',
      teach: 'A pyramid of numbers shows the number of individual organisms at each trophic level in a food chain. A pyramid of biomass shows the dry mass of living material at each trophic level, usually measured in grams per square metre per year or kilograms per square metre. A pyramid of energy shows the energy at each trophic level, usually in kJ per square metre per year. Energy pyramids are always widest at the producer level and become narrower at each higher trophic level because energy is lost at every transfer. Energy is lost as heat from respiration, used for movement and for life processes, lost in undigested food and faeces, and left behind in uneaten parts such as roots and bones. Biomass pyramids are usually similar in shape, but a pyramid of numbers can be upside down: one large oak tree supports thousands of insects, so there are fewer producers than primary consumers in numbers. Energy is never recycled, so food chains are usually short, with only four or five trophic levels.',
      examples: [
        'An energy pyramid has 10,000 kJ at the producer level, 1,000 kJ at the primary consumer level and 100 kJ at the secondary consumer level. Step 1 energy lost between producer and primary consumer = 10,000 - 1,000 = 9,000 kJ. Step 2 energy lost between primary and secondary consumer = 1,000 - 100 = 900 kJ. Step 3 the pyramid narrows because most energy is lost as heat and waste.',
        'A biomass pyramid shows 500 g/m2 of grass, 80 g/m2 of grasshoppers and 12 g/m2 of frogs. Step 1 the grass has the largest biomass. Step 2 each higher level has less biomass because energy is lost. Step 3 the narrow shape is typical of a pyramid of biomass.',
        'One oak tree supports 2,000 caterpillars. Step 1 a pyramid of numbers has one producer and many primary consumers, so it is inverted. Step 2 the tree has a very large biomass compared with the caterpillars, so a biomass pyramid would not be inverted. Step 3 always choose the type of pyramid named in the question.'
      ],
      terms: [
        ['pyramid of biomass', 'A diagram showing the dry mass of living material at each trophic level in a food chain.', 'biomass pyramid'],
        ['pyramid of energy', 'A diagram showing the energy at each trophic level in a food chain, which always narrows at higher levels.', 'energy pyramid'],
        ['biomass', 'The total dry mass of living material in organisms or at a trophic level, usually measured in grams or kilograms.', ''],
        ['energy loss', 'Energy transferred to the surroundings or lost in waste at each trophic level, mainly as heat from respiration.', 'energy lost']
      ],
      facts: [
        ['Which type of pyramid is always widest at the producer level?', 'pyramid of energy;energy pyramid', 'Energy is lost at every transfer, so a pyramid of energy always narrows from producers to higher trophic levels.', 'Energy cannot be recycled.'],
        ['Why can a pyramid of numbers be inverted?', 'one large producer can support many small consumers;one tree supports many insects;producers may be fewer but larger', 'One large oak tree can support thousands of small insects, so numbers of producers can be less than numbers of primary consumers.', 'Think of one tree and many insects.'],
        ['Give two ways energy is lost between trophic levels.', 'respiration and heat;movement;undigested food or faeces;excretion;uneaten parts', 'Energy is lost as heat from respiration, for movement and other life processes, and in undigested material, faeces and uneaten parts.', 'Heat, movement and waste.'],
        ['What unit is often used for a pyramid of biomass?', 'g/m2;grams per square metre;kg/m2;dry mass per unit area', 'Biomass is dry mass per unit area, such as g/m2 per year.', 'Mass per area.']
      ],
      calcs: [
        ['A producer trophic level contains 500 g/m2 of biomass. The primary consumer level contains 80 g/m2. What percentage of the producer biomass is in the primary consumer level?', 16, '%', 0.1, '16', 'Percentage = 80 / 500 x 100 = 16%.', 'Divide the primary consumer biomass by the producer biomass.'],
        ['An energy pyramid has 20,000 kJ at the producer level and 2,000 kJ at the primary consumer level. How much energy is lost between these levels?', 18000, 'kJ', 1, '18000', 'Energy lost = 20,000 - 2,000 = 18,000 kJ.', 'Subtract the energy at the higher trophic level from the energy at the producer level.']
      ],
      choice: ['Why does a pyramid of energy always become narrower at higher trophic levels?', ['Energy is lost as heat and waste at each transfer', 'Consumers are always larger than producers', 'Energy is recycled by decomposers back to the Sun', 'Higher trophic levels contain more individuals'], 0, 'Energy is lost at each transfer, mainly as heat from respiration and in waste, so less energy reaches each higher trophic level.', 'Look for the reason energy cannot all pass on.'],
      written: ['Explain why a pyramid of energy always narrows from the producer to higher trophic levels. Include two ways energy is lost. (4 marks)', [
        ['energy is lost at each transfer between trophic levels', ['lost', 'transfer', 'between trophic levels']],
        ['lost as heat from respiration', ['respiration', 'heat']],
        ['used for movement or other life processes', ['movement', 'life processes', 'growth']],
        ['lost in faeces, excretion or undigested food', ['faeces', 'excretion', 'undigested']],
        ['uneaten parts such as roots or bones remain', ['uneaten', 'roots', 'bones', 'not eaten']],
        ['only a small fraction is stored as new biomass or passed to consumers', ['small fraction', 'new biomass', 'stored', 'less energy reaches']]
      ], 4, 'A pyramid of energy always narrows because energy is lost at every transfer between trophic levels. Energy is lost as heat from respiration, which supplies energy for movement and other life processes. Energy is also lost in undigested food and faeces, in excreted waste, and in parts of organisms that are not eaten, such as roots or bones. Only a small fraction of the energy is stored as new biomass and passed to the next trophic level. Therefore each higher trophic level has less energy than the one below it.', 'Name at least two energy losses and say what happens to the remaining energy.', 'Heat from respiration, movement, waste and uneaten parts.'],
      recap: 'Pyramids of energy always narrow because energy is lost as heat, in movement, waste and uneaten parts; pyramids of numbers can be inverted.'
    },
    {
      id: 'ten-percent-rule', sec: 'ecology', sp: ['4.9'], diff: 'stretch', rich: true,
      title: 'The 10% energy rule and energy transfer calculations',
      summary: 'Use the 10% energy transfer rule to calculate energy at each trophic level and explain why food chains are short.',
      teach: 'The 10% energy rule says that only about 10% of the energy at one trophic level is transferred to the next trophic level. The other 90% is lost from the food chain. Most of the lost energy is released as heat during respiration, because respiration is inefficient and the heat is lost to the surroundings. Energy is also used for movement, growth, maintaining body temperature and other life processes, and it leaves the food chain in undigested food, faeces, urine and uneaten body parts. Only the energy stored in new biomass becomes available to the next consumer. To calculate energy at the next level, multiply by 0.10. To work back to an earlier level, divide by 0.10. Because so much energy is lost at each step, food chains are short, usually only four or five trophic levels: there is not enough energy left for many more consumers. Humans can get more energy per hectare by eating crops directly rather than feeding crops to animals and then eating the animals, because fewer energy transfers occur. Farmers can improve yield by reducing energy losses from crops to pests and by choosing short food chains.',
      examples: [
        'Producers contain 25,000 kJ of energy. Step 1 primary consumers receive 10% = 0.10 x 25,000 = 2,500 kJ. Step 2 secondary consumers receive 10% of 2,500 = 250 kJ. Step 3 tertiary consumers receive 10% of 250 = 25 kJ.',
        'A secondary consumer receives 400 kJ from the primary consumer. Step 1 the primary consumer must have had 400 / 0.10 = 4,000 kJ. Step 2 the producer must have had 4,000 / 0.10 = 40,000 kJ. Step 3 always divide when moving backwards towards the producer.',
        'A field of wheat has 80,000 kJ of energy in the grain. If a person eats the wheat directly, they receive about 8,000 kJ. If the wheat is fed to cattle and the person eats the beef, the person receives about 10% of 10% of 80,000 = 800 kJ. Step 1 compare 8,000 kJ with 800 kJ. Step 2 eating the crop directly gives about 10 times more energy. Step 3 this is why vegetarian food chains can support more people.',
        'A food chain has producers with 100,000 kJ. Step 1 after one transfer: 10,000 kJ. Step 2 after two transfers: 1,000 kJ. Step 3 after four transfers: 10 kJ. So each extra trophic level leaves only a tenth of the energy, which limits the length of food chains.'
      ],
      terms: [
        ['10% energy rule', 'The idea that only about 10% of energy at one trophic level is passed to the next trophic level.', 'ten percent rule;10 percent rule'],
        ['trophic efficiency', 'The percentage of energy at one trophic level that is transferred to the next trophic level.', 'energy transfer efficiency'],
        ['respiration loss', 'Energy lost from a food chain as heat released during respiration.', 'heat loss;energy lost as heat'],
        ['food chain length', 'The number of trophic levels in a food chain, limited by energy loss at each transfer.', 'length of food chain']
      ],
      facts: [
        ['According to the 10% rule, what percentage of energy is transferred to the next trophic level?', '10%;10 percent;about 10%', 'Only about 10% of the energy at one trophic level becomes available to the next trophic level.', 'It is a small fraction, about one tenth.'],
        ['What happens to the other 90% of energy at each trophic level?', 'lost as heat from respiration, in movement and in waste;lost as heat;lost in faeces and respiration;lost from the food chain', 'Most of the remaining energy is lost as heat from respiration, with more lost in movement, faeces, urine and uneaten parts.', 'Most of it leaves the food chain.'],
        ['Why are most food chains only four or five trophic levels long?', 'too little energy remains at higher levels;energy is lost at each transfer;not enough energy for more consumers', 'Energy is lost at every transfer, so after four or five transfers there is too little energy left to support another trophic level.', 'Think about the shrinking energy at each level.'],
        ['Why does eating a plant-based diet support more people than eating meat?', 'fewer energy transfers means more energy is available to humans;shorter food chain;less energy lost', 'Eating plants directly shortens the food chain and avoids energy losses at the plant-to-animal transfer.', 'Count the transfers from crops to humans.']
      ],
      calcs: [
        ['Producers in a food chain contain 20,000 kJ of energy. Using the 10% rule, how much energy reaches the tertiary consumer?', 20, 'kJ', 0.1, '20', 'Primary consumer = 10% of 20,000 = 2,000 kJ. Secondary consumer = 10% of 2,000 = 200 kJ. Tertiary consumer = 10% of 200 = 20 kJ.', 'Apply the 10% transfer three times.'],
        ['A secondary consumer receives 150 kJ of energy. Assuming 10% transfer at each level, how much energy was present in the producers?', 15000, 'kJ', 1, '15000', 'Primary consumer level = 150 / 0.10 = 1,500 kJ. Producer level = 1,500 / 0.10 = 15,000 kJ.', 'Work backwards by dividing by 0.10 twice.']
      ],
      choice: ['A food chain has 30,000 kJ at the producer level. If 10% of energy is transferred at each step, how much energy reaches the secondary consumer?', ['300 kJ', '3,000 kJ', '30 kJ', '27,000 kJ'], 0, 'Primary consumer gets 10% of 30,000 = 3,000 kJ. Secondary consumer gets 10% of 3,000 = 300 kJ.', 'Transfer 10% twice.'],
      written: ['Explain why only about 10% of energy is passed from one trophic level to the next and why this limits the length of food chains. (4 marks)', [
        ['most energy is lost as heat from respiration', ['heat', 'respiration']],
        ['energy is used for movement and other life processes', ['movement', 'life processes', 'growth', 'maintenance']],
        ['energy is lost in faeces, urine and undigested food', ['faeces', 'urine', 'undigested', 'waste']],
        ['uneaten body parts are not passed on', ['uneaten', 'not eaten', 'bones', 'roots']],
        ['only about 10% is stored as new biomass available to the next consumer', ['10%', 'new biomass', 'next trophic level', 'available']],
        ['after several transfers too little energy remains to support higher trophic levels', ['too little energy', 'food chains are short', 'four or five trophic levels', 'limited length']]
      ], 4, 'Only about 10% of energy is passed to the next trophic level because most energy is lost from the food chain. A large amount is lost as heat released during respiration, and more is used for movement, growth and other life processes. Energy is also lost in undigested food, faeces, urine and uneaten body parts. Only the energy stored in new biomass is available to the next consumer. Since about 90% is lost at each transfer, after four or five trophic levels too little energy remains to support another level, so food chains are short.', 'State the losses, then link them to the 10% transfer and short food chains.', '90% lost mainly as heat from respiration, plus waste; only 10% stored as biomass.'],
      recap: 'Only about 10% of energy passes to the next trophic level; the rest is lost mainly as heat from respiration and in waste, so food chains are short.'
    },
    {
      id: 'carbon-cycle', sec: 'ecology', sp: ['4.10'], diff: 'core',
      title: 'The carbon cycle',
      summary: 'Describe how carbon moves between the atmosphere, living organisms, soil, oceans and fossil fuels.',
      teach: 'The carbon cycle describes how carbon moves between the atmosphere, living organisms, the soil, oceans and fossil fuels. Carbon enters living organisms when producers absorb carbon dioxide from the air and use it in photosynthesis to make glucose and other organic compounds. Animals obtain carbon by eating plants or other animals. Carbon returns to the atmosphere as carbon dioxide during aerobic respiration by plants, animals and decomposers. When organisms die or produce waste, decomposers break down the material and release carbon dioxide by respiration. Over millions of years, some dead organisms become fossilised and form fossil fuels such as coal, oil and gas. Burning fossil fuels in power stations, factories and vehicles releases carbon dioxide back into the atmosphere. Oceans also dissolve carbon dioxide and store it as carbon sinks. In a balanced cycle, the rate of carbon removal by photosynthesis roughly equals the rate of carbon release by respiration and combustion, but burning fossil fuels and deforestation increase atmospheric carbon dioxide.',
      examples: [
        'A tree takes in carbon dioxide and makes glucose. Step 1 carbon dioxide is removed from the atmosphere by photosynthesis. Step 2 carbon becomes part of the tree biomass. Step 3 when the tree respires, or when it is eaten and respired by animals, carbon dioxide returns to the atmosphere.',
        'A dead leaf falls to the forest floor. Step 1 decomposers such as fungi and bacteria feed on the leaf. Step 2 they respire and release carbon dioxide. Step 3 carbon is recycled back to the atmosphere while minerals return to the soil.',
        'Coal is burned in a power station. Step 1 carbon stored in fossil fuels for millions of years is oxidised. Step 2 combustion releases carbon dioxide into the atmosphere. Step 3 this adds carbon to the atmosphere faster than photosynthesis removes it, contributing to the enhanced greenhouse effect.'
      ],
      terms: [
        ['carbon cycle', 'The movement of carbon between the atmosphere, living organisms, soil, oceans and fossil fuels.', ''],
        ['carbon sink', 'A store that removes and holds carbon from the atmosphere, such as a forest or the ocean.', 'carbon stores;carbon store'],
        ['combustion', 'Burning a fuel in oxygen, which releases carbon dioxide and energy.', 'burning'],
        ['decomposition', 'The breakdown of dead organisms and waste by decomposers, releasing carbon dioxide and recycling nutrients.', 'decompose']
      ],
      facts: [
        ['By which process do plants remove carbon dioxide from the atmosphere?', 'photosynthesis', 'Producers use carbon dioxide in photosynthesis to make glucose and other organic compounds.', 'It uses light energy.'],
        ['By which process do plants, animals and decomposers release carbon dioxide?', 'respiration', 'Aerobic respiration releases carbon dioxide from the breakdown of glucose.', 'It releases energy from glucose.'],
        ['What process releases carbon dioxide from fossil fuels?', 'combustion;burning', 'Burning fossil fuels releases carbon dioxide that was stored underground for millions of years.', 'It is burning.'],
        ['How does carbon become stored in fossil fuels?', 'dead organisms are fossilised over millions of years;fossilisation of dead organisms;dead plants and animals are buried and fossilised', 'Some dead organisms are buried and fossilised over millions of years, forming coal, oil and natural gas.', 'Think of dead organisms over a very long time.']
      ],
      calcs: [
        ['A forest removes 1,200 tonnes of carbon dioxide per year by photosynthesis and releases 800 tonnes per year by respiration. What is the net removal of carbon dioxide per year?', 400, 'tonnes', 0.1, '400', 'Net removal = 1,200 - 800 = 400 tonnes per year.', 'Subtract the amount released from the amount removed.'],
        ['A car emits 0.15 kg of carbon dioxide per km. How much carbon dioxide is emitted on a 20 km journey?', 3, 'kg', 0.01, '3', 'Mass emitted = 0.15 x 20 = 3 kg of carbon dioxide.', 'Multiply the emission per km by the distance.']
      ],
      choice: ['Which process removes carbon dioxide from the atmosphere?', ['Photosynthesis by plants', 'Respiration by animals', 'Combustion of coal', 'Decomposition by bacteria'], 0, 'Photosynthesis removes carbon dioxide from the air to make glucose. Respiration, combustion and decomposition all release carbon dioxide.', 'Which process makes glucose using light?'],
      written: ['Describe how carbon moves from the atmosphere into living organisms and back to the atmosphere. (4 marks)', [
        ['plants absorb carbon dioxide for photosynthesis', ['photosynthesis', 'carbon dioxide', 'plants']],
        ['carbon is stored in glucose and other organic compounds in plants', ['glucose', 'organic compounds', 'biomass', 'carbon stored']],
        ['animals obtain carbon by feeding on plants or other animals', ['feeding', 'eat', 'animals', 'food chain']],
        ['respiration by plants, animals and decomposers releases carbon dioxide', ['respiration', 'carbon dioxide']],
        ['decomposers break down dead organisms and waste', ['decomposers', 'dead organisms', 'waste', 'decay']],
        ['combustion of fossil fuels releases carbon dioxide', ['combustion', 'burning', 'fossil fuels']]
      ], 4, 'Plants absorb carbon dioxide from the atmosphere and use it in photosynthesis to make glucose and other organic compounds, storing carbon in their biomass. Animals obtain carbon by feeding on plants or other animals. Carbon returns to the atmosphere as carbon dioxide through respiration by plants, animals and decomposers. Decomposers break down dead organisms and waste and release carbon dioxide as they respire. Burning fossil fuels also releases carbon dioxide that was stored underground for millions of years, and oceans can store carbon as a carbon sink.', 'Follow the carbon from air to plants, to consumers and back to air.', 'Photosynthesis removes carbon dioxide; respiration, decomposition and combustion release it.'],
      recap: 'Carbon is removed by photosynthesis and returned by respiration, decomposition and combustion of fossil fuels.'
    },
    {
      id: 'nitrogen-cycle', sec: 'ecology', sp: ['4.11B'], diff: 'stretch', rich: true,
      title: 'The nitrogen cycle',
      summary: 'Learn nitrogen fixation, nitrification, assimilation, decomposition and denitrification, and the bacteria that carry them out.',
      teach: 'Nitrogen gas makes up about 78% of the atmosphere, but plants and animals cannot use nitrogen gas directly. The nitrogen cycle converts nitrogen gas into compounds that plants can absorb and returns it to the air. First, nitrogen fixation: nitrogen-fixing bacteria convert nitrogen gas into ammonia or ammonium compounds. Some live in the soil, and Rhizobium lives inside root nodules of leguminous plants such as peas, beans and clover. Lightning also fixes a small amount of nitrogen. Next, nitrification: nitrifying bacteria in the soil convert ammonium compounds first to nitrites and then to nitrates. Plants absorb nitrates through their roots in assimilation and use them to make amino acids, proteins, DNA and other nitrogen-containing compounds. Animals obtain nitrogen by eating plants or other animals. When plants and animals die, or when animals excrete urea, decomposers such as bacteria and fungi break down the nitrogen compounds and release ammonia; this is ammonification. Finally, denitrifying bacteria in waterlogged or low-oxygen soil convert nitrates back into nitrogen gas, which returns to the atmosphere. Farmers add nitrogen fertiliser to increase crop growth, but excess nitrate can leach into rivers and cause eutrophication.',
      examples: [
        'Pea plants grow in a field with low soil nitrate. Step 1 Rhizobium bacteria live in root nodules on the pea roots. Step 2 they fix nitrogen gas from air spaces in the soil into ammonium compounds. Step 3 the pea plant uses these compounds to make amino acids and proteins, so it can grow in poor soil.',
        'A crop is harvested and the roots and stubble are ploughed into the soil. Step 1 the dead plant material contains proteins and other nitrogen compounds. Step 2 decomposers break down the proteins and release ammonia. Step 3 nitrifying bacteria convert the ammonia to nitrates, which the next crop can absorb. This is recycling of nitrogen.',
        'A field becomes waterlogged after heavy rain. Step 1 water fills the soil air spaces, so the soil becomes low in oxygen. Step 2 denitrifying bacteria convert soil nitrates back into nitrogen gas. Step 3 the soil loses nitrate, so crop growth may fall unless the soil drains and nitrification can continue.',
        'A student draws the nitrogen cycle: nitrogen gas in air -> nitrogen fixation by bacteria -> ammonium in soil -> nitrification by nitrifying bacteria -> nitrates -> assimilation by plants -> feeding to animals -> death and excretion -> decomposition to ammonia -> nitrification again. Step 1 follow each arrow and name the process. Step 2 remember denitrification returns nitrate to nitrogen gas. Step 3 do not confuse nitrification (making nitrate) with denitrification (returning nitrogen gas).'
      ],
      terms: [
        ['nitrogen fixation', 'The conversion of nitrogen gas into ammonia or ammonium compounds by nitrogen-fixing bacteria or lightning.', 'fixation'],
        ['nitrification', 'The conversion of ammonium compounds to nitrites and then nitrates by nitrifying bacteria in the soil.', 'nitrifying'],
        ['assimilation', 'The uptake of nitrates by plants and their use to make amino acids, proteins, DNA and other nitrogen-containing compounds.', 'assimilate'],
        ['denitrification', 'The conversion of soil nitrates back into nitrogen gas by denitrifying bacteria in low-oxygen soil.', 'denitrifying']
      ],
      facts: [
        ['What do nitrogen-fixing bacteria in root nodules do?', 'convert nitrogen gas into ammonium compounds;convert nitrogen gas to ammonia;fix nitrogen gas into compounds plants can use', 'Rhizobium bacteria in root nodules fix nitrogen gas into ammonium compounds that the plant can use to make amino acids and proteins.', 'They turn nitrogen gas into a useable compound.'],
        ['What is nitrification?', 'the conversion of ammonium compounds to nitrites and then nitrates;ammonium to nitrite to nitrate;conversion of ammonia to nitrate', 'Nitrifying bacteria turn ammonium compounds into nitrites and then nitrates in the soil.', 'It makes nitrate.'],
        ['Which organisms carry out denitrification?', 'denitrifying bacteria;bacteria in waterlogged or low-oxygen soil', 'Denitrifying bacteria convert nitrates back to nitrogen gas in waterlogged or low-oxygen soil.', 'They work when oxygen is low.'],
        ['Why do plants need nitrates?', 'to make amino acids, proteins and DNA;to make amino acids and proteins;for protein synthesis;to make DNA', 'Plants use nitrates to make amino acids, proteins, DNA and other nitrogen-containing compounds.', 'They are building blocks for proteins.']
      ],
      calcs: [
        ['A farmer adds 120 kg of nitrogen fertiliser to a field. The crop absorbs 75% of the nitrogen. How many kg of nitrogen does the crop absorb?', 90, 'kg', 0.1, '90', 'Nitrogen absorbed = 75% of 120 = 0.75 x 120 = 90 kg.', 'Change 75% to a decimal and multiply by 120.'],
        ['A waterlogged soil contains 60 kg of nitrate per hectare. Denitrifying bacteria convert 18 kg back to nitrogen gas. What percentage of the nitrate is lost?', 30, '%', 0.1, '30', 'Percentage lost = 18 / 60 x 100 = 30%.', 'Divide the amount lost by the original amount of nitrate.']
      ],
      choice: ['Which sequence correctly shows part of the nitrogen cycle?', ['Nitrogen gas -> nitrogen fixation -> ammonium compounds -> nitrification -> nitrates', 'Nitrates -> nitrogen fixation -> nitrogen gas -> nitrification', 'Ammonium compounds -> denitrification -> nitrates -> nitrogen gas', 'Nitrogen gas -> nitrification -> proteins -> nitrates in soil'], 0, 'Nitrogen fixation converts nitrogen gas into ammonium compounds. Nitrifying bacteria then convert ammonium compounds to nitrites and nitrates.', 'Check the order: fixation first, then nitrification to nitrate.'],
      written: ['Describe the role of bacteria in the nitrogen cycle. Include nitrogen fixation, nitrification, decomposition and denitrification. (5 marks)', [
        ['nitrogen-fixing bacteria convert nitrogen gas into ammonium compounds', ['nitrogen fixation', 'nitrogen-fixing', 'nitrogen gas', 'ammonium']],
        ['Rhizobium lives in root nodules of legumes', ['rhizobium', 'root nodules', 'legumes', 'peas', 'beans']],
        ['nitrifying bacteria convert ammonium compounds to nitrites and then nitrates', ['nitrifying', 'nitrites', 'nitrates']],
        ['plants assimilate nitrates to make amino acids and proteins', ['assimilate', 'amino acids', 'proteins', 'plants absorb']],
        ['decomposers break down dead organisms and urea to ammonia', ['decomposers', 'dead', 'urea', 'ammonia', 'ammonification']],
        ['denitrifying bacteria convert nitrates back to nitrogen gas in low-oxygen soil', ['denitrifying', 'nitrogen gas', 'waterlogged', 'low oxygen']]
      ], 5, 'Nitrogen-fixing bacteria convert nitrogen gas into ammonium compounds. Some soil bacteria do this freely, while Rhizobium lives in root nodules of legumes such as peas and beans. Nitrifying bacteria convert ammonium compounds to nitrites and then to nitrates. Plants absorb nitrates and assimilate them to make amino acids, proteins and DNA. Animals obtain nitrogen by eating plants. Decomposers break down dead organisms and urea, releasing ammonia in ammonification. In waterlogged or low-oxygen soil, denitrifying bacteria convert nitrates back to nitrogen gas, returning it to the atmosphere.', 'Name each bacterial process in the order the nitrogen moves through the cycle.', 'Fixation, nitrification, assimilation by plants, decomposition and denitrification.'],
      recap: 'Bacteria fix nitrogen gas into ammonium, nitrify it to nitrate for plants, decompose dead material to ammonia, and denitrify nitrate back to nitrogen gas.'
    },
    {
      id: 'air-pollution', sec: 'ecology', sp: ['4.12'], diff: 'core',
      title: 'Air pollution from burning fossil fuels',
      summary: 'Learn the pollutants released by combustion, their effects on health and ecosystems, and how emissions can be reduced.',
      teach: 'Burning fossil fuels releases several air pollutants. Sulfur dioxide and nitrogen oxides dissolve in rainwater to form acid rain. Acid rain damages leaves and roots, acidifies lakes and soils, kills aquatic organisms and corrodes buildings made of stone or metal. Nitrogen oxides also react in sunlight to form photochemical smog, which causes breathing problems and eye irritation. Carbon monoxide is produced by incomplete combustion in engines and faulty heaters. It binds tightly to haemoglobin and reduces the amount of oxygen carried to cells, causing poisoning and death. Particulates are tiny solid particles such as soot and smoke. They cause respiratory and cardiovascular diseases and reduce visibility as haze. Air pollution can be reduced by using catalytic converters on vehicles, scrubbers and filters in power stations, using low-sulfur fuels, switching to renewable energy, improving energy efficiency, using public transport and planting trees. Lichens are sensitive to sulfur dioxide and can act as indicator species for air pollution.',
      examples: [
        'A coal power station burns coal containing sulfur. Step 1 sulfur reacts with oxygen to form sulfur dioxide. Step 2 sulfur dioxide dissolves in rainwater to form acid rain. Step 3 scrubbers can remove sulfur dioxide from waste gases before release, or low-sulfur fuel can be used.',
        'A car engine runs with too little oxygen. Step 1 incomplete combustion produces carbon monoxide. Step 2 carbon monoxide binds to haemoglobin and reduces oxygen transport. Step 3 a catalytic converter oxidises carbon monoxide to carbon dioxide before the gas leaves the exhaust.',
        'A student finds very few lichens on tree trunks near a city road and many lichens in the countryside. Step 1 lichens are sensitive to sulfur dioxide. Step 2 low lichen numbers suggest higher air pollution near the road. Step 3 this is an indicator species rather than a direct measurement of gas concentration.'
      ],
      terms: [
        ['acid rain', 'Rain that is made acidic when sulfur dioxide and nitrogen oxides dissolve in water and react in the atmosphere.', ''],
        ['carbon monoxide', 'A toxic gas produced by incomplete combustion that reduces the oxygen-carrying capacity of haemoglobin.', 'CO'],
        ['particulates', 'Tiny solid particles in the air, such as soot, that cause lung and heart disease and haze.', 'particulate matter'],
        ['catalytic converter', 'A device in a vehicle exhaust that converts harmful gases such as carbon monoxide into less harmful gases.', 'catalytic converters']
      ],
      facts: [
        ['Which gas causes acid rain by dissolving in rainwater to form sulfuric acid?', 'sulfur dioxide;SO2', 'Sulfur dioxide from burning fossil fuels dissolves in rainwater and forms acid rain.', 'It comes from sulfur impurities in fuels.'],
        ['Which pollutant is produced by incomplete combustion and binds to haemoglobin?', 'carbon monoxide;CO', 'Carbon monoxide binds strongly to haemoglobin, reducing the oxygen carried in the blood.', 'It is a colourless toxic gas.'],
        ['Name one health effect of air pollution.', 'respiratory disease;lung cancer;heart disease;asthma;breathing problems;eye irritation', 'Air pollutants such as particulates, nitrogen oxides and carbon monoxide cause respiratory and cardiovascular disease.', 'Think of the lungs and heart.'],
        ['Give one way to reduce sulfur dioxide emissions from power stations.', 'scrubbers;use low-sulfur fuel;filters;use renewable energy;planting trees', 'Scrubbers remove sulfur dioxide from flue gases; low-sulfur fuel and renewable energy also reduce emissions.', 'Treat the gas before it leaves the chimney.']
      ],
      calcs: [
        ['A power station releases 240 tonnes of sulfur dioxide per day. A scrubber removes 85% of it. How many tonnes are still released?', 36, 'tonnes', 0.1, '36', 'Removed = 85% of 240 = 204 tonnes. Released = 240 - 204 = 36 tonnes. Or 15% of 240 = 36 tonnes.', 'Find the percentage that is not removed, or subtract the removed amount.'],
        ['The carbon monoxide concentration in a street rises from 8 ppm to 10 ppm. Calculate the percentage increase.', 25, '%', 0.1, '25', 'Increase = 10 - 8 = 2 ppm. Percentage increase = 2 / 8 x 100 = 25%.', 'Divide the increase by the original concentration.']
      ],
      choice: ['Which pollutant is most directly linked to acid rain?', ['Sulfur dioxide', 'Carbon monoxide', 'Methane', 'Oxygen'], 0, 'Sulfur dioxide from burning fossil fuels dissolves in rainwater to form acid rain. Carbon monoxide is toxic but does not cause acid rain.', 'Acid rain comes from sulfur and nitrogen oxides.'],
      written: ['Describe the effects of two air pollutants and explain one way of reducing emissions of each. (4 marks)', [
        ['sulfur dioxide causes acid rain', ['sulfur dioxide', 'acid rain']],
        ['acid rain damages forests, lakes, soils or buildings', ['damages', 'lakes', 'trees', 'buildings', 'soils', 'corrode']],
        ['sulfur dioxide can be reduced by scrubbers, low-sulfur fuel or renewable energy', ['scrubbers', 'low-sulfur', 'renewable', 'filters']],
        ['carbon monoxide poisons by binding to haemoglobin and reducing oxygen transport', ['carbon monoxide', 'haemoglobin', 'oxygen', 'poison']],
        ['particulates cause respiratory or heart disease', ['particulates', 'respiratory', 'heart', 'lung']],
        ['nitrogen oxides cause acid rain or smog and can be reduced by catalytic converters', ['nitrogen oxides', 'smog', 'catalytic converter']]
      ], 4, 'Sulfur dioxide from burning fossil fuels dissolves in rainwater to form acid rain, which damages trees, soils and lakes and corrodes stone buildings. It can be reduced with scrubbers in power stations, low-sulfur fuels or renewable energy. Carbon monoxide from incomplete combustion binds to haemoglobin and reduces oxygen transport to cells, causing poisoning. It can be reduced by better engine maintenance and catalytic converters. Particulates from smoke and soot cause respiratory and heart disease and can be reduced by filters and cleaner fuels.', 'Choose two pollutants; for each give an effect and a control measure.', 'Pollutant -> effect -> reduction method.'],
      recap: 'Sulfur dioxide and nitrogen oxides cause acid rain, carbon monoxide poisons blood, and particulates harm lungs and hearts; scrubbers, catalytic converters and clean energy reduce emissions.'
    },
    {
      id: 'greenhouse-gases', sec: 'ecology', sp: ['4.13'], diff: 'core',
      title: 'The greenhouse effect and greenhouse gases',
      summary: 'Understand how the greenhouse effect keeps the Earth warm and how human activities enhance it.',
      teach: 'The greenhouse effect is a natural process that keeps the Earth warm enough for life. Short-wave radiation from the Sun passes through the atmosphere and is absorbed by the Earth surface, warming it. The Earth then radiates energy away as longer-wave infrared radiation. Greenhouse gases in the atmosphere, including carbon dioxide, methane and water vapour, absorb some of this infrared radiation and re-radiate it in all directions, including back towards the Earth. This traps energy and keeps the surface warmer than it would otherwise be. The natural greenhouse effect is essential for life. The enhanced greenhouse effect happens when human activities increase the concentration of greenhouse gases, so more infrared radiation is trapped and the Earth average temperature rises. Carbon dioxide is released by burning fossil fuels and deforestation. Methane is released by livestock, rice paddies, landfill and leaking gas. Water vapour also acts as a greenhouse gas, and its amount in the air increases as temperature rises, which adds to warming.',
      examples: [
        'Sunlight passes through glass into a greenhouse. Step 1 short-wave radiation warms the soil inside. Step 2 the soil radiates infrared radiation, which is trapped by the glass. Step 3 this is similar to greenhouse gases trapping infrared radiation in the atmosphere.',
        'Atmospheric carbon dioxide rises from 320 ppm to 400 ppm. Step 1 the increase is 80 ppm. Step 2 percentage increase = 80 / 320 x 100 = 25%. Step 3 more carbon dioxide traps more infrared radiation, strengthening the greenhouse effect.',
        'A cow produces methane as bacteria digest its food. Step 1 methane is a greenhouse gas. Step 2 it absorbs infrared radiation more strongly than carbon dioxide per molecule. Step 3 large cattle herds therefore add to the enhanced greenhouse effect.'
      ],
      terms: [
        ['greenhouse effect', 'The trapping of infrared radiation from the Earth by gases in the atmosphere, keeping the Earth warm.', 'natural greenhouse effect'],
        ['greenhouse gas', 'A gas that absorbs and re-radiates infrared radiation, such as carbon dioxide, methane or water vapour.', 'greenhouse gases'],
        ['infrared radiation', 'Longer-wave radiation given off by the warm Earth that greenhouse gases absorb and re-radiate.', 'infrared'],
        ['enhanced greenhouse effect', 'The increase in the greenhouse effect caused by human activities adding greenhouse gases to the atmosphere.', '']
      ],
      facts: [
        ['Name two greenhouse gases.', 'carbon dioxide and methane;carbon dioxide;methane;water vapour;CO2', 'Carbon dioxide, methane and water vapour are greenhouse gases that absorb infrared radiation.', 'One is CO2, one is produced by cattle.'],
        ['What type of radiation does the Earth give off that greenhouse gases absorb?', 'infrared radiation;infrared', 'The Earth gives off infrared radiation, which greenhouse gases absorb and re-radiate.', 'It is longer-wave than sunlight.'],
        ['Why is the greenhouse effect important?', 'it keeps the Earth warm enough for life;keeps Earth warm;maintains a habitable temperature', 'Without the natural greenhouse effect, the Earth would be too cold for most life.', 'Think about the Earth temperature.'],
        ['What makes the greenhouse effect enhanced?', 'human activities adding more greenhouse gases;increased greenhouse gases;more carbon dioxide and methane in the atmosphere', 'Human activities release extra greenhouse gases, so more infrared radiation is trapped and temperatures rise.', 'Human activities add gases.']
      ],
      calcs: [
        ['Carbon dioxide concentration rises from 320 ppm to 400 ppm. Calculate the percentage increase.', 25, '%', 0.1, '25', 'Increase = 400 - 320 = 80 ppm. Percentage increase = 80 / 320 x 100 = 25%.', 'Divide the increase by the original concentration.'],
        ['Methane has about 25 times the warming effect of carbon dioxide per kg. What is the carbon dioxide equivalent of 4 kg of methane?', 100, 'kg', 0.1, '100', 'Equivalent = 4 x 25 = 100 kg of carbon dioxide equivalent.', 'Multiply the methane mass by 25.']
      ],
      choice: ['Which statement explains the greenhouse effect?', ['Greenhouse gases absorb infrared radiation from the Earth and re-radiate it back towards the surface', 'Greenhouse gases block all sunlight from reaching the Earth', 'Greenhouse gases produce infrared radiation by burning oxygen', 'Greenhouse gases reflect ultraviolet radiation back to the Sun'], 0, 'Greenhouse gases absorb infrared radiation emitted by the Earth and re-radiate some of it back towards the surface, keeping the Earth warm.', 'Look for absorption of infrared radiation from the Earth.'],
      written: ['Explain how the greenhouse effect works and how human activities enhance it. (4 marks)', [
        ['Sunlight passes through the atmosphere and warms the Earth surface', ['sunlight', 'warms the earth', 'surface']],
        ['the Earth radiates infrared radiation', ['infrared radiation', 'infrared', 'radiates']],
        ['greenhouse gases absorb infrared radiation and re-radiate it back towards Earth', ['greenhouse gases', 'absorb', 're-radiate', 'trapped', 'back towards']],
        ['this keeps the Earth warm, which is natural and needed for life', ['keeps the earth warm', 'warm', 'natural', 'life']],
        ['human activities release more carbon dioxide and methane', ['carbon dioxide', 'methane', 'burning fossil fuels', 'deforestation', 'livestock']],
        ['more greenhouse gases trap more infrared radiation, causing global warming', ['more infrared', 'trapped', 'global warming', 'enhanced greenhouse effect']]
      ], 4, 'Sunlight passes through the atmosphere and warms the Earth surface. The Earth then radiates energy away as infrared radiation. Greenhouse gases such as carbon dioxide, methane and water vapour absorb some of this infrared radiation and re-radiate it in all directions, including back towards the Earth. This natural greenhouse effect keeps the Earth warm enough for life. Human activities release extra carbon dioxide and methane by burning fossil fuels, deforestation and livestock farming, so more infrared radiation is trapped and the Earth warms, which is the enhanced greenhouse effect.', 'Explain the radiation pathway, then add the human contribution.', 'Sunlight in, infrared out, greenhouse gases trap it, extra gases enhance it.'],
      recap: 'Greenhouse gases absorb and re-radiate infrared radiation, keeping the Earth warm; extra carbon dioxide and methane from human activities enhance the effect.'
    },
    {
      id: 'human-greenhouse-contributions', sec: 'ecology', sp: ['4.14'], diff: 'core',
      title: 'Human contributions to greenhouse gases',
      summary: 'Identify how burning fossil fuels, deforestation, livestock, rice, landfill and cement add greenhouse gases.',
      teach: 'Human activities increase the concentration of greenhouse gases in several ways. Burning fossil fuels such as coal, oil and natural gas in power stations, factories, homes and vehicles releases large amounts of carbon dioxide. Deforestation reduces the number of trees that can remove carbon dioxide by photosynthesis, and burning or decaying felled trees releases the carbon stored in their wood. Livestock such as cattle and sheep produce methane in their digestive systems and from manure. Rice grown in flooded paddy fields produces methane because bacteria break down organic matter in low-oxygen conditions. Landfill sites produce methane as organic waste decomposes without oxygen. Cement production releases carbon dioxide when calcium carbonate is heated. Fertilisers can release nitrous oxide, another greenhouse gas. The carbon footprint of a person or product is the total greenhouse gas emissions caused directly or indirectly, and it can be reduced by using renewable energy, public transport, eating less meat, recycling and wasting less.',
      examples: [
        'A household replaces a petrol car with an electric car charged from wind power. Step 1 petrol combustion releases carbon dioxide. Step 2 wind power releases very little carbon dioxide during use. Step 3 the household carbon footprint from transport falls.',
        'A cattle herd produces 95 kg of methane per day. Step 1 over 30 days the herd produces 95 x 30 = 2,850 kg of methane. Step 2 methane is a greenhouse gas. Step 3 this is one reason livestock farming contributes to the enhanced greenhouse effect.',
        'A landfill contains food waste. Step 1 bacteria decompose the food in low-oxygen conditions. Step 2 methane is produced. Step 3 reducing food waste and capturing landfill gas reduce methane emissions.'
      ],
      terms: [
        ['fossil fuel', 'A fuel such as coal, oil or natural gas formed from the remains of organisms over millions of years.', 'fossil fuels'],
        ['methane', 'A greenhouse gas produced by livestock, rice paddies, landfill and leaks from gas extraction.', 'CH4'],
        ['deforestation', 'The large-scale removal of trees from an area, which reduces carbon dioxide removal and releases stored carbon.', ''],
        ['carbon footprint', 'The total amount of greenhouse gases emitted directly or indirectly by a person, product or activity.', 'carbon footprints']
      ],
      facts: [
        ['Which greenhouse gas is released mainly by burning fossil fuels?', 'carbon dioxide;CO2', 'Burning coal, oil and gas releases carbon dioxide from carbon stored underground.', 'It is the main greenhouse gas from combustion.'],
        ['Which greenhouse gas is produced by cattle and sheep?', 'methane;CH4', 'Microbes in the digestive systems of cattle and sheep produce methane, which is released as gas.', 'It comes from digestion.'],
        ['How does deforestation increase greenhouse gases?', 'trees remove less carbon dioxide by photosynthesis and burning or decay releases stored carbon;less photosynthesis and release of stored carbon;burning trees releases carbon dioxide', 'Deforestation removes trees that absorb carbon dioxide and releases carbon stored in the trees when they are burned or decompose.', 'Think about both removal and release.'],
        ['Name one way an individual can reduce their carbon footprint.', 'use public transport;walk or cycle;save electricity;use renewable energy;eat less meat;recycle;reduce waste', 'Using public transport, saving energy, eating less meat and reducing waste all cut greenhouse gas emissions.', 'Think of transport, energy or diet.']
      ],
      calcs: [
        ['A household emits 4.2 tonnes of carbon dioxide per year. It reduces its emissions by 25%. By how many tonnes does it reduce emissions?', 1.05, 'tonnes', 0.01, '1.05', 'Reduction = 25% of 4.2 = 0.25 x 4.2 = 1.05 tonnes per year.', 'Multiply 4.2 by 0.25.'],
        ['A herd of cattle emits 95 kg of methane per day. How much methane does the herd emit in 30 days?', 2850, 'kg', 1, '2850', 'Total methane = 95 x 30 = 2,850 kg in 30 days.', 'Multiply the daily emission by the number of days.']
      ],
      choice: ['Which activity directly releases methane?', ['Cattle digesting grass', 'Burning coal in a power station', 'Heating limestone to make cement', 'Photosynthesis in a forest'], 0, 'Microbes in the digestive system of cattle produce methane. Burning coal and making cement release carbon dioxide, and photosynthesis removes carbon dioxide.', 'Which one involves digestion in animals?'],
      written: ['Explain three ways in which human activities increase the concentration of greenhouse gases in the atmosphere. (4 marks)', [
        ['burning fossil fuels releases carbon dioxide', ['burning fossil fuels', 'carbon dioxide', 'combustion']],
        ['deforestation reduces photosynthesis and releases stored carbon', ['deforestation', 'trees', 'photosynthesis', 'stored carbon']],
        ['livestock produce methane during digestion', ['livestock', 'cattle', 'methane', 'digestion']],
        ['rice paddy fields or landfill produce methane', ['rice', 'landfill', 'methane', 'paddy']],
        ['cement production releases carbon dioxide', ['cement', 'carbon dioxide']],
        ['fertilisers can release nitrous oxide', ['fertiliser', 'nitrous oxide']]
      ], 4, 'Burning fossil fuels such as coal, oil and gas releases large amounts of carbon dioxide. Deforestation increases greenhouse gases because fewer trees remove carbon dioxide by photosynthesis, and burning or decay of the felled trees releases the carbon they stored. Livestock such as cattle produce methane during digestion, and rice paddies and landfill sites release methane when microbes break down organic matter in low-oxygen conditions. Cement production also releases carbon dioxide when limestone is heated.', 'Name three different human activities and the greenhouse gas each adds.', 'Activity -> gas. Include fossil fuels, deforestation and farming or waste.'],
      recap: 'Burning fossil fuels, deforestation, livestock, rice paddies, landfill and cement production all add greenhouse gases to the atmosphere.'
    },
    {
      id: 'global-warming', sec: 'ecology', sp: ['4.15'], diff: 'core',
      title: 'Global warming: effects and responses',
      summary: 'Explain the consequences of enhanced global warming and how mitigation and adaptation can reduce the harm.',
      teach: 'Global warming is the rise in the Earth average surface temperature caused by the enhanced greenhouse effect. As the atmosphere warms, polar ice sheets and glaciers melt, and sea water expands, so sea levels rise and low-lying coasts and islands flood. Habitats such as coral reefs and Arctic tundra are damaged or lost, so biodiversity falls and some species become extinct. Climate patterns change, causing more frequent droughts, heatwaves, storms and floods. Some regions get less rainfall and crops fail, causing food shortages, while other regions get too much rain. Warmer temperatures and flooding can spread diseases such as malaria to new areas. Mitigation reduces the causes of global warming: burn less fossil fuel, use renewable energy, improve energy efficiency, protect and plant trees, reduce methane emissions and capture carbon. Adaptation reduces the harm: build sea defences, use drought-resistant crops, manage water supplies and protect vulnerable habitats.',
      examples: [
        'Arctic sea ice melts and exposes dark ocean water. Step 1 dark water absorbs more radiation than ice. Step 2 the ocean warms further and more ice melts. Step 3 this positive feedback speeds up warming in polar regions.',
        'Sea level rises by 3.2 mm per year. Step 1 over 50 years the rise is 3.2 x 50 = 160 mm. Step 2 low-lying coastal areas may flood. Step 3 sea walls and early warning systems are adaptation methods.',
        'A country switches from coal power to wind and solar power. Step 1 less carbon dioxide is released when generating electricity. Step 2 the enhanced greenhouse effect is slowed. Step 3 this is mitigation because it reduces the cause of global warming.'
      ],
      terms: [
        ['global warming', 'The increase in the Earth average surface temperature caused by the enhanced greenhouse effect.', ''],
        ['climate change', 'Long-term changes in weather patterns, including temperature, rainfall and extreme events, caused partly by global warming.', ''],
        ['sea level rise', 'The increase in average sea level caused by melting land ice and thermal expansion of sea water.', 'rising sea levels'],
        ['mitigation', 'Actions that reduce the causes of climate change by cutting greenhouse gas emissions.', 'mitigate']
      ],
      facts: [
        ['What causes sea level to rise?', 'melting ice sheets and glaciers and expansion of sea water as it warms;melting ice;thermal expansion of sea water;melting ice and warming ocean', 'Sea level rises because land ice melts and sea water expands as it warms.', 'Think of ice melting and warm water expanding.'],
        ['Name one effect of global warming on ecosystems.', 'loss of habitats such as coral reefs or Arctic ice;extinction;loss of biodiversity;species move to cooler areas;bleaching of coral reefs', 'Warming damages habitats such as coral reefs and polar areas, so species decline or move and biodiversity falls.', 'Think about coral reefs or polar bears.'],
        ['Give one example of mitigation of climate change.', 'using renewable energy;reducing fossil fuel use;planting trees;energy efficiency;carbon capture;reducing methane emissions', 'Mitigation reduces greenhouse gas emissions, for example by using renewable energy, improving efficiency and planting trees.', 'Stop the cause.'],
        ['Give one example of adaptation to climate change.', 'sea defences;drought-resistant crops;water management;early warning systems;flood barriers', 'Adaptation reduces the harm caused by climate change, such as building flood defences or growing drought-resistant crops.', 'Live with the change.']
      ],
      calcs: [
        ['Sea level rises by 3.2 mm per year. How much will it rise in 50 years at this rate?', 160, 'mm', 0.1, '160', 'Total rise = 3.2 x 50 = 160 mm.', 'Multiply the yearly rise by the number of years.'],
        ['A coral reef covers 2,500 km2. After a bleaching event, the healthy reef area falls to 2,100 km2. Calculate the percentage decrease.', 16, '%', 0.1, '16', 'Decrease = 2,500 - 2,100 = 400 km2. Percentage decrease = 400 / 2,500 x 100 = 16%.', 'Divide the decrease by the original area.']
      ],
      choice: ['Which action is a mitigation strategy for climate change?', ['Generating electricity from wind turbines instead of coal', 'Building higher sea walls around a coastal town', 'Growing drought-resistant crops in a dry region', 'Storing extra water in reservoirs for a drought'], 0, 'Mitigation reduces greenhouse gas emissions, so replacing coal with wind power mitigates climate change. Sea walls, drought-resistant crops and water storage are adaptation strategies.', 'Mitigation targets the cause, not the effects.'],
      written: ['Explain two effects of global warming on the environment and describe one mitigation and one adaptation strategy. (4 marks)', [
        ['melting ice sheets and glaciers causes sea level rise and flooding', ['sea level rise', 'melting ice', 'flooding']],
        ['habitats such as coral reefs or polar regions are lost and biodiversity decreases', ['habitat', 'coral reef', 'biodiversity', 'extinction', 'polar']],
        ['more extreme weather such as droughts, heatwaves, storms or floods', ['drought', 'heatwave', 'storm', 'flood', 'extreme weather']],
        ['mitigation: use renewable energy, reduce fossil fuels, plant trees or improve energy efficiency', ['renewable energy', 'fossil fuel', 'plant trees', 'energy efficiency', 'mitigation']],
        ['adaptation: build sea defences, use drought-resistant crops or manage water supplies', ['sea defence', 'drought-resistant crops', 'water management', 'adaptation', 'flood barrier']]
      ], 4, 'Global warming causes ice sheets and glaciers to melt, which raises sea level and floods low-lying coasts. It also damages habitats such as coral reefs and polar regions, so species die out and biodiversity falls, and it causes more extreme weather such as droughts, heatwaves and storms. A mitigation strategy is to generate electricity from renewable sources instead of burning fossil fuels, which reduces greenhouse gas emissions. An adaptation strategy is to build sea defences or flood barriers to protect coastal areas from rising sea level.', 'Give two effects, one mitigation that cuts emissions and one adaptation that reduces harm.', 'Effects: sea level, habitats, extreme weather. Mitigation: cut causes. Adaptation: reduce harm.'],
      recap: 'Global warming raises sea levels, damages habitats and increases extreme weather; mitigation cuts greenhouse gas emissions while adaptation reduces the harm.'
    },
    {
      id: 'water-pollution-sewage', sec: 'ecology', sp: ['4.16'], diff: 'core',
      title: 'Water pollution and sewage treatment',
      summary: 'Learn the effects of sewage and other water pollutants, how water becomes polluted and how treatment makes water safe.',
      teach: 'Water pollution happens when harmful substances or microorganisms enter rivers, lakes and seas. Untreated sewage contains harmful bacteria and viruses that cause waterborne diseases such as cholera and typhoid. Sewage also contains organic waste and nutrients such as nitrates and phosphates. Aerobic bacteria decompose the organic waste and use up dissolved oxygen in the water, so fish and other aquatic animals suffocate. The demand for oxygen by decomposers is called the biochemical oxygen demand, and it rises when organic pollution increases. Nutrients in sewage and farm runoff can also cause eutrophication and rapid algal growth. Other water pollutants include toxic chemicals such as heavy metals and pesticides, plastic waste, oil spills and warm water from power stations, which lowers oxygen solubility. Sewage treatment removes these dangers in stages: screening removes large solids, sedimentation lets suspended solids settle, biological filtration and aeration allow bacteria to break down organic matter, and chlorination or ultraviolet treatment kills harmful microorganisms. Water quality can be monitored by measuring dissolved oxygen, turbidity, nitrate concentration and indicator species.',
      examples: [
        'Raw sewage enters a river upstream of a town. Step 1 bacteria decompose the organic sewage and use oxygen. Step 2 dissolved oxygen falls below the level needed by fish. Step 3 fish and other aerobic organisms die, while anaerobic bacteria produce foul-smelling gases.',
        'A treatment plant treats 150,000 dm3 of water per hour. Step 1 over 8 hours it treats 150,000 x 8 = 1,200,000 dm3. Step 2 treatment includes screening, sedimentation, biological filtration and chlorination. Step 3 treated water has far fewer pathogens and less organic matter before release.',
        'A river has 9 mg/dm3 dissolved oxygen upstream and 4 mg/dm3 downstream of a sewage outfall. Step 1 decrease = 9 - 4 = 5 mg/dm3. Step 2 percentage decrease = 5 / 9 x 100 = 55.6%. Step 3 the lower oxygen shows organic pollution and increased biochemical oxygen demand.'
      ],
      terms: [
        ['sewage', 'Waste water from homes and industry that contains organic matter, nutrients, harmful microorganisms and chemicals.', 'raw sewage'],
        ['eutrophication', 'The enrichment of water with nutrients such as nitrates and phosphates, leading to algal blooms and low dissolved oxygen.', ''],
        ['dissolved oxygen', 'The amount of oxygen gas dissolved in water, measured in mg/dm3 and needed by aquatic organisms for aerobic respiration.', 'oxygen concentration'],
        ['biochemical oxygen demand', 'The amount of oxygen used by microorganisms to break down organic matter in a sample of water; a measure of organic pollution.', 'BOD;oxygen demand']
      ],
      facts: [
        ['Why does untreated sewage reduce dissolved oxygen in a river?', 'aerobic bacteria decompose the organic waste and use oxygen;aerobic bacteria use oxygen to decompose waste;bacteria respire using up oxygen;bacterial decomposition uses oxygen', 'Aerobic bacteria break down the organic matter in sewage and use dissolved oxygen for respiration, so oxygen levels fall.', 'Think about bacteria feeding on waste.'],
        ['Name one disease spread by untreated sewage in drinking water.', 'cholera;typhoid;dysentery;hepatitis;diarrhoea', 'Untreated sewage can carry bacteria and viruses that cause cholera, typhoid and other waterborne diseases.', 'A waterborne disease.'],
        ['Name one stage of sewage treatment that removes harmful microorganisms.', 'chlorination;adding chlorine;ultraviolet treatment;UV treatment', 'Chlorination or ultraviolet treatment kills harmful microorganisms before treated water is released.', 'A disinfectant step.'],
        ['What is measured in mg/dm3 to show oxygen available to fish?', 'dissolved oxygen;oxygen concentration', 'Dissolved oxygen is measured in mg/dm3 and shows how much oxygen is available for aquatic organisms.', 'It is the oxygen dissolved in water.']
      ],
      calcs: [
        ['A river contains 9 mg/dm3 of dissolved oxygen upstream of a sewage outfall and 4 mg/dm3 downstream. Calculate the percentage decrease.', 55.6, '%', 0.2, '55.6', 'Decrease = 9 - 4 = 5 mg/dm3. Percentage decrease = 5 / 9 x 100 = 55.6%.', 'Divide the decrease by the upstream value and multiply by 100.'],
        ['A sewage treatment plant treats 150,000 dm3 of water per hour. How many dm3 does it treat in 8 hours?', 1200000, 'dm3', 10, '1200000', 'Volume = 150,000 x 8 = 1,200,000 dm3.', 'Multiply the hourly volume by the number of hours.']
      ],
      choice: ['What is the main reason sewage lowers the oxygen concentration of a river?', ['Aerobic bacteria use oxygen while decomposing organic waste', 'Sewage blocks sunlight so plants cannot make oxygen', 'Sewage freezes the water and traps oxygen', 'Chlorine in sewage reacts with fish'], 0, 'Aerobic bacteria decompose the organic waste in sewage and use dissolved oxygen, so oxygen levels fall and oxygen demand rises.', 'What do decomposers need while breaking down waste?'],
      written: ['Explain how untreated sewage can harm organisms in a river and describe two stages used to treat sewage. (4 marks)', [
        ['sewage contains harmful microorganisms that cause disease', ['harmful microorganisms', 'disease', 'cholera', 'typhoid', 'pathogens']],
        ['aerobic bacteria decompose organic waste and use dissolved oxygen', ['aerobic bacteria', 'decompose', 'use oxygen', 'dissolved oxygen']],
        ['dissolved oxygen falls and fish or other aquatic animals suffocate', ['fish', 'suffocate', 'die', 'oxygen falls', 'oxygen decreases']],
        ['screening removes large solids or sedimentation lets solids settle', ['screening', 'large solids', 'sedimentation', 'settle']],
        ['biological filtration or aeration uses bacteria to break down organic matter', ['biological filtration', 'aeration', 'bacteria', 'organic matter']],
        ['chlorination or ultraviolet treatment kills harmful microorganisms', ['chlorination', 'chlorine', 'ultraviolet', 'UV', 'kills microorganisms']]
      ], 4, 'Untreated sewage contains harmful microorganisms that cause diseases such as cholera and typhoid. It also contains organic waste. Aerobic bacteria decompose the organic waste and use dissolved oxygen, so oxygen levels in the river fall. Fish and other aquatic animals can suffocate, and the biochemical oxygen demand rises. Sewage treatment removes these dangers: screening removes large solids, sedimentation lets suspended solids settle, biological filtration and aeration allow bacteria to break down organic matter, and chlorination or ultraviolet treatment kills harmful microorganisms before the water is released.', 'Explain the oxygen problem first, then name two treatment stages and what each removes or kills.', 'Harm: pathogens and oxygen depletion. Treatment: screening, sedimentation, biological filtration, chlorination.'],
      recap: 'Sewage spreads disease and its organic waste lowers dissolved oxygen when bacteria decompose it; treatment uses screening, sedimentation, biological filtration and chlorination.'
    },
    {
      id: 'eutrophication', sec: 'ecology', sp: ['4.17'], diff: 'stretch', rich: true,
      title: 'Eutrophication: causes, sequence and control',
      summary: 'Learn the full sequence of eutrophication from fertiliser runoff to oxygen depletion and fish death, and how to prevent it.',
      teach: 'Eutrophication is the enrichment of water with nutrients, especially nitrates and phosphates, which causes excessive growth of algae and plants and ultimately low oxygen levels. It usually starts when rain washes nitrate and phosphate fertiliser from farmland into rivers and lakes, or when untreated sewage or animal waste enters the water. This nutrient runoff is called leaching. In clean water, nutrients are usually in short supply and limit algal growth. Added nutrients remove this limit, so algae multiply rapidly and form a thick green algal bloom on the surface. The dense algae block light from reaching submerged plants, so they cannot photosynthesise and they die. The algae themselves soon die because they compete for light and nutrients. Aerobic bacteria and other decomposers feed on the dead algae and plants. Decomposition uses large amounts of dissolved oxygen, so the biochemical oxygen demand rises and dissolved oxygen concentration falls. Fish and other aerobic organisms cannot get enough oxygen and die. Anaerobic bacteria then break down the remaining material without oxygen, producing foul-smelling gases such as hydrogen sulfide and methane, and the water becomes cloudy and lifeless. Biodiversity falls sharply. Eutrophication can be prevented by using less fertiliser, applying it at the right time and rate, planting buffer strips of vegetation beside fields to trap runoff, keeping livestock waste away from water, treating sewage properly and restoring wetlands.',
      examples: [
        'A farmer spreads nitrate fertiliser on a field beside a lake just before heavy rain. Step 1 rainwater washes nitrate from the soil into the lake (leaching). Step 2 the extra nitrate allows algae to grow rapidly into an algal bloom. Step 3 algae block light, plants die, decomposers use up oxygen and fish suffocate.',
        'A lake has 8 mg/dm3 of dissolved oxygen. Decomposition of an algal bloom uses 2.5 mg/dm3 of oxygen per day. Step 1 after 3 days oxygen used = 2.5 x 3 = 7.5 mg/dm3. Step 2 remaining oxygen = 8 - 7.5 = 0.5 mg/dm3. Step 3 this is far too low for most fish, so they die.',
        'A farmer applies 250 kg of nitrate fertiliser per hectare. About 12% is washed into a nearby river. Step 1 mass leached = 0.12 x 250 = 30 kg per hectare. Step 2 this adds 30 kg of nitrate to the river system per hectare of farmland. Step 3 buffer strips and careful timing of fertiliser application reduce this loss.',
        'A student lists the steps of eutrophication in the wrong order: fish die, algae grow, fertiliser enters river, bacteria use oxygen, plants die. Step 1 put fertiliser entry first. Step 2 then algae grow and block light, plants and algae die, bacteria decompose and use oxygen. Step 3 fish die last because oxygen runs out. A correct order is fertiliser -> algal bloom -> light blocked -> plants and algae die -> aerobic decomposition -> oxygen depletion -> fish die.'
      ],
      terms: [
        ['eutrophication', 'The enrichment of water by nutrients such as nitrates and phosphates, causing algal blooms, oxygen depletion and loss of aquatic life.', ''],
        ['leaching', 'The washing of soluble substances such as nitrates and phosphates from soil into rivers and lakes by rainwater.', 'nutrient runoff;runoff'],
        ['algal bloom', 'A rapid, dense growth of algae at the water surface, caused by excess nutrients and blocking light from underwater plants.', 'algae bloom'],
        ['biochemical oxygen demand', 'The amount of oxygen used by microorganisms breaking down organic matter in water; it rises during eutrophication.', 'BOD;oxygen demand']
      ],
      facts: [
        ['Which two mineral ions in fertiliser most commonly cause eutrophication?', 'nitrates and phosphates;nitrate and phosphate;nitrates;phosphates', 'Nitrates and phosphates are nutrients that limit algal growth, so extra amounts cause algal blooms.', 'They are the main nutrients in fertiliser.'],
        ['Why does an algal bloom kill submerged plants?', 'the algae block light so the plants cannot photosynthesise;block light;no light for photosynthesis;shade the plants', 'A thick layer of algae at the surface blocks light, so submerged plants cannot photosynthesise and die.', 'Think about light reaching the plants.'],
        ['What happens to dissolved oxygen during eutrophication?', 'it decreases;it falls;it is used up by bacteria;oxygen concentration falls', 'Aerobic bacteria decompose dead algae and plants and use dissolved oxygen, so oxygen levels fall.', 'Decomposers use oxygen.'],
        ['Give one way to reduce eutrophication from farmland.', 'use less fertiliser;apply fertiliser at the right rate and time;plant buffer strips beside fields;keep livestock away from water;organic farming', 'Using less fertiliser, applying it carefully, planting buffer strips and keeping waste away from water reduce nutrient runoff.', 'Stop nutrients reaching the water.']
      ],
      calcs: [
        ['A lake contains 8 mg/dm3 of dissolved oxygen. Decomposition uses 2.5 mg/dm3 of oxygen per day. What is the dissolved oxygen concentration after 3 days?', 0.5, 'mg/dm3', 0.01, '0.5', 'Oxygen used in 3 days = 2.5 x 3 = 7.5 mg/dm3. Remaining oxygen = 8 - 7.5 = 0.5 mg/dm3.', 'Multiply the daily oxygen use by 3, then subtract from the starting concentration.'],
        ['A farmer applies 250 kg of nitrate fertiliser per hectare. 12% is leached into a river. How many kg of nitrate per hectare are leached?', 30, 'kg', 0.1, '30', 'Mass leached = 12% of 250 = 0.12 x 250 = 30 kg per hectare.', 'Change 12% to 0.12 and multiply by 250.']
      ],
      choice: ['Which sequence correctly describes eutrophication?', ['Fertiliser runoff -> algal bloom -> light blocked -> plants and algae die -> bacteria use oxygen -> fish die', 'Fertiliser runoff -> fish die -> algal bloom -> bacteria produce oxygen -> plants grow', 'Algal bloom -> fertiliser runoff -> oxygen increases -> fish grow -> algae die', 'Plants die -> fertiliser runoff -> oxygen increases -> bacteria die -> algae bloom'], 0, 'Excess fertiliser causes an algal bloom that blocks light, so plants and algae die. Aerobic bacteria decompose them and use up oxygen, so fish suffocate.', 'Start with nutrients entering the water and end with oxygen running out.'],
      written: ['Describe the sequence of events in eutrophication and explain one way it can be prevented. (5 marks)', [
        ['fertiliser containing nitrates and phosphates is washed into water by rain (leaching)', ['fertiliser', 'nitrates', 'phosphates', 'leaching', 'runoff', 'washed']],
        ['excess nutrients cause rapid growth of algae forming an algal bloom', ['algal bloom', 'algae grow', 'rapid growth of algae']],
        ['algae block light so submerged plants cannot photosynthesise and die', ['block light', 'cannot photosynthesise', 'plants die', 'submerged plants']],
        ['algae die and aerobic bacteria decompose the dead material', ['bacteria', 'decompose', 'dead algae', 'aerobic']],
        ['decomposition uses dissolved oxygen so oxygen concentration falls', ['dissolved oxygen', 'oxygen falls', 'use oxygen', 'oxygen concentration']],
        ['fish and other aerobic organisms suffocate and die', ['fish die', 'suffocate', 'aerobic organisms die']],
        ['prevention: use less fertiliser, buffer strips, careful timing or treat sewage', ['less fertiliser', 'buffer strip', 'careful timing', 'treat sewage', 'prevent', 'reduce fertiliser']]
      ], 5, 'Rain washes fertiliser containing nitrates and phosphates from fields into rivers and lakes, which is called leaching. The extra nutrients allow algae to grow rapidly and form a thick algal bloom on the surface. The algae block light, so submerged plants cannot photosynthesise and die. The algae also die, and aerobic bacteria decompose the dead algae and plants. This decomposition uses dissolved oxygen, so oxygen concentration falls and fish and other aerobic organisms suffocate and die. Eutrophication can be prevented by using less fertiliser, applying it at the right rate and time, and planting buffer strips of vegetation beside fields to trap nutrient runoff before it reaches the water.', 'Write the steps as a chain of cause and effect from nutrient runoff to fish death.', 'Nutrients -> algal bloom -> light blocked -> death -> decomposition -> oxygen depletion -> fish die.'],
      recap: 'Eutrophication starts with nutrient runoff, causes an algal bloom, then aerobic decomposition depletes oxygen and kills fish; buffer strips and less fertiliser prevent it.'
    },
    {
      id: 'deforestation', sec: 'ecology', sp: ['4.18B'], diff: 'stretch', rich: true,
      title: 'Deforestation: causes, consequences and sustainable management',
      summary: 'Evaluate the causes and effects of deforestation on the carbon cycle, biodiversity, soil and people, and how forests can be managed sustainably.',
      teach: 'Deforestation is the permanent removal of large areas of forest, usually for timber, paper, fuel, mining, roads or land for farming cattle, soy or palm oil. Forests are important carbon sinks because trees absorb carbon dioxide by photosynthesis and store carbon in their wood and roots. When forests are cut down, less carbon dioxide is removed from the atmosphere. Burning the trees, or allowing them to decompose, releases the stored carbon as carbon dioxide, so deforestation increases the concentration of greenhouse gases and contributes to global warming. Deforestation also destroys habitats, so species lose food, shelter and breeding sites and biodiversity falls; some species become extinct. Tree roots hold soil together, so removing trees leads to soil erosion by wind and rain, loss of fertile topsoil and nutrients, and sometimes desertification. Forests help regulate the water cycle by returning water to the atmosphere through transpiration, and they reduce flooding and protect watersheds. Deforestation can harm indigenous people who depend on the forest for food, medicine, shelter and culture. Forests are also sources of medicines and useful products that may be lost before they are discovered. Sustainable management includes selective logging rather than clear felling, replanting and allowing trees to mature, protecting nature reserves, using certified wood, reducing paper and meat waste, and providing alternative livelihoods for local people.',
      examples: [
        'A forest covering 8,000 km2 is cleared for cattle ranching. 12% of the forest is cut down. Step 1 area cleared = 0.12 x 8,000 = 960 km2. Step 2 area remaining = 8,000 - 960 = 7,040 km2. Step 3 the remaining forest still removes carbon dioxide, but less than before, while cleared land may erode.',
        'Slash-and-burn farmers cut trees and burn them to clear land. Step 1 burning releases carbon stored in the wood as carbon dioxide. Step 2 fewer trees remain to absorb carbon dioxide by photosynthesis. Step 3 the greenhouse effect is enhanced by both effects. The soil also loses nutrients and is eroded by rain.',
        'A logging company cuts every tree in a large block. Step 1 habitats are destroyed and species are lost. Step 2 bare soil is washed away by rain because roots no longer hold it. Step 3 selective logging, where only mature trees are cut and young trees are replanted, keeps forest cover and habitat for longer.',
        'A country protects a forest as a national park and pays local people to work as rangers and grow crops on already cleared land. Step 1 the forest is not cut down, so carbon remains stored. Step 2 biodiversity is protected. Step 3 local people have income without further deforestation, which makes the protection more sustainable.'
      ],
      terms: [
        ['deforestation', 'The permanent removal of large areas of forest for timber, fuel, farming, mining or building.', ''],
        ['habitat destruction', 'The loss or damage of the natural home of organisms, which reduces biodiversity and can cause extinction.', 'habitat loss'],
        ['soil erosion', 'The removal of fertile topsoil by wind or water, often made worse when plant roots no longer hold the soil.', ''],
        ['sustainable forestry', 'Managing forests so that timber and other products can be used now while trees, wildlife and ecosystem services are maintained for the future.', 'sustainable management']
      ],
      facts: [
        ['Why does deforestation increase atmospheric carbon dioxide?', 'fewer trees remove carbon dioxide by photosynthesis and burning or decay releases stored carbon;less photosynthesis and release of stored carbon;burning trees releases carbon dioxide and reduces photosynthesis', 'Deforestation removes trees that absorb carbon dioxide and releases the carbon stored in the trees when they are burned or decompose.', 'Think about less photosynthesis and more release.'],
        ['How does deforestation cause soil erosion?', 'tree roots no longer hold the soil so wind and rain wash or blow it away;roots are lost;soil is exposed to wind and rain', 'Without tree roots to hold the soil, exposed topsoil is easily blown or washed away, and nutrients are lost.', 'Think about roots holding soil.'],
        ['Name one group of people harmed by deforestation.', 'indigenous people;local communities;native people;forest dwellers', 'Indigenous people may lose food, medicine, shelter, culture and livelihoods that depend on the forest.', 'People who live in the forest.'],
        ['Give one way forests can be managed sustainably.', 'selective logging;replanting trees;protected areas;certified wood;reduce paper waste;alternative livelihoods', 'Selective logging, replanting, protected reserves and certification allow wood use while maintaining forest for the future.', 'Use trees without destroying the forest.']
      ],
      calcs: [
        ['A forest covers 8,000 km2. 12% of the forest is cleared. How many km2 of forest remain?', 7040, 'km2', 1, '7040', 'Cleared area = 12% of 8,000 = 960 km2. Remaining area = 8,000 - 960 = 7,040 km2.', 'Find 12% of 8,000 and subtract it from the total.'],
        ['Deforestation releases 2,400 tonnes of carbon dioxide per hour. How many tonnes are released in 5 hours?', 12000, 'tonnes', 10, '12000', 'Mass released = 2,400 x 5 = 12,000 tonnes.', 'Multiply the hourly release by the number of hours.']
      ],
      choice: ['Which statement best explains how deforestation contributes to global warming?', ['It reduces carbon dioxide removal by photosynthesis and releases stored carbon when trees burn or decay', 'It increases the amount of oxygen in the atmosphere and cools the Earth', 'It makes clouds reflect more sunlight back to space', 'It removes carbon dioxide from the air and stores it in the soil permanently'], 0, 'Trees absorb carbon dioxide, so removing them reduces photosynthesis. Burning or decaying trees releases the carbon stored in their wood as carbon dioxide, enhancing the greenhouse effect.', 'Think about both photosynthesis and stored carbon.'],
      written: ['Describe the effects of deforestation on the environment and explain one way deforestation can be managed sustainably. (5 marks)', [
        ['habitats are destroyed and biodiversity falls or species become extinct', ['habitats', 'biodiversity', 'extinction', 'species lost']],
        ['fewer trees absorb carbon dioxide, and burning or decay releases stored carbon', ['carbon dioxide', 'photosynthesis', 'stored carbon', 'burning', 'decay']],
        ['this increases greenhouse gases and contributes to global warming', ['greenhouse gases', 'global warming', 'climate change']],
        ['soil erosion occurs because roots no longer hold the soil', ['soil erosion', 'roots', 'topsoil', 'nutrients']],
        ['water cycle or flooding is affected because less water is returned by transpiration', ['water cycle', 'transpiration', 'flooding', 'watershed']],
        ['indigenous people lose food, shelter, medicine or culture', ['indigenous', 'local people', 'livelihood', 'culture']],
        ['sustainable management: selective logging, replanting, protected areas or certified wood', ['selective logging', 'replanting', 'protected areas', 'certified', 'sustainable']]
      ], 5, 'Deforestation destroys habitats, so biodiversity falls and some species become extinct. Fewer trees absorb carbon dioxide by photosynthesis, and when the trees are burned or decay the carbon stored in them is released as carbon dioxide. This increases greenhouse gases and contributes to global warming. Tree roots no longer hold the soil, so soil erosion removes fertile topsoil and nutrients, and less transpiration can change the water cycle and increase flooding. Indigenous people may lose food, medicine, shelter and culture. Deforestation can be managed sustainably by selective logging, replanting trees, protecting reserves and using certified wood so forests remain for the future.', 'Include effects on biodiversity, carbon, soil and people, then one sustainable management method.', 'Effects: biodiversity loss, carbon release, soil erosion, people. Management: selective logging and replanting.'],
      recap: 'Deforestation reduces biodiversity, releases stored carbon and cuts photosynthesis, causes soil erosion and harms people; selective logging, replanting and protected areas make forestry sustainable.'
    }
  ];
});
