/* Edexcel IGCSE Biology 4BI1 course, data file 5b: Human transport and circulation (2.59-2.69). */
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
      id: 'blood-composition', sec: 'transport', sp: ['2.59', '2.60'], diff: 'core',
      title: 'Blood composition and plasma',
      summary: 'Describe the components of blood and explain how plasma transports dissolved substances, cells and heat around the body.',
      teach: 'Blood is a tissue made of cells and cell fragments suspended in a liquid called plasma. Plasma makes up about 55% of blood volume. It is mostly water carrying dissolved substances: glucose, amino acids, fatty acids, glycerol, vitamins and mineral ions from the gut; carbon dioxide from respiring cells to the lungs; urea from the liver to the kidneys; hormones from endocrine glands to target organs; and plasma proteins such as fibrinogen and antibodies. Plasma also distributes heat from respiring organs to cooler parts of the body. The cell components are red blood cells (erythrocytes), white blood cells (phagocytes and lymphocytes) and platelets (cell fragments). Red blood cells carry oxygen using haemoglobin. White blood cells defend against pathogens. Platelets help blood to clot at wounds. Blood plasma is a transport medium, not a cell, and red blood cells have no nucleus, leaving more space for haemoglobin.',
      examples: [
        'A sample of blood is spun in a centrifuge. Step 1 the dense red blood cells settle at the bottom, forming about 45% of the volume. Step 2 a thin buffy coat of white blood cells and platelets lies above them. Step 3 the pale yellow liquid plasma forms the top layer, about 55% of the blood.',
        'A runner s muscles release carbon dioxide and heat. Step 1 carbon dioxide dissolves in plasma as hydrogencarbonate ions and is carried to the lungs. Step 2 heat is distributed in plasma from warm muscles to cooler skin and limbs. Step 3 blood flow through skin capillaries increases, helping heat loss by radiation and evaporation.',
        'A patient has a low plasma protein level. Step 1 plasma proteins such as albumin help hold water in the blood by osmosis. Step 2 too little protein means less water is retained in plasma. Step 3 fluid leaks into tissues and causes swelling (oedema), showing plasma proteins have an osmotic role.'
      ],
      terms: [
        ['plasma', 'The liquid part of blood that carries dissolved substances, cells, proteins and heat.', 'blood plasma'],
        ['red blood cell', 'A biconcave, enucleated cell containing haemoglobin that transports oxygen.', 'red blood cells;erythrocyte;erythrocytes'],
        ['platelet', 'A small cell fragment in blood that helps clotting at wounds.', 'platelets'],
        ['white blood cell', 'A cell of the immune system, such as a phagocyte or lymphocyte, that defends against pathogens.', 'white blood cells;leucocyte;leukocyte']
      ],
      facts: [
        ['What percentage of blood volume is plasma?', 'about 55%;55%;55', 'Plasma makes up about 55% of blood volume; cells make up about 45%.', 'It is slightly more than half.'],
        ['Which blood component carries oxygen?', 'red blood cells;red blood cell;erythrocytes', 'Red blood cells contain haemoglobin, which combines with oxygen.', 'They are the most numerous cells in blood.'],
        ['Which blood component helps clotting?', 'platelets;platelet', 'Platelets are cell fragments that plug wounds and start clotting.', 'They are fragments, not whole cells.'],
        ['Name one waste product transported in plasma.', 'urea;carbon dioxide;CO2', 'Plasma carries urea from the liver to the kidneys and carbon dioxide from cells to the lungs.', 'Think of a waste from respiration or protein breakdown.']
      ],
      calcs: [
        ['A person has 5.0 dm3 of blood. If plasma is 55% of blood volume, calculate the volume of plasma in dm3.', 2.75, 'dm3', 0.05, '2.75', 'Plasma volume = 0.55 x 5.0 = 2.75 dm3.', 'Multiply total blood volume by 0.55.'],
        ['A blood sample has 5000 white blood cells per mm3. After an infection the count rises to 8500 per mm3. Calculate the percentage increase.', 70, '%', 0.5, '70', 'Increase = 8500 - 5000 = 3500. Percentage increase = 3500 / 5000 x 100 = 70%.', 'Divide the increase by the original count.']
      ],
      choice: ['Which substance is transported dissolved in blood plasma?', ['Urea', 'Starch', 'Glycogen', 'Cellulose'], 0, 'Plasma carries dissolved urea from the liver to the kidneys; starch, glycogen and cellulose are large insoluble storage molecules.', 'Which one is a small soluble waste product?'],
      written: ['Describe the composition of blood and explain the transport roles of plasma. (5 marks)', [
        ['plasma is the liquid part making up about 55% of blood', ['plasma', '55%', 'liquid']],
        ['contains red blood cells, white blood cells and platelets', ['red blood cells', 'white blood cells', 'platelets']],
        ['plasma carries glucose and amino acids from the gut', ['glucose', 'amino acids', 'gut']],
        ['plasma carries carbon dioxide to the lungs and urea to the kidneys', ['carbon dioxide', 'urea', 'kidneys', 'lungs']],
        ['plasma carries hormones to target organs', ['hormones', 'target organs']],
        ['plasma distributes heat around the body', ['heat', 'temperature']]
      ], 4, 'Blood consists of plasma, red blood cells, white blood cells and platelets. Plasma is the liquid part, making up about 55% of blood volume. It transports dissolved glucose and amino acids from the gut, carbon dioxide from cells to the lungs, urea from the liver to the kidneys, hormones to target organs, and plasma proteins and heat around the body.', 'List the four components and give at least three substances carried by plasma.', 'Plasma carries dissolved food, wastes, hormones, proteins and heat.'],
      recap: 'Blood consists of plasma, red blood cells, white blood cells and platelets, with plasma carrying dissolved nutrients, wastes, hormones, proteins and heat.'
    },
    {
      id: 'red-blood-cells', sec: 'transport', sp: ['2.61'], diff: 'core',
      title: 'Red blood cells and oxygen transport',
      summary: 'Explain how red blood cells are adapted to carry oxygen and how haemoglobin binds and releases oxygen in the lungs and tissues.',
      teach: 'Red blood cells are specialised for carrying oxygen. They are biconcave discs, which gives a large surface area to volume ratio for rapid diffusion of oxygen in and out. They have no nucleus and few organelles, leaving more space for haemoglobin. They are small and flexible, so they squeeze through narrow capillaries. Haemoglobin is an iron-containing protein that binds oxygen in the lungs to form oxyhaemoglobin. In respiring tissues where oxygen concentration is low, oxyhaemoglobin breaks down and releases oxygen for respiration. Red blood cells also carry some carbon dioxide bound to haemoglobin, but most carbon dioxide is carried in plasma. Red blood cells are made in bone marrow and live for about 120 days. A shortage of iron or red blood cells causes anaemia, with tiredness, breathlessness and pale skin because less oxygen reaches tissues.',
      examples: [
        'Blood passes through lung capillaries. Step 1 oxygen diffuses from alveoli into plasma and then into red blood cells. Step 2 haemoglobin combines with oxygen to form oxyhaemoglobin. Step 3 the red blood cells are carried to the heart and pumped around the body.',
        'Blood reaches a hard-working muscle. Step 1 muscle cells respire and use oxygen, so oxygen concentration in the tissue is low. Step 2 oxyhaemoglobin releases oxygen, which diffuses into muscle cells. Step 3 haemoglobin returns to the lungs to pick up more oxygen.',
        'A student explains why a red blood cell has no nucleus. Step 1 a nucleus takes up space and uses oxygen. Step 2 without a nucleus there is more room for haemoglobin. Step 3 more haemoglobin means more oxygen can be carried per cell, improving oxygen transport.'
      ],
      terms: [
        ['haemoglobin', 'The iron-containing protein in red blood cells that combines with oxygen to form oxyhaemoglobin.', 'hemoglobin'],
        ['oxyhaemoglobin', 'The compound formed when haemoglobin combines with oxygen in the lungs.', 'oxyhemoglobin'],
        ['biconcave disc', 'The shape of a red blood cell with a dimple on both sides, giving a large surface area to volume ratio.', 'biconcave'],
        ['anaemia', 'A condition caused by too few red blood cells or too little haemoglobin, causing tiredness and breathlessness.', 'anemia']
      ],
      facts: [
        ['What protein carries oxygen in red blood cells?', 'haemoglobin;hemoglobin', 'Haemoglobin combines with oxygen in the lungs to form oxyhaemoglobin.', 'It contains iron.'],
        ['Why do red blood cells have no nucleus?', 'more room for haemoglobin;more space for haemoglobin;to carry more oxygen', 'Having no nucleus leaves more space inside the cell for haemoglobin.', 'Think what fills the cell instead.'],
        ['What is the shape of a red blood cell?', 'biconcave disc;biconcave;disc with dimples', 'Red blood cells are biconcave discs, giving a large surface area to volume ratio.', 'It is dimpled on both sides.'],
        ['What happens to oxyhaemoglobin in respiring tissues?', 'it releases oxygen;oxygen is released;it breaks down to release oxygen', 'Oxyhaemoglobin releases oxygen where oxygen concentration is low, so cells can respire.', 'Tissues need oxygen for respiration.']
      ],
      calcs: [
        ['A person has 5 million red blood cells per mm3 of blood. How many red blood cells are in 2 mm3?', 10000000, 'red blood cells', 0.5, '10000000', '5 million x 2 = 10 million red blood cells.', 'Multiply the count per mm3 by 2.'],
        ['A person has 140 g of haemoglobin per dm3 of blood and 5 dm3 of blood. Calculate the total mass of haemoglobin in grams.', 700, 'g', 0.5, '700', 'Total = 140 x 5 = 700 g.', 'Multiply concentration by volume.']
      ],
      choice: ['Which feature of a red blood cell increases the rate of oxygen diffusion into the cell?', ['Large surface area to volume ratio from its biconcave shape', 'Presence of a large nucleus', 'Many mitochondria', 'Thick cell wall'], 0, 'The biconcave shape gives a large surface area to volume ratio, so oxygen diffuses in and out quickly.', 'Diffusion is faster with a large surface area.'],
      written: ['Explain how red blood cells are adapted to transport oxygen. (4 marks)', [
        ['biconcave shape gives a large surface area to volume ratio', ['biconcave', 'surface area']],
        ['no nucleus so more space for haemoglobin', ['no nucleus', 'more space', 'haemoglobin']],
        ['contain haemoglobin which binds oxygen', ['haemoglobin', 'binds oxygen', 'oxyhaemoglobin']],
        ['small and flexible to pass through capillaries', ['flexible', 'small', 'capillaries']],
        ['release oxygen in respiring tissues where oxygen concentration is low', ['release oxygen', 'low oxygen', 'respiring tissues']]
      ], 4, 'Red blood cells are biconcave discs, giving a large surface area to volume ratio for fast oxygen diffusion. They have no nucleus, leaving more room for haemoglobin, which combines with oxygen to form oxyhaemoglobin in the lungs. They are small and flexible to pass through narrow capillaries, and release oxygen in respiring tissues where oxygen concentration is low.', 'Link shape, no nucleus, haemoglobin and oxygen release.', 'Use surface area, haemoglobin and oxyhaemoglobin.'],
      recap: 'Red blood cells are biconcave, have no nucleus and are packed with haemoglobin, which binds oxygen in the lungs and releases it in respiring tissues.'
    },
    {
      id: 'white-blood-cells-immunity', sec: 'transport', sp: ['2.62'], diff: 'core',
      title: 'White blood cells and immunity',
      summary: 'Describe how phagocytes and lymphocytes defend the body against pathogens, including antibodies, antitoxins and memory cells.',
      teach: 'White blood cells defend the body against pathogens in two main ways. Phagocytes are large cells with a lobed nucleus. They detect chemicals from pathogens, move towards them and engulf them by phagocytosis. The pathogen is enclosed in a vacuole, digestive enzymes in lysosomes break it down, and the phagocyte may present antigens on its surface. Lymphocytes recognise specific antigens on pathogens. Each lymphocyte makes antibodies that fit the antigen like a lock and key; antibodies clump pathogens together so phagocytes can destroy them more easily, and they neutralise toxins. Lymphocytes also make antitoxins that neutralise bacterial toxins. Some lymphocytes become memory cells that remain in the blood for a long time, so a second infection by the same pathogen is fought off quickly. This is immunity. The immune response is specific: antibodies made against one pathogen do not work against another.',
      examples: [
        'A bacterium enters a cut on the skin. Step 1 phagocytes move to the site by chemotaxis. Step 2 a phagocyte engulfs the bacterium into a vacuole and digests it with enzymes. Step 3 antigens from the bacterium may be displayed on the phagocyte surface to activate lymphocytes.',
        'A measles virus infects a person. Step 1 lymphocytes recognise virus antigens and multiply. Step 2 some make antibodies that bind to the virus and clump it; others become memory cells. Step 3 antibodies destroy the virus and the person recovers. On a later infection, memory cells produce antibodies much faster.',
        'A student asks why a person who had chickenpox is unlikely to get it again. Step 1 the first infection produced memory lymphocytes specific to chickenpox antigens. Step 2 on re-exposure, memory cells rapidly divide and make many antibodies. Step 3 the pathogen is destroyed before symptoms develop, so the person is immune.'
      ],
      terms: [
        ['phagocyte', 'A white blood cell that engulfs and digests pathogens by phagocytosis.', 'phagocytes;phagocytosis'],
        ['lymphocyte', 'A white blood cell that makes antibodies or antitoxins specific to a pathogen and can form memory cells.', 'lymphocytes'],
        ['antigen', 'A molecule on the surface of a pathogen that is recognised by the immune system as foreign.', 'antigens'],
        ['memory cell', 'A long-lived lymphocyte that stays in the body and makes a rapid response to a later infection by the same pathogen.', 'memory cells']
      ],
      facts: [
        ['Which white blood cell engulfs pathogens by phagocytosis?', 'phagocyte;phagocytes', 'Phagocytes engulf pathogens into vacuoles and digest them with enzymes.', 'It is the large cell with a lobed nucleus.'],
        ['What do lymphocytes produce to bind to antigens?', 'antibodies;antibody', 'Lymphocytes produce antibodies that fit specific antigens like a lock and key.', 'They are specific proteins.'],
        ['What is the name of the cells that remain after an infection and give immunity?', 'memory cells;memory lymphocytes;memory cell', 'Memory cells remain in the blood and give a fast response to a second infection.', 'They remember the pathogen.'],
        ['What do antitoxins do?', 'neutralise toxins;neutralise bacterial toxins', 'Antitoxins bind to bacterial toxins and neutralise them.', 'They act against poisons made by bacteria.']
      ],
      calcs: [
        ['In a blood sample there are 6000 white blood cells per mm3. If 60% are neutrophils (phagocytes) and the rest are lymphocytes, how many lymphocytes are there per mm3?', 2400, 'lymphocytes', 0.5, '2400', 'Percentage lymphocytes = 100% - 60% = 40%. Number = 0.40 x 6000 = 2400 lymphocytes per mm3.', 'Find the lymphocyte percentage first, then multiply.'],
        ['A patient s antibody concentration rises from 10 units/dm3 to 160 units/dm3 after vaccination. How many times higher is the concentration?', 16, 'times', 0.05, '16', 'Ratio = 160 / 10 = 16 times.', 'Divide the new concentration by the original.']
      ],
      choice: ['Which statement about lymphocytes is correct?', ['They produce antibodies specific to the antigens on a pathogen', 'They engulf pathogens into vacuoles by phagocytosis', 'They carry oxygen to infected tissues using haemoglobin', 'They form blood clots at the site of a wound'], 0, 'Lymphocytes produce antibodies that are specific to pathogen antigens; phagocytes engulf pathogens, red blood cells carry oxygen and platelets clot blood.', 'Match the cell to its immune job.'],
      written: ['Explain how white blood cells protect the body from pathogens. (5 marks)', [
        ['phagocytes engulf pathogens by phagocytosis', ['phagocyte', 'phagocytosis', 'engulf']],
        ['lysosomes or enzymes digest the pathogen', ['enzyme', 'digest', 'lysosome', 'vacuole']],
        ['lymphocytes produce antibodies specific to antigens', ['lymphocyte', 'antibody', 'antibodies', 'antigen']],
        ['antibodies clump pathogens or neutralise toxins', ['clump', 'neutralise', 'toxins', 'agglutinate']],
        ['lymphocytes produce antitoxins', ['antitoxins']],
        ['memory cells remain and give a faster response on second infection', ['memory cells', 'memory', 'second infection', 'immunity']]
      ], 4, 'Phagocytes engulf pathogens by phagocytosis and digest them with enzymes inside vacuoles. Lymphocytes recognise specific antigens and produce antibodies that bind to and clump pathogens, and they produce antitoxins to neutralise bacterial toxins. Some lymphocytes become memory cells that remain in the blood, giving a faster, stronger immune response to the same pathogen on a second infection.', 'Include phagocytosis, antibodies, antitoxins and memory cells.', 'Name the two main white blood cell types and what each does.'],
      recap: 'Phagocytes engulf pathogens by phagocytosis, while lymphocytes make specific antibodies and antitoxins and form memory cells for immunity.'
    },
    {
      id: 'vaccination-immunity', sec: 'transport', sp: ['2.63B'], diff: 'stretch',
      title: 'Vaccination and immunity (Triple Award only)',
      summary: 'Explain how vaccination provides immunity using antigens and memory cells, including boosters, herd immunity and the pros and cons.',
      teach: 'Vaccination (immunisation) is the introduction of a dead, weakened, inactivated or fragmented pathogen, or its antigens, into the body. The antigens are foreign, so lymphocytes recognise them and produce antibodies and memory cells, but the vaccine does not cause the disease. Later, if the real live pathogen infects the person, memory cells recognise its antigens and divide rapidly to produce large amounts of antibodies. This is a secondary immune response, which is faster and stronger than the first, so pathogens are destroyed before symptoms develop and the person is immune. A booster dose increases the number of memory cells and antibody levels. Herd immunity occurs when a high proportion of a population is immune, so a pathogen cannot spread easily and even unvaccinated people are protected. Vaccines protect individuals and populations, reduce disease and deaths and can eradicate diseases such as smallpox. Disadvantages include rare side effects, the need for boosters, storage requirements, cost and personal choice or religious concerns. Antibiotics treat bacterial infections but cannot prevent them; vaccines prevent disease by training the immune system.',
      examples: [
        'A person receives a tetanus vaccine. Step 1 the vaccine contains inactivated tetanus toxin (toxoid), which acts as a harmless antigen. Step 2 lymphocytes make antibodies and memory cells. Step 3 if the person later gets tetanus toxin from a wound, memory cells make antibodies quickly and neutralise the toxin before illness develops.',
        'Two groups are compared: vaccinated and unvaccinated. Step 1 the vaccinated group makes memory cells after vaccination. Step 2 when exposed to the pathogen, the vaccinated group has a faster, higher antibody rise and fewer cases of disease. Step 3 the unvaccinated group takes longer to make antibodies on first exposure, so more people become ill.',
        'Polio vaccination coverage falls in a country. Step 1 fewer people are immune, so there are more susceptible hosts. Step 2 the virus spreads more easily from person to person. Step 3 herd immunity is lost, and outbreaks occur even among some vaccinated people. Raising coverage breaks the chain of transmission.'
      ],
      terms: [
        ['vaccination', 'Giving a dead, weakened or inactivated pathogen or its antigens to make a person immune without causing the disease.', 'immunisation;vaccine'],
        ['memory cell', 'A long-lived lymphocyte formed after an immune response that gives a rapid response to a later infection or booster.', 'memory cells'],
        ['herd immunity', 'Protection of a population when a high proportion of people are immune, so a pathogen cannot spread easily.', ''],
        ['booster', 'An extra vaccine dose given later to raise the number of memory cells and antibody levels.', 'booster dose']
      ],
      facts: [
        ['What type of pathogen is used in many vaccines?', 'dead pathogen;weakened pathogen;inactivated pathogen;dead or weakened pathogen;antigens', 'Vaccines contain dead, weakened or inactivated pathogens, or their antigens, so they cannot cause the disease.', 'It must be harmless but still show antigens.'],
        ['Which cells give long-term immunity after vaccination?', 'memory cells;memory lymphocytes', 'Memory cells remain after vaccination and respond rapidly on later exposure.', 'They remember the antigen.'],
        ['Why is the response to a second infection faster than the first?', 'memory cells respond quickly;memory cells are already present;more antibodies are made faster', 'Memory cells from the first exposure divide quickly to make antibodies, so the second response is faster and stronger.', 'Think about cells that remember.'],
        ['What does a booster dose do?', 'increases memory cells and antibodies;increases immunity;raises antibody levels', 'A booster raises the number of memory cells and antibody levels.', 'Why do you need another dose later?']
      ],
      calcs: [
        ['In a class of 30 students, 24 are vaccinated against measles. What percentage is vaccinated?', 80, '%', 0.1, '80', 'Percentage = 24 / 30 x 100 = 80%.', 'Divide vaccinated students by total students.'],
        ['A vaccine trial has 2000 people; 1900 are protected and 100 are not. Calculate the percentage protected.', 95, '%', 0.1, '95', 'Percentage protected = 1900 / 2000 x 100 = 95%.', 'Divide protected people by the total in the trial.']
      ],
      choice: ['Why does a vaccine not usually cause the disease?', ['It uses a dead or weakened pathogen or its antigens, so it triggers immunity without causing illness', 'It contains antibiotics that kill the pathogen', 'It contains antibodies that permanently replace the immune system', 'It stops the person being exposed to the pathogen'], 0, 'Vaccines use dead, weakened or inactivated pathogens, or their antigens, which trigger an immune response and memory cells without causing disease.', 'The pathogen in a vaccine is harmless.'],
      written: ['Explain how vaccination gives a person immunity to a disease. (5 marks)', [
        ['vaccine contains dead or weakened pathogen or antigens', ['dead', 'weakened', 'inactivated', 'antigens']],
        ['antigens stimulate lymphocytes', ['lymphocytes', 'antigen', 'stimulate']],
        ['lymphocytes make antibodies', ['antibodies', 'antibody']],
        ['memory cells are produced and remain in the body', ['memory cells']],
        ['on later exposure memory cells make antibodies faster and in larger amounts', ['faster', 'rapid', 'larger amounts', 'more antibodies']],
        ['pathogen is destroyed before symptoms develop', ['destroyed', 'before symptoms', 'prevent disease', 'immune']]
      ], 4, 'A vaccine contains a dead or weakened pathogen, or its antigens. The antigens stimulate lymphocytes to make antibodies and memory cells without causing the disease. If the real pathogen enters later, memory cells recognise its antigens and rapidly make large amounts of antibodies. The pathogen is destroyed before symptoms develop, so the person is immune.', 'Trace the antigen through the first immune response to memory cells and the second response.', 'Include antigens, antibodies, memory cells and faster second response.'],
      recap: 'Vaccination exposes the body to harmless antigens, making lymphocytes and memory cells so a later infection is fought off quickly.'
    },
    {
      id: 'platelets-blood-clotting', sec: 'transport', sp: ['2.64B'], diff: 'stretch',
      title: 'Platelets and blood clotting (Triple Award only)',
      summary: 'Explain how platelets and clotting factors form a clot to seal wounds, and link clotting to coronary thrombosis.',
      teach: 'Platelets are small cell fragments produced in bone marrow. When a blood vessel is damaged, platelets stick to the exposed collagen and to each other, forming a platelet plug. They release substances that trigger the clotting cascade: inactive plasma protein fibrinogen is converted into insoluble fibrin threads. Fibrin forms a mesh that traps red blood cells and platelets, producing a blood clot. The clot seals the wound, stops bleeding, prevents pathogens entering and provides a scaffold for repair cells. After clotting, the clot dries to form a scab; eventually it is removed as new skin forms underneath. Clotting is essential, but a clot inside an undamaged vessel is dangerous: a thrombus in a coronary artery blocks blood flow to heart muscle and causes a heart attack (coronary thrombosis). Risk factors include smoking, high blood pressure, high fat diet and lack of exercise. Drugs such as aspirin or anticoagulants can reduce clotting, while people with haemophilia have a faulty clotting factor and bleed excessively.',
      examples: [
        'A cut on the arm bleeds. Step 1 damage exposes collagen, and platelets stick to the wound, forming a plug. Step 2 clotting factors convert fibrinogen to fibrin threads, which trap red blood cells. Step 3 the clot seals the wound, stops blood loss and blocks pathogens; a scab forms as it dries.',
        'A person with haemophilia has a faulty clotting factor. Step 1 the platelet plug forms but fibrin threads are not made properly. Step 2 the clot is weak and bleeding continues. Step 3 they need treatment with the missing clotting factor and must avoid injury.',
        'A man with chest pain has a coronary thrombosis. Step 1 a fatty plaque in a coronary artery has ruptured and a clot formed on it. Step 2 the clot blocks the artery, so heart muscle beyond it gets no oxygen. Step 3 the muscle cells cannot respire aerobically and may die, causing a heart attack.'
      ],
      terms: [
        ['platelet', 'A small cell fragment that sticks at wounds and helps form a clot.', 'platelets'],
        ['fibrin', 'An insoluble protein that forms a mesh of threads in a blood clot, trapping blood cells.', 'fibrinogen'],
        ['clotting', 'The process that turns blood from a liquid into a gel to seal a damaged blood vessel.', 'blood clotting;coagulation'],
        ['coronary thrombosis', 'A blood clot in a coronary artery that blocks blood supply to heart muscle and causes a heart attack.', 'coronary thrombus']
      ],
      facts: [
        ['What protein forms the mesh of threads in a blood clot?', 'fibrin;fibrinogen', 'Fibrinogen is converted to insoluble fibrin, which forms the mesh of a clot.', 'It is made from fibrinogen.'],
        ['What is the role of platelets in clotting?', 'form a platelet plug;stick to the wound;trigger clotting', 'Platelets stick to the damaged vessel and form a plug, releasing factors that start clotting.', 'They are the first responders at a wound.'],
        ['Why is a coronary thrombosis dangerous?', 'it blocks a coronary artery;heart muscle gets no oxygen;it causes a heart attack', 'A clot in a coronary artery stops oxygen reaching part of the heart muscle, causing a heart attack.', 'Think about the heart muscle blood supply.'],
        ['What is a scab?', 'a dried blood clot;dried clot on a wound', 'A scab is a dried clot that protects the healing wound.', 'It forms on top of a healing cut.']
      ],
      calcs: [
        ['A clot forms in 3 minutes. How many seconds does clotting take?', 180, 'seconds', 0.1, '180', '3 x 60 = 180 seconds.', 'Multiply minutes by 60.'],
        ['A coronary artery is 80% blocked by a clot. What percentage of its lumen remains open?', 20, '%', 0.1, '20', 'Remaining open = 100% - 80% = 20%.', 'Subtract the blocked percentage from 100%.']
      ],
      choice: ['Which statement about blood clotting is correct?', ['Platelets form a plug and fibrin threads trap red blood cells to seal the wound', 'Fibrinogen is an enzyme that digests platelets', 'Clots form only inside undamaged arteries', 'Platelets carry oxygen to the wound'], 0, 'Platelets form a plug, and fibrin threads made from fibrinogen trap red blood cells to seal the wound.', 'Look for plug plus fibrin mesh.'],
      written: ['Explain how blood clots form and why clotting at a wound is useful. (4 marks)', [
        ['platelets stick to damaged vessel and form a plug', ['platelets', 'stick', 'plug']],
        ['fibrinogen is converted to fibrin', ['fibrinogen', 'fibrin']],
        ['fibrin forms a mesh trapping red blood cells', ['mesh', 'traps', 'red blood cells']],
        ['clot seals the wound and stops bleeding', ['seals', 'stops bleeding', 'blood loss']],
        ['clot prevents pathogens entering', ['pathogens', 'bacteria', 'infection']],
        ['scab forms and protects healing tissue', ['scab', 'healing']]
      ], 4, 'At a wound, platelets stick together and form a platelet plug. Clotting factors convert fibrinogen into insoluble fibrin threads, which form a mesh that traps red blood cells and platelets. The clot seals the wound, stops bleeding and helps prevent pathogens entering. It dries to form a scab that protects the healing tissue.', 'Platelets plug, fibrin mesh traps cells, clot seals and stops infection.', 'Mention fibrinogen -> fibrin and trapping red blood cells.'],
      recap: 'Platelets plug wounds and convert fibrinogen to a fibrin mesh that traps red cells, sealing the wound; internal clots can block coronary arteries.'
    },
    {
      id: 'heart-structure', sec: 'transport', sp: ['2.65'], diff: 'core',
      title: 'Structure of the heart',
      summary: 'Identify the chambers, valves, major blood vessels and their functions in the human heart.',
      teach: 'The heart is a muscular pump made of cardiac muscle, divided into four chambers. The right atrium receives deoxygenated blood from the body via the vena cava and pumps it into the right ventricle. The right ventricle pumps blood to the lungs through the pulmonary artery. The left atrium receives oxygenated blood from the lungs via the pulmonary vein and pumps it into the left ventricle. The left ventricle pumps blood to the rest of the body through the aorta. The left ventricle has the thickest muscular wall because it must pump blood at high pressure around the whole body; the right ventricle wall is thinner because the lungs are close. The septum is a wall of muscle that separates the left and right sides, preventing oxygenated and deoxygenated blood mixing. Atrioventricular valves (tricuspid on the right, bicuspid on the left) prevent blood flowing back into the atria when ventricles contract. Semi-lunar valves in the aorta and pulmonary artery prevent backflow into the ventricles. Coronary arteries supply oxygen to the heart muscle itself.',
      examples: [
        'Trace a blood cell from the body to the lungs. Step 1 blood returns from the body to the right atrium through the vena cava. Step 2 the right atrium contracts, pushing blood through the tricuspid valve into the right ventricle. Step 3 the right ventricle contracts and pumps blood through the pulmonary valve into the pulmonary artery towards the lungs.',
        'Trace oxygenated blood from the lungs to the body. Step 1 blood returns from the lungs in the pulmonary vein to the left atrium. Step 2 it passes through the bicuspid valve to the left ventricle. Step 3 the thick left ventricle wall contracts and pumps blood through the aortic valve into the aorta to the body.',
        'Compare the ventricle walls. Step 1 the left ventricle wall is much thicker than the right. Step 2 the left ventricle pumps blood around the whole body, so it needs high pressure. Step 3 the right ventricle pumps blood only to the nearby lungs, which need lower pressure, so its wall is thinner.'
      ],
      terms: [
        ['atrium', 'An upper heart chamber that receives blood from veins and pumps it to a ventricle.', 'atria'],
        ['ventricle', 'A lower heart chamber with thick muscular walls that pumps blood out of the heart.', 'ventricles'],
        ['septum', 'The muscular wall separating the right and left sides of the heart.', ''],
        ['valve', 'A structure that prevents blood flowing backwards through the heart.', 'valves']
      ],
      facts: [
        ['Which blood vessel carries blood from the body to the right atrium?', 'vena cava', 'The vena cava carries deoxygenated blood from the body to the right atrium.', 'It is the largest vein.'],
        ['Which blood vessel carries blood from the right ventricle to the lungs?', 'pulmonary artery', 'The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.', 'It is an artery leaving the heart.'],
        ['Which chamber has the thickest muscle wall?', 'left ventricle', 'The left ventricle has the thickest wall because it pumps blood around the whole body.', 'It pumps to the body, not the lungs.'],
        ['Which vessels supply oxygen to the heart muscle itself?', 'coronary arteries;coronary artery', 'Coronary arteries branch from the aorta and supply oxygen to the heart muscle.', 'They sit on the surface of the heart.']
      ],
      calcs: [
        ['A heart beats 72 times per minute. How many times does it beat in one hour?', 4320, 'beats', 0.5, '4320', 'Beats per hour = 72 x 60 = 4320 beats.', 'Multiply beats per minute by 60 minutes.'],
        ['The left ventricle has a wall 15 mm thick and the right ventricle 5 mm thick. How many times thicker is the left ventricle wall?', 3, 'times', 0.05, '3', 'Ratio = 15 / 5 = 3 times.', 'Divide left wall thickness by right wall thickness.']
      ],
      choice: ['Which sequence correctly follows deoxygenated blood from the body to the lungs?', ['Vena cava -> right atrium -> right ventricle -> pulmonary artery', 'Pulmonary vein -> left atrium -> left ventricle -> aorta', 'Aorta -> right atrium -> right ventricle -> pulmonary vein', 'Vena cava -> left atrium -> left ventricle -> pulmonary artery'], 0, 'Deoxygenated blood returns from the body in the vena cava to the right atrium, passes to the right ventricle, then leaves in the pulmonary artery to the lungs.', 'Right side of the heart handles deoxygenated blood to the lungs.'],
      written: ['Describe the structure of the heart and explain how blood flows from the body to the lungs and back to the body. (5 marks)', [
        ['heart has four chambers: two atria and two ventricles', ['atria', 'ventricles', 'four chambers']],
        ['vena cava brings deoxygenated blood to right atrium', ['vena cava', 'right atrium']],
        ['right ventricle pumps blood to lungs through pulmonary artery', ['right ventricle', 'pulmonary artery', 'lungs']],
        ['pulmonary vein brings oxygenated blood to left atrium', ['pulmonary vein', 'left atrium']],
        ['left ventricle pumps blood to body through aorta', ['left ventricle', 'aorta', 'body']],
        ['septum separates sides and valves prevent backflow', ['septum', 'valves', 'backflow']],
        ['left ventricle wall is thickest to pump blood around the whole body', ['thickest', 'left ventricle', 'whole body']]
      ], 4, 'The heart has four chambers: the right atrium and right ventricle, and the left atrium and left ventricle. The vena cava brings deoxygenated blood from the body to the right atrium; the right ventricle pumps it through the pulmonary artery to the lungs. The pulmonary vein brings oxygenated blood back to the left atrium, and the left ventricle pumps it through the aorta to the body. The septum separates the two sides, valves prevent backflow, and the left ventricle has the thickest wall to pump blood around the whole body.', 'Trace both sides: body -> right side -> lungs -> left side -> body.', 'Name the vessels, chambers and valves.'],
      recap: 'The right side of the heart pumps deoxygenated blood to the lungs and the left side pumps oxygenated blood to the body; valves prevent backflow and the left ventricle wall is thickest.'
    },
    {
      id: 'heartbeat-cardiac-cycle', sec: 'transport', sp: ['2.66'], diff: 'core',
      title: 'The heartbeat and cardiac cycle',
      summary: 'Explain how the pacemaker controls the cardiac cycle, how valves act, and how heart rate changes with exercise and adrenaline.',
      teach: 'Heart muscle is myogenic: it contracts and relaxes on its own without nerves, but the rate is controlled by a pacemaker. The sinoatrial node (SAN) in the right atrium sends electrical impulses across the atria, causing them to contract (atrial systole). The impulse reaches the atrioventricular node (AVN), which delays it slightly so the atria finish contracting, then sends it down the septum to the ventricles. The ventricles contract from the bottom upwards (ventricular systole), pushing blood into the arteries. Then the heart relaxes (diastole) and the chambers refill. Valves open and close because of pressure differences: when ventricles contract, atrioventricular valves close to stop backflow, producing the first heart sound; semi-lunar valves open to let blood out. When ventricles relax, semi-lunar valves close to stop blood returning. Heart rate is the number of beats per minute. During exercise, heart rate and stroke volume increase to deliver more oxygen and glucose to muscles and remove carbon dioxide. Adrenaline raises heart rate; the medulla in the brain also controls heart rate via the vagus and sympathetic nerves.',
      examples: [
        'Follow one heartbeat. Step 1 the SAN fires, atria contract and push blood into the ventricles. Step 2 the impulse is delayed at the AVN, then travels to the ventricles, which contract and pump blood into arteries. Step 3 the heart relaxes and blood refills the chambers; the cycle repeats about 70 times per minute at rest.',
        'A student s heart rate rises from 70 to 140 beats per minute during running. Step 1 exercise increases respiration in muscles, increasing demand for oxygen and glucose and production of carbon dioxide. Step 2 the brain increases heart rate and stroke volume. Step 3 more oxygenated blood reaches muscles and more carbon dioxide is removed, while heat is carried to the skin.',
        'Why do the atrioventricular valves close during ventricular contraction? Step 1 ventricles contract, raising pressure inside them. Step 2 pressure becomes higher than in the atria. Step 3 blood pushes the valve flaps shut, preventing backflow into the atria; the sound is part of the heartbeat.'
      ],
      terms: [
        ['cardiac cycle', 'One complete sequence of heart contraction (systole) and relaxation (diastole).', 'cardiac cycles'],
        ['pacemaker', 'The sinoatrial node in the right atrium that sets the rate of the heartbeat by electrical impulses.', 'sinoatrial node;SAN'],
        ['systole', 'The contraction phase of the heart chambers that pumps blood out.', ''],
        ['diastole', 'The relaxation phase of the heart chambers when they fill with blood.', '']
      ],
      facts: [
        ['Where is the pacemaker of the heart located?', 'right atrium;sinoatrial node;SAN;SA node', 'The sinoatrial node in the right atrium sets the heart rate.', 'It is in the upper right chamber.'],
        ['What is the name for heart contraction?', 'systole', 'Systole is the contraction phase of the cardiac cycle.', 'The opposite of diastole.'],
        ['What happens to heart rate during exercise?', 'it increases;increases;it goes up', 'Exercise increases heart rate to deliver more oxygen and glucose to muscles.', 'Muscles need more oxygen.'],
        ['Which hormone increases heart rate?', 'adrenaline;epinephrine', 'Adrenaline increases heart rate and prepares the body for action.', 'The fight-or-flight hormone.']
      ],
      calcs: [
        ['A person has a stroke volume of 70 cm3 and a heart rate of 72 beats per minute. Calculate cardiac output in cm3 per minute.', 5040, 'cm3/min', 0.5, '5040', 'Cardiac output = stroke volume x heart rate = 70 x 72 = 5040 cm3 per minute.', 'Multiply stroke volume by heart rate.'],
        ['During exercise, heart rate rises from 70 to 105 beats per minute. Calculate the percentage increase.', 50, '%', 0.5, '50', 'Increase = 105 - 70 = 35 beats/min. Percentage increase = 35 / 70 x 100 = 50%.', 'Divide the increase by the resting heart rate.']
      ],
      choice: ['Why does the atrioventricular valve close during ventricular systole?', ['Pressure in the ventricle becomes higher than in the atrium', 'The atrium contracts and pulls the valve open', 'Blood pressure in the aorta falls to zero', 'The pacemaker stops sending impulses'], 0, 'When the ventricle contracts, its pressure rises above atrial pressure and forces the atrioventricular valve closed, preventing backflow.', 'Valves respond to pressure differences.'],
      written: ['Describe the cardiac cycle and explain how heart rate changes during exercise. (5 marks)', [
        ['pacemaker in right atrium sends electrical impulse', ['pacemaker', 'sinoatrial', 'SAN', 'right atrium']],
        ['atria contract and push blood into ventricles', ['atria contract', 'atrial systole', 'push blood']],
        ['ventricles contract and pump blood into arteries', ['ventricles contract', 'ventricular systole', 'pump blood']],
        ['valves prevent backflow when ventricles contract', ['valves', 'prevent backflow']],
        ['heart relaxes and chambers refill during diastole', ['diastole', 'relax', 'refill']],
        ['exercise increases heart rate to supply more oxygen and glucose and remove carbon dioxide', ['heart rate increases', 'more oxygen', 'glucose', 'carbon dioxide']],
        ['adrenaline increases heart rate', ['adrenaline']]
      ], 4, 'The pacemaker (sinoatrial node) in the right atrium sends an electrical impulse that makes the atria contract and push blood into the ventricles. The ventricles then contract, pumping blood into the arteries while valves close to prevent backflow. During diastole the heart relaxes and chambers refill. During exercise heart rate and stroke volume increase to deliver more oxygen and glucose to muscles and remove more carbon dioxide; adrenaline also raises heart rate.', 'Describe atrial systole, ventricular systole, diastole and the exercise response.', 'Use the terms pacemaker, systole, diastole and valves.'],
      recap: 'The pacemaker triggers atria then ventricles to contract and relax in the cardiac cycle; exercise and adrenaline raise heart rate to meet muscle demand.'
    },
    {
      id: 'coronary-heart-disease', sec: 'transport', sp: ['2.67'], diff: 'core',
      title: 'Coronary heart disease', summary: 'Explain how fatty deposits in coronary arteries cause coronary heart disease and describe risk factors and treatments.',
      teach: 'Coronary heart disease (CHD) is caused by fatty deposits, made of cholesterol and other lipids, building up in the walls of the coronary arteries. This narrows the lumen (atherosclerosis) and reduces blood flow to the heart muscle, causing chest pain (angina) during exercise when oxygen demand is high. If a plaque ruptures and a blood clot forms, or a vessel becomes completely blocked, part of the heart muscle receives no oxygen and dies: this is a heart attack (myocardial infarction). Risk factors include a diet high in saturated fat and cholesterol, smoking, high blood pressure, diabetes, obesity, lack of exercise, excessive alcohol and family history. Treatments include lifestyle changes (stop smoking, exercise, healthy diet), statins to lower blood cholesterol, stents to widen the narrowed artery, and coronary artery bypass surgery using a blood vessel from another part of the body. Anticoagulants and aspirin reduce clot risk. Preventing CHD is better than treating it because heart muscle that dies cannot be replaced.',
      examples: [
        'A man gets chest pain when he climbs stairs but feels better at rest. Step 1 his coronary arteries are narrowed by fatty plaques. Step 2 exercise increases heart rate and oxygen demand, but narrowed arteries cannot deliver enough oxygen. Step 3 heart muscle respires anaerobically, producing pain (angina); at rest demand falls so pain goes away.',
        'A doctor prescribes statins for a patient with high blood cholesterol. Step 1 statins reduce the amount of cholesterol made by the liver. Step 2 less cholesterol is deposited in artery walls, slowing plaque growth. Step 3 the risk of angina and heart attack is reduced, but lifestyle changes are still needed.',
        'A patient has a narrowed coronary artery and a stent is fitted. Step 1 a flexible tube with a balloon is passed into the coronary artery. Step 2 the balloon is inflated, pushing the plaque aside and widening the lumen. Step 3 the stent holds the artery open, restoring blood flow to heart muscle. Stents relieve symptoms but do not cure the underlying disease.'
      ],
      terms: [
        ['coronary artery', 'A blood vessel that supplies oxygenated blood to the heart muscle.', 'coronary arteries'],
        ['angina', 'Chest pain caused by reduced blood flow to heart muscle, often during exercise.', ''],
        ['atherosclerosis', 'The narrowing of arteries by fatty deposits or plaques in their walls.', 'atheroma;plaque'],
        ['stent', 'A small mesh tube inserted into an artery to hold it open and restore blood flow.', 'stents']
      ],
      facts: [
        ['Which arteries supply the heart muscle with oxygen?', 'coronary arteries;coronary artery', 'Coronary arteries supply oxygenated blood to the heart muscle; blockage causes coronary heart disease.', 'They lie on the surface of the heart.'],
        ['What causes narrowing of coronary arteries?', 'fatty deposits;plaque;cholesterol deposits;atherosclerosis', 'Fatty deposits made of cholesterol and other lipids narrow the coronary arteries.', 'They contain cholesterol.'],
        ['Name a drug used to lower blood cholesterol.', 'statins;statin', 'Statins lower blood cholesterol, reducing the risk of coronary heart disease.', 'They block cholesterol synthesis in the liver.'],
        ['What happens in a heart attack?', 'part of the heart muscle dies;heart muscle is starved of oxygen;coronary artery is blocked', 'A blocked coronary artery starves part of the heart muscle of oxygen, so the muscle dies.', 'Think no oxygen to heart muscle.']
      ],
      calcs: [
        ['A coronary artery has a diameter of 6 mm and is narrowed to 3 mm by a plaque. Calculate the percentage reduction in diameter.', 50, '%', 0.5, '50', 'Reduction = 6 - 3 = 3 mm. Percentage reduction = 3 / 6 x 100 = 50%.', 'Divide the reduction by the original diameter.'],
        ['A patient s blood cholesterol is 7.2 mmol/dm3 and statins reduce it to 5.4 mmol/dm3. Calculate the percentage decrease.', 25, '%', 0.5, '25', 'Decrease = 7.2 - 5.4 = 1.8 mmol/dm3. Percentage decrease = 1.8 / 7.2 x 100 = 25%.', 'Find the decrease, then divide by the original value.']
      ],
      choice: ['How does a stent treat a narrowed coronary artery?', ['It holds the artery open so blood can flow to the heart muscle', 'It dissolves cholesterol deposits chemically', 'It replaces the heart valves', 'It increases the heart rate to push blood through'], 0, 'A stent is a mesh tube inserted into the narrowed artery to hold it open and restore blood flow, relieving angina.', 'A stent is a physical support inside the artery.'],
      written: ['Explain how coronary heart disease develops and describe two ways it can be treated. (5 marks)', [
        ['fatty deposits or cholesterol build up in coronary artery walls', ['fatty deposits', 'cholesterol', 'plaque']],
        ['artery narrows so less oxygen reaches heart muscle', ['narrows', 'less oxygen', 'reduced blood flow']],
        ['causes chest pain or angina during exercise', ['angina', 'chest pain']],
        ['a blood clot may block the artery causing heart attack and muscle death', ['clot', 'block', 'heart attack', 'muscle dies']],
        ['statins lower blood cholesterol', ['statins', 'statin', 'cholesterol']],
        ['stents hold the artery open', ['stent', 'stents', 'hold open']],
        ['lifestyle changes such as healthy diet, no smoking or exercise reduce risk', ['lifestyle', 'diet', 'smoking', 'exercise']]
      ], 4, 'Coronary heart disease develops when fatty deposits containing cholesterol build up in coronary artery walls, narrowing the lumen so less oxygen reaches the heart muscle. This causes angina during exercise, and a blood clot can block the artery and cause a heart attack in which heart muscle dies. Treatments include statins to lower blood cholesterol, stents to hold the artery open, and lifestyle changes such as a healthy diet, stopping smoking and regular exercise.', 'Explain plaque -> narrowing -> angina/heart attack, then give two treatments.', 'Include both cause and treatments.'],
      recap: 'Fatty plaques narrow coronary arteries, reducing oxygen to heart muscle and causing angina or a heart attack; statins, stents and lifestyle changes treat it.'
    },
    {
      id: 'blood-vessels', sec: 'transport', sp: ['2.68'], diff: 'core',
      title: 'Arteries, veins and capillaries',
      summary: 'Compare the structure and function of arteries, veins and capillaries and relate their adaptations to blood flow and exchange.',
      teach: 'Arteries carry blood away from the heart at high pressure. They have thick muscular and elastic walls, a narrow lumen and no valves (except at the heart base). The elastic fibres stretch when the heart contracts and recoil, smoothing blood flow; muscle contracts to narrow the lumen and control blood flow to organs. Veins carry blood back to the heart at low pressure. They have thin walls with less muscle and elastin, a wide lumen and valves at intervals to prevent backflow; skeletal muscles squeeze veins to help blood move. Capillaries are tiny vessels, about one cell thick, that branch between cells. Their walls are one cell thick, allowing exchange of oxygen, glucose and carbon dioxide by diffusion between blood and tissue. Capillaries have a very narrow lumen, just wide enough for red blood cells to pass in single file, which slows blood flow and increases time for exchange. Capillary walls are permeable, so plasma leaks out to form tissue fluid. Arteries and veins have the same layers (endothelium, elastic, muscle, connective tissue) in different thicknesses.',
      examples: [
        'An artery is compared with a vein. Step 1 the artery has a thick muscular and elastic wall, narrow lumen and high-pressure blood. Step 2 the vein has a thin wall, wide lumen, low pressure and valves. Step 3 the artery carries blood away from the heart; the vein carries blood towards the heart.',
        'Why are capillary walls one cell thick? Step 1 oxygen and glucose must diffuse from blood to cells. Step 2 a one-cell-thick wall gives a short diffusion distance. Step 3 exchange is fast, so cells receive nutrients and oxygen quickly and waste is removed.',
        'A doctor takes blood pressure from an artery. Step 1 the cuff temporarily blocks the artery. Step 2 pressure is released and the reading records the high pressure when the heart contracts (systolic) and the lower pressure when it relaxes (diastolic). Step 3 arteries withstand this high pressure because of their elastic and muscular walls.'
      ],
      terms: [
        ['artery', 'A thick-walled blood vessel that carries blood away from the heart under high pressure.', 'arteries'],
        ['vein', 'A thin-walled blood vessel with valves that carries blood towards the heart under low pressure.', 'veins'],
        ['capillary', 'A tiny one-cell-thick blood vessel where exchange of materials between blood and tissues occurs.', 'capillaries'],
        ['lumen', 'The hollow space inside a blood vessel through which blood flows.', 'lumina']
      ],
      facts: [
        ['Which blood vessels carry blood away from the heart?', 'arteries;artery', 'Arteries carry blood away from the heart at high pressure.', 'Think A for away.'],
        ['Why do veins have valves?', 'to prevent backflow;prevent blood flowing backwards;to keep blood flowing towards the heart', 'Valves in veins prevent backflow because blood is at low pressure.', 'Blood in veins moves slowly at low pressure.'],
        ['Which blood vessels are one cell thick?', 'capillaries;capillary', 'Capillaries have walls one cell thick for diffusion between blood and tissues.', 'They are the site of exchange.'],
        ['Which blood vessel has the thickest muscular wall?', 'artery;arteries', 'Arteries have thick muscular walls to withstand high pressure from the heart.', 'They carry high-pressure blood.']
      ],
      calcs: [
        ['An artery has a lumen diameter of 4 mm. After vasodilation it is 5 mm. Calculate the percentage increase in diameter.', 25, '%', 0.5, '25', 'Increase = 5 - 4 = 1 mm. Percentage increase = 1 / 4 x 100 = 25%.', 'Divide the increase by the original diameter.'],
        ['A capillary is 8 um in diameter. How many capillaries placed side by side would span 1 cm? (1 cm = 10000 um)', 1250, 'capillaries', 0.5, '1250', 'Number = 10000 / 8 = 1250 capillaries.', 'Convert 1 cm to 10000 um, then divide by 8.']
      ],
      choice: ['Which feature of capillaries is most important for efficient exchange?', ['Walls that are one cell thick', 'Thick elastic walls', 'Valves along their length', 'A narrow muscular layer'], 0, 'One-cell-thick capillary walls give a short diffusion distance for gases and nutrients.', 'Exchange needs a short diffusion path.'],
      written: ['Compare the structure and function of arteries, veins and capillaries. (6 marks)', [
        ['arteries carry blood away from the heart at high pressure', ['arteries', 'away', 'high pressure']],
        ['arteries have thick muscular and elastic walls and a narrow lumen', ['thick', 'muscular', 'elastic', 'narrow lumen']],
        ['veins carry blood towards the heart at low pressure', ['veins', 'towards', 'low pressure']],
        ['veins have thin walls, wide lumen and valves to prevent backflow', ['thin', 'wide lumen', 'valves', 'backflow']],
        ['capillaries are tiny vessels with walls one cell thick', ['capillaries', 'one cell', 'thin']],
        ['capillaries allow exchange of oxygen, glucose and carbon dioxide by diffusion', ['exchange', 'diffusion', 'oxygen', 'glucose', 'carbon dioxide']],
        ['capillaries have a narrow lumen so red blood cells pass in single file', ['single file', 'narrow lumen', 'red blood cells']]
      ], 5, 'Arteries carry blood away from the heart at high pressure; they have thick muscular and elastic walls and a narrow lumen. Veins carry blood towards the heart at low pressure; they have thin walls, a wide lumen and valves to prevent backflow. Capillaries are tiny vessels with walls one cell thick, allowing exchange of oxygen, glucose and carbon dioxide by diffusion; their narrow lumen lets red blood cells pass in single file, slowing blood flow.', 'Compare wall, lumen, valves and pressure for each vessel.', 'State which direction blood flows and one structural adaptation for each.'],
      recap: 'Arteries carry high-pressure blood away from the heart, veins return low-pressure blood with valves, and capillaries exchange materials through one-cell-thick walls.'
    },
    {
      id: 'circulation-double', sec: 'transport', sp: ['2.69'], diff: 'core',
      title: 'Double circulation and exercise',
      summary: 'Explain the human double circulation system, trace oxygenated and deoxygenated blood, and describe changes in circulation during exercise.',
      teach: 'Humans have a double circulation: the pulmonary circuit carries blood from the right side of the heart to the lungs and back to the left side, and the systemic circuit carries blood from the left side of the heart to the body and back to the right side. This means oxygenated and deoxygenated blood do not mix, and blood is pumped to the body at high pressure after returning from the lungs. The right ventricle pumps to the lungs at lower pressure, while the left ventricle pumps to the whole body at high pressure. Blood passes through two circuits in one full circulation, so the heart is a double pump. During exercise, muscle cells respire faster and need more oxygen and glucose, and make more carbon dioxide. The brain increases heart rate and stroke volume (cardiac output), and blood vessels to muscles and skin dilate (vasodilation) while those to the gut and kidneys constrict (vasoconstriction). This diverts more blood to muscles and skin, delivering oxygen and glucose and removing carbon dioxide and heat. Pulse rate is a measure of heart rate, felt where an artery lies near the skin, such as the wrist or neck.',
      examples: [
        'Trace oxygen from lungs to a leg muscle. Step 1 oxygenated blood leaves the lungs in the pulmonary vein to the left atrium. Step 2 the left ventricle pumps it into the aorta and around the systemic arteries to the leg. Step 3 in the leg capillary it releases oxygen to muscle cells; deoxygenated blood returns in veins and the vena cava to the right atrium.',
        'During running, blood flow to leg muscles increases. Step 1 muscles produce carbon dioxide and use oxygen faster, lowering oxygen concentration. Step 2 local arterioles to muscles dilate, reducing resistance and increasing blood flow. Step 3 heart rate and stroke volume rise, increasing cardiac output so more oxygen reaches the muscles and more carbon dioxide is removed.',
        'Why is the wall of the left ventricle thicker than the right? Step 1 the left ventricle pumps blood to the whole body through a long circuit with high resistance. Step 2 it needs to generate high pressure. Step 3 the right ventricle pumps only to the lungs, a short circuit needing lower pressure, so its wall is thinner.'
      ],
      terms: [
        ['double circulation', 'A circulatory system with two separate circuits: pulmonary (heart to lungs and back) and systemic (heart to body and back).', ''],
        ['pulmonary circulation', 'The circuit carrying deoxygenated blood from the right side of the heart to the lungs and oxygenated blood back to the left side.', 'pulmonary circuit'],
        ['systemic circulation', 'The circuit carrying oxygenated blood from the left side of the heart to the body and deoxygenated blood back to the right side.', 'systemic circuit'],
        ['cardiac output', 'The volume of blood pumped by one ventricle per minute, equal to stroke volume times heart rate.', '']
      ],
      facts: [
        ['How many circuits make up the human circulation?', 'two;2;double circulation', 'Humans have a double circulation with pulmonary and systemic circuits.', 'It is called double circulation.'],
        ['Which circuit goes from the heart to the lungs and back?', 'pulmonary circulation;pulmonary circuit', 'The pulmonary circuit carries blood from the right side of the heart to the lungs and back to the left side.', 'Think lungs.'],
        ['What happens to blood vessels to muscles during exercise?', 'vasodilation;they dilate;they widen', 'Blood vessels to muscles dilate, increasing blood flow to supply oxygen and glucose.', 'Muscles need more blood.'],
        ['Where can you feel a pulse?', 'wrist;neck;temples;groin;ankle', 'A pulse is felt where an artery lies near the skin, such as the wrist or neck.', 'Find an artery close to the surface.']
      ],
      calcs: [
        ['A runner s cardiac output is 70 cm3/beat x 150 beats/min. Calculate the cardiac output in dm3 per minute (1000 cm3 = 1 dm3).', 10.5, 'dm3/min', 0.05, '10.5', 'Cardiac output = 70 x 150 = 10500 cm3/min. Divide by 1000 = 10.5 dm3/min.', 'Multiply then convert cm3 to dm3 by dividing by 1000.'],
        ['At rest, 5 dm3 of blood flows to muscles per minute. During exercise it rises to 15 dm3 per minute. Calculate the percentage increase.', 200, '%', 0.5, '200', 'Increase = 15 - 5 = 10 dm3/min. Percentage increase = 10 / 5 x 100 = 200%.', 'Divide the increase by the resting flow.']
      ],
      choice: ['Which statement about double circulation is correct?', ['Blood passes through the heart twice in one complete circuit: once for the lungs and once for the body', 'Blood passes through the heart only once in a complete circuit', 'Oxygenated and deoxygenated blood mix in the right atrium', 'The pulmonary circuit carries oxygenated blood from the left ventricle to the lungs'], 0, 'In double circulation, blood goes heart -> lungs -> heart -> body -> heart, so it passes through the heart twice per complete circuit and stays oxygenated and deoxygenated in separate sides.', 'Count how many times blood visits the heart per full circuit.'],
      written: ['Explain what is meant by double circulation and describe how the circulation changes during exercise. (5 marks)', [
        ['pulmonary circuit carries blood from right side of heart to lungs and back to left side', ['pulmonary', 'lungs', 'right side', 'left side']],
        ['systemic circuit carries blood from left side of heart to body and back to right side', ['systemic', 'body', 'left side', 'right side']],
        ['oxygenated and deoxygenated blood do not mix', ['do not mix', 'separate']],
        ['exercise increases heart rate and stroke volume or cardiac output', ['heart rate', 'stroke volume', 'cardiac output']],
        ['blood vessels to muscles dilate and more blood reaches muscles', ['dilate', 'vasodilation', 'more blood', 'muscles']],
        ['this supplies more oxygen and glucose and removes carbon dioxide', ['oxygen', 'glucose', 'carbon dioxide']],
        ['vessels to gut or kidneys constrict to divert blood', ['constrict', 'vasoconstriction', 'gut', 'kidneys']]
      ], 4, 'In double circulation, the pulmonary circuit carries deoxygenated blood from the right side of the heart to the lungs and returns oxygenated blood to the left side. The systemic circuit carries oxygenated blood from the left side to the body and returns deoxygenated blood to the right side, so the two types of blood do not mix. During exercise, heart rate and stroke volume increase, so cardiac output rises. Blood vessels to muscles dilate to deliver more oxygen and glucose and remove carbon dioxide, while vessels to the gut and kidneys constrict to divert blood.', 'Define both circuits, then explain heart rate and vasodilation during exercise.', 'Use pulmonary, systemic, cardiac output and vasodilation.'],
      recap: 'Double circulation keeps oxygenated and deoxygenated blood separate in pulmonary and systemic circuits; exercise raises cardiac output and diverts blood to muscles.'
    }
  ];
});
