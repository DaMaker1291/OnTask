/* Edexcel IGCSE Biology 4BI1 course, data file 2: cells, biological molecules, enzymes and movement in and out of cells. */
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
      id: 'cell-structure', sec: 'cells', sp: ['2.1'], diff: 'foundation',
      title: 'Cell structure: plant and animal cells',
      summary: 'Identify the main parts of plant and animal cells and state the function of each basic cell structure.',
      teach: 'All organisms are made of cells. A typical animal cell has a cell membrane, cytoplasm and a nucleus. A typical plant cell has the same three parts plus a cell wall, a permanent vacuole and, usually, chloroplasts. The cell membrane is a thin partially permeable layer that controls what enters and leaves the cell. The cytoplasm is a jelly-like fluid where most chemical reactions take place. The nucleus contains the genetic material (DNA) and controls the activities of the cell. The cell wall is made of cellulose and gives the plant cell a fixed shape and support. Larger plant cells also have a large permanent vacuole filled with cell sap, which helps keep the cell firm. In exam questions, always name the structure and link it to its function.',
      examples: [
        'A diagram shows a cell with a cellulose cell wall, a large vacuole and chloroplasts. Step 1 spot the plant-only structures: cell wall, vacuole, chloroplasts. Step 2 conclude the cell is from a plant. Step 3 an animal cell would have only a cell membrane, cytoplasm and nucleus, with no cell wall or chloroplasts.',
        'A quiz asks which part controls what enters and leaves a cell. Step 1 the barrier around the cell is the cell membrane. Step 2 it is partially permeable, so small molecules such as oxygen can pass but large molecules cannot pass freely. Step 3 the cell wall also surrounds a plant cell, but it is fully permeable and does not control entry.',
        'A student says the nucleus makes energy for the cell. Step 1 check each function: the nucleus controls the cell and holds DNA. Step 2 energy release by aerobic respiration happens in mitochondria. Step 3 correct the statement: the nucleus controls the cell; mitochondria release energy.'
      ],
      terms: [
        ['cell membrane', 'The thin partially permeable layer around a cell that controls what enters and leaves.', 'plasma membrane'],
        ['nucleus', 'The part of a eukaryotic cell that contains DNA and controls the cell\'s activities.', ''],
        ['cytoplasm', 'The jelly-like fluid inside a cell where most chemical reactions take place.', ''],
        ['cell wall', 'A rigid layer made of cellulose around a plant cell that gives shape and support.', 'cellulose cell wall']
      ],
      facts: [
        ['Which cell structure controls what enters and leaves the cell?', 'cell membrane;plasma membrane', 'The cell membrane is partially permeable and controls movement in and out of the cell.', 'It is the boundary around every cell.'],
        ['Where is the genetic material (DNA) found in a plant or animal cell?', 'nucleus;in the nucleus', 'The nucleus contains the DNA that controls the cell.', 'It is the control centre of the cell.'],
        ['In which part of the cell do most chemical reactions take place?', 'cytoplasm', 'The cytoplasm is the fluid where most of the cell\'s chemical reactions happen.', 'It is the jelly-like fluid.'],
        ['What is the plant cell wall made from?', 'cellulose', 'Plant cell walls are made of cellulose, which gives the cell strength and support.', 'It is the same material as plant cell walls in Section 1.']
      ],
      calcs: [
        ['A plant cell is 50 um wide and an animal cell is 20 um wide. How many times wider is the plant cell?', 2.5, 'times', 0.01, '2.5', 'Ratio = 50 / 20 = 2.5, so the plant cell is 2.5 times wider.', 'Divide the plant cell width by the animal cell width.'],
        ['A microscope field of view is 0.2 mm wide. A line of cells each 0.02 mm wide stretches across it. How many cells fit across the field?', 10, 'cells', 0.01, '10', 'Number of cells = 0.2 / 0.02 = 10 cells.', 'Divide the field width by the width of one cell.']
      ],
      choice: ['Which structure is found in a plant cell but NOT in an animal cell?', ['Chloroplast', 'Cell membrane', 'Cytoplasm', 'Nucleus'], 0, 'Chloroplasts are found in plant cells for photosynthesis but are not found in animal cells. Both cell types have a membrane, cytoplasm and nucleus.', 'Look for the organelle that contains chlorophyll.'],
      written: ['Describe the parts of a typical plant cell and give one function of each part. (4 marks)', [
        ['cell membrane controls what enters and leaves the cell', ['cell membrane', 'controls what enters', 'enters and leaves']],
        ['cytoplasm is where chemical reactions happen', ['cytoplasm', 'chemical reactions']],
        ['nucleus contains DNA and controls the cell', ['nucleus', 'dna', 'controls the cell']],
        ['cell wall is made of cellulose and gives support and shape', ['cell wall', 'cellulose', 'support', 'shape']],
        ['chloroplasts contain chlorophyll for photosynthesis', ['chloroplasts', 'chloroplast', 'chlorophyll', 'photosynthesis']],
        ['vacuole contains cell sap and helps keep the cell firm', ['vacuole', 'cell sap', 'firm']]
      ], 4, 'A typical plant cell has a cell membrane that controls what enters and leaves the cell. It has cytoplasm where chemical reactions take place, and a nucleus that contains DNA and controls the cell. Outside the membrane is a cellulose cell wall that gives support and shape. The cell also has chloroplasts containing chlorophyll for photosynthesis and a large permanent vacuole filled with cell sap that helps keep the cell firm.', 'Give four different structures, each with its function.', 'Name the part, then say what it does.'],
      recap: 'Plant and animal cells share a cell membrane, cytoplasm and nucleus; plant cells also have a cellulose cell wall, chloroplasts and a large permanent vacuole.'
    },
    {
      id: 'cell-organelles', sec: 'cells', sp: ['2.2', '2.3'], diff: 'core',
      title: 'Cell organelles and their functions',
      summary: 'Describe the functions of mitochondria, ribosomes, chloroplasts and the vacuole, and compare plant and animal cells.',
      teach: 'Organelles are specialised parts of a cell with particular jobs. Mitochondria are the site of aerobic respiration, releasing energy from glucose as ATP; cells that need lots of energy, such as muscle and sperm cells, have many mitochondria. Ribosomes make proteins by joining amino acids in the order coded by DNA; cells that make lots of protein, such as gland cells, have many ribosomes. Chloroplasts contain chlorophyll and carry out photosynthesis in plant cells. The large permanent vacuole contains cell sap and keeps plant cells firm. The nucleus holds DNA and controls cell activities, while the cell membrane controls entry and exit. Animal cells do not have chloroplasts, a cellulose cell wall or a large permanent vacuole. Bacteria are different again: they have no nucleus or membrane-bound organelles, so they have no mitochondria or chloroplasts, although some can photosynthesise using pigments in the cytoplasm.',
      examples: [
        'A muscle cell contains many mitochondria. Step 1 link structure to function: muscle contraction needs a lot of energy. Step 2 mitochondria release energy by aerobic respiration. Step 3 a cell with high energy demand therefore has many mitochondria.',
        'A pancreatic cell makes digestive enzymes, which are proteins. Step 1 enzymes are proteins. Step 2 ribosomes assemble amino acids into proteins. Step 3 the cell has many ribosomes and mitochondria to supply the energy for protein synthesis.',
        'A palisade mesophyll cell has many chloroplasts. Step 1 chloroplasts contain chlorophyll. Step 2 chlorophyll absorbs light energy for photosynthesis. Step 3 cells near the top of the leaf receive most light, so they have many chloroplasts.'
      ],
      terms: [
        ['mitochondrion', 'The organelle where aerobic respiration takes place, releasing energy as ATP.', 'mitochondria'],
        ['ribosome', 'The organelle that builds proteins by joining amino acids together.', 'ribosomes'],
        ['chloroplast', 'A plant cell organelle containing chlorophyll that carries out photosynthesis.', 'chloroplasts'],
        ['vacuole', 'A fluid-filled space containing cell sap that helps keep a plant cell firm.', 'permanent vacuole']
      ],
      facts: [
        ['In which organelle does aerobic respiration take place?', 'mitochondria;mitochondrion', 'Aerobic respiration releases energy in the mitochondria.', 'It is the powerhouse of the cell.'],
        ['Which organelle makes proteins?', 'ribosome;ribosomes', 'Ribosomes join amino acids to make proteins.', 'They are small dots in the cytoplasm.'],
        ['Which organelle absorbs light energy for photosynthesis?', 'chloroplast;chloroplasts', 'Chloroplasts contain chlorophyll, which absorbs light energy for photosynthesis.', 'It contains the green pigment chlorophyll.'],
        ['What is stored inside a plant cell\'s permanent vacuole?', 'cell sap', 'The permanent vacuole contains cell sap and helps keep the cell firm.', 'It is the liquid inside the large plant vacuole.']
      ],
      calcs: [
        ['A cell contains 25 mitochondria. How many mitochondria are there in 12 identical cells?', 300, 'mitochondria', 0.01, '300', 'Total = 25 x 12 = 300 mitochondria.', 'Multiply the number per cell by the number of cells.'],
        ['A chloroplast is 4 um across. A drawing shows it magnified 500 times. What is the diameter of the drawing in mm?', 2, 'mm', 0.05, '2', 'Magnified diameter = 4 um x 500 = 2000 um. Since 1000 um = 1 mm, this is 2 mm.', 'Multiply by the magnification, then convert um to mm.']
      ],
      choice: ['Which organelle is the site of aerobic respiration?', ['Mitochondrion', 'Ribosome', 'Chloroplast', 'Vacuole'], 0, 'Mitochondria are the site of aerobic respiration, where energy is released as ATP.', 'Which organelle releases energy from glucose using oxygen?'],
      written: ['State the function of mitochondria, ribosomes and chloroplasts, and explain why a muscle cell has many mitochondria. (4 marks)', [
        ['mitochondria are the site of aerobic respiration', ['mitochondria', 'aerobic respiration']],
        ['respiration releases energy (ATP) from glucose', ['energy', 'atp', 'glucose']],
        ['ribosomes make proteins', ['ribosomes', 'proteins']],
        ['chloroplasts carry out photosynthesis and contain chlorophyll', ['chloroplasts', 'photosynthesis', 'chlorophyll']],
        ['muscle cells need a lot of energy for contraction', ['muscle', 'contraction', 'energy demand', 'need a lot of energy']]
      ], 4, 'Mitochondria are the site of aerobic respiration, where energy is released from glucose as ATP. Ribosomes make proteins by joining amino acids. Chloroplasts contain chlorophyll and carry out photosynthesis. Muscle cells contract and therefore need a lot of energy, so they contain many mitochondria to release enough energy by aerobic respiration.', 'Give each organelle\'s job and then link muscle contraction to energy need.', 'Structure and function: why would an active cell need many mitochondria?'],
      recap: 'Mitochondria carry out aerobic respiration, ribosomes build proteins, chloroplasts carry out photosynthesis and the permanent vacuole stores cell sap.'
    },
    {
      id: 'cell-differentiation', sec: 'cells', sp: ['2.4'], diff: 'core',
      title: 'Specialised cells and differentiation',
      summary: 'Learn how unspecialised cells differentiate into specialised cells and how stem cells and plant meristems make this possible.',
      teach: 'A specialised cell has a structure that is adapted to its job. For example, a red blood cell has no nucleus and is biconcave, giving more room for haemoglobin and a larger surface area for oxygen exchange. A nerve cell is long and carries electrical impulses, a sperm cell has a tail to swim and many mitochondria for energy, and a root hair cell has a long extension to absorb water and mineral ions. Differentiation is the process by which an unspecialised cell becomes specialised, by developing the organelles and shape it needs and switching on particular genes. In animals, most differentiation happens in the embryo and many animal cells cannot divide to become other cell types later. In plants, differentiation continues throughout life because plants have meristems: regions at the tips of shoots and roots where unspecialised cells divide and can differentiate into any plant cell type.',
      examples: [
        'A red blood cell is compared with a stem cell. Step 1 both start from unspecialised cells. Step 2 the red blood cell loses its nucleus and becomes biconcave to carry more oxygen. Step 3 this change from unspecialised to specialised is differentiation.',
        'A gardener takes a cutting from a stem. Step 1 unspecialised cells in the plant meristem divide. Step 2 some of these cells differentiate into new root and shoot cells. Step 3 the cutting grows into a complete new plant because plant cells retain the ability to differentiate.',
        'A sperm cell has a tail and many mitochondria. Step 1 the tail allows it to swim to the egg. Step 2 mitochondria release energy for swimming. Step 3 these adaptations make the sperm cell specialised for fertilisation.'
      ],
      terms: [
        ['differentiation', 'The process by which an unspecialised cell develops into a specialised cell with a particular structure and function.', 'differentiate'],
        ['specialised cell', 'A cell with a particular shape, structure and organelles adapted to carry out a specific function.', 'specialized cell'],
        ['meristem', 'A region of a plant, such as a shoot or root tip, where unspecialised cells divide and can differentiate.', 'meristems'],
        ['stem cell', 'An unspecialised cell that can divide repeatedly and differentiate into other types of cell.', 'stem cells']
      ],
      facts: [
        ['What is the process called when an unspecialised cell becomes specialised?', 'differentiation', 'Differentiation is the development of an unspecialised cell into a specialised cell.', 'It has the same root as different.'],
        ['Where in a plant are unspecialised cells that can divide and differentiate found?', 'meristem;meristems;shoot tip;root tip', 'Meristems are regions such as shoot and root tips where cells divide and differentiate.', 'Think of the growing tips of roots and shoots.'],
        ['Which specialised blood cell has no nucleus and is biconcave?', 'red blood cell;erythrocyte', 'A red blood cell has no nucleus and a biconcave shape, giving more space for haemoglobin and a larger surface area for gas exchange.', 'It carries oxygen.'],
        ['What is the long extension of a root hair cell used for?', 'absorbing water and mineral ions;absorption;absorbs water;increases surface area', 'The long extension increases the surface area for absorbing water and mineral ions from the soil.', 'It takes in substances from soil water.']
      ],
      calcs: [
        ['A root hair cell is 0.02 mm long before its hair grows and 1.02 mm long afterwards. How many times longer is it after growth?', 51, 'times', 0.1, '51', 'Length after growth = 1.02 mm. Ratio = 1.02 / 0.02 = 51 times longer.', 'Divide the final length by the original length.'],
        ['A single unspecialised cell divides into 2 cells, then each divides again. How many cells are formed after 3 divisions?', 8, 'cells', 0.01, '8', 'Each division doubles the number: 1 -> 2 -> 4 -> 8 cells after 3 divisions.', 'Double the number three times.']
      ],
      choice: ['Which statement best describes differentiation?', ['An unspecialised cell develops into a specialised cell', 'A specialised cell divides to make identical copies of itself', 'A cell loses its nucleus during mitosis', 'A plant cell absorbs water by osmosis'], 0, 'Differentiation is the change from an unspecialised cell to a specialised cell with adaptations for a particular function.', 'Look for the change from unspecialised to specialised.'],
      written: ['Explain what is meant by differentiation and describe one adaptation of a red blood cell and one adaptation of a sperm cell. (4 marks)', [
        ['differentiation is when an unspecialised cell becomes specialised', ['unspecialised cell', 'specialised cell', 'becomes specialised']],
        ['it develops the structure and organelles needed for a particular job', ['particular function', 'particular job', 'structure needed', 'adapted']],
        ['red blood cell has no nucleus so it can carry more haemoglobin', ['no nucleus', 'haemoglobin']],
        ['red blood cell is biconcave to give a large surface area for oxygen exchange', ['biconcave', 'surface area']],
        ['sperm cell has a tail to swim to the egg', ['tail', 'swim']],
        ['sperm cell has many mitochondria to release energy', ['mitochondria', 'energy']]
      ], 4, 'Differentiation is the process where an unspecialised cell becomes specialised for a particular function by developing the shape, structure and organelles it needs. A red blood cell loses its nucleus so it has more room for haemoglobin and is biconcave, giving a larger surface area for oxygen exchange. A sperm cell has a tail to swim to the egg and many mitochondria to release energy for movement.', 'Define differentiation, then give one structural adaptation for each cell and link it to function.', 'For each adaptation, say how it helps the cell do its job.'],
      recap: 'Differentiation turns unspecialised cells into specialised cells; animals mainly differentiate in embryos, while plants continue to produce new cells at meristems.'
    },
    {
      id: 'stem-cells', sec: 'cells', sp: ['2.5B'], diff: 'stretch',
      title: 'Stem cells and therapeutic cloning (Triple Award only)',
      summary: 'Understand what stem cells are, where they come from, how they divide and differentiate, and how therapeutic cloning works.',
      teach: 'A stem cell is an unspecialised cell that can divide by mitosis many times and can differentiate into other cell types. Embryonic stem cells come from the very early embryo (a ball of cells called a blastocyst) and can become almost any type of cell in the body. Adult stem cells are found in some tissues, such as bone marrow, and can usually become only a limited range of cell types, for example blood cells. Some plant stem cells are found in meristems and can become any plant cell type. Stem cells are important in growth, repair and replacement of damaged tissues. Therapeutic cloning is a technique that uses a cloned early embryo to produce stem cells that are genetically identical to the patient. First, the nucleus is removed from an egg cell and replaced with the nucleus from a patient\'s body cell. The egg is stimulated to divide and form an early embryo, which is then used as a source of stem cells. These cells can be cultured and stimulated to differentiate into the cell type the patient needs, such as nerve cells or insulin-producing cells. Because the cells are genetically identical to the patient, they should not be rejected by the immune system.',
      examples: [
        'A patient has damaged heart muscle. Step 1 embryonic stem cells are cultured in a laboratory. Step 2 chemicals or growth factors are added to make them differentiate into heart muscle cells. Step 3 the new cells are transplanted to replace damaged tissue, and the patient takes immunosuppressant drugs if the cells are not a genetic match.',
        'Therapeutic cloning is used to make nerve cells for a patient. Step 1 the nucleus of a patient\'s skin cell is placed into an egg cell with its nucleus removed. Step 2 the egg is stimulated to divide to form an early embryo. Step 3 stem cells from the embryo are cultured and differentiated into nerve cells, which are genetically identical to the patient and less likely to be rejected.',
        'Adult stem cells are taken from bone marrow. Step 1 bone marrow contains stem cells that can form blood cells. Step 2 the cells are given to a patient whose bone marrow is damaged. Step 3 the stem cells divide and differentiate to replace red blood cells, white blood cells and platelets.'
      ],
      terms: [
        ['stem cell', 'An unspecialised cell that can divide repeatedly and differentiate into other cell types.', 'stem cells'],
        ['embryonic stem cell', 'A stem cell taken from an early embryo that can differentiate into almost any cell type.', 'embryonic stem cells'],
        ['adult stem cell', 'A stem cell found in adult tissues such as bone marrow that can usually form a limited range of cell types.', 'adult stem cells'],
        ['therapeutic cloning', 'Producing stem cells from a cloned early embryo so that the cells are genetically identical to a patient for medical treatment.', 'cloning for therapy']
      ],
      facts: [
        ['From which part of an early embryo are embryonic stem cells taken?', 'early embryo;embryo;blastocyst', 'Embryonic stem cells come from an early embryo (blastocyst).', 'They come from the very early ball of cells.'],
        ['Where in an adult human can stem cells be found that make blood cells?', 'bone marrow;marrow', 'Bone marrow contains adult stem cells that can differentiate into blood cells.', 'It is inside the centre of bones.'],
        ['What is the main advantage of cells made by therapeutic cloning for a patient?', 'they are genetically identical to the patient so are less likely to be rejected;genetically identical;less likely to be rejected;no rejection', 'The cloned cells carry the patient\'s DNA, so the immune system is less likely to reject them.', 'Think about tissue matching and the immune system.'],
        ['Which process must stem cells undergo to become a particular type of body cell?', 'differentiation', 'Stem cells differentiate into specialised cell types.', 'It is the same process as in lesson 2.4.']
      ],
      calcs: [
        ['A stem cell divides by mitosis every 12 hours. Starting with one stem cell, how many cells are present after 48 hours?', 16, 'cells', 0.01, '16', 'Number of divisions = 48 / 12 = 4. Cells = 1 x 2^4 = 16.', 'Work out how many divisions occur in 48 hours, then double that many times.'],
        ['A patient needs 2.5 million stem cells per kg of body mass. A patient has a mass of 40 kg. How many million stem cells are needed?', 100, 'million cells', 0.1, '100', 'Number = 2.5 x 40 = 100 million stem cells.', 'Multiply the number per kg by the patient\'s mass.']
      ],
      choice: ['Which statement about embryonic stem cells is correct?', ['They are unspecialised cells from an early embryo that can differentiate into many cell types', 'They are specialised cells that can only form blood cells', 'They are found only in plant meristems', 'They cannot divide by mitosis'], 0, 'Embryonic stem cells come from an early embryo, divide by mitosis and can differentiate into almost any cell type.', 'Embryonic stem cells are unspecialised and flexible.'],
      written: ['Describe how therapeutic cloning could be used to produce cells to treat a patient, and explain one advantage of this method. (4 marks)', [
        ['remove the nucleus from an egg cell', ['nucleus removed', 'remove the nucleus', 'enucleated', 'egg cell']],
        ['take the nucleus from a body cell of the patient and place it into the egg', ['patient', 'body cell', 'nucleus']],
        ['stimulate the egg to divide to form an early embryo', ['stimulate', 'divide', 'early embryo', 'embryo']],
        ['remove stem cells from the embryo and culture them', ['stem cells', 'culture', 'cultured']],
        ['stimulate the stem cells to differentiate into the required cell type', ['differentiate', 'required cell type', 'specific cell type']],
        ['cells are genetically identical to the patient so are less likely to be rejected', ['genetically identical', 'less likely to be rejected', 'no rejection', 'immune system']]
      ], 4, 'First, the nucleus is removed from an egg cell. A nucleus is taken from a body cell of the patient and placed into the egg cell. The egg is stimulated to divide and form an early embryo. Stem cells are removed from the embryo and cultured, then stimulated to differentiate into the required cell type, such as nerve cells. An advantage is that the cells are genetically identical to the patient, so they are less likely to be rejected by the patient\'s immune system.', 'Write the steps in order: egg, patient nucleus, embryo, stem cells, differentiation.', 'Link the final advantage to the immune system and genetic identity.'],
      recap: 'Stem cells divide by mitosis and differentiate; embryonic stem cells are flexible, adult stem cells are limited, and therapeutic cloning makes genetically matched cells from a cloned embryo.'
    },
    {
      id: 'stem-cell-ethics', sec: 'cells', sp: ['2.6B'], diff: 'stretch',
      title: 'Stem cells: benefits, risks and ethical issues (Triple Award only)',
      summary: 'Evaluate the benefits and risks of stem cell research and explain the ethical issues involved.',
      teach: 'Stem cell research could treat many conditions caused by damaged or faulty cells. For example, stem cells might replace nerve cells damaged in Parkinson\'s disease or spinal cord injuries, make insulin-producing cells for people with type 1 diabetes, or produce healthy blood cells for leukaemia patients. Stem cells can also be used to test new medicines and to study how diseases develop. However, there are risks. Undifferentiated stem cells might divide too quickly and form tumours. Cells from another person may be rejected by the immune system, and the long-term effects of introducing laboratory-grown cells are not yet fully known. There is also a risk of infection if cells are not cultured in sterile conditions. The main ethical issue is that embryonic stem cells come from early embryos. Some people believe that an embryo is a potential human life and should not be destroyed for research, even to help others. Others argue that embryos left over from fertility treatment would otherwise be discarded, and that the possible benefits to patients outweigh this concern. Adult stem cells and stem cells from umbilical cord blood avoid destroying an embryo, but they are less flexible and harder to grow into many cell types. In exam answers, give both benefits and risks and a reasoned ethical view.',
      examples: [
        'A hospital wants to use embryonic stem cells to treat a patient with a spinal injury. Step 1 benefit: stem cells could differentiate into nerve cells and repair the spinal cord. Step 2 risk: the cells may be rejected or form a tumour. Step 3 ethical issue: obtaining embryonic stem cells involves destroying an early embryo, so some people object.',
        'A student writes: "Stem cell research should be banned because it is wrong." Step 1 mark the problem: the answer is one-sided and gives no reason. Step 2 improve it: explain that some people object because embryonic stem cells come from an embryo that could develop into a person. Step 3 add the other side: adult stem cells avoid this issue, and stem cells could treat serious diseases.',
        'Stem cells are used to test a new drug. Step 1 stem cells are differentiated into liver cells in a lab. Step 2 the drug is tested on these cells to see whether it damages the liver. Step 3 this can reduce the need for testing on animals and help check safety before human trials.'
      ],
      terms: [
        ['ethics', 'Moral principles that help people decide whether an action is right or wrong.', 'ethical issue;ethical issues'],
        ['informed consent', 'Agreement to take part in research or treatment after being given full information about the benefits and risks.', 'consent'],
        ['immune rejection', 'When the body\'s immune system attacks transplanted cells or tissue because they are not genetically matched.', 'rejection'],
        ['embryo', 'An early stage of development after fertilisation, from which embryonic stem cells can be obtained.', 'embryos']
      ],
      facts: [
        ['Give one possible medical benefit of stem cell research.', 'replace damaged cells;treat disease;repair damaged tissue;replace damaged tissue;treat Parkinson\'s disease;treat leukaemia', 'Stem cells can be differentiated to replace damaged or diseased cells, for example nerve cells or blood cells.', 'Think of a disease caused by damaged cells.'],
        ['Give one risk of using stem cells in treatment.', 'tumour formation;cancer;immune rejection;rejection;infection;unknown long-term effects', 'Stem cells may divide uncontrollably and form tumours, may be rejected, or may carry infection.', 'Think about uncontrolled cell division or rejection.'],
        ['Why do some people object to using embryonic stem cells?', 'an early embryo is destroyed;destroys an embryo;embryo could become a person;rights of the embryo', 'Some people believe an embryo is a potential human life and should not be destroyed for research.', 'Consider the status of the embryo.'],
        ['Which source of stem cells avoids destroying an embryo?', 'adult stem cells;bone marrow;umbilical cord blood;adult stem cells from bone marrow', 'Adult stem cells from bone marrow or umbilical cord blood can be used without destroying an embryo.', 'Think of stem cells taken from an adult or cord blood.']
      ],
      calcs: [
        ['In a survey of 250 people, 80% supported stem cell research for treating disease. How many people supported it?', 200, 'people', 0.1, '200', 'Number = 80% of 250 = 0.80 x 250 = 200 people.', 'Change 80% to 0.80 and multiply by 250.'],
        ['A stem cell treatment costs 12000 GBP for a course of treatment delivered over 3 years. What is the average cost per year?', 4000, 'GBP', 0.1, '4000', 'Cost per year = 12000 / 3 = 4000 GBP per year.', 'Divide the total cost by the number of years.']
      ],
      choice: ['Which of these is an ethical objection to using embryonic stem cells?', ['The early embryo is destroyed to obtain the cells', 'The cells can be cultured in a laboratory', 'The cells are unspecialised', 'The cells divide by mitosis'], 0, 'The main ethical objection is that obtaining embryonic stem cells destroys an early embryo, which some people regard as a potential human life.', 'Which option is about moral right and wrong?'],
      written: ['Discuss the benefits and risks of using stem cells to treat human diseases, and give one ethical issue. (5 marks)', [
        ['benefit: stem cells can differentiate into many cell types', ['differentiate', 'many cell types', 'replace damaged']],
        ['benefit: could treat conditions such as Parkinson\'s disease or leukaemia', ['parkinson', 'leukaemia', 'diabetes', 'spinal cord', 'treat disease']],
        ['benefit: stem cells can be used to test medicines', ['test medicines', 'test new medicines', 'drug testing', 'study disease']],
        ['risk: stem cells may form tumours', ['tumour', 'tumours', 'cancer']],
        ['risk: immune rejection by the patient\'s body', ['rejection', 'immune system']],
        ['risk: unknown long-term effects or infection', ['long-term', 'infection', 'unknown effects']],
        ['ethical issue: obtaining embryonic stem cells destroys an early embryo', ['embryo destroyed', 'destroys an embryo', 'destroying an embryo', 'rights of the embryo', 'potential human life']]
      ], 4, 'Stem cells can differentiate into many cell types and could replace damaged cells to treat conditions such as Parkinson\'s disease, spinal injuries, type 1 diabetes and leukaemia. They can also be used to test new medicines. Risks include tumour formation if cells divide uncontrollably, immune rejection if the cells are not matched, infection, and unknown long-term effects. One ethical issue is that embryonic stem cells come from an early embryo, which is destroyed when the cells are removed; some people believe the embryo has a right to life. Adult stem cells or cord blood avoid this, but are less flexible.', 'Cover at least one benefit, one risk and one ethical issue, with a reason for each.', 'Use terms such as differentiate, tumour, rejection and embryo.'],
      recap: 'Stem cells could replace damaged cells and test medicines, but risks include tumours and rejection; embryonic stem cell use raises the ethical issue of destroying an embryo.'
    },
    {
      id: 'biological-molecules', sec: 'cells', sp: ['2.7', '2.8'], diff: 'core',
      title: 'Biological molecules: carbohydrates, proteins and lipids',
      summary: 'Compare the structure and uses of carbohydrates, proteins and lipids, and identify the food tests for each.',
      teach: 'Carbohydrates contain carbon, hydrogen and oxygen. Simple carbohydrates such as glucose are single sugar units; larger carbohydrates such as starch and glycogen are long chains of glucose units. Carbohydrates are used as an energy source and for storage. Proteins contain carbon, hydrogen, oxygen and nitrogen. They are chains of amino acids and are used for growth, repair, making enzymes and making antibodies. Lipids contain carbon, hydrogen and oxygen; they are made of glycerol joined to three fatty acid chains. Lipids are used for energy storage, insulation, protection and as a structural part of cell membranes. You can test foods for these molecules: iodine solution tests for starch (blue-black), Benedict\'s reagent tests for reducing sugars such as glucose (green to brick-red after heating), Biuret reagent tests for protein (purple or lilac) and the emulsion test using ethanol and water tests for lipid (a cloudy white emulsion). A positive test must state the colour change, not just the final colour.',
      examples: [
        'A food sample is tested with iodine solution and turns blue-black. Step 1 iodine tests for starch. Step 2 blue-black is a positive result. Step 3 conclude that starch is present in the food sample.',
        'A student tests a food with Benedict\'s reagent. Step 1 add Benedict\'s reagent and heat in a water bath. Step 2 the mixture changes from blue to orange or brick-red. Step 3 this shows that a reducing sugar, such as glucose, is present.',
        'A student adds ethanol to a food sample, then pours the mixture into water. Step 1 the mixture goes cloudy white. Step 2 cloudy white is a positive emulsion test. Step 3 this shows the food contains lipid.',
        'A food contains 10 g protein, 18 g carbohydrate and 10 g lipid in a 40 g sample. Step 1 add the masses: 10 + 18 + 10 = 38 g. Step 2 subtract from the total mass: 40 - 38 = 2 g. Step 3 the remaining 2 g is mostly water and minerals.'
      ],
      terms: [
        ['carbohydrate', 'A molecule made of carbon, hydrogen and oxygen, such as glucose or starch, used mainly as an energy source or for storage.', 'carbohydrates'],
        ['protein', 'A molecule made of a chain of amino acids, containing carbon, hydrogen, oxygen and nitrogen, used for growth, repair and making enzymes and antibodies.', 'proteins'],
        ['lipid', 'A molecule made of glycerol and three fatty acids, used for energy storage, insulation and protection.', 'lipids;fat'],
        ['amino acid', 'The building block unit that joins together to form proteins.', 'amino acids']
      ],
      facts: [
        ['Which element do proteins contain that carbohydrates and lipids do not?', 'nitrogen', 'Proteins contain nitrogen in addition to carbon, hydrogen and oxygen.', 'It is found in amino groups.'],
        ['What are proteins made from?', 'amino acids;chains of amino acids', 'Proteins are chains of amino acids joined together.', 'They are the building blocks of proteins.'],
        ['What is a lipid made from?', 'glycerol and fatty acids;one glycerol and three fatty acids;glycerol and three fatty acids', 'Lipids are made of a glycerol molecule joined to three fatty acid chains.', 'Think of a head and three tails.'],
        ['Which test uses iodine solution?', 'starch test;testing for starch;starch', 'Iodine solution turns blue-black in the presence of starch.', 'Iodine gives a blue-black colour.']
      ],
      calcs: [
        ['A 40 g food sample contains 10 g protein, 18 g carbohydrate and 10 g lipid. What is the mass of the remaining components, mainly water and minerals?', 2, 'g', 0.01, '2', 'Mass of known nutrients = 10 + 18 + 10 = 38 g. Remaining mass = 40 - 38 = 2 g.', 'Add the three masses, then subtract from the total sample mass.'],
        ['One gram of carbohydrate releases 17 kJ of energy when respired. How much energy is released from 25 g of carbohydrate?', 425, 'kJ', 0.5, '425', 'Energy = 25 x 17 = 425 kJ.', 'Multiply the energy per gram by the mass in grams.']
      ],
      choice: ['Which result shows a positive test for protein?', ['Biuret reagent turns purple', 'Iodine solution turns blue-black', 'Benedict\'s reagent turns brick-red after heating', 'Ethanol and water form a cloudy white emulsion'], 0, 'Biuret reagent turns purple or lilac when protein is present.', 'Match the reagent to protein.'],
      written: ['Describe the structure and one function of carbohydrates, proteins and lipids, and name the reagent used to test for protein. (5 marks)', [
        ['carbohydrates are made of carbon, hydrogen and oxygen', ['carbon', 'hydrogen', 'oxygen', 'sugar units']],
        ['carbohydrates are used as an energy source or for storage', ['energy', 'storage', 'starch', 'glycogen']],
        ['proteins are made of chains of amino acids', ['amino acids', 'chain']],
        ['proteins contain nitrogen and are used for growth, repair, enzymes or antibodies', ['nitrogen', 'growth', 'repair', 'enzymes', 'antibodies']],
        ['lipids are made of glycerol and three fatty acids', ['glycerol', 'fatty acid', 'fatty acids']],
        ['lipids are used for energy storage, insulation or protection', ['energy storage', 'insulation', 'protection']],
        ['Biuret reagent tests for protein and turns purple', ['biuret', 'purple']]
      ], 4, 'Carbohydrates contain carbon, hydrogen and oxygen and are made of sugar units; they are used as an energy source or stored as starch or glycogen. Proteins are chains of amino acids containing nitrogen and are used for growth, repair, enzymes and antibodies. Lipids are made of glycerol and three fatty acids and are used for energy storage, insulation and protection. Biuret reagent tests for protein and turns purple or lilac.', 'Describe structure and function for each molecule, then state the protein test and colour change.', 'Include the elements, building blocks and one function for each.'],
      recap: 'Carbohydrates (C, H, O) are energy/storage molecules, proteins are amino acid chains containing nitrogen, and lipids are glycerol plus fatty acids; Biuret tests protein.'
    },
    {
      id: 'food-tests-practical', sec: 'cells', sp: ['2.9'], diff: 'core', practical: true,
      title: 'Core practical: food tests for starch, reducing sugar, protein and lipid',
      summary: 'Learn the method, variables, expected results and exam questions for the 4BI1 core practical food tests.',
      teach: 'This core practical identifies starch, reducing sugar, protein and lipid in food samples. For starch, add a few drops of iodine solution to the sample on a spotting tile; a blue-black colour is positive and orange-brown is negative. For reducing sugar, add Benedict\'s reagent to the sample, then heat in a water bath at about 80 C for several minutes; the colour changes from blue through green and yellow to orange or brick-red, with more sugar giving a colour closer to brick-red. For protein, add Biuret reagent; a purple or lilac colour is positive and blue is negative. For lipid, add ethanol and shake, then pour the mixture into water; a cloudy white emulsion is positive. The independent variable is the type of food tested (or the nutrient being tested). The dependent variable is the colour change or result. Control variables include the same volume of food extract, the same volume of reagent, the same heating time and temperature for Benedict\'s tests, and testing a known substance as a control. Record results in a table with food, test, starting colour, final colour and conclusion. Safety: wear eye protection, keep ethanol away from flames because it is flammable, and handle hot water baths carefully.',
      examples: [
        'A student tests glucose solution and starch solution with iodine. Step 1 iodine is a test for starch, not glucose. Step 2 starch solution turns blue-black; glucose solution stays orange-brown. Step 3 conclusion: starch is present in the starch solution, but not in the glucose solution.',
        'A food extract is tested with Benedict\'s reagent. Step 1 add the reagent and heat in a water bath at 80 C. Step 2 the mixture turns brick-red. Step 3 this is a positive result for a reducing sugar; the food contains glucose or another reducing sugar.',
        'A student tests a fatty food with ethanol and water. Step 1 add ethanol to the food extract and shake. Step 2 pour into water and observe a cloudy white emulsion. Step 3 this shows lipid is present. If the mixture stayed clear, lipid would be absent.',
        'A student records these results for unknown food X: iodine orange-brown, Biuret purple, Benedict\'s blue after heating. Step 1 iodine negative means no starch. Step 2 Biuret purple means protein present. Step 3 Benedict\'s blue means no reducing sugar; lipid still needs testing with ethanol and water.'
      ],
      terms: [
        ['reducing sugar', 'A sugar such as glucose that gives a positive Benedict\'s test after heating.', 'reducing sugars'],
        ['Benedict\'s reagent', 'A blue solution that changes colour from green to brick-red when heated with a reducing sugar.', 'Benedicts reagent'],
        ['Biuret reagent', 'A blue reagent that turns purple or lilac when protein is present.', 'Biuret test'],
        ['emulsion test', 'The test for lipid in which ethanol and water form a cloudy white emulsion with fat.', 'emulsion']
      ],
      facts: [
        ['What colour is a positive iodine test for starch?', 'blue-black;blue black;black', 'Iodine solution turns blue-black when starch is present.', 'It is a very dark blue-black colour.'],
        ['What is a positive result for a reducing sugar with Benedict\'s reagent?', 'orange to brick-red;brick-red;orange;green to brick-red', 'Benedict\'s reagent changes from blue to green, yellow, orange or brick-red after heating when a reducing sugar is present.', 'It is a warm colour after heating.'],
        ['What colour is a positive Biuret test for protein?', 'purple;lilac', 'Biuret reagent turns purple or lilac when protein is present.', 'It is a violet colour.'],
        ['How do you test a food for lipid?', 'add ethanol then pour into water and look for a cloudy white emulsion;ethanol emulsion test;emulsion test', 'Add ethanol to the food, shake, then pour into water; a cloudy white emulsion shows lipid.', 'Use ethanol, then water.']
      ],
      calcs: [
        ['A class tests 24 food samples. 18 give a positive result with iodine solution. What percentage of the samples contain starch?', 75, '%', 0.1, '75', 'Percentage = 18 / 24 x 100 = 75%.', 'Divide the positive samples by the total, then multiply by 100.'],
        ['A food sample has a mass of 80 g and contains 15% reducing sugar by mass. What mass of reducing sugar does it contain?', 12, 'g', 0.05, '12', 'Mass = 15% of 80 g = 0.15 x 80 = 12 g.', 'Change 15% to 0.15 and multiply by 80 g.']
      ],
      choice: ['A food extract stays blue after heating with Benedict\'s reagent and turns purple with Biuret reagent. What does this show?', ['No reducing sugar is present and protein is present', 'Reducing sugar is present and protein is absent', 'Starch is present and lipid is absent', 'Both reducing sugar and protein are present'], 0, 'Blue with Benedict\'s reagent means no reducing sugar; purple with Biuret reagent means protein is present.', 'Match each colour to its test result.'],
      written: ['Describe how you would test a food sample for reducing sugar and for protein, including the expected positive result for each test. (4 marks)', [
        ['add Benedict\'s reagent to the food sample', ['benedict', 'add']],
        ['heat the mixture in a water bath', ['heat', 'water bath']],
        ['positive reducing sugar result is a colour change from blue to green, yellow, orange or brick-red', ['brick-red', 'brick red', 'orange', 'green', 'yellow']],
        ['add Biuret reagent to the food sample', ['biuret']],
        ['positive protein result is a purple or lilac colour', ['purple', 'lilac']]
      ], 4, 'To test for a reducing sugar, add Benedict\'s reagent to the food sample and heat it in a water bath. A positive result is a colour change from blue to green, yellow, orange or brick-red. To test for protein, add Biuret reagent at room temperature; a positive result is a purple or lilac colour.', 'State the reagent, the conditions (heat for Benedict\'s) and the positive colour for each test.', 'Benedict\'s needs heating; Biuret does not. Name the positive colours.'],
      recap: 'Food tests: iodine (starch, blue-black), Benedict\'s after heating (reducing sugar, green to brick-red), Biuret (protein, purple/lilac) and ethanol plus water (lipid, cloudy emulsion).'
    },
    {
      id: 'enzymes-basics', sec: 'cells', sp: ['2.10'], diff: 'core',
      title: 'Enzymes: biological catalysts',
      summary: 'Understand that enzymes are protein catalysts, are specific, and control the rate of metabolic reactions.',
      teach: 'Enzymes are biological catalysts. They are proteins made of long chains of amino acids folded into a precise three-dimensional shape. Enzymes speed up chemical reactions in living organisms, including digestion, respiration and building large molecules. They are called catalysts because they lower the activation energy needed for a reaction and are not used up or changed by the reaction, so the same enzyme molecule can be reused many times. Enzymes are specific: each enzyme has a particular active site that fits only its substrate, in the same way that a lock fits only one key. For example, amylase breaks down starch but not protein, and catalase breaks down hydrogen peroxide but not starch. Most enzymes work best at a particular temperature and pH; changes outside these conditions can denature the enzyme. Enzymes control all metabolic reactions, meaning all the chemical reactions that take place inside living cells.',
      examples: [
        'Hydrogen peroxide breaks down slowly on its own, but catalase in potato makes it fizz rapidly. Step 1 the enzyme speeds up the reaction. Step 2 catalase is not used up, so it can work again. Step 3 catalase is a biological catalyst and a protein.',
        'A student tests amylase on starch and on protein. Step 1 amylase breaks down starch into maltose. Step 2 nothing happens to protein because the protein does not fit the active site. Step 3 this shows enzyme specificity.',
        'A reaction without an enzyme takes 120 seconds. With an enzyme it takes 4 seconds. Step 1 calculate the speed increase: 120 / 4 = 30. Step 2 the enzyme makes the reaction 30 times faster. Step 3 the enzyme is not used up, so a small amount can catalyse many reactions.'
      ],
      terms: [
        ['enzyme', 'A biological catalyst, usually a protein, that speeds up a chemical reaction without being used up.', 'enzymes'],
        ['catalyst', 'A substance that speeds up a chemical reaction without being used up itself.', 'biological catalyst'],
        ['substrate', 'The molecule that an enzyme acts on and binds to at its active site.', 'substrates'],
        ['specificity', 'The property of an enzyme that means it only works on one particular substrate because of its shape.', 'specific']
      ],
      facts: [
        ['What type of biological molecule is an enzyme?', 'protein;proteins', 'Enzymes are proteins folded into a specific shape.', 'They are made of amino acid chains.'],
        ['Why can an enzyme be used again after catalysing a reaction?', 'it is not used up;not used up;it is unchanged', 'Enzymes are catalysts, so they are not used up or changed by the reaction.', 'A catalyst is not consumed.'],
        ['What does the active site of an enzyme do?', 'binds to the substrate;it binds the substrate;binds substrate', 'The active site is a specially shaped region that binds only the complementary substrate.', 'It is where the substrate fits.'],
        ['Amylase digests starch but not protein. What property of enzymes does this show?', 'specificity;enzymes are specific;specific', 'An enzyme only acts on its specific substrate because the active site shape is complementary.', 'Think of lock and key.']
      ],
      calcs: [
        ['One enzyme molecule catalyses 600 reactions per minute. How many reactions does it catalyse in 15 minutes?', 9000, 'reactions', 0.1, '9000', 'Number = 600 x 15 = 9000 reactions.', 'Multiply the rate by the time in minutes.'],
        ['A reaction takes 120 seconds without an enzyme and 4 seconds with the enzyme. How many times faster is the reaction with the enzyme?', 30, 'times', 0.01, '30', 'Speed factor = 120 / 4 = 30 times faster.', 'Divide the time without enzyme by the time with enzyme.']
      ],
      choice: ['Which statement about enzymes is correct?', ['They are proteins that speed up reactions and are not used up', 'They are carbohydrates that are used up in reactions', 'They work on any substrate regardless of shape', 'They increase the activation energy needed for a reaction'], 0, 'Enzymes are protein catalysts: they speed up reactions, are not used up, and are specific to their substrate.', 'Check the molecule type, catalyst property and specificity.'],
      written: ['Explain why enzymes are described as biological catalysts and why they are specific. (4 marks)', [
        ['enzymes are proteins', ['proteins']],
        ['they speed up chemical reactions', ['speed up', 'chemical reactions']],
        ['they are not used up or changed by the reaction', ['not used up', 'unchanged', 'can be reused']],
        ['they lower the activation energy', ['activation energy']],
        ['each enzyme has an active site with a complementary shape', ['active site', 'complementary shape', 'shape']],
        ['only its specific substrate can fit and bind', ['specific substrate', 'substrate', 'only one substrate', 'fits']]
      ], 4, 'Enzymes are proteins that act as biological catalysts. They speed up chemical reactions by lowering the activation energy, and they are not used up or changed by the reaction, so they can be reused. Enzymes are specific because each enzyme has an active site with a shape complementary to only one substrate; only that substrate can fit and bind, so the enzyme catalyses just one reaction.', 'Explain catalyst (speeds up, not used up) and specificity (active site shape and substrate).', 'Use the words active site, substrate and not used up.'],
      recap: 'Enzymes are protein catalysts that speed up metabolic reactions without being used up, and each enzyme is specific because its active site fits only one substrate.'
    },
    {
      id: 'enzyme-action', sec: 'cells', sp: ['2.11'], diff: 'core',
      title: 'Enzyme action: active site and lock-and-key',
      summary: 'Explain how an enzyme and substrate form a complex and how the lock-and-key model explains enzyme action.',
      teach: 'Enzymes are proteins folded so that part of the molecule forms an active site with a specific shape. In the lock-and-key model, the substrate fits into the active site like a key into a lock. The substrate binds to the enzyme to form an enzyme-substrate complex. This strains or positions the substrate\'s bonds, lowering the activation energy and allowing the reaction to happen more quickly. The substrate is converted into products, which leave the active site because they no longer fit the shape. The enzyme is unchanged and can bind another substrate molecule. Because the active site shape is so important, anything that changes the enzyme\'s shape changes its activity. High temperatures and extremes of pH can break the bonds holding the enzyme in its folded shape, so the active site no longer fits the substrate. This is called denaturation; the enzyme is permanently inactivated. Denaturation is a change in shape, not the breakdown of the enzyme into amino acids.',
      examples: [
        'An amylase molecule binds a starch molecule. Step 1 the starch fits into the active site of amylase. Step 2 an enzyme-substrate complex forms and the starch is broken into maltose. Step 3 maltose leaves because it no longer fits the active site, and amylase is unchanged.',
        'An enzyme is heated to 80 C. Step 1 the bonds holding the protein\'s folded shape are broken. Step 2 the active site changes shape. Step 3 the substrate cannot fit, so the reaction rate falls to zero; the enzyme is denatured.',
        'A student says enzymes are used up when they make products. Step 1 follow the enzyme after the reaction. Step 2 the products leave the active site. Step 3 the enzyme is unchanged and can catalyse another reaction, so the statement is incorrect.'
      ],
      terms: [
        ['active site', 'The specific region of an enzyme with a shape complementary to its substrate, where the reaction takes place.', 'active sites'],
        ['enzyme-substrate complex', 'The temporary structure formed when a substrate binds to the active site of an enzyme.', 'enzyme substrate complex'],
        ['lock-and-key model', 'A model of enzyme action in which the substrate fits precisely into the active site like a key in a lock.', 'lock and key;lock and key model'],
        ['denaturation', 'The permanent change in the shape of an enzyme\'s active site, so it can no longer bind its substrate.', 'denatured;denature']
      ],
      facts: [
        ['What is the name of the region of an enzyme where the substrate binds?', 'active site', 'The substrate binds at the active site.', 'It is a specially shaped pocket.'],
        ['What is formed when a substrate binds to an enzyme?', 'enzyme-substrate complex;enzyme substrate complex', 'Binding of substrate to enzyme forms an enzyme-substrate complex.', 'It contains both enzyme and substrate.'],
        ['What happens to the active site when an enzyme is denatured?', 'it changes shape;changes shape;loses shape', 'Denaturation changes the shape of the active site so the substrate no longer fits.', 'Think about shape.'],
        ['In the lock-and-key model, what does the key represent?', 'the substrate', 'The substrate is the key that fits the lock-shaped active site.', 'It is the molecule being broken down or built up.']
      ],
      calcs: [
        ['A sample contains 500 enzyme molecules. Each enzyme molecule catalyses 8 reactions per second. How many reactions occur in 2 seconds?', 8000, 'reactions', 0.1, '8000', 'Reactions = 500 x 8 x 2 = 8000 reactions.', 'Multiply the number of enzyme molecules by the rate per molecule and by the time.'],
        ['Without an enzyme, enzyme-substrate complexes form after 2.0 seconds. With the enzyme, they form after 0.2 seconds. How many times faster is complex formation with the enzyme?', 10, 'times', 0.01, '10', 'Speed factor = 2.0 / 0.2 = 10 times faster.', 'Divide the time without the enzyme by the time with the enzyme.']
      ],
      choice: ['Which statement describes the lock-and-key model of enzyme action?', ['The substrate fits into the complementary active site to form an enzyme-substrate complex', 'The enzyme changes permanently into the product', 'The substrate changes shape to fit any enzyme', 'The enzyme is used up during each reaction'], 0, 'In the lock-and-key model the substrate fits the complementary active site, forming an enzyme-substrate complex; the enzyme is unchanged afterwards.', 'Use the words active site, substrate and complex.'],
      written: ['Describe the lock-and-key model of enzyme action and explain what happens when an enzyme is denatured. (4 marks)', [
        ['enzyme has an active site with a specific shape', ['active site', 'specific shape']],
        ['the substrate fits into the active site', ['substrate fits', 'substrate binds', 'complementary']],
        ['an enzyme-substrate complex forms', ['enzyme-substrate complex', 'enzyme substrate complex']],
        ['the substrate is converted into products and the enzyme is unchanged', ['products', 'unchanged', 'reused']],
        ['high temperature or extreme pH breaks bonds and changes the active site shape', ['bonds', 'shape', 'active site']],
        ['the substrate can no longer fit so the enzyme is denatured', ['cannot fit', 'no longer fits', 'denatured', 'denaturation']]
      ], 4, 'In the lock-and-key model, the enzyme has an active site with a specific shape. The substrate fits into this complementary active site, forming an enzyme-substrate complex. The substrate is converted into products, which leave, and the enzyme is unchanged and can be reused. When an enzyme is denatured by high temperature or extreme pH, bonds holding its shape break, the active site changes shape, and the substrate can no longer fit, so the enzyme stops working.', 'Describe binding, complex, products and then denaturation.', 'Mention active site shape, substrate fit and enzyme-substrate complex.'],
      recap: 'The substrate fits the specific active site to form an enzyme-substrate complex; products leave and the enzyme is reused, while denaturation permanently changes the active site shape.'
    },
    {
      id: 'enzyme-temperature-practical', sec: 'cells', sp: ['2.12'], diff: 'core', practical: true,
      title: 'Core practical: effect of temperature on enzyme activity',
      summary: 'Learn the method, variables, results and graph for the core practical investigating temperature and amylase activity.',
      teach: 'This core practical investigates how temperature affects the rate of an enzyme-controlled reaction, using amylase to break down starch. Method: put separate test tubes containing 5 cm3 of starch suspension and 5 cm3 of amylase solution into a water bath at a chosen temperature (for example 20, 30, 40, 50 and 60 C) for 5 minutes so they reach the same temperature. Add a few drops of iodine solution to wells on a spotting tile. Mix the starch and amylase, start the timer, and every 10 or 20 seconds transfer a drop of the mixture to a fresh iodine well. Record the time when the iodine no longer turns blue-black, showing that all the starch has been digested. The independent variable is temperature. The dependent variable is the time taken for starch to disappear; rate can be calculated as 1000 / time in seconds (arbitrary units). Control variables include the volume and concentration of starch and amylase, the pH (use the same buffer), and the same volume of iodine. Repeat each temperature and calculate a mean. Plot a graph of rate against temperature. Results: as temperature rises from low values, rate increases because molecules have more kinetic energy and more enzyme-substrate collisions occur. The rate peaks at the optimum temperature (about 37 to 40 C for amylase). Above this, bonds break, the active site changes shape and the enzyme denatures, so the rate falls rapidly to zero. Likely exam questions ask for variables, controls, why the rate falls above the optimum, how to improve reliability, and the safe use of hot water.',
      examples: [
        'A student records the time for starch to disappear at 30 C as 40 s and at 60 C as 200 s. Step 1 lower time means faster reaction. Step 2 at 30 C rate = 1000 / 40 = 25 arbitrary units; at 60 C rate = 1000 / 200 = 5 arbitrary units. Step 3 60 C is above the optimum, so some amylase has denatured.',
        'Two students test 50 C but one uses 5 cm3 of starch and the other uses 10 cm3. Step 1 starch concentration and volume affect how long it takes to disappear. Step 2 this is a control variable that was not kept the same. Step 3 the results are not comparable; both students should use the same volume and concentration of starch.',
        'The class wants reliable results. Step 1 repeat each temperature at least three times. Step 2 calculate a mean for each temperature and identify anomalies. Step 3 keep all other variables constant, such as pH and volumes, so only temperature changes.'
      ],
      terms: [
        ['optimum temperature', 'The temperature at which an enzyme works at its fastest rate.', 'optimum'],
        ['denaturation', 'A permanent change in the shape of an enzyme\'s active site at high temperature, so the substrate no longer fits.', 'denatured'],
        ['independent variable', 'The variable that is changed or tested in an experiment, here the temperature.', 'independent'],
        ['control variable', 'A variable that must be kept constant to make the experiment fair, such as the pH or volumes of solutions.', 'controlled variable;control variables']
      ],
      facts: [
        ['In the amylase and starch practical, what is the independent variable?', 'temperature', 'The temperature of the water bath is changed, so it is the independent variable.', 'What are you deliberately changing?'],
        ['How do you know that all the starch has been digested?', 'iodine no longer turns blue-black;iodine stays orange-brown;no blue-black colour;iodine does not turn black', 'A drop of the mixture no longer turns iodine blue-black, so starch is absent.', 'Use the iodine spotting tile result.'],
        ['Why does the reaction rate fall above the optimum temperature?', 'the enzyme denatures;active site shape changes;denaturation', 'Above the optimum temperature, bonds break, the active site changes shape and the enzyme denatures.', 'Think about the shape of the active site.'],
        ['Why is a water bath used instead of a Bunsen flame?', 'to keep the temperature constant;even heating;safe controlled temperature', 'A water bath gives a steady, controlled temperature so the enzyme is not overheated locally.', 'The temperature must stay the same during the reaction.']
      ],
      calcs: [
        ['At 30 C the starch disappears after 40 seconds. Calculate the rate in arbitrary units using rate = 1000 / time in seconds.', 25, 'arbitrary units', 0.1, '25', 'Rate = 1000 / 40 = 25 arbitrary units.', 'Substitute 40 into 1000 / time.'],
        ['A student records times of 30 s, 42 s and 36 s for starch disappearance at 40 C. Calculate the mean time.', 36, 'seconds', 0.1, '36', 'Mean = (30 + 42 + 36) / 3 = 108 / 3 = 36 seconds.', 'Add the three times and divide by 3.']
      ],
      choice: ['Which change would make the practical a fair test of temperature?', ['Keep the volume and concentration of starch and amylase the same at each temperature', 'Use a different volume of starch at each temperature', 'Use a different pH buffer at each temperature', 'Let each tube cool to room temperature before mixing'], 0, 'A fair test changes only temperature, so volume, concentration, pH and mixing method must all be kept constant.', 'Only one variable should change.'],
      written: ['Describe the method and the expected results when investigating the effect of temperature on the activity of amylase. Include two control variables. (5 marks)', [
        ['set up water baths at a range of temperatures', ['water baths', 'range of temperatures']],
        ['add starch and amylase separately and leave to reach temperature', ['starch', 'amylase', 'reach', 'same temperature']],
        ['add iodine to a spotting tile', ['iodine', 'spotting tile']],
        ['mix and start a timer, testing regularly', ['mix', 'timer', 'regular']],
        ['record the time when iodine no longer turns blue-black', ['no longer turns blue-black', 'no blue-black', 'starch has disappeared', 'stays orange-brown']],
        ['rate increases up to the optimum then falls above it because the enzyme denatures', ['increases', 'optimum', 'falls', 'denatures', 'denatured']],
        ['keep volumes and concentrations of starch and amylase constant', ['volume', 'concentration']],
        ['keep pH constant using the same buffer', ['ph', 'same buffer']]
      ], 4, 'Set up water baths at a range of temperatures. Place starch solution and amylase solution in separate tubes in each bath until they reach the same temperature. Put drops of iodine in a spotting tile. Mix the starch and amylase, start the timer, and test a drop with iodine every 10 to 20 seconds. Record the time when the iodine no longer turns blue-black. As temperature increases, the rate rises because there are more enzyme-substrate collisions, until the optimum; above the optimum the enzyme denatures and the rate falls. Keep the volume and concentration of starch and amylase the same, keep the pH the same using the same buffer, and keep the volume of iodine the same.', 'Include method, reference to iodine endpoint, optimum, denaturation and two control variables.', 'State what you change, measure and keep the same.'],
      recap: 'In the amylase temperature practical, only temperature changes; the time for iodine to stop turning blue-black measures activity, peaking at the optimum before denaturation.'
    },
    {
      id: 'enzyme-temperature-ph', sec: 'cells', sp: ['2.13'], diff: 'core',
      title: 'How temperature and pH affect enzymes',
      summary: 'Explain rate changes with temperature and pH, including optimum values, kinetic energy, collisions and denaturation.',
      teach: 'Temperature affects enzyme activity in two ways. From low temperature up to the optimum, raising the temperature gives enzymes and substrate molecules more kinetic energy. They move faster and collide more often and with more energy, so more enzyme-substrate complexes form and the rate increases. At the optimum temperature the rate is highest. Above the optimum, high temperature breaks the weak bonds holding the enzyme\'s folded protein shape. The active site changes shape, the substrate cannot fit, and the enzyme is denatured; the rate falls sharply and remains low. Each enzyme also has an optimum pH. Small pH changes alter the charges and bonds in the active site, reducing how well the substrate fits, so the rate falls. Extremes of pH denature the enzyme just like high temperature. Human body enzymes usually have an optimum near pH 7, but pepsin in the stomach works best at pH 2 because it digests protein in acid, and enzymes in the small intestine work best around pH 7 to 8. When interpreting graphs, state the optimum, describe the rise, describe the fall, and explain the fall using denaturation.',
      examples: [
        'A graph shows enzyme rate rising from 10 to 40 C and falling to zero by 70 C. Step 1 the optimum is 40 C where the graph peaks. Step 2 from 10 to 40 C the rate rises because particles have more kinetic energy and collide more often. Step 3 above 40 C the active site changes shape and the enzyme denatures, so the rate falls.',
        'Pepsin works best at pH 2, while amylase works best at pH 7. Step 1 each enzyme has its own optimum pH because its active site shape depends on the charges at that pH. Step 2 at the wrong pH, the active site shape changes and substrate binding is reduced. Step 3 extreme pH denatures the enzyme, so pH 2 would denature amylase.',
        'A student says high temperature kills the enzyme. Step 1 be precise: enzymes are molecules, not living cells. Step 2 high temperature denatures the enzyme by changing the shape of the active site. Step 3 the correct term is denaturation, and it is permanent.'
      ],
      terms: [
        ['optimum temperature', 'The temperature at which an enzyme works fastest before higher temperatures cause denaturation.', 'optimum'],
        ['optimum pH', 'The pH at which an enzyme has the best shape for its active site and works fastest.', ''],
        ['denaturation', 'A permanent change in the shape of an enzyme\'s active site so that the substrate no longer fits.', 'denatured'],
        ['kinetic energy', 'Energy of movement; higher temperature gives molecules more kinetic energy and more collisions.', 'collisions']
      ],
      facts: [
        ['What happens to an enzyme above its optimum temperature?', 'it denatures;denaturation;active site changes shape', 'High temperature breaks bonds holding the enzyme\'s shape, so the active site changes shape and the enzyme denatures.', 'The shape of the active site is lost.'],
        ['Why does the rate increase between low temperature and the optimum?', 'more kinetic energy and more collisions;more collisions;more enzyme-substrate complexes;more kinetic energy', 'Molecules gain kinetic energy, move faster, collide more often and form more enzyme-substrate complexes.', 'Think about particle movement and collisions.'],
        ['What is the approximate optimum temperature for most human enzymes?', '37 C;37 degrees C;37;around 37 C', 'Most human enzymes have an optimum close to body temperature, about 37 C.', 'It is normal body temperature.'],
        ['At which pH does pepsin work best?', 'pH 2;pH2;2', 'Pepsin is a stomach protease that works best in acid at about pH 2.', 'The stomach contains hydrochloric acid.']
      ],
      calcs: [
        ['An enzyme has a rate of 40 arbitrary units at 30 C and 10 arbitrary units at 45 C. Calculate the percentage decrease in rate.', 75, '%', 0.1, '75', 'Decrease = 40 - 10 = 30. Percentage decrease = 30 / 40 x 100 = 75%.', 'Find the decrease, divide by the original rate, multiply by 100.'],
        ['A protease has a maximum activity of 50 units at its optimum pH. At pH 7 its activity is 5 units. What percentage of the maximum activity is this?', 10, '%', 0.1, '10', 'Percentage = 5 / 50 x 100 = 10%.', 'Divide the activity at pH 7 by the maximum activity.']
      ],
      choice: ['Which statement best explains why enzyme activity decreases above the optimum temperature?', ['The active site changes shape so the substrate no longer fits', 'The enzyme is used up in the reaction', 'The substrate gains too little kinetic energy', 'The enzyme changes into a carbohydrate'], 0, 'Above the optimum, bonds break, the protein loses its shape, the active site changes shape and the substrate cannot bind; the enzyme is denatured.', 'Look for the answer about shape change and denaturation.'],
      written: ['Explain how temperature affects the rate of an enzyme-controlled reaction. (4 marks)', [
        ['as temperature increases to the optimum, molecules gain kinetic energy', ['kinetic energy', 'move faster']],
        ['more collisions between enzyme and substrate form more enzyme-substrate complexes', ['collisions', 'enzyme-substrate complex', 'more collisions']],
        ['rate is highest at the optimum temperature', ['optimum', 'highest']],
        ['above the optimum, bonds break and the active site changes shape', ['bonds break', 'active site changes shape', 'changes shape']],
        ['the substrate can no longer fit so the enzyme is denatured and the rate falls', ['cannot fit', 'no longer fit', 'denatured', 'denaturation', 'rate falls']]
      ], 4, 'As temperature rises towards the optimum, enzyme and substrate molecules gain kinetic energy, move faster and collide more often, forming more enzyme-substrate complexes, so the rate increases. The rate is highest at the optimum temperature. Above the optimum, bonds holding the enzyme\'s shape break, the active site changes shape, the substrate can no longer fit and the enzyme is denatured, so the rate falls sharply.', 'Describe the rise (kinetic energy, collisions) and the fall (denaturation).', 'Use kinetic energy, collisions, active site shape and denatured.'],
      recap: 'Rate rises to the optimum because of more kinetic energy and collisions; above the optimum or at extreme pH the active site changes shape and the enzyme denatures.'
    },
    {
      id: 'enzyme-ph-practical', sec: 'cells', sp: ['2.14B'], diff: 'stretch', practical: true,
      title: 'Core practical: effect of pH on enzyme activity (Triple Award only)',
      summary: 'Learn the method, variables, results and exam questions for the core practical investigating pH and amylase activity.',
      teach: 'This core practical investigates how pH affects the activity of an enzyme. Amylase breaks down starch, and different buffer solutions keep the pH constant. Method: label test tubes for several pH values, for example pH 3, 5, 7 and 9. Add a fixed volume of starch suspension to one tube and a fixed volume of amylase mixed with the chosen buffer solution to another. Place both tubes in a water bath at 37 C for 5 minutes to reach the same temperature. Put drops of iodine solution into wells on a spotting tile. Mix the starch and buffered amylase, start the timer, and every 10 or 20 seconds test a drop with iodine. Record the time when the iodine no longer turns blue-black, meaning starch has been digested. The independent variable is pH. The dependent variable is the time for starch to disappear, or the rate calculated as 1000 / time in seconds (arbitrary units). Control variables include temperature (37 C), volumes and concentrations of starch and amylase, buffer volume and the volume of iodine. Repeat each pH and calculate a mean; plot rate against pH. Results: the enzyme has an optimum pH (around pH 7 for salivary amylase), where the time is shortest and rate highest. Moving away from the optimum changes the active site shape and reduces substrate binding, so the rate falls; at extreme pH the enzyme denatures and the rate reaches zero. Safety: wear eye protection, handle hot water carefully and keep iodine away from skin and clothing.',
      examples: [
        'At pH 7 starch disappears in 20 s; at pH 3 it takes 180 s; at pH 11 it does not disappear within 10 minutes. Step 1 rate is fastest at pH 7, so this is near the optimum. Step 2 pH 3 is away from the optimum, so fewer enzyme-substrate complexes form. Step 3 at pH 11 the amylase is denatured, so no starch is digested.',
        'A student forgets to use a buffer. Step 1 the pH may change during the reaction as products form. Step 2 pH would not be controlled, so the test is not fair. Step 3 use a buffer solution to keep pH constant at the chosen value.',
        'A student wants to find the optimum pH more precisely. Step 1 use smaller pH intervals around pH 7, such as 6, 6.5, 7, 7.5 and 8. Step 2 use the same method and repeat each. Step 3 plot rate against pH and identify the peak.'
      ],
      terms: [
        ['buffer solution', 'A solution that keeps the pH at a steady value even when small amounts of acid or alkali are added.', 'buffer'],
        ['optimum pH', 'The pH at which an enzyme\'s active site works best and the reaction rate is highest.', ''],
        ['independent variable', 'The variable that is deliberately changed in the experiment, here the pH.', 'independent'],
        ['control variable', 'A variable kept constant so the test is fair, such as temperature or enzyme concentration.', 'controlled variable']
      ],
      facts: [
        ['In the amylase pH practical, what is the independent variable?', 'pH', 'The pH is changed using buffer solutions, so it is the independent variable.', 'What are you deliberately changing?'],
        ['Why are buffer solutions used in this practical?', 'to keep the pH constant;maintain pH;keep pH at a set value', 'A buffer keeps the pH steady so the effect of that pH can be measured fairly.', 'Think about what might change during the reaction.'],
        ['How is enzyme activity measured in this practical?', 'time for starch to disappear;time taken for iodine to stop turning blue-black;rate = 1000 / time;time taken for starch to be digested', 'Activity is measured by the time for starch to disappear, or the rate calculated from it.', 'Use the iodine endpoint and a timer.'],
        ['What happens to the enzyme at extreme pH?', 'it denatures;denaturation;active site changes shape', 'Extreme pH changes the shape of the active site and denatures the enzyme.', 'The enzyme loses its working shape.']
      ],
      calcs: [
        ['At pH 7 starch disappears after 40 seconds. Calculate the rate in arbitrary units using rate = 1000 / time in seconds.', 25, 'arbitrary units', 0.1, '25', 'Rate = 1000 / 40 = 25 arbitrary units.', 'Substitute the time into 1000 / time.'],
        ['A student records starch disappearance times of 20 s, 25 s and 30 s at pH 7. Calculate the mean time.', 25, 'seconds', 0.1, '25', 'Mean = (20 + 25 + 30) / 3 = 75 / 3 = 25 seconds.', 'Add the three times and divide by the number of readings.']
      ],
      choice: ['Which result would show that pH 3 is far from the optimum for amylase?', ['Starch takes much longer to disappear than at pH 7', 'Starch disappears faster than at pH 7', 'The iodine turns blue-black immediately at pH 7', 'The temperature rises above 37 C'], 0, 'Away from the optimum pH, the active site shape is less suitable, fewer enzyme-substrate complexes form and the reaction is slower, so starch takes longer to disappear.', 'Compare the time with the fastest (optimum) pH.'],
      written: ['Describe how you would investigate the effect of pH on the activity of amylase, including how you would make the results reliable. (5 marks)', [
        ['use buffer solutions of different pH values', ['buffer', 'different ph', 'range of ph']],
        ['keep the temperature constant in a water bath at 37 C', ['water bath', '37', 'constant temperature']],
        ['keep volumes and concentrations of starch and amylase the same', ['volume', 'concentration', 'same']],
        ['mix starch and buffered amylase and start the timer', ['mix', 'timer']],
        ['test samples with iodine on a spotting tile', ['iodine', 'spotting tile']],
        ['record the time when iodine no longer turns blue-black', ['no longer turns blue-black', 'no blue-black', 'starch has disappeared']],
        ['repeat each pH and calculate a mean', ['repeat', 'mean']],
        ['rate is highest at the optimum pH and falls away from it because the enzyme denatures at extremes', ['optimum', 'falls', 'denatures', 'denatured']]
      ], 4, 'Use a range of buffer solutions to give different pH values, and keep the temperature constant in a water bath at 37 C. Use the same volumes and concentrations of starch and amylase. Mix the starch with the buffered amylase, start the timer, and test drops with iodine solution on a spotting tile every 10 to 20 seconds. Record the time when the iodine no longer turns blue-black, showing starch has disappeared. Repeat each pH at least three times and calculate a mean for each pH. The rate is highest at the optimum pH and falls away from it; at extreme pH the enzyme denatures and the rate reaches zero.', 'Mention buffer, constant temperature, iodine endpoint, repeats and the pattern of results.', 'Explain how you change pH, measure the result and keep other variables the same.'],
      recap: 'The pH practical uses buffer solutions and iodine to time starch digestion; activity peaks at the optimum pH and falls at extremes because the enzyme denatures.'
    },
    {
      id: 'diffusion-osmosis', sec: 'cells', sp: ['2.15'], diff: 'core',
      title: 'Diffusion and osmosis',
      summary: 'Define diffusion and osmosis and use particle ideas to explain how substances move into and out of cells.',
      teach: 'Diffusion is the net movement of particles from an area of higher concentration to an area of lower concentration. It happens because particles move randomly. Diffusion is a passive process: no energy from respiration is needed. Oxygen diffuses from the air in the lungs into the blood, and from blood into body cells; carbon dioxide diffuses out of cells into the blood and out of the lungs. Osmosis is the net movement of water molecules through a partially permeable membrane from a dilute solution (higher water concentration or higher water potential) to a concentrated solution (lower water concentration or lower water potential). Osmosis is also passive. A partially permeable membrane has small pores that let water molecules through but not large solute molecules such as sucrose. In plant cells, water entering by osmosis makes the vacuole swell and the cell becomes turgid and firm. If a plant loses water by osmosis, the cell becomes flaccid, and if it loses too much the cell membrane pulls away from the cell wall and the cell is plasmolysed. Animal cells can burst if too much water enters or shrink if too much leaves. Exam questions often ask you to explain net movement using concentration and membrane permeability.',
      examples: [
        'A drop of purple dye is placed in water. Step 1 the dye is at a high concentration at first. Step 2 dye particles move randomly from high to low concentration. Step 3 eventually the dye is evenly spread; net diffusion stops even though particles keep moving.',
        'A potato strip is placed in pure water. Step 1 pure water has a higher water concentration than the potato cells. Step 2 water moves into the cells through partially permeable membranes by osmosis. Step 3 the cells become turgid and the potato strip gets firmer and heavier.',
        'A plant cell is placed in concentrated salt solution. Step 1 the salt solution has a lower water concentration than the cell sap. Step 2 water leaves the cell by osmosis. Step 3 the vacuole shrinks, the cell becomes flaccid, and if the membrane pulls away from the cell wall the cell is plasmolysed.'
      ],
      terms: [
        ['diffusion', 'The net movement of particles from an area of higher concentration to an area of lower concentration.', ''],
        ['osmosis', 'The net movement of water molecules through a partially permeable membrane from a dilute solution to a concentrated solution.', ''],
        ['partially permeable membrane', 'A membrane with pores that allow some molecules, such as water, to pass through but not others.', 'partially permeable'],
        ['concentration gradient', 'The difference in concentration between two areas; the bigger the difference, the faster the net movement.', 'concentration difference']
      ],
      facts: [
        ['In which direction do particles move in diffusion?', 'from high concentration to low concentration;higher to lower concentration;down the concentration gradient', 'Diffusion is the net movement of particles from higher to lower concentration.', 'Think down the concentration gradient.'],
        ['Does diffusion require energy from respiration?', 'no;no it is passive;passive', 'Diffusion and osmosis are passive processes; they do not need energy from respiration.', 'It is driven by random particle movement.'],
        ['What is a partially permeable membrane?', 'a membrane that lets some molecules through but not others;lets water through but not large solute molecules;selectively permeable', 'It has small pores that allow small molecules such as water through but not large solute molecules.', 'Think of a sieve with pores.'],
        ['What happens to a plant cell when water enters it by osmosis?', 'it becomes turgid;turgid;it becomes firm', 'Water entering the vacuole pushes on the cell wall and makes the cell turgid and firm.', 'The cell fills with water and becomes firm.']
      ],
      calcs: [
        ['A potato strip has a mass of 10 g before being placed in pure water and 14 g afterwards. Calculate the percentage increase in mass.', 40, '%', 0.1, '40', 'Increase = 14 - 10 = 4 g. Percentage increase = 4 / 10 x 100 = 40%.', 'Find the mass increase, divide by the original mass and multiply by 100.'],
        ['A substance diffuses 6 cm in 30 minutes. Calculate the average diffusion distance per minute.', 0.2, 'cm/min', 0.005, '0.2', 'Distance per minute = 6 / 30 = 0.2 cm/min.', 'Divide the distance by the time in minutes.']
      ],
      choice: ['A plant cell is placed in a concentrated sugar solution. What is the correct description of water movement?', ['Water leaves the cell by osmosis because the cell sap has a higher water concentration', 'Water enters the cell by osmosis because the sugar solution is dilute', 'Sugar enters the cell by active transport', 'Water leaves the cell by diffusion against the concentration gradient'], 0, 'The cell sap has a higher water concentration than the concentrated sugar solution, so water leaves through the partially permeable membrane by osmosis.', 'Compare water concentration inside and outside the cell.'],
      written: ['Explain what is meant by osmosis and describe what happens to a plant cell placed in a concentrated sugar solution. (4 marks)', [
        ['osmosis is the net movement of water molecules', ['water molecules', 'water']],
        ['through a partially permeable membrane', ['partially permeable membrane', 'partially permeable']],
        ['from a dilute solution to a concentrated solution', ['dilute', 'concentrated', 'high water concentration', 'low water concentration']],
        ['water leaves the cell because the sugar solution is more concentrated than the cell sap', ['water leaves', 'leaves the cell']],
        ['the vacuole shrinks and the cell becomes flaccid', ['vacuole', 'flaccid', 'shrinks']],
        ['the cell membrane pulls away from the cell wall and the cell is plasmolysed', ['cell membrane pulls away', 'plasmolysed', 'plasmolysis']]
      ], 4, 'Osmosis is the net movement of water molecules through a partially permeable membrane from a dilute solution to a concentrated solution. In a concentrated sugar solution, the solution outside the cell has a lower water concentration than the cell sap. Water therefore leaves the cell by osmosis. The vacuole shrinks, the cell becomes flaccid, and if the cell membrane pulls away from the cell wall the cell is plasmolysed.', 'Define osmosis fully (water, membrane, direction) and then apply it to the plant cell.', 'Say which way water moves and what happens to the vacuole and membrane.'],
      recap: 'Diffusion moves particles from high to low concentration passively; osmosis moves water through a partially permeable membrane from dilute to concentrated solution.'
    },
    {
      id: 'active-transport', sec: 'cells', sp: ['2.15'], diff: 'core',
      title: 'Active transport',
      summary: 'Explain active transport as movement against a concentration gradient using carrier proteins and energy from respiration.',
      teach: 'Active transport is the movement of particles across a cell membrane from a region of lower concentration to a region of higher concentration, against the concentration gradient. Because particles move against the gradient, active transport requires energy, which is released by respiration as ATP. The process also needs specific carrier proteins in the cell membrane. A particle binds to its carrier protein, ATP provides energy to change the protein\'s shape, and the particle is moved across the membrane to the other side. Active transport allows cells to take in substances even when they are more concentrated inside the cell than outside. Root hair cells use active transport to absorb mineral ions such as nitrate and magnesium ions from soil water, where the ions are in very low concentration. Cells lining the small intestine use active transport to absorb glucose from the gut into the blood when the glucose concentration in the gut is low. Active transport is selective because only particles that fit the carrier proteins can be moved. If respiration stops, for example when oxygen is lacking or the cell is poisoned, active transport stops because there is no ATP.',
      examples: [
        'A root hair cell absorbs nitrate ions from soil. Step 1 nitrate concentration is higher inside the root hair cell than in the soil water. Step 2 nitrate ions move into the cell against the concentration gradient using carrier proteins. Step 3 this needs energy from aerobic respiration, so active transport takes place.',
        'A poison stops ATP production in a cell. Step 1 active transport needs ATP to change the shape of carrier proteins. Step 2 without ATP, active transport stops. Step 3 diffusion and osmosis continue because they are passive and do not need ATP.',
        'Glucose is absorbed from the small intestine into the blood. Step 1 after a small amount is absorbed, glucose concentration in the gut may be lower than in the blood. Step 2 active transport uses carrier proteins and ATP to absorb the remaining glucose. Step 3 this ensures all useful glucose is absorbed.'
      ],
      terms: [
        ['active transport', 'The movement of particles across a membrane against a concentration gradient, using carrier proteins and energy from respiration.', ''],
        ['carrier protein', 'A membrane protein that binds a specific particle and changes shape to move it across the membrane during active transport.', 'carrier proteins'],
        ['concentration gradient', 'The difference in concentration between two regions; active transport moves particles against this gradient.', 'against the concentration gradient'],
        ['ATP', 'The energy-carrying molecule produced by respiration that supplies energy for processes such as active transport.', 'adenosine triphosphate']
      ],
      facts: [
        ['In which direction does active transport move particles?', 'from low to high concentration;against the concentration gradient;low to high', 'Active transport moves particles from lower to higher concentration, against the gradient.', 'It moves against the normal direction of diffusion.'],
        ['Where does the energy for active transport come from?', 'respiration;ATP;energy from respiration', 'Respiration releases energy as ATP, which powers active transport.', 'Think of the energy-releasing process in cells.'],
        ['Which membrane proteins carry out active transport?', 'carrier proteins;carrier protein', 'Carrier proteins in the membrane bind specific particles and move them across using energy.', 'They change shape when ATP is used.'],
        ['Give one example of active transport in a plant.', 'root hair cells absorbing mineral ions;nitrate uptake by root hairs;mineral ions into root hair cells;nitrate', 'Root hair cells use active transport to absorb mineral ions such as nitrate from soil water.', 'Think about how roots take in nitrates.']
      ],
      calcs: [
        ['An active transport pump moves 30 ions per second. How many ions does it move in 5 minutes?', 9000, 'ions', 0.1, '9000', 'Time = 5 minutes = 300 seconds. Number of ions = 30 x 300 = 9000 ions.', 'Convert minutes to seconds, then multiply by the rate.'],
        ['A cell uses 120 ATP molecules per minute for active transport. How many ATP molecules does it use in 10 minutes?', 1200, 'ATP', 0.1, '1200', 'Number = 120 x 10 = 1200 ATP molecules.', 'Multiply the rate per minute by the number of minutes.']
      ],
      choice: ['Why does active transport stop when a cell runs out of oxygen?', ['Respiration stops, so there is no ATP for the carrier proteins', 'Diffusion stops because particles stop moving', 'The membrane becomes fully permeable', 'Carrier proteins are used up in the reaction'], 0, 'Without oxygen, aerobic respiration stops, so no ATP is produced. Active transport needs ATP, so it stops.', 'Link oxygen, respiration, ATP and carrier proteins.'],
      written: ['Describe active transport and explain why a root hair cell needs energy from respiration to absorb nitrate ions. (4 marks)', [
        ['active transport moves particles against the concentration gradient', ['against the concentration gradient', 'against a concentration gradient', 'low to high concentration']],
        ['from low concentration to high concentration', ['low concentration', 'higher concentration', 'low to high']],
        ['it uses carrier proteins in the cell membrane', ['carrier proteins', 'carrier protein']],
        ['the nitrate concentration is higher inside the root hair cell than in the soil', ['higher inside', 'more concentrated inside', 'low concentration in the soil']],
        ['energy from respiration (ATP) is needed to change the carrier protein shape', ['energy', 'atp', 'respiration', 'shape']]
      ], 4, 'Active transport is the movement of particles from a region of lower concentration to a region of higher concentration, against the concentration gradient. It uses carrier proteins in the cell membrane and energy from respiration as ATP. In a root hair cell, nitrate ions are more concentrated inside the cell than in the soil water, so they must be moved against the concentration gradient. Energy from respiration is needed to change the shape of the carrier proteins and move the nitrate ions into the cell.', 'State the direction, the carrier proteins and the need for ATP; then apply it to nitrate in roots.', 'Active transport goes low to high concentration and needs ATP.'],
      recap: 'Active transport moves particles from low to high concentration against the gradient using carrier proteins and energy from respiration.'
    },
    {
      id: 'exchange-surfaces-sav', sec: 'cells', sp: ['2.16'], diff: 'stretch', rich: true,
      title: 'Exchange surfaces and surface area to volume ratio',
      summary: 'Use surface area to volume ratio to explain why small organisms exchange substances by diffusion while large organisms need specialised surfaces and transport systems.',
      teach: 'For diffusion to keep a cell alive, substances such as oxygen and glucose must reach the inside quickly enough and waste such as carbon dioxide must leave quickly enough. Diffusion is faster when there is a large surface area, a short diffusion distance and a steep concentration gradient. The surface area to volume ratio (SA:V) is a key idea. As a cube gets bigger, its surface area increases with the square of its side length (6 x side x side), but its volume increases with the cube of its side length (side x side x side). Therefore a large cube has much more volume for each unit of surface area, so its SA:V is smaller. A 1 cm cube has a surface area of 6 cm2 and a volume of 1 cm3, giving SA:V = 6 cm2 per cm3. A 2 cm cube has a surface area of 24 cm2 and a volume of 8 cm3, giving SA:V = 3. A 3 cm cube has a surface area of 54 cm2 and a volume of 27 cm3, giving SA:V = 2. Small organisms such as Amoeba have a very large SA:V, so oxygen can diffuse across the body surface fast enough to supply all their cells. Large organisms such as humans have a small SA:V, and diffusion across the skin would be far too slow to supply their cells. They therefore have specialised exchange surfaces such as alveoli in the lungs, villi in the small intestine and root hair cells in plants. These surfaces are adapted by having a large surface area, a thin membrane (short diffusion distance), a good blood supply to carry substances away and keep a steep concentration gradient, and in lungs ventilation to refresh the air. Exam calculations often ask for surface area, volume and SA:V, and for an explanation of why an organism with a small SA:V needs a transport system (blood or xylem and phloem).',
      examples: [
        'A cube has sides of 2 cm. Step 1 surface area = 6 x 2 x 2 = 24 cm2. Step 2 volume = 2 x 2 x 2 = 8 cm3. Step 3 SA:V = 24 / 8 = 3 cm2 per cm3.',
        'Compare a 1 cm cube and a 3 cm cube. Step 1 1 cm cube: SA = 6 cm2, volume = 1 cm3, SA:V = 6. Step 2 3 cm cube: SA = 54 cm2, volume = 27 cm3, SA:V = 2. Step 3 the smaller cube has 3 times the SA:V of the larger cube, so diffusion can supply its volume much more quickly.',
        'Why are alveoli adapted for gas exchange? Step 1 millions of alveoli give a very large total surface area. Step 2 each alveolar wall is one cell thick, giving a short diffusion distance. Step 3 a rich blood supply carries oxygen away and maintains a steep concentration gradient, so oxygen diffuses rapidly into the blood.',
        'An amoeba is a single-celled organism. Step 1 it has a large surface area compared with its volume. Step 2 oxygen diffuses across its cell membrane fast enough to supply the whole cell. Step 3 a human has a small SA:V, so the human needs lungs, blood and a circulatory system to exchange and transport gases.'
      ],
      terms: [
        ['surface area to volume ratio', 'The surface area of an object divided by its volume; small objects have a larger ratio, which makes diffusion more efficient.', 'SA:V;SA:V ratio;surface area:volume ratio'],
        ['exchange surface', 'A specialised surface, such as an alveolus or villus, adapted for efficient diffusion of substances into or out of an organism.', 'exchange surfaces'],
        ['diffusion distance', 'The distance particles must travel by diffusion; a shorter distance makes diffusion faster.', 'diffusion pathway'],
        ['ventilation', 'The movement of air into and out of the lungs, which maintains a steep concentration gradient for gas exchange.', 'breathing']
      ],
      facts: [
        ['As a cube increases in size, what happens to its surface area to volume ratio?', 'it decreases;decreases;gets smaller', 'Surface area increases with length squared but volume increases with length cubed, so SA:V decreases as size increases.', 'Think about the cube of side length.'],
        ['Which has a larger surface area to volume ratio: an Amoeba or a human?', 'Amoeba;an Amoeba', 'A small single-celled Amoeba has a much larger SA:V than a large multicellular human.', 'Smaller objects have larger SA:V.'],
        ['Name one way an exchange surface increases the rate of diffusion.', 'large surface area;thin membrane;short diffusion distance;good blood supply;steep concentration gradient;ventilation', 'A large surface area, short diffusion distance, steep concentration gradient and good blood supply all increase diffusion rate.', 'Think of the features of alveoli.'],
        ['Why do large multicellular organisms need a transport system?', 'their small surface area to volume ratio means diffusion would be too slow;diffusion too slow;small SA:V;large diffusion distance', 'A large organism has a small SA:V, so diffusion across the body surface cannot supply its cells fast enough; a transport system carries substances quickly.', 'Link small SA:V to slow diffusion.']
      ],
      calcs: [
        ['A cube has sides of 4 cm. Calculate its surface area in cm2.', 96, 'cm2', 0.01, '96', 'Surface area = 6 x 4 x 4 = 96 cm2.', 'A cube has 6 square faces, each side x side.'],
        ['A cube has surface area 54 cm2 and volume 27 cm3. What is its surface area to volume ratio?', 2, 'cm2/cm3', 0.01, '2', 'SA:V = 54 / 27 = 2 cm2 per cm3.', 'Divide the surface area by the volume.']
      ],
      choice: ['Which change would increase the rate of diffusion of oxygen into a cell?', ['A shorter diffusion distance through a thinner membrane', 'A smaller surface area of the cell membrane', 'A smaller concentration difference across the membrane', 'A lower temperature'], 0, 'A shorter diffusion distance increases the rate of diffusion; a larger surface area, steeper concentration gradient and higher temperature also increase the rate.', 'Choose the factor that makes diffusion faster.'],
      written: ['Explain why a large multicellular organism needs a specialised gas exchange surface and a transport system, using the idea of surface area to volume ratio. (5 marks)', [
        ['surface area to volume ratio is surface area divided by volume', ['surface area', 'volume']],
        ['as an organism gets larger its surface area to volume ratio decreases', ['decreases', 'gets smaller', 'small surface area to volume ratio', 'small SA:V']],
        ['diffusion across the body surface would be too slow to supply all cells', ['diffusion', 'too slow', 'cannot supply']],
        ['the organism has a large volume of cells needing oxygen and producing carbon dioxide', ['large volume', 'many cells', 'oxygen', 'carbon dioxide']],
        ['specialised exchange surfaces have a large surface area and thin walls for a short diffusion distance', ['large surface area', 'thin', 'short diffusion distance']],
        ['a transport system carries oxygen and glucose quickly to cells and removes waste', ['transport system', 'blood', 'carry oxygen', 'removes waste']]
      ], 4, 'Surface area to volume ratio is surface area divided by volume. As an organism gets larger, its volume increases faster than its surface area, so its surface area to volume ratio decreases. A large organism has a large volume of cells that need oxygen and glucose and produce carbon dioxide, but diffusion across its body surface would be far too slow to supply and remove these substances. It therefore has specialised exchange surfaces, such as alveoli, with a large surface area and thin walls for a short diffusion distance. It also has a transport system, such as the blood, to carry oxygen and nutrients rapidly to cells and remove waste products.', 'Start with SA:V, explain the size effect, then link to exchange surfaces and transport.', 'Mention large surface area, thin walls, diffusion distance and transport.'],
      recap: 'Small organisms have a large SA:V and can rely on diffusion; large organisms have a small SA:V, so they need specialised exchange surfaces and a transport system.'
    },
    {
      id: 'osmosis-practical', sec: 'cells', sp: ['2.17'], diff: 'core', practical: true,
      title: 'Core practical: osmosis in potato tissue',
      summary: 'Learn the method, variables, results and graph for the core practical investigating osmosis using potato strips in sucrose solutions.',
      teach: 'This core practical investigates osmosis in potato tissue using sucrose solutions of different concentrations. Method: use a cork borer to cut several potato cylinders of equal diameter, trim them to equal length and remove any skin. Blot them gently and record the initial mass and length of each strip. Prepare a range of sucrose solutions, for example 0.0, 0.2, 0.4, 0.6, 0.8 and 1.0 mol per dm3, and label test tubes. Place one potato strip into each solution and leave for a set time, such as 20 to 30 minutes. Remove each strip, blot away excess liquid, and measure the final mass and length. Calculate the percentage change in mass: (final mass - initial mass) / initial mass x 100. The independent variable is the concentration of sucrose solution. The dependent variable is the percentage change in mass or length. Control variables include the size of the potato strips, the volume of sucrose solution, the temperature, and the time left in the solution. Repeat each concentration and calculate a mean; plot a graph of percentage change in mass against sucrose concentration. Results: in pure water, water enters the potato cells by osmosis, so mass increases and cells become turgid. In concentrated sucrose solution, water leaves the cells by osmosis, so mass decreases and cells become flaccid. At the concentration where the line crosses zero change, the solution is isotonic to the potato cells: water enters and leaves at equal rates. Safety: take care with the cork borer and blade, and wear eye protection.',
      examples: [
        'A potato strip has an initial mass of 5.0 g and a final mass of 4.5 g. Step 1 change in mass = 4.5 - 5.0 = -0.5 g. Step 2 percentage change = (-0.5 / 5.0) x 100 = -10%. Step 3 the mass decreased, so water left the cells by osmosis and the solution was more concentrated than the cell sap.',
        'A graph of percentage change in mass against sucrose concentration crosses the x-axis at 0.35 mol per dm3. Step 1 at this concentration the percentage change is zero. Step 2 water enters and leaves the cells at equal rates. Step 3 0.35 mol per dm3 is isotonic to the potato tissue.',
        'A student uses potato strips of different diameters. Step 1 a wider strip has a different surface area and volume, so osmosis may change its mass by a different percentage. Step 2 strip size is a control variable that was not kept constant. Step 3 cut all strips with the same cork borer and trim them to the same length.'
      ],
      terms: [
        ['isotonic solution', 'A solution in which the water concentration outside a cell equals the water concentration inside, so there is no net movement of water.', 'isotonic'],
        ['water potential', 'A measure of the tendency of water to move by osmosis; pure water has the highest water potential.', ''],
        ['independent variable', 'The variable changed in the experiment, here the concentration of sucrose solution.', 'independent'],
        ['control variable', 'A variable kept constant to make the test fair, such as temperature or strip size.', 'controlled variable']
      ],
      facts: [
        ['What happens to the mass of a potato strip in pure water?', 'it increases;mass increases;it gets heavier', 'Water enters the potato cells by osmosis in pure water, so the mass increases.', 'Water moves from dilute to concentrated solution.'],
        ['How do you calculate percentage change in mass?', 'change in mass divided by initial mass multiplied by 100;(final - initial) / initial x 100;final minus initial divided by initial times 100', 'Percentage change = (final mass - initial mass) / initial mass x 100.', 'Divide the change by the starting mass.'],
        ['What does it mean if a sucrose solution is isotonic to potato tissue?', 'no net change in mass;water enters and leaves at equal rates;no net movement of water;percentage change is zero', 'At the isotonic concentration, water enters and leaves the cells at equal rates, so there is no net change in mass.', 'The graph crosses zero change.'],
        ['Name one control variable in the potato osmosis practical.', 'temperature;same volume of solution;same strip size;same time', 'Temperature, volume of solution, strip size and soaking time must be kept the same to make the test fair.', 'What should stay the same for every strip?']
      ],
      calcs: [
        ['A potato strip has an initial mass of 5.0 g and a final mass of 4.5 g. Calculate the percentage change in mass.', -10, '%', 0.1, '-10', 'Change = 4.5 - 5.0 = -0.5 g. Percentage change = (-0.5 / 5.0) x 100 = -10%.', 'Find the change, divide by the initial mass, then multiply by 100. Include the minus sign.'],
        ['Four potato strips have percentage changes in mass of +4%, -8%, -14% and 0%. Calculate the mean percentage change.', -4.5, '%', 0.05, '-4.5', 'Mean = (4 - 8 - 14 + 0) / 4 = -18 / 4 = -4.5%.', 'Add all four values, then divide by 4.']
      ],
      choice: ['A potato strip gains mass after being left in a sucrose solution. What explains this result?', ['The solution has a higher water concentration than the potato cells, so water enters by osmosis', 'The solution has a lower water concentration than the potato cells, so water leaves by osmosis', 'Sucrose enters the potato cells by active transport', 'Water leaves the potato cells by diffusion from low to high concentration'], 0, 'If the potato gains mass, water has entered the cells by osmosis, meaning the solution has a higher water concentration than the potato cell sap.', 'Gaining mass means water has entered the potato.'],
      written: ['Describe how you would investigate the effect of sucrose concentration on the mass of potato strips. Include how you would make the results reliable. (5 marks)', [
        ['cut potato strips of equal size using a cork borer', ['cork borer', 'equal size', 'same size', 'same length']],
        ['blot and measure the initial mass of each strip', ['initial mass', 'blot', 'measure']],
        ['place each strip in a different sucrose concentration for the same time', ['different sucrose', 'range of sucrose', 'same time', 'concentration']],
        ['remove, blot and measure the final mass', ['final mass', 'remove', 'blot']],
        ['calculate percentage change in mass', ['percentage change', 'change in mass']],
        ['keep temperature, solution volume and strip size constant', ['temperature', 'volume', 'constant', 'same']],
        ['repeat each concentration and calculate a mean', ['repeat', 'mean']]
      ], 4, 'Cut potato strips of equal size using a cork borer and trim them to the same length. Blot each strip and measure its initial mass. Place each strip in a different sucrose solution for the same length of time, using the same volume of solution and keeping the temperature constant. Remove each strip, blot off excess liquid and measure its final mass. Calculate the percentage change in mass using (final mass - initial mass) / initial mass x 100. Repeat each concentration at least three times and calculate a mean. Plot a graph of mean percentage change in mass against sucrose concentration; the concentration where the line crosses zero is isotonic to the potato tissue.', 'Include equal strips, initial/final mass, percentage change, controls and repeats.', 'Say how you control size, volume, time and temperature, and how you calculate percentage change.'],
      recap: 'Potato strips gain mass in dilute sucrose and lose mass in concentrated sucrose; the isotonic concentration gives zero change and lies where the graph crosses the axis.'
    }
  ];
});
