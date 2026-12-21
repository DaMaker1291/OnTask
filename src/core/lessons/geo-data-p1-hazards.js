/* AQA GCSE Geography 8035 course, data file 1: Paper 1 The challenge of natural hazards. */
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
      id: 'natural-hazards-and-risk', sec: 'p1-hazards', sp: ['3.1.1.1'], diff: 'foundation',
      title: 'Natural hazards and factors affecting hazard risk',
      summary: 'Learn what a natural hazard is, the main hazard types and the factors that make a hazard more risky for people.',
      teach: 'A natural hazard is a natural event that threatens people, property or the environment. It becomes a disaster when it causes significant damage, injury, loss of life or disruption. Hazard types include tectonic hazards (earthquakes and volcanic eruptions), weather hazards (tropical storms, droughts, floods and heatwaves) and other hazards such as landslides. Hazard risk is the probability that a hazard will affect people. Risk depends on several factors: population density, because more people live in the area; wealth, because richer countries can afford protection, planning and emergency services; climate and geology, which affect the type and strength of hazard; and location, because people near plate margins, coasts or floodplains face more hazards. A world map of earthquake and volcano belts shows that risk is not spread evenly. Compare places using a data table or divided bar chart to describe the pattern and explain the reasons.',
      examples: [
        'A world map shows earthquakes along the Pacific Ring of Fire. Step 1 describe the pattern: earthquakes form narrow belts along plate margins. Step 2 explain it: the Pacific Plate meets neighbouring plates, so stress builds up along those margins. Step 3 compare risk: people living on the Pacific coast face more earthquake and volcano risk than people in central Australia.',
        'A table compares two countries: Country A has 300 people per km2 and good emergency services; Country B has 80 people per km2 and weak emergency services after an earthquake. Step 1 identify risk factors: population density is higher in A, but protection is weaker in B. Step 2 explain the outcome: the same earthquake may cause more deaths in B because buildings collapse and rescue is slow. Step 3 conclude: wealth and protection can matter as much as population density.'
      ],
      terms: [
        ['natural hazard', 'A natural event that threatens people, property or the environment.', 'natural hazards'],
        ['hazard risk', 'The probability that a natural hazard will affect people or places.', 'risk'],
        ['tectonic hazard', 'A hazard caused by movement of the Earth\'s plates, such as an earthquake or volcanic eruption.', 'tectonic hazards'],
        ['atmospheric hazard', 'A weather-related hazard such as a tropical storm, drought, flood or heatwave.', 'weather hazard;weather hazards']
      ],
      facts: [
        ['Describe what is meant by a natural hazard.', 'a natural event that threatens people property or the environment;natural event that threatens people;natural event that threatens life or property', 'A natural hazard is a natural event that threatens people, property or the environment.', 'Think about who or what is at risk.'],
        ['Explain why a natural hazard may become a disaster in a low-income country.', 'weaker buildings and emergency services;poor protection and rescue;poor building quality', 'Weak buildings, poor planning and limited emergency services can turn a natural event into a disaster with many deaths.', 'Link the hazard to wealth and protection.'],
        ['Which factor is likely to increase hazard risk in the same place?', 'higher population density;more people living in the hazard zone', 'More people in a hazard zone means more people and property are exposed to the hazard.', 'Risk depends on exposure as well as the hazard itself.'],
        ['State one physical factor that affects hazard risk.', 'location near a plate margin;climate;geology;relief', 'Location near plate margins, climate, geology and relief can all affect hazard risk.', 'Think about where the hazard happens.']
      ],
      calcs: [
        ['A country has 2.5 million people. A hazard zone contains 50,000 people. Calculate the percentage of the population living in the hazard zone.', 2, '%', 0.1, '2', 'Percentage = 50,000 / 2,500,000 x 100 = 2%.', 'Divide the exposed population by the total population, then multiply by 100.'],
        ['A hazard causes £40 million of damage. Insurance pays £25 million. Calculate the percentage of the damage that is unpaid.', 37.5, '%', 0.1, '37.5', 'Unpaid damage = 40 - 25 = £15 million. Percentage unpaid = 15 / 40 x 100 = 37.5%.', 'Find the unpaid amount first, then divide by the total damage.']
      ],
      choice: ['Evaluate which factor is most likely to increase hazard risk in a low-income country.', ['Poor building quality and limited emergency services', 'A small population living far from plate margins', 'High spending on flood defences and warning systems', 'Strong building codes enforced by the government'], 0, 'Low-income countries often have weaker buildings and less money for protection, planning and emergency response, so the same hazard can cause more deaths.', 'Which option describes low protection and weak response?'],
      written: ['Explain why the same earthquake can have very different effects in a rich country and a poor country. (4 marks)', [
        ['Rich countries can afford earthquake-resistant buildings', ['earthquake-resistant', 'stronger buildings', 'building codes', 'building regulations']],
        ['Rich countries have better emergency services and rescue equipment', ['emergency services', 'rescue', 'ambulance', 'fire service']],
        ['Poor countries may have weak buildings that collapse', ['weak buildings', 'collapse', 'poor building quality']],
        ['Poor countries may have limited planning, training and money for response', ['limited money', 'less money', 'poor planning', 'limited planning', 'lack of training']],
        ['Population density and time of day also affect the number of deaths', ['population density', 'time of day', 'exposure']]
      ], 4, 'Rich countries can afford earthquake-resistant buildings and enforce building codes, so fewer buildings collapse. They also have better emergency services, equipment and training to rescue people quickly. Poor countries may have weaker buildings, poor planning and less money for rescue and repair, so more people die and recovery takes longer. Population density and the time of day can also change the number affected.', 'Compare protection, building quality and emergency response in rich and poor countries.', 'Use both sides: rich country strengths and poor country weaknesses.'],
      recap: 'A natural hazard threatens people or property; hazard risk depends on exposure, wealth, protection, planning and physical location.'
    },
    {
      id: 'chile-earthquake-case-study', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'stretch',
      title: 'Chile 2010 earthquake case study: effects and responses',
      summary: 'HIC tectonic hazard case study: Chile 2010 location, causes, primary and secondary effects, and immediate and long-term responses.',
      caseStudy: true, rich: true, caseStudyName: 'Chile 2010 earthquake (HIC)',
      teach: 'Location: Chile is a long, narrow high-income country (HIC) on the west coast of South America. On 27 February 2010 a magnitude 8.8 earthquake struck offshore near the Maule region, about 325 km south-west of Santiago. The epicentre was shallow, close to the coast, and a tsunami hit coastal towns. Causes: Chile lies on a destructive plate margin. The oceanic Nazca Plate subducts beneath the continental South American Plate. Friction locks the plates; stress builds until the rocks rupture, releasing energy as seismic waves. The offshore rupture also displaced the sea floor and caused a tsunami. Effects: primary effects included collapsed bridges, damaged ports and airports, and about 500 deaths; around 1.5 million people were affected and many homes were damaged. Secondary effects included fires, landslides, a tsunami that destroyed coastal buildings, power cuts and looting. Responses: immediate responses included search and rescue, field hospitals, emergency water and shelter, and international aid. Long-term responses included rebuilding homes, schools and hospitals, stronger building codes, and improved tsunami warning systems. Chile\'s relative wealth, emergency planning and rebuilding made recovery faster than in a low-income country, but poor coastal communities still suffered. Use the map of the plate margin and a table or graph of damage to support your answer.',
      examples: [
        'Location and cause chain (map skill). Map description: Chile is the long, narrow strip on the west coast of South America; the Peru-Chile Trench runs offshore parallel to that coast; arrows show the oceanic Nazca Plate to the west moving east and subducting beneath the continental South American Plate to the east. Step 1 find Chile on this map of South America and mark the Peru-Chile Trench just offshore. Step 2 link it to the destructive margin where the Nazca Plate subducts under the South American Plate. Step 3 complete the chain: friction locks the plates, stress builds, rocks rupture at a shallow focus, seismic waves and a tsunami spread from the epicentre.',
        'Effects table: primary effects are collapsed buildings, damaged roads and ports, and deaths; secondary effects are tsunami damage, fires, landslides, power cuts and business disruption. The case-study figures are about 500 deaths and 1.5 million people affected. Step 1 sort each effect into primary or secondary using the table. Step 2 add the figures, such as about 500 deaths and 1.5 million people affected. Step 3 explain why the tsunami made the secondary effects worse in coastal towns.',
        '9-mark evaluation structure. Point: Chile responded effectively in some ways. Evidence: search and rescue, field hospitals and rapid rebuilding; stricter building codes. Explain: wealth and planning allowed agencies to act quickly. Link: however, coastal towns still suffered from the tsunami and poorer areas recovered slowly. Judgement: responses reduced deaths but did not remove the risk.'
      ],
      terms: [
        ['epicentre', 'The point on the Earth\'s surface directly above the focus of an earthquake.', 'epicentres'],
        ['primary effect', 'An immediate impact caused directly by the earthquake or volcanic eruption, such as collapsed buildings.', 'primary effects'],
        ['secondary effect', 'An impact that happens later or as a result of the primary effects, such as fires, landslides or tsunami damage.', 'secondary effects'],
        ['immediate response', 'An action taken straight after a hazard to save lives and meet basic needs, such as search and rescue.', 'immediate responses']
      ],
      facts: [
        ['Describe where the 2010 Chile earthquake occurred.', 'offshore near the Maule region;west coast of South America;near Santiago;offshore near the maule region on the west coast of south america;on the west coast of south america near the maule region;the earthquake occurred offshore near the maule region on the west coast of south america;off the west coast of south america near the maule region;near the maule region offshore on chile\'s west coast', 'The earthquake occurred offshore near the Maule region on the west coast of South America.', 'Use the location in the case study.'],
        ['Explain why the 2010 Chile earthquake caused a tsunami.', 'the offshore earthquake displaced the sea floor;the sea floor moved and pushed the water;sudden movement of the ocean floor', 'The earthquake ruptured offshore and displaced the sea floor, pushing a large mass of water and forming a tsunami.', 'Link the offshore focus to the movement of water.'],
        ['State one immediate response to the Chile earthquake.', 'search and rescue;field hospitals;emergency shelter;emergency water;international aid', 'Immediate responses included search and rescue, field hospitals, emergency water, shelter and aid.', 'Think about the first days after the earthquake.'],
        ['State one long-term response to the Chile earthquake.', 'rebuilding homes and schools;stronger building codes;tsunami warning system;improved planning', 'Long-term responses included rebuilding homes, schools and hospitals, stronger building codes and better tsunami warnings.', 'Think about recovery over years.']
      ],
      calcs: [
        ['After the 2010 Chile earthquake, a survey found 600 damaged schools. 420 were repaired within two years. Calculate the percentage of the damaged schools repaired.', 70, '%', 0.1, '70', 'Percentage repaired = 420 / 600 x 100 = 70%.', 'Divide the repaired schools by the total damaged schools.'],
        ['A relief agency divided 24,000 litres of clean water equally between 3,000 families. How many litres did each family receive?', 8, 'litres', 0.01, '8', 'Water per family = 24,000 / 3,000 = 8 litres.', 'Share the total litres equally between the families.']
      ],
      choice: ['Evaluate how effective Chile\'s long-term responses were in reducing future earthquake risk.', ['They helped because stronger building codes and tsunami warnings reduced future deaths, but poor coastal areas still faced risk', 'They failed completely because Chile stopped all building rules after 2010', 'They had no effect because Chile is a low-income country with no emergency services', 'They only helped rich families and did not include any rebuilding of schools or hospitals'], 0, 'Chile rebuilt schools and hospitals, enforced stronger building codes and improved tsunami warnings. These reduced risk, but poorer coastal communities still faced hazards and slow recovery.', 'Look for a balanced judgement with a clear reason.'],
      written: ['Evaluate the extent to which Chile\'s responses reduced the effects of the 2010 earthquake. (9 marks)', [
        ['Location and cause: Chile is an HIC on a destructive plate margin near the Maule region', ['chile', 'maule', 'destructive', 'nazca', 'south american']],
        ['Primary and secondary effects: deaths, damaged buildings and ports, tsunami, fires and landslides', ['500 deaths', 'deaths', 'tsunami', 'damaged buildings', 'landslides', 'fires']],
        ['Immediate responses: search and rescue, field hospitals, emergency water, shelter and aid', ['search and rescue', 'field hospitals', 'emergency water', 'shelter', 'aid']],
        ['Long-term responses: rebuilding homes and schools, stronger building codes, tsunami warnings', ['rebuilding', 'building codes', 'tsunami warning', 'rebuilt']],
        ['Evaluation: wealth and planning helped recovery, but coastal and poorer communities still suffered', ['wealth', 'planning', 'poorer', 'coastal', 'still suffered', 'limited']]
      ], 4, 'Chile is an HIC on a destructive plate margin, where the Nazca Plate subducts beneath the South American Plate; the 2010 earthquake struck offshore near the Maule region. Primary effects included deaths and damaged buildings, bridges and ports, while secondary effects included a tsunami, fires and landslides. Immediate responses included search and rescue, field hospitals, emergency water, shelter and international aid. Long-term responses included rebuilding homes and schools, stronger building codes and improved tsunami warnings. These responses reduced deaths and helped recovery because Chile had wealth and planning, but coastal and poorer communities still suffered and some rebuilding was slow.', 'Use point, evidence, explain and link. Finish with a clear judgement.', 'Give evidence for both success and limits before your judgement.'],
      recap: 'Chile 2010 was a magnitude 8.8 earthquake on a destructive margin; it caused deaths, building damage and a tsunami, and responses included rescue, rebuilding and stronger codes.'
    },
    {
      id: 'plate-tectonics', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'core',
      title: 'Plate tectonics and the structure of the Earth',
      summary: 'Learn the layers of the Earth and how convection currents, slab pull and ridge push move tectonic plates.',
      teach: 'The Earth has three main layers: the thin solid crust, the thick semi-molten mantle, and the dense core (outer core liquid, inner core solid). The crust and the rigid upper mantle form the lithosphere, which is broken into tectonic plates. A map of the plates shows large plates such as the Pacific and Eurasian plates, and smaller plates such as the Nazca and Caribbean plates. Plates are made of either thick, less dense continental crust or thin, denser oceanic crust. They move because heat from the core drives convection currents in the mantle. At mid-ocean ridges, ridge push helps move plates apart; at subduction zones, the sinking dense slab pulls the plate down as slab pull. These processes move plates a few centimetres per year and cause earthquakes and volcanoes at their boundaries.',
      examples: [
        'Plate boundary map (described): the Pacific Plate is the large plate in the centre; along its western and northern edges it meets the Eurasian and Indo-Australian plates, and along its eastern edge it meets the Nazca, Cocos and North American plates. The Ring of Fire is the narrow belt of earthquakes and volcanoes that follows these Pacific plate edges. Step 1 locate the Pacific Plate and the Ring of Fire using this map. Step 2 name the plates it meets, such as the Eurasian and Indo-Australian plates. Step 3 describe the pattern: most earthquakes and volcanoes form narrow belts along plate edges, not in the middle of plates.',
        'Using a diagram of the Earth. Step 1 label the crust, mantle, outer core and inner core. Step 2 mark convection currents rising in the mantle and sinking at subduction zones. Step 3 explain the link: heat from the core drives convection, which drags the plates slowly across the surface.'
      ],
      terms: [
        ['lithosphere', 'The rigid outer layer of the Earth made of the crust and the upper mantle, broken into tectonic plates.', 'lithosphere plate'],
        ['tectonic plate', 'A large slab of lithosphere that moves slowly over the semi-molten mantle.', 'tectonic plates'],
        ['convection current', 'A circular movement in the mantle caused by heat from the core, which helps move tectonic plates.', 'convection currents'],
        ['slab pull', 'The force that pulls a sinking oceanic plate downwards at a destructive margin, dragging the rest of the plate with it.', 'slab pull force']
      ],
      facts: [
        ['Describe the structure of the Earth.', 'crust mantle outer core inner core;thin crust with thick mantle and dense core;thin crust semi molten mantle dense core;crust mantle core;the earth has a thin crust a thick semi molten mantle and a dense core;the earth has a thin crust a thick semi-molten mantle and a dense core;the earth has a thin solid crust a thick semi molten mantle and a dense core;a thin crust a thick semi molten mantle and a dense core;thin crust semi-molten mantle dense core;the earth is made of a thin crust a thick mantle and a dense core;the earth has a thin crust a thick mantle and a dense core;thin crust thick mantle dense core;thin crust thick semi molten mantle dense core with liquid outer core solid inner core;earth has three main layers crust mantle core', 'The Earth has a thin crust, a thick semi-molten mantle and a dense core with a liquid outer part and solid inner part.', 'Think of the layers from outside to inside.'],
        ['Explain what causes tectonic plates to move.', 'convection currents in the mantle;slab pull;ridge push;heat from the core', 'Heat from the core drives convection currents in the mantle, and slab pull or ridge push also move the plates.', 'Link heat in the mantle to plate movement.'],
        ['State the layer of the Earth below the crust.', 'mantle', 'The mantle lies directly below the crust.', 'It is thick and semi-molten.'],
        ['Compare oceanic crust with continental crust.', 'oceanic crust is thinner and denser;continental crust is thicker and less dense', 'Oceanic crust is thin and dense, while continental crust is thick and less dense.', 'Think about thickness and density.'],
      ],
      calcs: [
        ['A tectonic plate moves 5 cm per year. How many metres does it move in 100 years?', 5, 'metres', 0.01, '5', 'Distance = 5 cm x 100 years = 500 cm = 5 metres.', 'Convert centimetres to metres at the end.'],
        ['A map has a scale of 1 cm to 100 km. Two places on a plate boundary are 4.5 cm apart on the map. How many kilometres apart are they?', 450, 'km', 0.5, '450', 'Distance = 4.5 x 100 = 450 km.', 'Multiply the map distance by the scale value.']
      ],
      choice: ['Evaluate which statement best explains why tectonic plates move.', ['Heat from the core drives convection currents in the mantle, with slab pull and ridge push also helping', 'Ocean waves push the plates across the surface each day', 'The plates float on top of the atmosphere', 'Magnetism alone pulls all plates towards the equator'], 0, 'Convection currents in the mantle, driven by heat from the core, move the plates; slab pull and ridge push add to the movement.', 'Look for a process that happens inside the Earth.'],
      written: ['Explain how the structure of the Earth causes tectonic plates to move. (4 marks)', [
        ['The Earth has a crust and a semi-molten mantle above a hot core', ['core', 'mantle', 'crust']],
        ['Heat from the core creates convection currents in the mantle', ['convection currents', 'convection']],
        ['The currents drag or move the lithosphere and tectonic plates', ['drag', 'tectonic plates', 'lithosphere']],
        ['Slab pull at subduction zones and ridge push at ridges also move plates', ['slab pull', 'ridge push']]
      ], 3, 'The Earth has a thin crust and a thick semi-molten mantle above a hot core. Heat from the core creates convection currents in the mantle, which drag the lithosphere and move the tectonic plates. Slab pull at subduction zones and ridge push at mid-ocean ridges also move the plates.', 'Start with the layers, then link heat to currents and currents to plate movement.', 'Name the layers and both driving forces.'],
      recap: 'The lithosphere is broken into plates that move because of mantle convection currents, slab pull and ridge push.'
    },
    {
      id: 'plate-margins', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'core',
      title: 'Constructive, destructive and conservative plate margins',
      summary: 'Compare the three plate margin types, the processes at each and the landforms and hazards they create.',
      teach: 'At a constructive plate margin, plates move apart, magma rises to fill the gap and new crust forms. This creates mid-ocean ridges, rift valleys and shield volcanoes with gentle sides. At a destructive margin, a denser oceanic plate subducts beneath a continental or younger oceanic plate. Friction and melting generate sticky magma, so eruptions are explosive and form composite volcanoes and deep ocean trenches. At a conservative margin, plates slide past each other. Crust is neither created nor destroyed, so there are strong earthquakes but usually no volcanoes. A map of plate margins shows these types around the world, such as the Mid-Atlantic Ridge (constructive), the Peru-Chile Trench (destructive) and the San Andreas Fault (conservative). The type of margin controls the kind of hazard and landform a place experiences.',
      examples: [
        'Comparing margins with a table. Step 1 make columns for constructive, destructive and conservative margins. Step 2 add plate movement, landforms and hazards. Step 3 use the table to describe one difference: destructive margins produce explosive volcanoes and trenches, while conservative margins produce earthquakes without volcanoes.',
        'Map question. Step 1 find the Nazca and South American plates on a map. Step 2 identify their boundary as destructive because the oceanic Nazca Plate is subducting. Step 3 explain that this creates a deep trench, composite volcanoes in the Andes and powerful earthquakes.',
        'Diagram question. Step 1 sketch two plates moving apart at a constructive margin. Step 2 label rising magma and the mid-ocean ridge. Step 3 explain why the lava is runny and the volcano has gentle sides: magma reaches the surface easily with little trapped gas.'
      ],
      terms: [
        ['constructive margin', 'A plate boundary where plates move apart and new crust is formed as magma rises.', 'constructive margin;divergent margin'],
        ['destructive margin', 'A plate boundary where a denser oceanic plate subducts beneath another plate and is melted.', 'destructive margin;convergent margin'],
        ['conservative margin', 'A plate boundary where two plates slide past each other, causing earthquakes but usually no volcanoes.', 'conservative margin;transform margin'],
        ['subduction', 'The sinking of a denser oceanic plate beneath a less dense plate at a destructive margin.', 'subducting']
      ],
      facts: [
        ['Describe what happens at a constructive plate margin.', 'plates move apart and magma rises;new crust forms;mid-ocean ridge or rift valley forms', 'Plates move apart, magma rises to fill the gap and new crust forms, often as a mid-ocean ridge or rift valley.', 'Think about plates moving away from each other.'],
        ['Explain why volcanoes form at destructive plate margins.', 'the oceanic plate subducts and melts;magma rises through the continental plate;friction and melting create sticky magma', 'The dense oceanic plate subducts, melts and creates magma that rises to the surface, forming composite volcanoes.', 'Follow the plate down and the magma up.'],
        ['State the margin type where plates slide past each other.', 'conservative;conservative margin', 'A conservative margin is where plates slide past each other.', 'It causes earthquakes but usually no volcanoes.'],
        ['Describe one landform found at a constructive margin.', 'mid-ocean ridge;rift valley;shield volcano', 'Constructive margins form mid-ocean ridges, rift valleys and shield volcanoes.', 'Think of new crust forming on the ocean floor.'],
      ],
      calcs: [
        ['Two plates move apart at 3 cm per year at a constructive margin. How many metres apart are they after 200 years?', 6, 'metres', 0.01, '6', 'Distance = 3 cm x 200 = 600 cm = 6 metres.', 'Convert centimetres to metres.'],
        ['An oceanic plate subducts at 6 cm per year. How many metres does it move in 500 years?', 30, 'metres', 0.05, '30', 'Distance = 6 cm x 500 = 3,000 cm = 30 metres.', 'Multiply by 500, then convert to metres.']
      ],
      choice: ['Evaluate which plate margin is most likely to produce explosive volcanic eruptions.', ['A destructive margin where an oceanic plate subducts beneath a continental plate', 'A constructive margin where plates move apart and runny lava rises', 'A conservative margin where plates slide past each other', 'A margin in the middle of a continent with no plate movement'], 0, 'At a destructive margin, subduction produces sticky magma with trapped gas, so eruptions are more explosive.', 'Explosive eruptions need sticky magma, which forms at subduction zones.'],
      written: ['Explain the differences between constructive, destructive and conservative plate margins. (6 marks)', [
        ['Constructive margins have plates moving apart with magma rising to form new crust', ['constructive', 'move apart', 'magma rises', 'new crust']],
        ['Destructive margins have oceanic plate subducting and melting', ['destructive', 'subduct', 'melting']],
        ['Destructive margins form explosive composite volcanoes and deep trenches', ['explosive', 'composite', 'trench']],
        ['Conservative margins have plates sliding past each other and cause earthquakes without volcanoes', ['conservative', 'slide past', 'no volcanoes', 'earthquakes']],
        ['A named example can support each margin type', ['mid-atlantic ridge', 'nazca', 'san andreas', 'peru-chile']]
      ], 4, 'At constructive margins plates move apart and magma rises to form new crust, creating mid-ocean ridges, rift valleys and shield volcanoes, as at the Mid-Atlantic Ridge. At destructive margins an oceanic plate subducts and melts, creating sticky magma, deep trenches and explosive composite volcanoes, as at the Peru-Chile Trench. At conservative margins plates slide past each other, causing earthquakes but usually no volcanoes, as at the San Andreas Fault.', 'Describe each margin in turn, then compare hazards and landforms.', 'Cover all three types and add a named example.'],
      recap: 'Constructive margins create new crust, destructive margins subduct and produce explosive volcanoes, and conservative margins slide past each other.'
    },
    {
      id: 'earthquakes-volcanoes', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'core',
      title: 'Earthquakes and volcanoes: processes and effects',
      summary: 'Learn how earthquakes and volcanoes form, the key features of each, and why their primary and secondary effects differ.',
      teach: 'An earthquake is a sudden release of energy when rocks along a fault or plate margin snap. The focus is the point underground where the rupture happens, and the epicentre is the point on the surface directly above it. Seismic waves spread out from the focus; a seismometer records them and the earthquake is given a magnitude. A volcano forms where magma reaches the surface through a vent. A diagram of a volcano shows the magma chamber, main vent, crater, lava flows and layers of ash and lava that build a composite cone. Primary effects happen immediately, such as collapsed buildings, cracked roads, fatalities and destroyed crops. Secondary effects follow later, such as fires, landslides, tsunami, disease and disruption to transport and power. The strength of shaking, depth of focus, building quality, population density and emergency planning all affect how damaging an earthquake or eruption is.',
      examples: [
        'Using a volcano diagram. Step 1 label the magma chamber, main vent and crater. Step 2 add a pyroclastic flow and ash cloud on the flank. Step 3 explain how each feature can cause a hazard: lava burns and buries, ash collapses roofs and disrupts airports, and pyroclastic flows kill quickly.',
        'Sorting effects into a table. Step 1 draw two columns, primary and secondary. Step 2 put collapsed buildings, deaths and cracked roads in primary. Step 3 put fires, landslides, disease and power cuts in secondary, then explain that secondary effects are often caused by damage to infrastructure and services.',
        'Seismometer graph question. Step 1 identify the first arrivals as P waves and the later, larger arrivals as S waves. Step 2 note that the greater the time gap, the further away the earthquake. Step 3 explain why the graph helps scientists estimate magnitude and location.'
      ],
      terms: [
        ['focus', 'The point underground where an earthquake begins when rocks rupture along a fault.', 'earthquake focus'],
        ['seismometer', 'An instrument that detects and records seismic waves from an earthquake.', 'seismometers;seismograph'],
        ['magnitude', 'A measure of the amount of energy released by an earthquake.', 'earthquake magnitude'],
        ['pyroclastic flow', 'A fast-moving current of hot gas, ash and rock that flows down the side of a volcano.', 'pyroclastic flows']
      ],
      facts: [
        ['Describe the difference between the focus and the epicentre of an earthquake.', 'the focus is underground where rocks rupture;the epicentre is on the surface directly above the focus', 'The focus is underground where the rupture happens; the epicentre is on the surface directly above it.', 'One is underground and one is on the surface.'],
        ['Explain why earthquakes can cause secondary effects.', 'fires from broken gas pipes;landslides on steep slopes;tsunami from sea floor movement;disease from damaged water supplies', 'Secondary effects such as fires, landslides, tsunami and disease happen after the shaking damages pipes, slopes, coasts and services.', 'Think about what happens after the ground stops shaking.'],
        ['State the instrument used to record seismic waves.', 'seismometer;seismograph', 'A seismometer or seismograph records seismic waves.', 'It produces a seismogram trace.'],
        ['Describe one primary effect of a volcanic eruption.', 'lava flows destroy buildings;ash falls on buildings and roads;pyroclastic flows kill people', 'Primary effects include lava flows destroying buildings, ash falling on towns and pyroclastic flows killing people.', 'Primary means caused directly and immediately.'],
      ],
      calcs: [
        ['A seismometer records a 40 second gap between the P wave and S wave arrivals. If each second of gap represents 8 km, how far is the epicentre?', 320, 'km', 0.5, '320', 'Distance = 40 x 8 = 320 km.', 'Multiply the time gap by the distance per second.'],
        ['A pyroclastic flow travels 12 km down a volcano in 4 minutes. What is its average speed in km per minute?', 3, 'km per minute', 0.01, '3', 'Speed = 12 / 4 = 3 km per minute.', 'Divide distance by time.']
      ],
      choice: ['Evaluate which situation is likely to cause the most earthquake damage.', ['A shallow-focus earthquake beneath a densely populated city with weak buildings', 'A deep-focus earthquake beneath an empty desert with strong rock', 'A small earthquake under the ocean far from any coast', 'A deep-focus earthquake in a city with earthquake-resistant buildings'], 0, 'Shallow shaking, high population density and weak buildings combine to cause the most deaths and damage.', 'Combine strong shaking with many exposed people and poor buildings.'],
      written: ['Explain why an earthquake can cause both primary and secondary effects. (4 marks)', [
        ['Primary effects are immediate, such as deaths and collapsed buildings', ['primary', 'collapsed buildings', 'deaths']],
        ['Secondary effects follow later, such as fires from broken gas pipes', ['secondary', 'fires', 'gas pipes']],
        ['Ground shaking can trigger landslides or tsunami', ['landslides', 'tsunami']],
        ['Damage to water and power services can cause disease and disruption', ['disease', 'power', 'water supplies']]
      ], 3, 'Primary effects are immediate, such as deaths and collapsed buildings caused directly by ground shaking. Secondary effects follow later, such as fires from broken gas pipes, landslides on weakened slopes and tsunami triggered by sea floor movement. Damage to water and power services can also cause disease and long disruption.', 'Give one primary and two secondary effects, then explain the link.', 'Use the words immediate and later.'],
      recap: 'Earthquakes release energy from a focus underground and are recorded by seismometers; volcanoes erupt magma through vents; both cause primary and secondary effects.'
    },
    {
      id: 'tectonic-effects-responses', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'foundation',
      title: 'Tectonic hazard effects and responses',
      summary: 'Learn the difference between primary and secondary effects and between immediate and long-term responses to tectonic hazards.',
      teach: 'Tectonic hazards cause effects that can be sorted into primary and secondary. Primary effects happen immediately from the hazard: buildings collapse, roads crack, people are injured or killed, and crops and water pipes are damaged. Secondary effects happen later as a result: fires start from broken gas pipes, landslides block roads on steep slopes, tsunami floods coasts, and disease spreads when clean water is lost. Responses can also be sorted. Immediate responses happen in the first hours and days: search and rescue, medical treatment, emergency shelter, food and water, and trying to restore power and communications. Long-term responses happen over months and years: rebuilding homes, schools and hospitals, improving building codes, strengthening emergency planning, and restoring livelihoods. A table comparing effects and responses helps answer exam questions. A map of damaged areas can show which places need aid first. The same hazard can have very different effects depending on wealth, building quality, population density and the speed of the response.',
      examples: [
        'Sorting table. Step 1 make two rows, effects and responses, and two columns, immediate and longer term. Step 2 place collapsed bridges and rescue in the immediate row and fires and rebuilding in the longer-term row. Step 3 use the table to describe how responses reduce the secondary effects.',
        'Photo interpretation. Step 1 describe what the photograph shows, such as rubble and temporary tents. Step 2 infer two needs: shelter and medical care. Step 3 link each need to a response, such as emergency tents and field hospitals.'
      ],
      terms: [
        ['primary effect', 'An immediate impact caused directly by the hazard, such as collapsed buildings or deaths.', 'primary effects'],
        ['secondary effect', 'An impact that happens later or as a result of primary damage, such as fires or disease.', 'secondary effects'],
        ['immediate response', 'An action taken straight after a hazard to save lives and meet basic needs.', 'immediate responses'],
        ['long-term response', 'An action taken over months or years to rebuild, recover and reduce future risk.', 'long-term responses']
      ],
      facts: [
        ['Describe two primary effects of an earthquake.', 'collapsed buildings and deaths;damaged roads and water pipes;injuries', 'Primary effects include collapsed buildings, deaths, injuries and damaged roads or water pipes.', 'Think of immediate damage from shaking.'],
        ['Explain why secondary effects can be worse than primary effects.', 'fires spread after gas pipes break;disease spreads through dirty water;landslides block rescue routes;tsunami floods coastal areas', 'Secondary effects can be worse because fires spread, disease spreads through dirty water, and landslides or tsunami can cut off rescue for days.', 'Think about chains of events after the shaking.'],
        ['State two immediate responses to an earthquake.', 'search and rescue;medical treatment;emergency shelter;food and clean water;restoring power', 'Immediate responses include search and rescue, medical treatment, emergency shelter, food, clean water and restoring power.', 'These happen in the first hours and days.'],
        ['Describe one long-term response to a tectonic hazard.', 'rebuilding homes and schools;stronger building codes;improved emergency planning;restoring livelihoods', 'Long-term responses include rebuilding homes and schools, stronger building codes and improved emergency planning.', 'Think about recovery over years.'],
      ],
      calcs: [
        ['A town has 12,000 homes. An earthquake damages 25% of them. How many homes are damaged?', 3000, 'homes', 1, '3000', 'Damaged homes = 12,000 x 0.25 = 3,000.', 'Change 25% to 0.25, then multiply by 12,000.'],
        ['An emergency plan provides 1.5 litres of water per person per day for 5 days to 800 people. How many litres are needed in total?', 6000, 'litres', 1, '6000', 'Total = 1.5 x 5 x 800 = 6,000 litres.', 'Multiply litres per person by days and people.']
      ],
      choice: ['Evaluate the most effective long-term response to reduce deaths in a future earthquake.', ['Enforcing earthquake-resistant building codes and training emergency services', 'Sending search and rescue teams after the earthquake has already struck', 'Providing emergency tents for survivors after the event', 'Handing out food parcels in the first week after the event'], 0, 'Building codes and emergency training act before the next earthquake and protect large numbers of people, while rescue, tents and food are immediate responses.', 'Long-term means reducing risk before the next hazard.'],
      written: ['Explain how immediate and long-term responses reduce the effects of tectonic hazards. (4 marks)', [
        ['Immediate responses save lives, such as search and rescue and medical treatment', ['immediate', 'search and rescue', 'medical']],
        ['Immediate responses provide shelter, food and clean water', ['shelter', 'food', 'clean water']],
        ['Long-term responses rebuild homes, schools and infrastructure', ['rebuild', 'homes', 'schools']],
        ['Long-term responses improve building codes and planning to reduce future risk', ['building codes', 'planning', 'future risk']]
      ], 3, 'Immediate responses save lives, such as search and rescue, medical treatment, emergency shelter, food, clean water and restoring power. Long-term responses rebuild homes, schools, hospitals and infrastructure, and improve building codes and emergency planning to reduce losses in future hazards.', 'Separate immediate actions from long-term actions, then link each to reducing effects.', 'Use one immediate and one long-term point at least.'],
      recap: 'Primary effects are immediate and secondary effects follow later; immediate responses save lives and long-term responses rebuild and reduce future risk.'
    },
    {
      id: 'nepal-earthquake-case-study', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'stretch',
      title: 'Nepal 2015 earthquake case study: effects and responses',
      summary: 'LIC tectonic hazard case study: Nepal 2015 location, causes, effects and responses, and how development level affected impacts.',
      caseStudy: true, rich: true, caseStudyName: 'Nepal 2015 earthquake (LIC)',
      teach: 'Location: Nepal is a low-income country (LIC) in South Asia, between India and China, with high mountains including the Himalayas. On 25 April 2015 a magnitude 7.8 earthquake struck near Gorkha, about 80 km north-west of Kathmandu, with a shallow focus. Causes: Nepal lies on a destructive plate margin where the Indian Plate collides with and subducts beneath the Eurasian Plate. Stress built up along the collision zone and was released suddenly, sending seismic waves through weak, steep mountain terrain; aftershocks followed, and the shaking triggered a deadly avalanche on Mount Everest. Effects: over 8,800 people died and more than 20,000 were injured. Primary effects included collapsed homes, damaged heritage buildings and temples, blocked roads and destroyed schools and hospitals. Secondary effects included landslides, aftershocks, avalanches, loss of tourism income and disruption to water and power. Responses: immediate responses included search and rescue by local people and international teams, emergency shelter, food, medical aid and helicopters delivering supplies. Long-term responses included rebuilding homes and schools, cash-for-work schemes, reopening trekking routes and international aid, but remote mountain villages recovered slowly because roads were poor and the government had limited money. A map of the epicentre and an aid table show why remoteness and development level made the disaster worse. Compare Nepal with Chile 2010 to evaluate the role of wealth.',
      examples: [
        'Map description. Step 1 locate Gorkha and Kathmandu on a map of Nepal. Step 2 mark the collision zone between the Indian and Eurasian plates. Step 3 describe why the epicentre was close to densely populated Kathmandu and explain why steep mountain roads made rescue difficult.',
        'Effects table. Step 1 list primary effects such as collapsed homes, damaged temples, blocked roads and deaths. Step 2 list secondary effects such as landslides, avalanches, lost tourism and disease risk. Step 3 rank the effects and explain why remote villages suffered most.',
        '9-mark comparison structure. Point: level of development made Nepal more vulnerable. Evidence: weak buildings, narrow roads and limited rescue equipment. Explain: aid and helicopters helped, but remote areas were cut off. Link to Chile: Chile is a richer HIC with stronger building codes and faster rebuilding. Judgement: wealth reduced impacts in Chile, but geography and remoteness also mattered in Nepal.'
      ],
      terms: [
        ['shallow focus', 'An earthquake focus close to the Earth surface, which produces stronger shaking at the epicentre.', 'shallow earthquake focus'],
        ['aftershock', 'A smaller earthquake that follows a larger earthquake in the same area.', 'aftershocks'],
        ['unreinforced masonry', 'Buildings made of brick or stone without steel reinforcement, which easily crack or collapse in earthquakes.', 'weak masonry buildings'],
        ['international aid', 'Help such as money, equipment, experts or supplies sent from other countries after a disaster.', 'foreign aid']
      ],
      facts: [
        ['Describe where the 2015 Nepal earthquake occurred.', 'near Gorkha;north-west of Kathmandu;in the Himalayas', 'It struck near Gorkha, about 80 km north-west of Kathmandu in Nepal.', 'Use the case study location.'],
        ['Explain why the earthquake triggered an avalanche on Mount Everest.', 'ground shaking loosened snow and ice;steep mountain slopes', 'Strong shaking loosened snow and ice on steep mountain slopes, causing an avalanche.', 'Link shaking to steep, snow-covered slopes.'],
        ['State one primary effect of the Nepal earthquake.', 'collapsed homes;damaged temples;deaths;blocked roads;damaged schools', 'Primary effects included collapsed homes, damaged temples, deaths and blocked roads.', 'Immediate damage from shaking.'],
        ['State one long-term response to the Nepal earthquake.', 'rebuilding homes and schools;reopening trekking routes;cash-for-work schemes;international aid', 'Long-term responses included rebuilding homes and schools, reopening trekking routes and cash-for-work schemes.', 'Think about recovery over years.'],
      ],
      calcs: [
        ['An aid fund raised 480 million US dollars. 60% was spent on rebuilding. How many million US dollars were spent on rebuilding?', 288, 'million US dollars', 0.5, '288', 'Rebuilding = 480 x 0.60 = 288 million US dollars.', 'Find 60% of 480.'],
        ['An aid agency gave 4.5 million litres of water equally to 15,000 families. How many litres did each family receive?', 300, 'litres', 1, '300', 'Water per family = 4,500,000 / 15,000 = 300 litres.', 'Divide total litres by the number of families.']
      ],
      choice: ['Evaluate how far Nepal\'s level of development made the 2015 earthquake worse.', ['It made the disaster worse because many buildings were weakly built and the government had limited money for rescue, but remoteness and steep terrain also mattered', 'It had no effect because earthquakes are purely natural events', 'Nepal was not affected because it is a high-income country with strong building codes', 'Level of development only mattered after the earthquake, not before it'], 0, 'Weak buildings and limited government money made Nepal more vulnerable, while steep terrain and remote villages also slowed rescue and recovery.', 'Choose the balanced answer that links development to impacts.'],
      written: ['Evaluate the extent to which the level of development affected the impacts of the 2015 Nepal earthquake. (9 marks)', [
        ['Location and cause: Nepal is an LIC near Gorkha on the collision zone of the Indian and Eurasian plates', ['nepal', 'lic', 'gorkha', 'indian', 'eurasian', 'collision']],
        ['Primary effects: deaths, collapsed homes and temples, blocked roads', ['deaths', 'collapsed', 'temples', 'blocked roads']],
        ['Secondary effects: landslides, avalanches, lost tourism income and disrupted services', ['landslides', 'avalanche', 'tourism', 'water']],
        ['Responses: local and international search and rescue, shelter, aid, rebuilding and cash-for-work', ['search and rescue', 'aid', 'shelter', 'rebuilding', 'cash-for-work']],
        ['Evaluation: weak buildings and limited money increased impacts, but remoteness and steep terrain also slowed recovery', ['weak buildings', 'limited money', 'remote', 'steep', 'terrain', 'slowed']]
      ], 4, 'Nepal is an LIC near Gorkha on the collision zone of the Indian and Eurasian plates. Primary effects included deaths, collapsed homes and temples and blocked roads, while secondary effects included landslides, avalanches, lost tourism income and disrupted water and power. Immediate responses included local and international search and rescue, shelter, food and medical aid, and long-term responses included rebuilding homes and schools, cash-for-work and reopening trekking routes. Weak buildings and limited government money increased the impacts, but remote mountain villages and steep terrain also slowed rescue and recovery, so development was important but not the only factor.', 'Compare vulnerability, response and geography, then give a clear judgement.', 'Use evidence on both development and terrain before judging.'],
      recap: 'Nepal 2015 was a magnitude 7.8 earthquake near Gorkha on a collision margin; it killed over 8,800 people and responses combined local and international aid with long-term rebuilding.'
    },
    {
      id: 'global-atmospheric-circulation', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'core',
      title: 'Global atmospheric circulation and pressure belts',
      summary: 'Learn how Hadley, Ferrel and Polar cells, pressure belts and surface winds transfer heat around the world.',
      teach: 'Heating from the Sun is strongest near the equator because insolation arrives at a high angle and is concentrated over a smaller area. At the poles, the same energy is spread over a larger area and travels through more atmosphere, so the surface is colder. This uneven heating drives global atmospheric circulation. A diagram shows three cells in each hemisphere: the Hadley cell near the equator, where warm air rises at the equatorial low-pressure belt, flows polewards high in the atmosphere and sinks at about 30 degrees latitude; the Ferrel cell between about 30 and 60 degrees; and the Polar cell between 60 degrees and the pole. Sinking air at 30 degrees creates high pressure and dry conditions, while rising air at 60 degrees creates low pressure. Surface winds blow from high to low pressure and are deflected by the Coriolis effect: trade winds blow towards the equator, westerlies blow towards the poles between 30 and 60 degrees, and polar easterlies blow away from the poles. A world map of pressure belts and deserts shows why many hot deserts lie around 30 degrees latitude.',
      examples: [
        'Using a circulation diagram. Step 1 start at the equator and mark rising air. Step 2 follow the upper air towards 30 degrees and mark sinking air. Step 3 complete the loop back towards the equator and explain that this Hadley cell creates the trade winds and the dry belts at 30 degrees.',
        'Map question. Step 1 find the Sahara, Arabian and Thar deserts on a world map. Step 2 note that they lie around the Tropic of Cancer near 30 degrees north. Step 3 explain the link: sinking air in the Hadley and Ferrel cells suppresses rainfall and creates high pressure and dry conditions.'
      ],
      terms: [
        ['atmospheric circulation', 'The large-scale movement of air around the world that transfers heat from the equator towards the poles.', 'global atmospheric circulation'],
        ['Hadley cell', 'A circulation cell near the equator where warm air rises, flows polewards and sinks at about 30 degrees latitude.', 'Hadley cells'],
        ['Coriolis effect', 'The deflection of moving air caused by the rotation of the Earth, curving it to the right in the Northern Hemisphere.', 'Coriolis force'],
        ['pressure belt', 'A zone of high or low atmospheric pressure created by rising or sinking air.', 'pressure belts']
      ],
      facts: [
        ['Describe the circulation of air in a Hadley cell.', 'warm air rises at the equator;air flows polewards high up;air sinks at about 30 degrees;air returns towards the equator as trade winds', 'Warm air rises at the equator, flows polewards high in the atmosphere, sinks at about 30 degrees and returns towards the equator as trade winds.', 'Start with rising air at the equator.'],
        ['Explain why high pressure forms at about 30 degrees north and south.', 'air sinks at 30 degrees;sinking air warms and holds moisture;high pressure and dry conditions', 'Air sinks at about 30 degrees, warms as it descends, and creates high pressure and dry conditions.', 'Sinking air is linked to high pressure.'],
        ['State the direction from which the north-east trade winds blow.', 'north-east;from the north-east', 'The north-east trade winds blow from the north-east towards the equator.', 'Think of the name of the wind.'],
        ['Describe how ocean currents help transfer heat.', 'warm water moves from the equator towards the poles;cold water returns;currents carry heat away from the tropics', 'Warm surface currents carry heat from the equator towards the poles, while cold currents return cooler water towards the equator.', 'Think of the Gulf Stream or North Atlantic Drift.'],
      ],
      calcs: [
        ['The Sun supplies 400 W/m2 of energy at the equator and 100 W/m2 at the pole. How many times more energy does the equator receive?', 4, 'times', 0.01, '4', '400 / 100 = 4 times.', 'Divide equatorial energy by polar energy.'],
        ['Air rising in a Hadley cell cools at 6.5 degrees C per km. How many degrees does it cool when it rises 12 km?', 78, 'degrees C', 0.5, '78', 'Cooling = 6.5 x 12 = 78 degrees C.', 'Multiply the cooling rate by the height.']
      ],
      choice: ['Evaluate why equatorial regions are hotter than the poles.', ['The Sun is higher in the sky at the equator, so energy is more concentrated and passes through less atmosphere', 'The equator is closer to the Sun at night', 'The poles receive more direct sunlight but lose it to ocean currents', 'The Coriolis effect directs all heat towards the poles'], 0, 'Near the equator, sunlight arrives at a high angle, concentrating energy on a small area, while at the poles it is spread over more ground and travels through more atmosphere.', 'Think about the angle and concentration of sunlight.'],
      written: ['Explain how global atmospheric circulation transfers heat from the equator to the poles. (6 marks)', [
        ['The equator receives more concentrated solar energy than the poles', ['equator', 'concentrated', 'solar energy']],
        ['Warm air rises at the equator and flows polewards in the Hadley cell', ['warm air rises', 'hadley', 'flows polewards']],
        ['Air sinks at about 30 degrees and returns towards the equator as trade winds', ['sinks', '30 degrees', 'trade winds']],
        ['Ferrel and Polar cells and surface winds carry heat further towards the poles', ['ferrel', 'polar', 'westerlies']],
        ['Ocean currents also move warm water from the tropics towards the poles', ['ocean currents', 'warm water', 'coriolis']]
      ], 4, 'The equator receives more concentrated solar energy than the poles. Warm air rises at the equator and flows polewards in the Hadley cell, sinks at about 30 degrees and returns towards the equator as trade winds. Ferrel and Polar cells and surface winds such as the westerlies carry heat further towards the poles, while ocean currents also move warm water from the tropics towards the poles.', 'Describe the cells in order from equator to pole, then add winds and ocean currents.', 'Mention the Coriolis effect and ocean currents for the top level.'],
      recap: 'Uneven solar heating drives Hadley, Ferrel and Polar cells, creating pressure belts and winds that carry heat polewards.'
    },
    {
      id: 'tropical-storm-formation', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'core',
      title: 'Tropical storm formation and global distribution',
      summary: 'Learn the conditions needed for tropical storms to form and why they form in some places and not others.',
      teach: 'Tropical storms are intense low-pressure weather systems that form over warm tropical oceans. They are called hurricanes in the Atlantic, typhoons in the Pacific and cyclones in the Indian Ocean. A world map shows that they form in bands between about 5 and 30 degrees latitude, but not at the equator itself. Formation needs several conditions: sea surface temperature above 27 degrees C, usually to a depth of about 50 metres, which supplies heat and moisture; a low-pressure disturbance that starts rising air; the Coriolis effect, which makes the system rotate; and low wind shear, so the storm is not torn apart. The process starts when warm moist air rises, condenses and releases latent heat, drawing in more moist air and strengthening the low pressure. Trade winds steer the storm westwards, and it weakens over land or colder water. A graph of sea surface temperatures and a map of storm tracks help explain the distribution.',
      examples: [
        'Formation sequence. Step 1 start with a low-pressure disturbance over a warm ocean above 27 degrees C. Step 2 add rising moist air, condensation and latent heat. Step 3 add Coriolis rotation and low wind shear, then explain that the storm moves westwards with the trade winds and weakens over land.',
        'Map question. Step 1 mark the tropics between 5 and 30 degrees north and south on a world map. Step 2 plot a storm track across the Philippines. Step 3 explain why storms are absent at the equator, using the lack of Coriolis effect to organise rotation.'
      ],
      terms: [
        ['tropical storm', 'An intense low-pressure storm that forms over warm tropical oceans with strong winds and heavy rain.', 'tropical storms'],
        ['low-pressure disturbance', 'A small area of low pressure that can start the rising air and spin of a tropical storm.', 'tropical disturbance'],
        ['sea surface temperature', 'The temperature of the top layer of the ocean, which must be above 27 degrees C for tropical storms to form.', 'ocean temperature'],
        ['Coriolis effect', 'The deflection of moving air caused by the rotation of the Earth, which makes storm winds rotate.', 'Coriolis force']
      ],
      facts: [
        ['Describe the latitude band where tropical storms normally form.', 'between about 5 and 30 degrees north and south;5 to 30 degrees;tropics but not at the equator', 'Tropical storms normally form between about 5 and 30 degrees north and south of the equator.', 'They form in the tropics but not at the equator.'],
        ['Explain why sea surface temperature above 27 degrees C is needed for tropical storms.', 'warm water evaporates and supplies moist air;condensation releases latent heat and strengthens the low pressure', 'Warm water evaporates, supplying moist air; condensation releases latent heat that strengthens the rising air and low pressure.', 'Link warm water to rising moist air and latent heat.'],
        ['State two other conditions needed for a tropical storm to form.', 'low pressure disturbance;Coriolis effect or rotation;low wind shear', 'A low-pressure disturbance, the Coriolis effect for rotation, and low wind shear are also needed.', 'Think about what starts the spin and what keeps the storm together.'],
        ['Describe why tropical storms do not form at the equator.', 'there is no Coriolis effect at the equator;no rotational spin', 'The Coriolis effect is zero at the equator, so air cannot gain the rotation needed to form a tropical storm.', 'Think about what makes the storm spin.'],
      ],
      calcs: [
        ['Sea surface temperature falls from 29 degrees C to 26 degrees C. By how many degrees C does it fall?', 3, 'degrees C', 0.1, '3', 'Fall = 29 - 26 = 3 degrees C.', 'Subtract the final temperature from the starting temperature.'],
        ['A tropical storm travels 600 km in 24 hours. What is its average speed in km per hour?', 25, 'km/h', 0.1, '25', 'Speed = 600 / 24 = 25 km/h.', 'Divide distance by time.']
      ],
      choice: ['Evaluate which set of conditions is most likely to form a tropical storm.', ['Sea surface temperature of 28 degrees C at 15 degrees latitude with low wind shear and a low-pressure disturbance', 'Sea surface temperature of 20 degrees C at 40 degrees latitude with strong wind shear', 'Sea surface temperature of 30 degrees C directly on the equator with no rotation', 'Cold ocean water at 5 degrees latitude with high pressure and sinking air'], 0, 'Tropical storms need warm water above 27 degrees C, latitude between 5 and 30 degrees for Coriolis rotation, low wind shear and a low-pressure disturbance.', 'Look for warm water, enough rotation and low wind shear.'],
      written: ['Explain the conditions needed for a tropical storm to form. (6 marks)', [
        ['Sea surface temperature above 27 degrees C provides heat and moisture', ['27 degrees', 'sea surface temperature', 'warm water', 'moisture']],
        ['A low-pressure disturbance causes warm moist air to rise', ['low-pressure', 'disturbance', 'air rises', 'rising']],
        ['Condensation releases latent heat, strengthening the storm', ['latent heat', 'condensation']],
        ['The Coriolis effect causes the system to rotate', ['coriolis', 'rotate']],
        ['Low wind shear keeps the storm together and it forms between 5 and 30 degrees latitude', ['wind shear', '5 and 30', 'latitude']]
      ], 4, 'Tropical storms need sea surface temperature above 27 degrees C to supply heat and moisture, and a low-pressure disturbance that causes warm moist air to rise. Condensation releases latent heat, which strengthens the low pressure and draws in more air. The Coriolis effect causes the system to rotate, and low wind shear keeps the storm together. They form between 5 and 30 degrees latitude, so there is enough Coriolis effect but the sea is still warm.', 'List each condition and explain its role.', 'Include the temperature, latitude, rotation and wind shear.'],
      recap: 'Tropical storms need warm seas above 27 degrees C, a low-pressure disturbance, Coriolis rotation and low wind shear, between 5 and 30 degrees latitude.'
    },
    {
      id: 'tropical-storm-structure-climate-change', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'core',
      title: 'Tropical storm structure, hazards and climate change',
      summary: 'Learn the structure of a tropical storm, its main hazards, and how climate change may affect storm strength and impacts.',
      teach: 'A tropical storm has a clear structure shown in a cross-section diagram and on satellite images. The eye is a calm, clear centre about 20 to 50 km across with sinking air and light winds. Around it is the eyewall, the ring of tallest clouds and strongest winds, with heavy rain and often the worst damage. Curving rainbands spiral outwards from the eyewall, bringing bursts of heavy rain and strong gusts. A tropical storm causes hazards including damaging winds, heavy rainfall and flooding, storm surges where low pressure and onshore winds raise the sea, and landslides on steep slopes. Climate change is warming the oceans and atmosphere. Warmer seas provide more energy and moisture, so storms can bring heavier rainfall and stronger winds, and a warmer ocean and higher sea level can produce a bigger storm surge. Some evidence suggests a higher share of the strongest category 4 and 5 storms, but the total number of storms and where they form are less certain. A satellite image sequence or a graph of storm intensity supports evaluation of these links.',
      examples: [
        'Satellite image description. Step 1 identify the dark hole in the centre as the eye. Step 2 identify the bright, dense ring around it as the eyewall cloud. Step 3 describe the spiral rainbands and explain that the storm rotates around the calm eye.',
        'Climate change evaluation. Point: warmer oceans can strengthen storms. Evidence: sea surface temperatures above 27 degrees C supply more energy and moisture. Explain: more latent heat means more heavy rain and higher winds. Judgement: climate change likely makes the strongest storms wetter and windier, but natural variability means the number of storms remains uncertain.'
      ],
      terms: [
        ['eye', 'The calm, clear centre of a tropical storm with sinking air and light winds.', 'storm eye'],
        ['eyewall', 'The ring of tall cloud around the eye of a tropical storm containing the strongest winds and heaviest rain.', 'eye wall'],
        ['rainband', 'A curved band of cloud and heavy rain that spirals outwards from the centre of a tropical storm.', 'rainbands'],
        ['storm surge', 'A rise in sea level near the coast caused by low pressure and strong onshore winds during a tropical storm.', 'storm surges']
      ],
      facts: [
        ['Describe the structure of a tropical storm.', 'calm clear eye in the centre;eyewall of strongest winds and tallest clouds;spiral rainbands outside;heavy rain and strong winds', 'A tropical storm has a calm clear eye, surrounded by an eyewall of towering cloud and strongest winds, with spiral rainbands outside.', 'Work from the centre outwards.'],
        ['Explain why the eye of a tropical storm has calm conditions.', 'air is sinking in the eye;sinking air warms and clouds clear;light winds', 'Air sinks in the eye, warming and clearing clouds, so winds are light and skies are clear.', 'Think about sinking air.'],
        ['State one way climate change may affect tropical storms.', 'heavier rainfall;stronger winds;higher storm surge;more category 4 and 5 storms', 'Climate change may bring heavier rainfall, stronger winds, higher storm surges and a higher share of the strongest storms.', 'Link warmer oceans and air to storm hazards.'],
        ['Describe how satellite images help monitor tropical storms.', 'show the eye and cloud pattern;track the path and size;estimate strength from cloud tops', 'Satellite images show the eye and cloud pattern, track the storm path and help estimate its strength.', 'Think about what a satellite can see from above.'],
      ],
      calcs: [
        ['A tropical storm produces a storm surge 3 m above the normal tide. The normal tide is 1.2 m. What is the total height above normal sea level?', 4.2, 'm', 0.05, '4.2', 'Total = 3 + 1.2 = 4.2 m.', 'Add the surge height to the normal tide.'],
        ['Wind speed in a tropical storm increases from 150 km/h to 180 km/h. Calculate the percentage increase.', 20, '%', 0.5, '20', 'Increase = 180 - 150 = 30 km/h. Percentage increase = 30 / 150 x 100 = 20%.', 'Find the increase, divide by the original, then multiply by 100.']
      ],
      choice: ['Evaluate how climate change is most likely to affect tropical storm hazards.', ['Warmer oceans and air may bring heavier rain, stronger winds and higher storm surges', 'Climate change will stop all tropical storms from forming', 'Tropical storms will only form at the equator in future', 'Warmer oceans will make storms smaller with less rainfall'], 0, 'Warmer oceans supply more energy and moisture, so the strongest storms can bring heavier rain, stronger winds and bigger storm surges.', 'Choose the answer that links warmer oceans to stronger hazards.'],
      written: ['Evaluate how climate change may affect the strength and impacts of tropical storms. (9 marks)', [
        ['Warmer oceans above 27 degrees C supply more energy and moisture', ['warmer oceans', 'energy', 'moisture']],
        ['More latent heat can strengthen winds and increase rainfall', ['latent heat', 'stronger winds', 'rainfall']],
        ['Higher sea levels and warmer water can create bigger storm surges', ['sea level', 'storm surge']],
        ['Stronger storms can cause more flooding, landslides and damage to homes and crops', ['flooding', 'landslides', 'damage']],
        ['Evaluation: the strongest storms may get wetter and windier, but frequency and location are less certain', ['strongest', 'frequency', 'uncertain', 'less certain']]
      ], 4, 'Warmer oceans above 27 degrees C supply more energy and moisture, and more latent heat can strengthen winds and increase rainfall. Higher sea levels and warmer water can create bigger storm surges, so stronger storms can cause more flooding, landslides and damage to homes and crops. Climate change may make the strongest storms wetter and windier, but the frequency and location of storms are less certain because natural variability also matters.', 'Explain the link from warm oceans to storm hazards, then judge how certain the effects are.', 'Use evidence and include a limitation about uncertainty.'],
      recap: 'A tropical storm has a calm eye, a powerful eyewall, spiral rainbands and hazards including wind, rain, flooding and storm surge; climate change may intensify the strongest storms.'
    },
    {
      id: 'typhoon-haiyan-case-study', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'stretch',
      title: 'Typhoon Haiyan 2013 case study: effects and responses',
      summary: 'LIC weather hazard case study: Typhoon Haiyan 2013 location, causes, effects and responses, and the role of development.',
      caseStudy: true, rich: true, caseStudyName: 'Typhoon Haiyan 2013 (Philippines, LIC)',
      teach: 'Location: Typhoon Haiyan struck the Philippines, a low-income country (LIC) in Southeast Asia, on 8 November 2013. It made landfall over Samar and Leyte, with Tacloban city badly hit. Causes: Haiyan formed over the warm western Pacific Ocean where sea surface temperature was about 29 to 30 degrees C, above the 27 degrees C needed for tropical storms. Low wind shear allowed the low-pressure system to strengthen rapidly into a category 5 super typhoon with winds of about 315 km/h. It made landfall at high tide, and the shallow bay at Tacloban funnelled a huge storm surge into the city. Effects: about 6,300 people died and 14 million were affected; around 1.1 million homes were damaged or destroyed, along with schools, hospitals, roads, airports and crops. The storm surge flooded Tacloban and caused most deaths. Secondary effects included disease, looting, power and water cuts and lost livelihoods. Responses: around 800,000 people were evacuated before landfall. Immediate responses included search and rescue, field hospitals, food, water and shelter, with international aid from the UN, USA, UK and other countries. Long-term responses included rebuilding homes and schools, storm shelters, early warning systems, mangrove restoration and build-back-better planning, though rebuilding was slow and uneven. A map of the storm track and a table of casualties and aid help evaluate how far level of development made the disaster worse.',
      examples: [
        'Map and track description. Step 1 plot Haiyan track from the western Pacific towards Samar and Leyte. Step 2 identify the warm ocean and low-latitude position as conditions that strengthened the storm. Step 3 explain why Tacloban Bay made the storm surge taller and more destructive.',
        'Effects table. Step 1 list primary effects such as deaths, destroyed homes and flooded streets. Step 2 list secondary effects such as disease, looting, power cuts and crop losses. Step 3 use figures such as about 6,300 deaths and 1.1 million damaged homes to support your answer.',
        '9-mark evaluation structure. Point: Haiyan showed the power of a category 5 storm. Evidence: 315 km/h winds and a storm surge flooded Tacloban. Explain: many homes were weakly built and evacuation centres were not strong enough. Link: international aid helped but arrived slowly at first. Judgement: development level made impacts worse, but the storm intensity and geography of Tacloban also mattered.'
      ],
      terms: [
        ['super typhoon', 'A tropical storm in the western Pacific with sustained winds of at least 240 km/h.', 'super typhoons'],
        ['storm surge', 'A rise in sea level caused by low pressure and strong onshore winds, which flooded Tacloban in 2013.', 'storm surges'],
        ['evacuation', 'Moving people away from a dangerous area before or during a hazard.', 'evacuated'],
        ['storm track', 'The path a tropical storm follows, which can be shown on a map and forecast by weather agencies.', 'storm tracks']
      ],
      facts: [
        ['Describe where Typhoon Haiyan made landfall.', 'Samar and Leyte in the Philippines;Tacloban;Southeast Asia', 'Haiyan made landfall over Samar and Leyte in the Philippines, with Tacloban badly affected.', 'Use the case study location.'],
        ['Explain why the storm surge caused most deaths in Tacloban.', 'low pressure and strong onshore winds raised the sea;the shallow bay funnelled the surge;people were not expecting such a high surge', 'Low pressure and strong onshore winds raised the sea, and the shallow bay funnelled a huge surge into Tacloban, catching people by surprise.', 'Link the storm surge to the shape of the bay.'],
        ['State one immediate response to Typhoon Haiyan.', 'evacuation;search and rescue;field hospitals;food and water;international aid', 'Immediate responses included evacuation, search and rescue, field hospitals, food, water and international aid.', 'Think about the first days after landfall.'],
        ['Describe one long-term response to Typhoon Haiyan.', 'rebuilding homes and schools;storm shelters;early warning systems;mangrove restoration', 'Long-term responses included rebuilding homes and schools, storm shelters, early warning systems and mangrove restoration.', 'Think about reducing risk for future storms.'],
      ],
      calcs: [
        ['Typhoon Haiyan had winds of about 315 km/h. A category 3 storm has winds of 180 km/h. How much faster were Haiyan winds?', 135, 'km/h', 0.5, '135', 'Difference = 315 - 180 = 135 km/h.', 'Subtract the category 3 wind speed from 315.'],
        ['An aid programme supplied food to 5.2 million people. If there are 4 people per family, how many families were reached?', 1300000, 'families', 1, '1300000', 'Families = 5,200,000 / 4 = 1,300,000 families.', 'Divide people by people per family.']
      ],
      choice: ['Evaluate the extent to which the Philippines level of development made the impacts of Typhoon Haiyan worse.', ['It made impacts worse because many homes were weakly built and aid took time to reach cut-off areas, but the extreme winds and Tacloban storm surge were the main causes', 'Development had no effect because the storm was entirely natural', 'The Philippines is an HIC with strong buildings, so there were no impacts', 'Only climate change caused the deaths, not the strength of buildings or emergency planning'], 0, 'Weak buildings, limited shelters and slow aid in cut-off areas made impacts worse, but the category 5 winds and the Tacloban storm surge were the main causes of destruction.', 'Look for a balanced judgement linking development to impacts.'],
      written: ['Evaluate the extent to which the level of development affected the impacts of Typhoon Haiyan. (9 marks)', [
        ['Location and cause: Haiyan hit the Philippines on 8 November 2013 with category 5 winds and a storm surge', ['philippines', 'category 5', 'storm surge', '8 november']],
        ['Primary effects: over 6,300 deaths, 1.1 million homes damaged and Tacloban flooded', ['deaths', 'homes', 'tacloban', 'flooded']],
        ['Secondary effects: disease, looting, power cuts and lost crops and livelihoods', ['disease', 'looting', 'power', 'crops']],
        ['Responses: evacuation, search and rescue, international aid and long-term rebuilding and shelters', ['evacuation', 'search and rescue', 'international aid', 'rebuilding', 'shelters']],
        ['Evaluation: weak buildings and slow aid made impacts worse, but the extreme storm and bay surge were the main causes', ['weak buildings', 'slow', 'extreme', 'surge', 'main cause']]
      ], 4, 'Haiyan hit the Philippines on 8 November 2013 with category 5 winds and a storm surge. Primary effects included over 6,300 deaths, 1.1 million homes damaged and Tacloban flooded, while secondary effects included disease, looting, power cuts and lost crops and livelihoods. Responses included evacuation, search and rescue, international aid and long-term rebuilding, storm shelters and early warning. Weak buildings and slow aid made impacts worse because the Philippines is an LIC, but the extreme storm and the bay surge were the main causes, so development was important but not the only factor.', 'Balance the role of development with the strength of the storm and geography.', 'Reach a clear judgement with evidence on both sides.'],
      recap: 'Typhoon Haiyan hit the Philippines in November 2013 with category 5 winds and a devastating storm surge; over 6,300 died, and responses combined evacuation, international aid and long-term rebuilding.'
    },
    {
      id: 'tropical-storm-management', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'core',
      title: 'Managing and reducing the impacts of tropical storms',
      summary: 'Learn how monitoring, prediction, protection and planning reduce deaths and damage from tropical storms.',
      teach: 'The impacts of tropical storms can be reduced with four linked types of management. Monitoring uses satellites, aircraft, radar and ocean buoys to track a storm, measure sea surface temperature and see the eye and cloud pattern. Prediction uses computer models and historical data to forecast the storm track, wind speed and storm surge, giving days of warning. Protection includes strong buildings, storm shelters, levees and flood barriers, and natural defences such as mangroves that weaken waves and storm surge. Planning includes evacuation routes and centres, emergency plans, public education, warning systems, supplies of food and water, and coordinating aid. A hazard map shows which low-lying or coastal areas must be evacuated first. Management is more effective in richer countries because monitoring, shelters and emergency services need money and trained staff, but low-income countries can still use low-cost measures such as mangroves, raised houses and community warnings. Evaluate strategies by comparing cost with the number of lives protected.',
      examples: [
        'Hazard map task. Step 1 shade low-lying coastal land and river valleys on a map. Step 2 mark evacuation routes to higher ground and the locations of storm shelters. Step 3 explain why people living in shaded areas should leave early when a warning is issued.',
        'Cost-benefit calculation. Step 1 list the cost of an early warning system and the damage it prevents. Step 2 divide the benefit by the cost to find the ratio. Step 3 use the result to judge whether the system is worthwhile, noting that saved lives are not captured by cost alone.'
      ],
      terms: [
        ['early warning system', 'A network that detects a hazard and sends alerts to people before it arrives.', 'early warning systems'],
        ['evacuation route', 'A planned road or path that people use to move from a dangerous area to safety.', 'evacuation routes'],
        ['storm shelter', 'A strong building or refuge designed to keep people safe from high winds and storm surge.', 'storm shelters'],
        ['mangrove', 'A salt-tolerant tree that grows on tropical coasts and helps reduce storm surge and coastal erosion.', 'mangroves']
      ],
      facts: [
        ['Describe how satellite images help monitor a tropical storm.', 'show the eye and cloud pattern;track the path and size;help forecast the storm track', 'Satellite images show the eye and cloud pattern, track the storm path and help forecast where it will go.', 'Think about tracking from above.'],
        ['Explain why early warning systems reduce deaths in tropical storms.', 'people can evacuate before landfall;people reach shelters;emergency services prepare', 'Early warning gives people time to evacuate, reach shelters and prepare emergency services before the storm hits.', 'Link warning time to evacuation and shelters.'],
        ['State one protection method used against tropical storm hazards.', 'storm shelters;strong buildings;levees or flood barriers;mangroves', 'Protection methods include storm shelters, strong buildings, levees or flood barriers and mangroves.', 'Think about buildings and coastal defences.'],
        ['Describe one planning action that reduces tropical storm risk.', 'evacuation routes;emergency plans;public education;stockpiling food and water', 'Planning actions include evacuation routes, emergency plans, public education and stockpiling food and water.', 'Think about what is prepared before the storm.'],
      ],
      calcs: [
        ['An early warning system costs 2 million US dollars and prevents 8 million US dollars of damage. Calculate the benefit-cost ratio.', 4, 'ratio', 0.01, '4', 'Benefit-cost ratio = 8 / 2 = 4.', 'Divide the benefit by the cost.'],
        ['A town of 4,000 people needs shelter for 35% of its population. How many people need shelter?', 1400, 'people', 1, '1400', 'People needing shelter = 4,000 x 0.35 = 1,400.', 'Find 35% of 4,000.']
      ],
      choice: ['Evaluate the most effective way to reduce deaths from tropical storms.', ['Combining early warning and evacuation with storm shelters and strong buildings', 'Only rebuilding houses after the storm has passed', 'Only giving people food and water after the storm', 'Ignoring forecasts and waiting to see where the storm goes'], 0, 'Early warning gives time to evacuate, and shelters and strong buildings protect those who stay, so combining strategies saves the most lives.', 'Look for a combination of warning, evacuation and protection.'],
      written: ['Evaluate the most effective management strategies for reducing the impacts of tropical storms. (9 marks)', [
        ['Monitoring with satellites and aircraft tracks the storm', ['monitoring', 'satellites', 'aircraft']],
        ['Prediction and early warning give time to evacuate and prepare', ['prediction', 'early warning', 'evacuate']],
        ['Protection includes storm shelters, strong buildings, levees and mangroves', ['protection', 'storm shelters', 'strong buildings', 'mangroves']],
        ['Planning includes evacuation routes, education and emergency supplies', ['planning', 'evacuation routes', 'education', 'emergency']],
        ['Evaluation: combining strategies is most effective, but poorer countries may lack money and need low-cost solutions', ['combining', 'most effective', 'money', 'low-cost']]
      ], 4, 'Monitoring with satellites and aircraft tracks the storm, while prediction and early warning give time to evacuate and prepare. Protection includes storm shelters, strong buildings, levees and mangroves, and planning includes evacuation routes, education and emergency supplies. Combining strategies is most effective, but poorer countries may lack money and need low-cost solutions such as community warnings and mangroves.', 'Describe each category of management, then compare cost and effectiveness.', 'Finish with a judgement on which strategy or combination is best.'],
      recap: 'Tropical storm impacts are reduced by monitoring, prediction and warning, protection such as shelters and mangroves, and planning for evacuation and emergency response.'
    },
    {
      id: 'living-with-tectonic-risk', sec: 'p1-hazards', sp: ['3.1.1.2'], diff: 'core',
      title: 'Living with tectonic risk: why people stay and how risk is managed',
      summary: 'Learn why people live near volcanoes and earthquake zones and how monitoring, prediction, protection and planning reduce risk.',
      teach: 'Millions of people live in areas at risk from earthquakes and volcanoes. They stay for benefits such as fertile volcanic soils that give good crop yields, geothermal energy for heating and electricity, valuable minerals, tourism jobs and family or community ties. Some people accept the risk because they perceive it as low, believing an eruption or earthquake will not happen in their lifetime, or because they have no choice and cannot afford to move. Authorities manage the risk in four ways. Monitoring uses seismometers, gas sensors, tiltmeters and satellite images to detect changes in a volcano or fault. Prediction uses monitoring data and hazard maps to forecast when and where an event is likely and to issue warnings. Protection includes earthquake-resistant buildings, strengthened roofs, lava diversion barriers and land-use zoning. Planning includes evacuation routes, emergency drills, education and insurance. A hazard map and a cost-benefit table help evaluate whether the benefits of living in a risky area outweigh the dangers.',
      examples: [
        'Hazard map task. Step 1 shade the highest-risk zone near the volcano on a map. Step 2 mark settlements, farmland and evacuation routes. Step 3 explain why planning should keep hospitals and schools outside the highest-risk zone while farmers may still choose to live near fertile soils.',
        'Cost-benefit table. Step 1 list benefits such as geothermal power, tourism and fertile soil. Step 2 list costs such as damage, deaths and emergency spending. Step 3 judge whether the benefits outweigh the risks and explain why different groups, such as farmers and governments, may judge differently.'
      ],
      terms: [
        ['risk perception', 'How people judge the likelihood and seriousness of a hazard, which affects whether they choose to live in a risky area.', 'perception of risk'],
        ['geothermal energy', 'Heat from inside the Earth used for heating and electricity, often near volcanic areas.', 'geothermal power'],
        ['evacuation plan', 'A prepared plan showing how people should leave a dangerous area and where they should go.', 'evacuation plans'],
        ['hazard map', 'A map showing areas at different levels of risk from a hazard, used for planning and warnings.', 'hazard maps']
      ],
      facts: [
        ['Describe two reasons why people live near active volcanoes.', 'fertile volcanic soils for farming;geothermal energy;jobs in tourism;valuable minerals', 'People live near volcanoes for fertile soils, geothermal energy, tourism jobs and valuable minerals.', 'Think about the benefits of volcanic areas.'],
        ['Explain why some people choose to stay in areas at risk from earthquakes.', 'they perceive the risk as low;they cannot afford to move;family and community ties;their livelihood depends on the area', 'Some people perceive the risk as low, cannot afford to move, or depend on local jobs and community ties.', 'Think about perception and lack of choice.'],
        ['State one method used to monitor a volcano.', 'seismometers;gas sensors;tiltmeters;satellite images', 'Volcanoes are monitored using seismometers, gas sensors, tiltmeters and satellite images.', 'Think about instruments that detect changes.'],
        ['Describe one way authorities plan for a volcanic eruption.', 'evacuation routes;emergency drills;exclusion zones;public education', 'Authorities plan with evacuation routes, emergency drills, exclusion zones and public education.', 'Think about preparation before an eruption.'],
      ],
      calcs: [
        ['A volcano hazard map shows 180,000 people live within 20 km of the volcano. 30% are in the highest-risk zone. How many people live in the highest-risk zone?', 54000, 'people', 1, '54000', 'People = 180,000 x 0.30 = 54,000.', 'Find 30% of 180,000.'],
        ['A geothermal power plant produces 300 MW. A nearby town uses 120 MW. How many MW are spare?', 180, 'MW', 0.5, '180', 'Spare power = 300 - 120 = 180 MW.', 'Subtract the town demand from the plant output.']
      ],
      choice: ['Evaluate why many people continue to live in areas at high risk from tectonic hazards.', ['The benefits of fertile soil, geothermal energy and jobs can outweigh the perceived risk for many people', 'Tectonic hazards never happen near volcanoes', 'All governments force people to live near volcanoes', 'People living near volcanoes are never warned about eruptions'], 0, 'Fertile soils, geothermal energy, jobs and family ties give strong reasons to stay, and many people perceive the risk as low or cannot afford to move.', 'Look for a reason that weighs benefits against risk.'],
      written: ['Evaluate why people continue to live in areas at risk from tectonic hazards. (9 marks)', [
        ['Fertile volcanic soils support farming and livelihoods', ['fertile', 'soils', 'farming']],
        ['Geothermal energy, minerals and tourism create jobs and income', ['geothermal', 'minerals', 'tourism', 'jobs']],
        ['Family ties and community roots make people reluctant to move', ['family', 'community', 'roots']],
        ['Risk perception and lack of money mean people accept or cannot avoid the danger', ['risk perception', 'perceive', 'cannot afford', 'lack of money']],
        ['Management such as monitoring, warnings and building codes can reduce risk enough for people to stay', ['monitoring', 'warnings', 'building codes', 'reduce risk']]
      ], 4, 'People stay near tectonic hazards because fertile volcanic soils support farming, and geothermal energy, minerals and tourism create jobs and income. Family ties and community roots also make people reluctant to move, while risk perception and lack of money mean people accept or cannot avoid the danger. Management such as monitoring, warnings and building codes can reduce risk enough for many people to stay, so the benefits and reduced risk often outweigh the danger.', 'Give benefits, reasons for staying and management, then judge.', 'Explain why different groups may make different choices.'],
      recap: 'People live near tectonic hazards for fertile soils, geothermal energy, jobs and community ties, and risk is managed by monitoring, prediction, protection and planning.'
    },
    {
      id: 'uk-weather-hazards', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'core',
      title: 'UK weather hazards: air masses, depressions and anticyclones',
      summary: 'Learn how air masses, depressions and anticyclones create UK weather hazards such as heatwaves, floods, storms and snow.',
      teach: 'The UK has a temperate maritime climate with changeable weather because it is an island on the edge of a large ocean and lies where several air masses meet. A map of air masses shows maritime tropical air bringing warm, moist weather from the Atlantic, maritime polar air bringing cold, wet weather, continental tropical air bringing hot, dry weather from Europe, and Arctic or continental polar air bringing very cold weather. Depressions are low-pressure systems that bring cloud, rain and strong winds, often causing floods and winter storms. Anticyclones are high-pressure systems with sinking air, clear skies and light winds. In summer an anticyclone can cause a heatwave and drought; in winter it can bring very cold, foggy weather and snow. A synoptic chart shows isobars, fronts and pressure centres, and a climate graph shows average temperature and rainfall. These weather hazards affect transport, power, farming, water supplies and people health, especially older people and those with existing illnesses.',
      examples: [
        'Synoptic chart task. Step 1 find the low-pressure centre and the fronts on the chart. Step 2 describe the weather it brings: cloud, rain and strong winds. Step 3 explain why a depression can cause flooding when it brings heavy rain after wet ground.',
        'Climate graph task. Step 1 read the temperature line and rainfall bars for a UK location. Step 2 identify the wettest and warmest months. Step 3 explain how a summer heatwave or winter storm could affect people and services in those months.'
      ],
      terms: [
        ['depression', 'A low-pressure weather system with fronts that brings cloud, rain and strong winds.', 'depressions'],
        ['anticyclone', 'A high-pressure weather system with sinking air, clear skies and light winds.', 'anticyclones'],
        ['air mass', 'A large body of air with particular temperature and moisture characteristics that affects UK weather.', 'air masses'],
        ['heatwave', 'A period of unusually hot weather, often defined in the UK as at least three consecutive days above a threshold temperature.', 'heatwaves']
      ],
      facts: [
        ['Describe the weather brought by a depression.', 'cloud and rain;strong winds;low pressure;changeable weather', 'A depression brings cloud, rain and strong winds because air rises in a low-pressure system.', 'Think about rising air and fronts.'],
        ['Explain why an anticyclone can cause drought in summer.', 'sinking air suppresses cloud and rain;clear skies and strong sunshine;high temperatures evaporate water', 'Sinking air in an anticyclone suppresses cloud and rain, so clear skies and strong sunshine dry out the ground and can cause drought.', 'Link sinking air to clear skies and evaporation.'],
        ['State one hazard caused by winter storms in the UK.', 'flooding;power cuts;travel disruption;falling trees;storm damage', 'Winter storms can cause flooding, power cuts, travel disruption and damage from falling trees.', 'Think about wind and rain in winter.'],
        ['Describe one way UK weather hazards affect people.', 'flooding damages homes;heatwaves cause health problems;storms cut power;snow closes roads and schools', 'Weather hazards can flood homes, cause heat health problems, cut power and close roads and schools.', 'Think about homes, health, transport and power.'],
      ],
      calcs: [
        ['A heatwave is defined as at least 3 consecutive days above 28 degrees C. A forecast gives 29, 30, 31, 27 and 28 degrees C. How many consecutive days meet the threshold?', 3, 'days', 0.01, '3', 'The first three days (29, 30, 31) are above 28 degrees C; the fourth day is below, so the run is 3 days.', 'Count the unbroken run above the threshold.'],
        ['A depression brings 55 mm of rain in 24 hours. What is the average rainfall per hour?', 2.29, 'mm', 0.05, '2.29', 'Average = 55 / 24 = 2.29 mm per hour.', 'Divide total rainfall by 24 hours.']
      ],
      choice: ['Evaluate which weather condition is most likely to cause a UK summer heatwave.', ['A high-pressure anticyclone with sinking air, clear skies and light winds', 'A deep depression with strong winds and heavy rain', 'A cold Arctic air mass moving south in January', 'A weather front bringing continuous drizzle from the Atlantic'], 0, 'An anticyclone brings sinking air, clear skies, light winds and strong sunshine, so temperatures rise and a heatwave can develop.', 'Look for high pressure, clear skies and light winds.'],
      written: ['Explain how air masses and pressure systems cause different weather hazards in the UK. (6 marks)', [
        ['Maritime tropical air brings warm moist weather and heavy rain', ['maritime tropical', 'warm', 'moist']],
        ['Arctic or continental polar air brings cold weather and snow', ['arctic', 'polar', 'cold', 'snow']],
        ['Depressions bring low pressure, fronts, strong winds and heavy rain that can cause floods', ['depression', 'low pressure', 'rain', 'floods']],
        ['Anticyclones bring sinking air, clear skies and can cause summer heatwaves or winter cold', ['anticyclone', 'sinking air', 'heatwave', 'clear skies']]
      ], 4, 'Maritime tropical air brings warm moist weather and heavy rain, while Arctic or continental polar air brings cold weather and snow. Depressions bring low pressure, fronts, strong winds and heavy rain that can cause floods. Anticyclones bring sinking air and clear skies, which can cause summer heatwaves or very cold winter weather.', 'Link each air mass or pressure system to a named weather hazard.', 'Cover both depressions and anticyclones.'],
      recap: 'UK weather hazards come from contrasting air masses, wet and windy depressions, and anticyclones that bring summer heatwaves or winter cold.'
    },
    {
      id: 'uk-heatwave-drought-2022-case-study', sec: 'p1-hazards', sp: ['3.1.1.3'], diff: 'stretch',
      title: 'UK heatwave and drought 2022 case study: effects and responses',
      summary: 'HIC weather hazard case study: the 2022 UK heatwave and drought, with location, causes, effects and responses.',
      caseStudy: true, rich: true, caseStudyName: 'UK heatwave and drought 2022 (HIC)',
      teach: 'Location: The UK is a high-income country (HIC) in north-west Europe. On 19 July 2022, Coningsby in Lincolnshire recorded 40.3 degrees C, the highest temperature ever recorded in the UK. England declared a drought in August 2022 after a dry winter and spring and repeated summer heat. Causes: A high-pressure anticyclone brought sinking air, clear skies, light winds and strong sunshine, while hot air moved north from Europe. Climate change made the heatwave more intense and more likely because greenhouse gases have warmed the atmosphere. Dry soils and low rainfall reduced river flows and reservoir levels. Effects: The heat caused heat stress and excess deaths, especially among older people. Rail tracks buckled and speed restrictions cancelled trains; roads melted; wildfires broke out on dry grassland; crops such as potatoes and carrots were smaller; hosepipe bans limited garden and car washing; rivers and reservoirs fell, harming wildlife and water supplies. Responses: The Met Office issued a red extreme heat warning; the UK Health Security Agency issued heat-health alerts; rail companies imposed speed limits; fire services warned of wildfire risk; water companies introduced hosepipe bans and drought plans; farmers used irrigation and harvested earlier. Long-term responses include planning for water storage, resilient crops and cooler homes. A temperature graph and an impacts table help evaluate how far a rich country can still be badly affected by extreme weather.',
      examples: [
        'Temperature graph task. Step 1 read the peak temperature of 40.3 degrees C at Coningsby on 19 July 2022. Step 2 compare it with the previous UK record of 38.7 degrees C. Step 3 explain why a small rise matters: infrastructure and people were not adapted to such heat.',
        'Impacts table. Step 1 sort impacts into social, economic and environmental. Step 2 add examples such as health, rail delays, crop losses, wildfires and low rivers. Step 3 explain why some groups, such as older people and farmers, were more vulnerable than others.',
        '9-mark evaluation structure. Point: the UK was affected despite being an HIC. Evidence: rail cancellations, wildfires, crop losses and heat-health alerts. Explain: UK buildings and transport were designed for a cooler climate. Link: warnings and water restrictions reduced some harm. Judgement: wealth helped response, but adaptation is still needed as heatwaves become more likely.'
      ],
      terms: [
        ['heatwave', 'A period of unusually hot weather, such as the July 2022 UK heatwave that reached 40.3 degrees C.', 'heatwaves'],
        ['drought', 'A long period of low rainfall that causes water shortages and dry ground.', 'droughts'],
        ['hosepipe ban', 'A restriction that stops households using hosepipes for gardens and cars during a water shortage.', 'hosepipe bans'],
        ['wildfire', 'An uncontrolled fire in dry vegetation or woodland, which can spread quickly in hot, dry weather.', 'wildfires']
      ],
      facts: [
        ['Describe where and when the UK recorded its highest temperature in 2022.', 'Coningsby in Lincolnshire;19 July 2022;40.3 degrees C', 'Coningsby in Lincolnshire recorded 40.3 degrees C on 19 July 2022.', 'Use the case study location and date.'],
        ['Explain why rail tracks buckled during the 2022 heatwave.', 'steel rails expanded in the heat;tracks can bend and become unsafe;speed limits were imposed', 'Steel rails expanded in the extreme heat, so tracks could bend and trains had to slow down or stop.', 'Link hot weather to expanding steel.'],
        ['State one response to the 2022 UK heatwave or drought.', 'red extreme heat warning;heat-health alerts;hosepipe bans;rail speed limits;fire warnings', 'Responses included a red extreme heat warning, heat-health alerts, hosepipe bans, rail speed limits and fire warnings.', 'Think about warnings and restrictions.'],
        ['Describe one impact of the 2022 drought on farming.', 'crops were smaller;yields fell;farmers harvested early;more irrigation was needed', 'Crops such as potatoes and carrots were smaller, yields fell and farmers needed more irrigation or harvested early.', 'Think about water and crop growth.'],
      ],
      calcs: [
        ['The 2022 UK record was 40.3 degrees C. The previous record was 38.7 degrees C. By how many degrees C was the record broken?', 1.6, 'degrees C', 0.05, '1.6', 'Difference = 40.3 - 38.7 = 1.6 degrees C.', 'Subtract the old record from the new record.'],
        ['A reservoir holds 150 million m3 of water and falls to 120 million m3 during the drought. Calculate the percentage fall.', 20, '%', 0.5, '20', 'Fall = 150 - 120 = 30 million m3. Percentage fall = 30 / 150 x 100 = 20%.', 'Find the fall, divide by the original volume, then multiply by 100.']
      ],
      choice: ['Evaluate why the UK was less prepared for the 2022 heatwave than hotter countries.', ['UK homes, railways and workplaces were designed for a cooler climate, so extreme heat caused more disruption', 'The UK has no weather forecasts or emergency services', 'Hotter countries never experience heatwaves or droughts', 'The UK heatwave happened in winter when no one expected it'], 0, 'UK infrastructure and buildings were designed for a temperate climate, so rail tracks, homes and workplaces were not adapted to 40 degrees C, even though warnings helped.', 'Think about how UK infrastructure was designed.'],
      written: ['Evaluate the extent to which the 2022 UK heatwave and drought affected people and the environment. (9 marks)', [
        ['Location and cause: Coningsby recorded 40.3 degrees C on 19 July 2022 under a high-pressure anticyclone', ['coningsby', '40.3', 'anticyclone', 'high-pressure']],
        ['Social effects: heat stress, excess deaths and health alerts for vulnerable people', ['heat stress', 'deaths', 'health']],
        ['Economic effects: rail delays, crop losses and water restrictions such as hosepipe bans', ['rail', 'crop', 'hosepipe']],
        ['Environmental effects: wildfires, low rivers and reservoirs and dry habitats', ['wildfires', 'rivers', 'reservoirs', 'habitats']],
        ['Responses and evaluation: warnings and restrictions helped, but the UK still needs adaptation because infrastructure suits a cooler climate', ['warnings', 'restrictions', 'adaptation', 'cooler climate']]
      ], 4, 'On 19 July 2022, Coningsby recorded 40.3 degrees C under a high-pressure anticyclone. Social effects included heat stress, excess deaths and health alerts for vulnerable people; economic effects included rail delays, crop losses and hosepipe bans; environmental effects included wildfires, low rivers and reservoirs and dry habitats. Warnings and restrictions helped, but the UK still needs adaptation because its infrastructure suits a cooler climate, so even a rich country was badly affected.', 'Cover social, economic and environmental effects, then judge how far responses worked.', 'Use named evidence and finish with a judgement about adaptation.'],
      recap: 'The July 2022 UK heatwave reached 40.3 degrees C at Coningsby and drought followed, causing health, transport, farming and wildfire impacts; warnings and restrictions helped but adaptation is still needed.'
    },
    {
      id: 'climate-change-evidence', sec: 'p1-hazards', sp: ['3.1.1.4'], diff: 'foundation',
      title: 'Evidence for climate change',
      summary: 'Learn the evidence scientists use to show that the climate has changed, including ice cores, tree rings and temperature records.',
      teach: 'Climate change is a long-term change in the Earth climate, and scientists use several types of evidence to show it is happening. Direct temperature records from weather stations and ships go back to about 1850 and show a clear rise, especially since the 1970s; satellites have measured global temperatures since the 1970s. Ice cores drilled from Antarctica and Greenland contain bubbles of ancient air, so scientists can measure carbon dioxide and methane from hundreds of thousands of years ago and link them to past temperatures. Tree rings are wider in warm, wet years and narrower in cold, dry years, giving a record of past climate. Pollen in lake sediments shows which plants grew, and ocean sediments and coral reefs also record past conditions. Glacier retreat, rising sea levels and shrinking sea ice provide further evidence. Proxy data such as tree rings and ice cores are indirect but allow scientists to look far back in time. A graph of global temperature and carbon dioxide over time shows the close link between them.',
      examples: [
        'Temperature graph task. Step 1 describe the overall trend since 1880: it rises, with a steeper rise after about 1970. Step 2 identify a short period that is cooler or flatter, showing natural variation. Step 3 conclude that the long-term trend is warming even though individual years vary.',
        'Evaluating evidence. Step 1 compare thermometer records with ice cores. Step 2 note that thermometer records are direct and accurate but cover only about 170 years, while ice cores are indirect but cover hundreds of thousands of years. Step 3 judge that using several independent sources makes the conclusion stronger.'
      ],
      terms: [
        ['climate change', 'A long-term change in the Earth climate, including changes in temperature, rainfall and sea level.', 'global climate change'],
        ['ice core', 'A cylinder of ice drilled from an ice sheet that contains ancient air bubbles and layers recording past climate.', 'ice cores'],
        ['proxy data', 'Indirect evidence of past climate, such as tree rings, pollen or ice cores, rather than direct measurements.', 'climate proxy'],
        ['global temperature record', 'The set of direct temperature measurements from weather stations, ships and satellites used to track global warming.', 'temperature record']
      ],
      facts: [
        ['Describe how ice cores provide evidence of past climate.', 'trapped air bubbles show past carbon dioxide and methane;layers show past temperature;ice can be hundreds of thousands of years old', 'Ice cores trap ancient air bubbles that show past carbon dioxide and methane, and their layers record past temperatures over hundreds of thousands of years.', 'Think about air bubbles and layers in the ice.'],
        ['Explain why tree rings are useful proxy evidence.', 'wider rings form in warm wet years;narrow rings form in cold dry years;they show year-by-year changes', 'Wider tree rings form in warm, wet years and narrower rings in cold, dry years, so they show year-by-year climate changes.', 'Link ring width to growing conditions.'],
        ['State one other source of evidence for climate change.', 'glacier retreat;sea level rise;pollen in sediments;satellite measurements;temperature records', 'Other evidence includes glacier retreat, sea level rise, pollen in sediments, satellite measurements and direct temperature records.', 'Think about ice, sea level or sediments.'],
        ['Describe the trend in global temperature since 1880.', 'it has risen overall;about 1.1 degrees C warmer;the rise has been faster since the 1970s', 'Global temperature has risen overall by about 1.1 degrees C since pre-industrial times, with a faster rise since the 1970s.', 'Describe the direction and speed of the trend.'],
      ],
      calcs: [
        ['An ice core shows carbon dioxide at 280 ppm before industrialisation and 420 ppm now. How much has carbon dioxide increased?', 140, 'ppm', 0.5, '140', 'Increase = 420 - 280 = 140 ppm.', 'Subtract the old value from the current value.'],
        ['Global average temperature rose from 13.7 degrees C to 14.8 degrees C. By how many degrees C did it rise?', 1.1, 'degrees C', 0.05, '1.1', 'Rise = 14.8 - 13.7 = 1.1 degrees C.', 'Subtract the starting temperature from the final temperature.']
      ],
      choice: ['Evaluate which evidence is most reliable for showing recent global temperature change.', ['Direct measurements from weather stations, ships and satellites over the last 150 years', 'A single tree ring from one tree', 'A story about a cold winter told by a grandparent', 'A photograph of one glacier taken last summer'], 0, 'Direct measurements from many weather stations, ships and satellites give accurate, widespread records of recent temperature change, while single proxy records or anecdotes are less reliable.', 'Look for direct, widespread and repeated measurements.'],
      written: ['Explain how scientists use evidence to show that climate change is happening. (6 marks)', [
        ['Direct temperature records since 1850 show a rising trend', ['temperature records', '1850', 'rising trend']],
        ['Ice cores trap ancient air and show past carbon dioxide and temperature', ['ice cores', 'air bubbles', 'carbon dioxide']],
        ['Tree rings and pollen provide proxy evidence of past climate', ['tree rings', 'pollen', 'proxy']],
        ['Glacier retreat, sea level rise and satellite data support the evidence', ['glacier retreat', 'sea level', 'satellites']],
        ['Using several independent sources makes the evidence more reliable', ['several', 'independent', 'reliable']]
      ], 4, 'Direct temperature records since 1850 show a rising trend, and ice cores trap ancient air bubbles that show past carbon dioxide and temperature. Tree rings and pollen provide proxy evidence of past climate, while glacier retreat, sea level rise and satellite data support the evidence. Using several independent sources makes the evidence more reliable.', 'Name at least three types of evidence and explain what each shows.', 'Finish with why multiple sources are stronger.'],
      recap: 'Evidence for climate change includes direct temperature records, ice cores, tree rings, pollen, glacier retreat, sea level rise and satellites.'
    },
    {
      id: 'climate-change-natural-causes', sec: 'p1-hazards', sp: ['3.1.1.4'], diff: 'core',
      title: 'Natural causes of climate change',
      summary: 'Learn how orbital changes, volcanic activity and solar output can change the Earth climate naturally.',
      teach: 'The Earth climate has changed naturally many times, for example through ice ages and warmer periods. The natural greenhouse effect keeps the Earth warm enough for life: greenhouse gases such as carbon dioxide and water vapour trap some outgoing heat. Natural factors can strengthen or weaken this effect. Orbital changes, called Milankovitch cycles, alter the shape of the Earth orbit, the tilt of its axis and the direction of its axis. These changes alter how much solar energy reaches different latitudes and can trigger ice ages. Volcanic eruptions release ash and sulphur dioxide into the atmosphere, which reflect sunlight and can cool the Earth for a few years. Changes in solar output, linked to sunspot cycles, slightly change the energy reaching the Earth. A graph of past temperature and carbon dioxide over 400,000 years shows repeated natural cycles. These natural causes explain long-term changes, but they do not explain the very rapid warming since 1900, which matches the rise in human greenhouse gas emissions.',
      examples: [
        'Orbital diagram task. Step 1 sketch the Earth orbit becoming more elliptical. Step 2 show how the tilt of the axis changes the angle of sunlight. Step 3 explain how these changes can make summers cooler in high latitudes, allowing ice sheets to grow.',
        'Graph task. Step 1 read the repeated peaks and troughs of temperature and carbon dioxide over 400,000 years. Step 2 note that the two lines rise and fall together. Step 3 explain that natural cycles changed both, but the recent rise is much steeper than earlier natural changes.'
      ],
      terms: [
        ['Milankovitch cycle', 'A natural change in the Earth orbit, axial tilt or axis direction that alters solar energy and can trigger ice ages.', 'Milankovitch cycles'],
        ['solar output', 'The amount of energy the Sun releases, which varies slightly over time and can affect the Earth climate.', 'solar radiation'],
        ['natural greenhouse effect', 'The warming of the Earth by greenhouse gases that trap some outgoing heat, which keeps the planet habitable.', 'greenhouse effect'],
        ['volcanic ash', 'Fine rock and glass particles thrown out by a volcano that can reflect sunlight and cool the Earth.', 'volcanic dust']
      ],
      facts: [
        ['Describe how a volcanic eruption can cool the global climate.', 'ash and sulphur dioxide reflect sunlight;less solar energy reaches the surface;cooling lasts a few years', 'Ash and sulphur dioxide reflect sunlight back to space, so less energy reaches the surface and the Earth cools for a few years.', 'Think about particles blocking sunlight.'],
        ['Explain how changes in the Earth orbit can cause ice ages.', 'orbital shape and tilt change;summer sunlight in high latitudes changes;cooler summers let ice sheets grow', 'Changes in orbital shape and tilt alter summer sunlight in high latitudes, so cooler summers allow ice sheets to grow.', 'Link orbit and tilt to summer melting of ice.'],
        ['State one natural cause of climate change.', 'orbital changes;volcanic activity;changes in solar output', 'Natural causes include orbital changes, volcanic activity and changes in solar output.', 'Think of astronomical or volcanic causes.'],
        ['Describe the natural greenhouse effect.', 'greenhouse gases trap outgoing heat;the Earth stays warm enough for life;carbon dioxide and water vapour are greenhouse gases', 'Greenhouse gases such as carbon dioxide and water vapour trap some outgoing heat, keeping the Earth warm enough for life.', 'Think about heat being trapped in the atmosphere.'],
      ],
      calcs: [
        ['The tilt of the Earth axis varies between 22.1 degrees and 24.5 degrees. What is the range of this variation?', 2.4, 'degrees', 0.05, '2.4', 'Range = 24.5 - 22.1 = 2.4 degrees.', 'Subtract the smallest value from the largest.'],
        ['A volcanic eruption releases 20 million tonnes of sulphur dioxide and cools the Earth by 0.5 degrees C. Using a simple proportional estimate, how much cooling would 60 million tonnes cause?', 1.5, 'degrees C', 0.05, '1.5', '60 / 20 = 3 times as much sulphur dioxide, so cooling = 3 x 0.5 = 1.5 degrees C.', 'Find how many times more sulphur dioxide, then multiply the cooling.']
      ],
      choice: ['Evaluate which natural cause best explains the long-term cycle of ice ages over the last million years.', ['Changes in the Earth orbit and axial tilt alter the amount of summer sunlight in high latitudes', 'A single large volcanic eruption every year', 'Short-term changes in sunspot numbers each decade', 'The natural greenhouse effect alone, which never changes'], 0, 'Orbital changes alter summer sunlight in high latitudes over tens of thousands of years, matching the timing of ice ages, while volcanic and solar changes are too short or small to explain the full cycle.', 'Look for the cause that operates over tens of thousands of years.'],
      written: ['Explain how natural factors can cause changes in the Earth climate. (6 marks)', [
        ['The natural greenhouse effect traps outgoing heat and keeps the Earth warm', ['natural greenhouse effect', 'traps', 'heat']],
        ['Orbital changes alter solar energy and can cause ice ages', ['orbital', 'tilt', 'ice ages']],
        ['Volcanic ash and sulphur dioxide reflect sunlight and cause short-term cooling', ['volcanic', 'ash', 'sulphur dioxide', 'cooling']],
        ['Changes in solar output slightly alter the energy reaching the Earth', ['solar output', 'sunspot', 'energy']],
        ['Natural causes explain long-term cycles but not the rapid recent warming', ['long-term', 'rapid', 'recent warming']]
      ], 4, 'The natural greenhouse effect traps outgoing heat and keeps the Earth warm. Orbital changes alter solar energy and can cause ice ages, while volcanic ash and sulphur dioxide reflect sunlight and cause short-term cooling. Changes in solar output slightly alter the energy reaching the Earth. Natural causes explain long-term cycles but not the rapid recent warming.', 'Describe each natural cause and its effect on temperature.', 'Add a sentence on the limits of natural causes for recent warming.'],
      recap: 'Natural climate drivers include orbital changes, volcanic ash and sulphur dioxide, solar output and the natural greenhouse effect.'
    },
    {
      id: 'climate-change-human-causes', sec: 'p1-hazards', sp: ['3.1.1.4'], diff: 'core',
      title: 'Human causes of climate change',
      summary: 'Learn how fossil fuels, agriculture, deforestation and industry strengthen the greenhouse effect and cause rapid global warming.',
      teach: 'Human activity has increased the concentration of greenhouse gases in the atmosphere, strengthening the greenhouse effect and causing rapid global warming. Burning fossil fuels such as coal, oil and gas for electricity, industry and transport releases large amounts of carbon dioxide. Agriculture releases methane from cattle, sheep and flooded rice fields, and nitrous oxide from fertilisers. Deforestation removes trees that absorb carbon dioxide and releases stored carbon when forests are burned or cleared. Cement production and some industrial processes also release carbon dioxide, and landfill sites release methane. A graph of atmospheric carbon dioxide and global temperature since 1900 shows both rising steeply together. A world map or table of per capita emissions shows that richer countries often emit far more per person than poorer countries, even when a large country such as China has high total emissions. The enhanced greenhouse effect is the extra warming caused by these added greenhouse gases. Human causes are the main explanation for the very rapid warming since 1900 because natural factors alone cannot account for its speed or size.',
      examples: [
        'Graph task. Step 1 describe the trend in carbon dioxide since 1900: it rises from about 300 ppm to over 420 ppm. Step 2 compare it with the temperature line, which also rises, especially after 1970. Step 3 explain the link using the enhanced greenhouse effect.',
        'Per capita emissions table. Step 1 compare total emissions and population for two countries. Step 2 calculate per capita emissions by dividing total emissions by population. Step 3 explain why a country with a large population can have high total emissions but lower per capita emissions than a small rich country.'
      ],
      terms: [
        ['enhanced greenhouse effect', 'The extra warming caused by human greenhouse gas emissions trapping more outgoing heat.', 'enhanced greenhouse warming'],
        ['greenhouse gas', 'A gas such as carbon dioxide, methane or nitrous oxide that traps heat in the atmosphere.', 'greenhouse gases'],
        ['carbon sink', 'A store such as a forest or ocean that absorbs more carbon dioxide than it releases.', 'carbon sinks'],
        ['per capita emissions', 'The average amount of greenhouse gas emitted per person in a country.', 'emissions per person']
      ],
      facts: [
        ['Describe how burning fossil fuels increases carbon dioxide in the atmosphere.', 'coal oil and gas release carbon dioxide when burned;used for electricity industry and transport;carbon dioxide is a greenhouse gas', 'Burning coal, oil and gas for electricity, industry and transport releases carbon dioxide, a greenhouse gas that traps heat.', 'Link fossil fuels to carbon dioxide and electricity.'],
        ['Explain why deforestation increases greenhouse gases.', 'trees absorb less carbon dioxide;burning trees releases stored carbon;cleared land may be used for farming', 'Fewer trees absorb less carbon dioxide, and burning or clearing forest releases stored carbon, so greenhouse gases increase.', 'Think about both losing a carbon sink and releasing carbon.'],
        ['State one greenhouse gas released by agriculture.', 'methane;nitrous oxide', 'Agriculture releases methane from livestock and rice, and nitrous oxide from fertilisers.', 'Think about cattle, rice fields and fertilisers.'],
        ['Explain why a country may have high total emissions but low per capita emissions.', 'it has a very large population;emissions are shared among many people;total emissions divided by population is low', 'A large population shares out the total emissions, so emissions per person can be low even when total emissions are high.', 'Think about dividing total emissions by population.'],
      ],
      calcs: [
        ['A country emits 600 million tonnes of carbon dioxide and has a population of 100 million. What are its per capita emissions in tonnes per person?', 6, 'tonnes', 0.05, '6', 'Per capita = 600 million / 100 million = 6 tonnes per person.', 'Divide total emissions by population.'],
        ['A car emits 0.12 kg of carbon dioxide per km. It travels 15,000 km in a year. How many kg of carbon dioxide does it emit in a year?', 1800, 'kg', 1, '1800', 'Emissions = 0.12 x 15,000 = 1,800 kg.', 'Multiply emissions per km by annual distance.']
      ],
      choice: ['Evaluate which human activity has contributed most to the rise in carbon dioxide since 1900.', ['Burning fossil fuels for electricity, industry and transport', 'Growing rice in flooded fields', 'Keeping cattle for meat and milk', 'Planting new forests'], 0, 'Burning coal, oil and gas for electricity, industry and transport releases the largest share of carbon dioxide, while rice and cattle mainly release methane and planting forests absorbs carbon.', 'Look for the activity that releases the most carbon dioxide.'],
      written: ['Evaluate the relative importance of human causes of climate change since 1900. (9 marks)', [
        ['Burning fossil fuels for electricity, industry and transport releases large amounts of carbon dioxide', ['fossil fuels', 'carbon dioxide', 'electricity', 'transport']],
        ['Agriculture releases methane from livestock and rice and nitrous oxide from fertilisers', ['agriculture', 'methane', 'nitrous oxide', 'fertilisers']],
        ['Deforestation removes carbon sinks and releases stored carbon', ['deforestation', 'carbon sink', 'stored carbon']],
        ['Industry such as cement production adds carbon dioxide', ['cement', 'industry']],
        ['Evaluation: fossil fuels are the largest cause, but other gases and deforestation add to the enhanced greenhouse effect', ['largest', 'fossil fuels', 'enhanced greenhouse effect']]
      ], 4, 'Burning fossil fuels for electricity, industry and transport releases large amounts of carbon dioxide and is the largest cause. Agriculture releases methane from livestock and rice and nitrous oxide from fertilisers, while deforestation removes carbon sinks and releases stored carbon. Industry such as cement production adds carbon dioxide. Fossil fuels are the largest cause, but other gases and deforestation add to the enhanced greenhouse effect, so several human causes work together.', 'Rank the causes, give evidence for each and reach a judgement.', 'Explain why fossil fuels are the largest cause.'],
      recap: 'Human causes of climate change are mainly fossil fuel burning, agriculture, deforestation and industry, which add greenhouse gases and strengthen the greenhouse effect.'
    },
    {
      id: 'climate-change-effects', sec: 'p1-hazards', sp: ['3.1.1.4'], diff: 'stretch',
      title: 'Effects of climate change on people and the environment',
      summary: 'Learn the main effects of climate change on ice, sea level, weather, ecosystems and people, and why some places are more vulnerable.',
      teach: 'Climate change is already affecting the environment and people. Rising temperatures melt glaciers and ice sheets in Greenland and Antarctica, and warm ocean water expands, so sea levels rise. Low-lying coasts, deltas and island nations such as the Maldives face flooding, saltwater entering fresh water and loss of land. Warmer oceans and atmosphere bring more extreme weather, including heatwaves, heavy rainfall, droughts and stronger tropical storms in some regions. Rainfall patterns are shifting, so some areas become wetter and others drier. Ecosystems are affected: coral reefs suffer bleaching when water is too warm, and species shift towards cooler areas or face extinction. People face water shortages, lower crop yields and food insecurity, damage to homes and infrastructure, and the need to migrate; people forced to move by climate impacts are sometimes called climate refugees. A world map of vulnerability shows that low-income countries and low-lying coasts often face the greatest risks even though they emit fewer greenhouse gases. A graph of sea level or temperature and a photograph of a shrinking glacier can support your answer.',
      examples: [
        'Map task. Step 1 locate the Maldives, Bangladesh and a low-lying Pacific island on a world map. Step 2 describe their common feature: low elevation and long coastlines. Step 3 explain why sea level rise, storm surge and saltwater intrusion threaten homes, fresh water and farming there.',
        'Photograph task. Step 1 describe the photograph of a retreating glacier, such as exposed rock and a smaller ice front. Step 2 infer the cause: rising temperatures melt more ice in summer than is replaced in winter. Step 3 explain one consequence: initially more meltwater, then less reliable river flow and rising sea level.',
        '9-mark evaluation structure. Point: climate change affects both people and ecosystems. Evidence: sea level rise threatens the Maldives, coral bleaching damages reefs and droughts reduce crop yields. Explain: low-income countries have fewer resources to adapt. Link: some effects are uncertain in size and timing. Judgement: the risks are serious and unequal, with the poorest and lowest-lying places most vulnerable.'
      ],
      terms: [
        ['sea level rise', 'The rise in average sea level caused by melting ice and the expansion of warming ocean water.', 'rising sea levels'],
        ['thermal expansion', 'The increase in volume of ocean water as it warms, which contributes to sea level rise.', 'thermal expansion of water'],
        ['climate refugee', 'A person forced to leave their home because of climate-related hazards such as flooding, drought or sea level rise.', 'climate refugees'],
        ['food security', 'Having reliable access to enough safe and nutritious food, which climate change can reduce through droughts and crop failures.', 'food insecurity']
      ],
      facts: [
        ['Describe two effects of climate change on ice sheets and glaciers.', 'glaciers are melting and retreating;ice sheets in Greenland and Antarctica are losing mass;melting adds water to the sea', 'Glaciers are melting and retreating, and the Greenland and Antarctic ice sheets are losing mass, which adds water to the oceans.', 'Think about mountain glaciers and polar ice sheets.'],
        ['Explain how sea level rise affects low-lying islands.', 'flooding of coastal land;saltwater enters fresh water;loss of farmland and homes;people may have to move', 'Sea level rise floods coastal land, lets saltwater into fresh water and farmland, and can force people to move away.', 'Think about flooding, salt water and homes.'],
        ['State one effect of climate change on ecosystems.', 'coral bleaching;species move towards cooler areas;loss of habitats;extinction risk', 'Climate change can cause coral bleaching, force species to move and lead to habitat loss and extinction risk.', 'Think about coral reefs and wildlife.'],
        ['Describe one impact of climate change on people.', 'water shortages;lower crop yields;flood damage to homes;people forced to migrate', 'Climate change can cause water shortages, lower crop yields, flood damage to homes and forced migration.', 'Think about water, food, homes and migration.'],
      ],
      calcs: [
        ['Sea level rises by 3.2 mm per year. How many mm will it rise in 50 years at the same rate?', 160, 'mm', 0.5, '160', 'Rise = 3.2 x 50 = 160 mm.', 'Multiply the annual rise by 50.'],
        ['A coral reef loses 1.5% of its coral cover each year. What percentage of cover is lost after 20 years at the same rate?', 30, '%', 0.5, '30', 'Loss = 1.5 x 20 = 30%.', 'Multiply the annual percentage loss by 20.']
      ],
      choice: ['Evaluate which effect of climate change is most serious for a low-lying island nation such as the Maldives.', ['Sea level rise, because it floods land, contaminates fresh water and threatens homes and tourism', 'Longer growing seasons in cold mountain areas', 'More snowfall on high mountains', 'Cooler ocean temperatures reducing coral bleaching'], 0, 'For low-lying islands, sea level rise threatens land, fresh water, homes and the tourism economy, so it is the most serious effect.', 'Think about the main physical risk to low-lying islands.'],
      written: ['Evaluate the effects of climate change on people and the environment. (9 marks)', [
        ['Melting glaciers and ice sheets and thermal expansion cause sea level rise', ['glaciers', 'ice sheets', 'thermal expansion', 'sea level rise']],
        ['Low-lying coasts and islands face flooding, saltwater intrusion and loss of land', ['low-lying', 'flooding', 'saltwater', 'maldives']],
        ['Extreme weather, droughts and heatwaves affect water supplies and crop yields', ['extreme weather', 'droughts', 'crop yields', 'water']],
        ['Ecosystems suffer coral bleaching, habitat loss and species migration', ['coral bleaching', 'habitats', 'species']],
        ['Evaluation: risks are serious and unequal, with poorer and low-lying countries most vulnerable', ['unequal', 'poorer', 'vulnerable', 'low-lying']]
      ], 4, 'Melting glaciers and ice sheets and thermal expansion cause sea level rise, so low-lying coasts and islands such as the Maldives face flooding, saltwater intrusion and loss of land. Extreme weather, droughts and heatwaves affect water supplies and crop yields, while ecosystems suffer coral bleaching, habitat loss and species migration. The risks are serious and unequal, with poorer and low-lying countries most vulnerable because they have fewer resources to adapt.', 'Cover environmental and human effects, then judge which are most serious and for whom.', 'Use named examples and explain why vulnerability is unequal.'],
      recap: 'Climate change causes melting ice, sea level rise, extreme weather, ecosystem damage and risks to water, food and homes, with poorer and low-lying places most vulnerable.'
    },
    {
      id: 'climate-change-mitigation', sec: 'p1-hazards', sp: ['3.1.1.4'], diff: 'core',
      title: 'Mitigating climate change',
      summary: 'Learn strategies to reduce greenhouse gas emissions, including renewable energy, carbon capture, afforestation and international agreements.',
      teach: 'Mitigation means reducing the causes of climate change by cutting greenhouse gas emissions or removing carbon dioxide from the atmosphere. Switching from fossil fuels to renewable energy such as solar, wind, hydroelectric and geothermal power reduces carbon dioxide, while nuclear power produces low-carbon electricity but creates radioactive waste. Carbon capture and storage catches carbon dioxide from power stations and industry and stores it underground in deep rock layers. Afforestation and reforestation plant trees that absorb carbon dioxide as they grow, acting as carbon sinks. Improving energy efficiency in homes, industry and transport, and using public transport, cycling and electric vehicles, reduces demand for fossil fuels. International agreements such as the Paris Agreement 2015 aim to keep global warming well below 2 degrees C, and countries set targets for net zero emissions. A graph of emissions pathways shows how quickly emissions must fall. Mitigation is evaluated by considering cost, how quickly it cuts emissions, whether it is practical at scale and whether countries can agree and enforce targets.',
      examples: [
        'Emissions graph task. Step 1 describe the current emissions curve, which is still rising or flat. Step 2 describe the steep fall needed to meet a 1.5 or 2 degrees C pathway. Step 3 explain why the gap between the lines shows how urgent mitigation is.',
        'Evaluating strategies. Step 1 choose two strategies, such as wind power and afforestation. Step 2 compare how much carbon dioxide each can cut and how quickly. Step 3 judge which is more effective, noting that afforestation takes years and needs land while renewable energy cuts emissions at source.'
      ],
      terms: [
        ['mitigation', 'Action that reduces the causes of climate change by cutting greenhouse gas emissions or removing carbon dioxide.', 'climate mitigation'],
        ['carbon capture', 'Technology that catches carbon dioxide from power stations or industry and stores it underground so it does not enter the atmosphere.', 'carbon capture and storage'],
        ['afforestation', 'Planting new trees on land that was not recently forested so that they absorb carbon dioxide.', 'reforestation'],
        ['net zero', 'The point when the amount of greenhouse gas added to the atmosphere is balanced by the amount removed.', 'net-zero']
      ],
      facts: [
        ['Describe how afforestation reduces carbon dioxide in the atmosphere.', 'trees absorb carbon dioxide for photosynthesis;carbon is stored in wood and soil;new trees act as a carbon sink', 'Trees absorb carbon dioxide for photosynthesis and store carbon in wood and soil, so new forests act as a carbon sink.', 'Think about photosynthesis and carbon storage.'],
        ['Explain why international agreements are hard to enforce.', 'countries may prioritise economic growth;targets are not always legally binding;countries have different wealth and interests;monitoring and penalties are weak', 'Countries may prioritise economic growth, targets may not be legally binding, and wealth and interests differ, so monitoring and penalties are weak.', 'Think about national interests and enforcement.'],
        ['State one renewable energy source used to cut emissions.', 'solar power;wind power;hydroelectric power;geothermal power', 'Renewable energy sources include solar, wind, hydroelectric and geothermal power.', 'Think of energy that does not burn fossil fuels.'],
        ['Describe how carbon capture and storage works.', 'carbon dioxide is captured from power stations or industry;piped underground;stored in deep rock layers', 'Carbon dioxide is captured from power stations or industry, piped underground and stored in deep rock layers.', 'Think about catching the gas and storing it underground.'],
      ],
      calcs: [
        ['A wind farm has 20 turbines. Each turbine has a capacity of 3 MW. What is the total capacity of the wind farm?', 60, 'MW', 0.5, '60', 'Total capacity = 20 x 3 = 60 MW.', 'Multiply the number of turbines by capacity per turbine.'],
        ['A country emits 500 million tonnes of carbon dioxide. It plans to cut emissions by 40%. How many million tonnes will it cut?', 200, 'million tonnes', 0.5, '200', 'Cut = 500 x 0.40 = 200 million tonnes.', 'Find 40% of 500 million tonnes.']
      ],
      choice: ['Evaluate the most effective mitigation strategy for reducing global carbon dioxide emissions.', ['Rapidly switching from fossil fuels to renewable energy and improving energy efficiency across countries', 'Planting trees only in one small country', 'Waiting for future technology to remove all carbon dioxide', 'Building more coal power stations with no carbon capture'], 0, 'A rapid switch to renewable energy and better energy efficiency cuts emissions at the source on a large scale, while tree planting alone is too small and future technology is uncertain.', 'Look for the strategy that cuts emissions quickly and at large scale.'],
      written: ['Evaluate the effectiveness of strategies to mitigate climate change. (9 marks)', [
        ['Renewable energy such as solar and wind cuts carbon dioxide from electricity', ['renewable', 'solar', 'wind', 'electricity']],
        ['Carbon capture and storage can reduce emissions from industry and power stations', ['carbon capture', 'storage', 'industry']],
        ['Afforestation absorbs carbon dioxide but takes time and land', ['afforestation', 'trees', 'absorb', 'land']],
        ['International agreements such as the Paris Agreement set targets but are hard to enforce', ['paris', 'agreements', 'targets', 'enforce']],
        ['Evaluation: switching to renewables and improving efficiency is most effective, but cost and international cooperation limit progress', ['renewables', 'efficiency', 'most effective', 'cost', 'cooperation']]
      ], 4, 'Renewable energy such as solar and wind cuts carbon dioxide from electricity, and carbon capture and storage can reduce emissions from industry and power stations. Afforestation absorbs carbon dioxide but takes time and land, while international agreements such as the Paris Agreement set targets but are hard to enforce. Switching to renewables and improving efficiency is most effective, but cost and international cooperation limit progress.', 'Describe each strategy, assess its strengths and limits, then judge.', 'Compare scale, speed and cost before your judgement.'],
      recap: 'Mitigation cuts emissions through renewable energy, carbon capture, afforestation, energy efficiency and international agreements such as the Paris Agreement.'
    },
    {
      id: 'climate-change-adaptation', sec: 'p1-hazards', sp: ['3.1.1.4'], diff: 'core',
      title: 'Adapting to climate change',
      summary: 'Learn how people and countries adapt to the effects of climate change, including water supply, farming, flood defences and heat planning.',
      teach: 'Adaptation means responding to the effects of climate change so that people and places can cope with them. Farmers can change crop patterns, plant drought-resistant crops, use irrigation more efficiently and change planting dates. Water managers can build reservoirs, transfer water between regions, desalinate seawater, harvest rainwater and reduce demand. Coastal communities can build sea walls and levees, restore mangroves and dunes, raise houses on stilts or use managed retreat, where land is allowed to flood in a planned way. Cities can adapt to heat with green roofs, trees, shaded streets, reflective surfaces and cooling centres. Early warning systems and emergency plans help people prepare for extreme weather. Some people may migrate away from areas that become too risky. Adaptation is evaluated by considering cost, who pays, how well it protects the most vulnerable and whether it can cope with worse future effects. A map of flood risk or water stress helps show where adaptation is most needed. Adaptation does not stop climate change, so it works best alongside mitigation.',
      examples: [
        'Flood risk map task. Step 1 shade the low-lying coastal zone on a map. Step 2 mark where sea walls, mangroves and raised houses could be placed. Step 3 explain why a low-income community might choose mangroves and raised houses instead of an expensive sea wall.',
        'Evaluating adaptation. Step 1 choose a sea wall and mangrove restoration. Step 2 compare cost, maintenance and environmental effects. Step 3 judge which is more sustainable: a sea wall protects land immediately but is costly and can cause erosion elsewhere, while mangroves are cheaper and support wildlife but need space and time to grow.'
      ],
      terms: [
        ['adaptation', 'Action that helps people and places cope with the effects of climate change.', 'climate adaptation'],
        ['drought-resistant crop', 'A crop variety that can survive and produce food with very little water.', 'drought-resistant crops'],
        ['desalination', 'The process of removing salt from seawater to make fresh water for drinking or farming.', 'desalination plant'],
        ['managed retreat', 'A planned decision to let the sea flood low-value coastal land rather than defend it.', 'managed realignment']
      ],
      facts: [
        ['Describe how farmers can adapt to drought.', 'plant drought-resistant crops;use efficient irrigation;change planting dates;harvest rainwater', 'Farmers can plant drought-resistant crops, use efficient irrigation, change planting dates and harvest rainwater.', 'Think about crops, water and timing.'],
        ['Explain why coastal defences are needed as sea level rises.', 'higher seas increase flooding and erosion;defences protect homes and farmland;storm surges reach further inland', 'Higher seas increase flooding and erosion, and storm surges reach further inland, so defences are needed to protect homes and farmland.', 'Link higher sea level to flooding and erosion.'],
        ['State one way cities can adapt to hotter temperatures.', 'green roofs;more trees and shade;cooling centres;reflective surfaces', 'Cities can adapt with green roofs, more trees and shade, cooling centres and reflective surfaces.', 'Think about cooling buildings and streets.'],
        ['Describe how water transfer can help areas with water stress.', 'water is moved from areas with surplus to areas with shortage;pipelines or canals;supplies homes and farms', 'Water transfer moves water through pipelines or canals from areas with a surplus to areas facing shortages, supplying homes and farms.', 'Think about moving water from wet to dry areas.'],
      ],
      calcs: [
        ['A sea wall costs 10 million pounds and protects property worth 60 million pounds. Calculate the benefit-cost ratio.', 6, 'ratio', 0.01, '6', 'Benefit-cost ratio = 60 / 10 = 6.', 'Divide the protected value by the cost.'],
        ['A drought reduces a farm yield by 25% from 8 tonnes per hectare. What is the new yield in tonnes per hectare?', 6, 'tonnes/ha', 0.05, '6', 'Reduction = 8 x 0.25 = 2 tonnes/ha. New yield = 8 - 2 = 6 tonnes/ha.', 'Find 25% of 8, then subtract it from the original yield.']
      ],
      choice: ['Evaluate which adaptation is most suitable for a low-income coastal community facing sea level rise.', ['Restoring mangroves and raising houses on stilts, because they are lower cost and use local materials', 'Building a huge concrete sea wall along the entire coast', 'Ignoring the risk and building more homes on the beach', 'Desalinating seawater to protect homes from flooding'], 0, 'Mangroves and raised houses are lower cost, use local materials and provide multiple benefits, while a huge sea wall is expensive for a low-income community.', 'Think about cost and local resources for a low-income community.'],
      written: ['Evaluate the effectiveness of climate change adaptation strategies for different countries. (9 marks)', [
        ['Farmers can adapt with drought-resistant crops and efficient irrigation', ['drought-resistant', 'irrigation', 'farmers']],
        ['Water supply can be adapted through reservoirs, water transfer and desalination', ['reservoirs', 'water transfer', 'desalination']],
        ['Coastal defences include sea walls, mangroves, raised houses and managed retreat', ['sea walls', 'mangroves', 'raised houses', 'managed retreat']],
        ['Cities can adapt to heat with green roofs, shade and cooling centres', ['green roofs', 'shade', 'cooling centres']],
        ['Evaluation: richer countries can afford large defences, while poorer countries need low-cost solutions and adaptation works best with mitigation', ['richer', 'afford', 'low-cost', 'mitigation']]
      ], 4, 'Farmers can adapt with drought-resistant crops and efficient irrigation, and water supply can be adapted through reservoirs, water transfer and desalination. Coastal defences include sea walls, mangroves, raised houses and managed retreat, while cities can adapt to heat with green roofs, shade and cooling centres. Richer countries can afford large defences, while poorer countries need low-cost solutions, and adaptation works best with mitigation because it does not stop climate change.', 'Compare adaptation for richer and poorer countries, then judge effectiveness.', 'Include cost and equity as well as protection.'],
      recap: 'Adaptation helps people cope with climate effects through changed farming, water supply, flood defences, cooler cities and early warnings, but it works best alongside mitigation.'
    }
  ];
});
