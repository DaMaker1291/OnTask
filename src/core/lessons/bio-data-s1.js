/* Edexcel IGCSE Biology 4BI1 course, data file 1: Section 1 The nature and variety of living organisms. */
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
      id: 'characteristics-living-organisms', sec: 's1', sp: ['1.1'], diff: 'foundation',
      title: 'Characteristics shared by all living organisms',
      summary: 'Learn the eight shared characteristics of living organisms and how to recognise each one in an exam example.',
      teach: 'All living organisms share eight characteristics. They need nutrition for energy and growth. They respire to release energy from food. They excrete waste products such as carbon dioxide and urea. They respond to their surroundings (sensitivity). They move, either the whole organism or parts of it. They control their internal conditions (homeostasis), keeping temperature, water and ions steady. They reproduce to make more of their kind. They grow and develop, increasing in size and complexity. A mnemonic is MRS GREN, but in the 4BI1 statement the order is nutrition, respiration, excretion, response, movement, internal control, reproduction, and growth and development. Unicellular organisms such as Amoeba show all eight in one cell; in multicellular organisms different systems carry them out.',
      examples: [
        'A student sees a plant bend towards a window. Step 1 identify the change: the shoot grows towards the light. Step 2 match it to a characteristic: responding to the surroundings (sensitivity). Step 3 the bending is also growth, but the main exam answer is response to light.',
        'A runner breathes faster and gets hot. Step 1 faster breathing releases more energy from glucose by respiration. Step 2 sweating helps control internal temperature, which is homeostasis. Step 3 breathing also excretes carbon dioxide, so one observation can link two characteristics.',
        'An Amoeba divides into two daughter cells. Step 1 one cell becomes two. Step 2 this is reproduction, not growth: each daughter is a new organism. Step 3 growth and development would mean the same organism becoming larger and more complex.'
      ],
      terms: [
        ['excretion', 'The removal of waste products of metabolism from the body, such as carbon dioxide and urea.', 'excreate'],
        ['respiration', 'The chemical process in cells that releases energy from food molecules such as glucose.', ''],
        ['sensitivity', 'The ability to detect and respond to changes in the environment (stimuli).', 'response to surroundings;responding to surroundings'],
        ['homeostasis', 'The control of internal conditions, such as temperature, water and ion levels, within a steady range.', 'internal control']
      ],
      facts: [
        ['Why do living organisms need nutrition?', 'for energy and growth;to obtain energy and materials for growth;energy and growth', 'Nutrition supplies energy and the materials needed for growth and repair.', 'Think about what food gives a cell.'],
        ['What gas is a waste product of aerobic respiration that must be excreted?', 'carbon dioxide;CO2', 'Aerobic respiration releases carbon dioxide, which is removed by excretion.', 'It is made with ATP in aerobic respiration.'],
        ['A plant turns its leaves to face light. Which characteristic does this show?', 'sensitivity;response;responding to surroundings;response to stimuli', 'Turning towards light is a response to a stimulus, so it shows sensitivity.', 'The plant responds to its surroundings.'],
        ['What name is given to the control of steady internal conditions?', 'homeostasis;internal control', 'Homeostasis keeps temperature, water and ion levels steady inside the body.', 'It starts with homeo, meaning similar.']
      ],
      calcs: [
        ['How many characteristics of living organisms are listed in the 4BI1 statement 1.1?', 8, 'characteristics', 0.001, '8', 'The statement lists nutrition, respiration, excretion, response, movement, internal control, reproduction, and growth and development: 8 characteristics.', 'Count each bullet in the specification statement.'],
        ['A seedling grows from 4 cm tall to 10 cm tall in one week. Calculate the percentage increase in height.', 150, '%', 0.5, '150', 'Increase = 10 - 4 = 6 cm. Percentage increase = 6 / 4 x 100 = 150%.', 'Find the increase first, then divide by the original height.']
      ],
      choice: ['A beaker of water has a thermometer reading. A student says the water is alive because it gains heat. Which characteristic is missing and why is the water not alive?', ['All eight characteristics; the water does not carry out the other seven', 'Only movement; the water moves by convection', 'Only growth; the water expands when heated', 'None; the water is a living organism'], 0, 'Living things must show all eight characteristics. Water gains heat but does not respire, excrete, reproduce or control its own internal conditions.', 'One characteristic alone is not enough to count as living.'],
      written: ['A green plant is described as a living organism. Explain how the plant shows four characteristics of living organisms. (4 marks)', [
        ['nutrition, e.g. photosynthesis makes food', ['photosynthesis', 'makes food', 'makes glucose', 'nutrition']],
        ['respiration releases energy', ['respiration', 'releases energy', 'energy from glucose']],
        ['excretion of waste, e.g. oxygen or carbon dioxide', ['excretion', 'removes waste', 'carbon dioxide', 'oxygen']],
        ['response to surroundings, e.g. shoots grow towards light', ['sensitivity', 'responds', 'response to light', 'grows towards light']],
        ['reproduction, e.g. forming seeds', ['reproduction', 'seeds', 'offspring']],
        ['growth and development', ['growth', 'grows', 'develops', 'development']],
        ['movement, e.g. roots grow down and shoots grow up', ['movement', 'roots grow', 'shoots grow']]
      ], 4, 'The plant carries out nutrition by photosynthesis, making glucose from carbon dioxide and water using light. It respires to release energy from glucose. It excretes waste gases through stomata, for example oxygen from photosynthesis and carbon dioxide from respiration. It responds to light as shoots grow towards it, and roots grow down towards water and gravity. It grows and develops from a seedling into a mature plant, and reproduces by forming seeds.', 'Give four different characteristics, each with a clear example from the plant.', 'Use different characteristics, not four examples of the same one.'],
      recap: 'All living organisms share eight characteristics: nutrition, respiration, excretion, sensitivity, movement, internal control, reproduction, and growth and development.'
    },
    {
      id: 'variety-plants-animals', sec: 's1', sp: ['1.2'], diff: 'foundation',
      title: 'Eukaryotic plants and animals',
      summary: 'Compare the shared features of plants and animals, including chloroplasts, cell walls, nutrition and stored carbohydrates.',
      teach: 'Plants and animals are both eukaryotes: their cells have a true nucleus and membrane-bound organelles. Plants are multicellular organisms. Their cells contain chloroplasts and carry out photosynthesis, their cells have cellulose cell walls, and they store carbohydrates as starch or sucrose. Examples include flowering plants such as maize (a cereal) and peas or beans (herbaceous legumes). Animals are multicellular and their cells do not contain chloroplasts and cannot photosynthesise. They have no cell walls, usually have nervous coordination and can move from place to place, and often store carbohydrate as glycogen. Examples include mammals such as humans and insects such as houseflies and mosquitoes. Exam questions often ask for similarities (both multicellular, both have nuclei, both store carbohydrate) and differences (chloroplasts, cell wall, movement, nervous coordination).',
      examples: [
        'A plant cell and a liver cell are compared. Step 1 both are eukaryotic: both have a nucleus, cytoplasm and cell membrane. Step 2 the plant cell has a cellulose cell wall and chloroplasts; the liver cell has neither. Step 3 the liver cell is from an animal, so it stores glycogen rather than starch.',
        'A maize plant and a pea plant are both plants. Step 1 both are multicellular and have chloroplasts and cellulose cell walls. Step 2 both store carbohydrate as starch. Step 3 maize is a cereal and pea is a herbaceous legume, which are the specification examples.',
        'A housefly is an animal. Step 1 it has no cell wall and no chloroplasts. Step 2 it cannot photosynthesise, so it feeds on other material. Step 3 it can move from place to place and has nervous coordination.'
      ],
      terms: [
        ['eukaryotic', 'Having cells with a true nucleus and other membrane-bound organelles.', 'eukaryote'],
        ['cellulose', 'The carbohydrate material that plant cell walls are made from.', ''],
        ['chloroplast', 'The green organelle that contains chlorophyll and carries out photosynthesis.', 'chloroplasts'],
        ['glycogen', 'The carbohydrate storage molecule often found in animal cells.', '']
      ],
      facts: [
        ['What carbohydrate is stored in plant cells?', 'starch or sucrose;starch;sucrose', 'Plants store carbohydrate as starch or sucrose.', 'Look at the plant storage carbohydrate.'],
        ['What carbohydrate do animals often store?', 'glycogen', 'Animals often store carbohydrate as glycogen, for example in the liver and muscles.', 'It is a branched storage molecule in animals.'],
        ['Which structure is found in plant cells but not animal cells?', 'cellulose cell wall;cell wall;chloroplast', 'Plant cells have a cellulose cell wall and chloroplasts; animal cells have neither.', 'It gives the plant cell a fixed shape.'],
        ['Are plants and animals both multicellular?', 'yes;both are multicellular', 'Plants and animals are both multicellular eukaryotes.', 'The specification says both are multicellular.']
      ],
      calcs: [
        ['A plant cell contains 18 chloroplasts. A group of 12 identical cells has how many chloroplasts in total?', 216, 'chloroplasts', 0.01, '216', 'Total = 18 x 12 = 216 chloroplasts.', 'Multiply the number per cell by the number of cells.'],
        ['A plant cell is 40 um wide and an animal cell is 20 um wide. How many times wider is the plant cell?', 2, 'times', 0.01, '2', 'Ratio = 40 / 20 = 2, so the plant cell is 2 times wider.', 'Divide the plant width by the animal width.']
      ],
      choice: ['Which set of features describes a typical animal cell?', ['No cell wall, no chloroplasts, stores glycogen', 'Cellulose cell wall, chloroplasts, stores starch', 'Cellulose cell wall, no chloroplasts, stores starch', 'Chitin cell wall, chloroplasts, stores glycogen'], 0, 'Animal cells have no cell wall and no chloroplasts, and often store carbohydrate as glycogen.', 'Check three things: cell wall, chloroplasts and storage carbohydrate.'],
      written: ['Describe two similarities and two differences between the cells of a flowering plant and a mammal. (4 marks)', [
        ['both are eukaryotic and have a nucleus, cytoplasm and cell membrane', ['nucleus', 'cytoplasm', 'cell membrane', 'eukaryotic']],
        ['both are multicellular and store carbohydrate', ['multicellular', 'store carbohydrate', 'carbohydrate']],
        ['plant cells have a cellulose cell wall but animal cells do not', ['cellulose cell wall', 'cell wall', 'no cell wall']],
        ['plant cells have chloroplasts for photosynthesis but animal cells do not', ['chloroplasts', 'photosynthesis']],
        ['plants store starch or sucrose while animals often store glycogen', ['starch', 'sucrose', 'glycogen']],
        ['animal cells can move from place to place and usually have nervous coordination', ['nervous', 'move', 'movement']]
      ], 4, 'Both plant and animal cells are eukaryotic, with a nucleus, cytoplasm and cell membrane, and both organisms are multicellular and store carbohydrate. Plant cells have a cellulose cell wall and chloroplasts for photosynthesis, while animal cells have no cell wall or chloroplasts. Plants store carbohydrate as starch or sucrose, whereas animals often store it as glycogen. Animals usually have nervous coordination and can move from place to place, while plants do not move their whole body.', 'Write one similarity or difference per sentence and say which organism has the feature.', 'State both sides: what plants have and what animals have.'],
      recap: 'Plants are multicellular eukaryotes with chloroplasts and cellulose cell walls that store starch or sucrose; animals are multicellular eukaryotes with no cell wall or chloroplasts, nervous coordination and often glycogen.'
    },
    {
      id: 'variety-fungi-protoctists', sec: 's1', sp: ['1.2'], diff: 'core',
      title: 'Fungi and protoctists',
      summary: 'Learn the shared features of fungi and protoctists, including hyphae, chitin walls and saprotrophic nutrition.',
      teach: 'Fungi are eukaryotic organisms that cannot carry out photosynthesis. Their body is usually a mycelium made from thread-like hyphae containing many nuclei. Some fungi are single-celled, such as yeast. Fungal cells have walls made of chitin, not cellulose. Fungi feed by extracellular secretion of digestive enzymes onto food material and absorption of the organic products; this is called saprotrophic nutrition. They may store carbohydrate as glycogen. Examples include Mucor and yeast. Protoctists are mostly microscopic single-celled eukaryotes. Some, such as Chlorella, are plant-like with chloroplasts and photosynthesise; others, such as Amoeba, are animal-like and feed on other organisms. Plasmodium, the protoctist that causes malaria, is another important example. Protoctists do not fit into the plant, animal or fungus groups.',
      examples: [
        'Mould grows on bread. Step 1 the visible white threads are hyphae, which together form a mycelium. Step 2 the mould secretes digestive enzymes into the bread and absorbs the soluble products. Step 3 this is saprotrophic nutrition, and the cell walls contain chitin.',
        'Chlorella and Amoeba are both protoctists. Step 1 both are single-celled eukaryotes. Step 2 Chlorella has chloroplasts and photosynthesises like a plant. Step 3 Amoeba has no chloroplasts and feeds on other organisms like an animal.',
        'A fungus is compared with a plant. Step 1 both are eukaryotes and multicellular (in many fungi). Step 2 the fungus has chitin walls and no chloroplasts; the plant has cellulose walls and chloroplasts. Step 3 the fungus feeds saprotrophically, while the plant photosynthesises.'
      ],
      terms: [
        ['mycelium', 'The network of thread-like hyphae that makes up the body of most fungi.', 'mycelia'],
        ['hyphae', 'Thread-like structures containing many nuclei that form the mycelium of a fungus.', 'hypha'],
        ['saprotrophic nutrition', 'Feeding by secreting digestive enzymes onto dead or other food material and absorbing the soluble products.', 'saprotrophic;saprotroph'],
        ['protoctist', 'A mostly single-celled eukaryotic organism that is not a plant, animal or fungus, such as Amoeba or Chlorella.', 'protoctista']
      ],
      facts: [
        ['What material are fungal cell walls made from?', 'chitin', 'Fungal cell walls contain chitin, unlike the cellulose walls of plants.', 'It is not cellulose.'],
        ['What name is given to the feeding method of fungi that digest food outside the body and absorb it?', 'saprotrophic nutrition;saprotrophic;saprotroph', 'Fungi secrete digestive enzymes onto food and absorb the organic products, which is saprotrophic nutrition.', 'The fungus digests food outside its body.'],
        ['Name the network of hyphae that forms the body of a fungus.', 'mycelium', 'A mycelium is a network of thread-like hyphae containing many nuclei.', 'It is made of hyphae.'],
        ['Give an example of a plant-like protoctist with chloroplasts.', 'Chlorella;chlorella', 'Chlorella is a single-celled protoctist with chloroplasts that photosynthesises.', 'It is a green single-celled protoctist.']
      ],
      calcs: [
        ['A hypha grows 3 mm per day. How long does it grow in 14 days?', 42, 'mm', 0.01, '42', 'Length = 3 x 14 = 42 mm.', 'Multiply the daily growth by the number of days.'],
        ['A sample contains 200 fungal cells and 50 protoctists. What percentage of the organisms are protoctists?', 20, '%', 0.1, '20', 'Total = 200 + 50 = 250. Percentage protoctists = 50 / 250 x 100 = 20%.', 'Divide protoctists by the total number of organisms.']
      ],
      choice: ['Which statement about fungi is correct?', ['They have chitin cell walls and feed by saprotrophic nutrition', 'They have cellulose cell walls and photosynthesise', 'They are prokaryotes with no nucleus', 'They are all single-celled animals'], 0, 'Fungi are eukaryotes with chitin cell walls and feed saprotrophically by extracellular digestion and absorption.', 'Fungal walls are chitin, not cellulose, and fungi do not photosynthesise.'],
      written: ['Describe the common features of fungi and explain how they feed. (4 marks)', [
        ['eukaryotic and usually multicellular', ['eukaryotic', 'multicellular']],
        ['body is a mycelium of hyphae with many nuclei', ['mycelium', 'hyphae', 'many nuclei']],
        ['cell walls made of chitin', ['chitin']],
        ['cannot photosynthesise', ['cannot photosynthesise', 'no chloroplasts', 'not able to carry out photosynthesis']],
        ['secrete digestive enzymes onto food outside the body', ['secrete', 'digestive enzymes', 'extracellular']],
        ['absorb the soluble organic products (saprotrophic nutrition)', ['absorb', 'saprotrophic', 'organic products']],
        ['may store carbohydrate as glycogen', ['glycogen']]
      ], 4, 'Fungi are eukaryotic organisms that cannot photosynthesise. Their body is usually a mycelium made of thread-like hyphae containing many nuclei, and their cell walls are made of chitin. They feed by saprotrophic nutrition: they secrete digestive enzymes onto food material outside the body, then absorb the soluble organic products. Some fungi are single-celled, such as yeast, and fungi may store carbohydrate as glycogen.', 'Include structure (mycelium/hyphae, chitin) and the feeding steps (secrete enzymes, absorb products).', 'Think: enzymes out, digested food in.'],
      recap: 'Fungi are eukaryotes with chitin walls and a mycelium of hyphae; they feed saprotrophically by extracellular digestion and absorption.'
    },
    {
      id: 'prokaryotes-bacteria', sec: 's1', sp: ['1.3'], diff: 'foundation',
      title: 'Prokaryotic organisms: bacteria',
      summary: 'Describe bacterial cells: cell wall, membrane, cytoplasm, plasmids, circular chromosome and absence of a nucleus.',
      teach: 'Bacteria are prokaryotic organisms. They are microscopic and single-celled. A bacterial cell has a cell wall, cell membrane and cytoplasm. It lacks a nucleus, so its DNA is a circular chromosome in the cytoplasm. It also has small circular DNA rings called plasmids. Bacteria do not have mitochondria or chloroplasts, although some bacteria can carry out photosynthesis using pigments in the cytoplasm. Most bacteria feed off other living or dead organisms. Examples include Lactobacillus (used in yoghurt) and Escherichia coli. In exams, compare bacteria with plant and animal cells: bacteria are much smaller, have no nucleus and no membrane-bound organelles, but still have a cell membrane, cytoplasm and DNA.',
      examples: [
        'A bacterium is compared with a plant cell. Step 1 both have a cell wall, cell membrane and cytoplasm. Step 2 the plant cell has a nucleus and chloroplasts; the bacterium has a circular chromosome and plasmids instead of a nucleus. Step 3 the bacterial cell wall is not cellulose.',
        'A bacterium has one circular chromosome and three plasmids. Step 1 the chromosome carries the main bacterial DNA. Step 2 the plasmids are small extra rings that can be passed between bacteria. Step 3 a plasmid may carry a gene for antibiotic resistance.',
        'Some bacteria are photosynthetic. Step 1 they contain pigments in their cytoplasm. Step 2 they can make their own food using light. Step 3 most bacteria cannot photosynthesise and instead feed on living or dead material.'
      ],
      terms: [
        ['prokaryote', 'A single-celled organism with no nucleus, such as a bacterium.', 'prokaryotic;prokaryotes'],
        ['plasmid', 'A small circular ring of DNA found in a bacterial cell, separate from the main chromosome.', 'plasmids'],
        ['circular chromosome', 'The main ring of DNA in a bacterial cell that carries most of its genes.', 'circular dna;chromosome'],
        ['bacterium', 'A microscopic single-celled prokaryotic organism with a cell wall and no nucleus.', 'bacteria']
      ],
      facts: [
        ['Does a bacterial cell have a nucleus?', 'no;it has no nucleus', 'Bacteria are prokaryotes; their DNA is a circular chromosome in the cytoplasm.', 'Prokaryotes lack a true nucleus.'],
        ['What is the main DNA in a bacterium called?', 'circular chromosome;circular dna;chromosome', 'The main bacterial DNA is a circular chromosome, not contained in a nucleus.', 'It is circular and not inside a nucleus.'],
        ['What are the small circular rings of DNA in bacteria called?', 'plasmids;plasmid', 'Plasmids are small circular rings of extra DNA in bacterial cells.', 'They are separate from the main chromosome.'],
        ['Name a bacterium used to make yoghurt.', 'Lactobacillus;lactobacillus', 'Lactobacillus is a bacterium used in yoghurt production.', 'It turns milk sugar into lactic acid.']
      ],
      calcs: [
        ['A bacterium divides every 20 minutes. Starting with 100 bacteria, how many are present after 60 minutes?', 800, 'bacteria', 0.1, '800', '60 / 20 = 3 divisions. Number = 100 x 2^3 = 100 x 8 = 800 bacteria.', 'Work out how many divisions happen, then double three times.'],
        ['A bacterium is 2 um across. It is magnified 500 times. What is the magnified diameter in mm?', 1, 'mm', 0.05, '1', 'Magnified diameter = 2 um x 500 = 1000 um. Since 1000 um = 1 mm, the answer is 1 mm.', 'Multiply by 500, then convert um to mm.']
      ],
      choice: ['Which structure is present in a bacterial cell?', ['Circular chromosome', 'Nucleus', 'Mitochondrion', 'Chloroplast'], 0, 'Bacteria have a circular chromosome, plasmids, cell wall, cell membrane and cytoplasm, but no nucleus, mitochondria or chloroplasts.', 'Bacteria are prokaryotes: no membrane-bound organelles.'],
      written: ['Describe the structure of a bacterial cell. (4 marks)', [
        ['single-celled microscopic prokaryote', ['single-celled', 'microscopic', 'prokaryote']],
        ['has a cell wall and cell membrane', ['cell wall', 'cell membrane']],
        ['has cytoplasm', ['cytoplasm']],
        ['lacks a nucleus', ['no nucleus', 'lacks a nucleus']],
        ['contains a circular chromosome of DNA', ['circular chromosome', 'circular dna', 'chromosome']],
        ['contains plasmids', ['plasmids', 'plasmid']],
        ['some can photosynthesise but most feed on other living or dead organisms', ['photosynthesis', 'feed off other', 'living or dead']]
      ], 4, 'A bacterium is a microscopic single-celled prokaryote. It has a cell wall, cell membrane and cytoplasm. It has no nucleus; instead its main DNA is a circular chromosome in the cytoplasm, and it also contains small circular plasmids. Some bacteria can photosynthesise, but most feed off other living or dead organisms.', 'Name the structures present, then say clearly what is absent.', 'Include cell wall, membrane, cytoplasm, circular chromosome and plasmids.'],
      recap: 'Bacteria are microscopic single-celled prokaryotes with a cell wall, membrane, cytoplasm, circular chromosome and plasmids, but no nucleus.'
    },
    {
      id: 'pathogens', sec: 's1', sp: ['1.4'], diff: 'foundation',
      title: 'Pathogens: fungi, bacteria, protoctists and viruses',
      summary: 'Understand what a pathogen is and which types of organisms, including viruses, can cause disease.',
      teach: 'A pathogen is a microorganism that causes disease. Pathogens may be fungi, bacteria, protoctists or viruses. Fungi cause diseases such as athlete s foot. Bacteria cause diseases such as cholera and food poisoning. Protoctists cause diseases such as malaria (Plasmodium) and sleeping sickness. Viruses are much smaller than bacteria and are not cells: they have a protein coat around genetic material and can only reproduce inside a living host cell. Examples of viral diseases include influenza, HIV and the common cold. Viruses are not classified as living cells because they do not carry out all the characteristics of living organisms outside a host. Pathogens can spread by droplets, contaminated food or water, direct contact, animal vectors or body fluids. Exam questions often ask you to classify a named pathogen into its group.',
      examples: [
        'A Patient has malaria. Step 1 malaria is caused by Plasmodium. Step 2 Plasmodium is a protoctist, a single-celled eukaryote. Step 3 it is spread by mosquito bites, so the mosquito is a vector.',
        'A student has athlete s foot. Step 1 the infection is on the skin. Step 2 it is caused by a fungus. Step 3 fungi are eukaryotic organisms with chitin cell walls, and this fungus feeds saprotrophically on skin material.',
        'A virus is compared with a bacterium. Step 1 both can cause disease. Step 2 the bacterium is a living cell with cytoplasm and a cell wall; the virus has no cytoplasm or cell wall, only a protein coat and genetic material. Step 3 the virus must use a host cell to reproduce.'
      ],
      terms: [
        ['pathogen', 'A microorganism that causes disease.', 'pathogenic'],
        ['virus', 'A tiny non-cellular pathogen made of genetic material surrounded by a protein coat that reproduces only inside a host cell.', 'viruses'],
        ['protoctist', 'A mostly single-celled eukaryotic organism; some protoctists such as Plasmodium are pathogens.', 'protoctista'],
        ['vector', 'An organism that carries and transmits a pathogen from one host to another, such as a mosquito.', 'vector organism']
      ],
      facts: [
        ['What is a pathogen?', 'a microorganism that causes disease;microorganism that causes disease;disease-causing microorganism', 'A pathogen is a microorganism that causes a disease.', 'It causes disease.'],
        ['Which type of pathogen causes malaria?', 'protoctist;Plasmodium;protoctist (Plasmodium)', 'Malaria is caused by the protoctist Plasmodium.', 'It is not a virus or a bacterium.'],
        ['Viruses are not cells. What do they have instead?', 'a protein coat and genetic material;protein coat;genetic material', 'A virus has genetic material surrounded by a protein coat and no cytoplasm or cell wall.', 'Think of the coat and the genes inside.'],
        ['Name one viral disease.', 'influenza;flu;HIV;AIDS;common cold;measles', 'Influenza, HIV and the common cold are viral diseases.', 'It is caused by a virus, not a bacterium.']
      ],
      calcs: [
        ['A sample of 500 bacteria contains 20% that are harmful pathogens. How many harmful bacteria are in the sample?', 100, 'bacteria', 0.1, '100', 'Number = 20% of 500 = 0.20 x 500 = 100 bacteria.', 'Change 20% to 0.20 and multiply by 500.'],
        ['An outbreak starts with 40 cases and rises to 60 cases. Calculate the percentage increase.', 50, '%', 0.5, '50', 'Increase = 60 - 40 = 20. Percentage increase = 20 / 40 x 100 = 50%.', 'Divide the increase by the original number of cases.']
      ],
      choice: ['Which of these is a pathogen that is not a cell?', ['Influenza virus', 'Cholera bacterium', 'Plasmodium protoctist', 'Athlete s foot fungus'], 0, 'A virus such as influenza is not a cell: it has genetic material inside a protein coat and reproduces only inside a host cell.', 'Which pathogen has no cytoplasm or cell membrane?'],
      written: ['Describe what is meant by a pathogen and name the four types of organism that can be pathogens. (4 marks)', [
        ['a microorganism that causes disease', ['microorganism', 'causes disease', 'disease-causing']],
        ['fungi', ['fungi', 'fungus']],
        ['bacteria', ['bacteria', 'bacterium']],
        ['protoctists', ['protoctists', 'protoctist']],
        ['viruses', ['viruses', 'virus']]
      ], 4, 'A pathogen is a microorganism that causes disease. Pathogens may be fungi, bacteria, protoctists or viruses. Fungi cause conditions such as athlete s foot, bacteria cause cholera, protoctists such as Plasmodium cause malaria, and viruses cause influenza and HIV.', 'Give the definition and then list all four groups.', 'The four groups are fungi, bacteria, protoctists and viruses.'],
      recap: 'A pathogen is a disease-causing microorganism; pathogens can be fungi, bacteria, protoctists or viruses, and viruses are non-cellular.'
    }
  ];
});
