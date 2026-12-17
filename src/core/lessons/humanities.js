/* OnTask built-in lesson bank: history and geography. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'history-ww1-causes-gcse', title: 'The causes of World War One', subject: 'History', category: 'history', level: 'GCSE',
      topicKey: 'world war one', keywords: ['causes of world war one', 'world war one', 'ww1', 'first world war', 'assassination', 'franz ferdinand', 'alliances', 'militarism', 'gcse history', 'sarajevo'], estimatedMin: 14,
      summary: 'Explain the long-term causes (MAIN), the July Crisis and how the alliances turned a local quarrel into a European war.',
      steps: [
        {
          title: 'The long-term causes: MAIN',
          teach: 'Historians group the long-term causes under MAIN. Militarism: an arms race, especially between Britain and Germany, built large navies and armies. Alliances: the Triple Alliance (Germany, Austria-Hungary, Italy) faced the Triple Entente (Britain, France, Russia). Imperialism: competition for colonies and influence caused crises, such as Morocco. Nationalism: pride and the desire for independence were strong in the Balkans.',
          example: 'Triple Alliance: Germany, Austria-Hungary, Italy.\nTriple Entente: Britain, France, Russia.',
          question: {
            type: 'choice', prompt: 'Which countries formed the Triple Entente?', options: ['Germany, Austria-Hungary and Italy', 'Britain, France and Russia', 'Britain, Germany and Russia', 'France, Italy and Austria-Hungary'], answer: 1,
            why: 'The Triple Entente was an agreement between Britain, France and Russia. The Triple Alliance was Germany, Austria-Hungary and Italy.',
            reteach: 'Remember the two teams before 1914. The Triple Alliance was Germany, Austria-Hungary and Italy. Britain, worried about Germany\'s growing navy, agreed with France and Russia: the Triple Entente.',
            hint: 'Britain was in it, and so were France and Russia.'
          }
        },
        {
          title: 'The July Crisis',
          teach: 'The spark came on 28 June 1914, when Archduke Franz Ferdinand of Austria-Hungary was assassinated in Sarajevo by Gavrilo Princip, a Bosnian Serb linked to the Black Hand. Austria-Hungary sent Serbia a harsh ultimatum. When Serbia did not accept all of it, Austria-Hungary declared war. Russia mobilised to support Serbia; Germany supported Austria-Hungary and declared war on Russia and France. Germany\'s Schlieffen Plan sent troops through neutral Belgium, and Britain declared war on Germany on 4 August 1914.',
          example: '28 June 1914: assassination in Sarajevo.\n28 July: Austria-Hungary declares war on Serbia.\n4 August: Britain declares war on Germany after the invasion of Belgium.',
          question: {
            type: 'typed', prompt: 'In which city was Archduke Franz Ferdinand assassinated?', accept: ['sarajevo'],
            why: 'Franz Ferdinand was assassinated in Sarajevo, the capital of Bosnia, on 28 June 1914.',
            reteach: 'The assassination happened in the Bosnian capital, Sarajevo, on 28 June 1914. Remember the rhyme: "Sarajevo, June the twenty-eighth."',
            hint: 'It is in Bosnia.'
          }
        },
        {
          title: 'How alliances made it a world war',
          teach: 'The alliance system turned a quarrel between Austria-Hungary and Serbia into a European war. When Austria-Hungary attacked Serbia, Russia came to Serbia\'s aid. Germany backed Austria-Hungary, and France was bound to Russia. Germany attacked France through Belgium to knock France out quickly. Britain had promised to protect Belgian neutrality, so the invasion brought Britain into the war.',
          example: 'Austria-Hungary → Serbia. Russia → Serbia. Germany → Austria-Hungary. France → Russia. Britain → Belgium.',
          question: {
            type: 'choice', prompt: 'Why did Britain declare war on Germany on 4 August 1914?', options: ['Germany invaded France directly', 'Germany invaded Belgium, whose neutrality Britain had promised to defend', 'Russia asked Britain to attack Germany', 'Germany attacked British colonies in Africa'], answer: 1,
            why: 'Germany\'s Schlieffen Plan sent its army through Belgium. Britain had signed a treaty promising to defend Belgian neutrality, so it declared war on Germany.',
            reteach: 'Germany wanted to defeat France quickly, so its plan was to march through neutral Belgium. Britain had promised to protect Belgium (the Treaty of London, 1839). When Germany invaded on 4 August 1914, Britain honoured that promise and declared war.',
            hint: 'Look at which neutral country Germany marched through.'
          }
        }
      ],
      recap: { points: ['MAIN: Militarism, Alliances, Imperialism, Nationalism.', 'The spark was the assassination of Franz Ferdinand in Sarajevo, 28 June 1914.', 'Alliances drew the major powers in one by one.', 'Germany\'s invasion of Belgium brought Britain into the war on 4 August 1914.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain how the alliance system helped turn a local quarrel between Austria-Hungary and Serbia into a European war. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'alliances drew in major powers / chain of support', any: ['alliance', 'alliances', 'chain', 'drew in', 'supported', 'support', 'bound'] },
          { label: 'names the countries involved: Russia, Germany, France, Britain', any: ['russia', 'germany', 'france', 'britain'] },
          { label: 'mobilisation / declarations of war spread the conflict', any: ['mobilis', 'mobiliz', 'declared war', 'declaration of war', 'declaration', 'declared'] }
        ],
        model: 'The alliance system turned the dispute into a chain of obligations. When Austria-Hungary attacked Serbia, Russia mobilised to support Serbia, Germany backed Austria-Hungary and declared war on Russia and France, and Germany\'s attack through Belgium brought Britain into the war. Each declaration pulled in another power, spreading the conflict across Europe.',
        why: 'The alliances created a chain: Austria-Hungary against Serbia, Russia supporting Serbia, Germany supporting Austria-Hungary, and Britain drawn in by Belgium.',
        reteach: 'Draw the chain: Austria-Hungary attacks Serbia → Russia supports Serbia → Germany supports Austria-Hungary → Germany attacks France through Belgium → Britain declares war. Alliances meant each country had friends to defend, so a small quarrel pulled in all the big powers.'
      }
    },
    {
      id: 'history-berlin-blockade-gcse', title: 'The Cold War: the Berlin Blockade and Airlift', subject: 'History', category: 'history', level: 'GCSE',
      topicKey: 'berlin blockade', keywords: ['berlin blockade', 'berlin airlift', 'cold war', 'stalin', 'truman', 'nato', 'gcse history', 'west berlin'], estimatedMin: 12,
      summary: 'Explain why the USSR blockaded Berlin, how the Airlift worked, and why the crisis mattered for the Cold War.',
      steps: [
        {
          title: 'A divided Germany and a divided Berlin',
          teach: 'After World War Two, Germany was divided into four zones controlled by the USA, Britain, France and the USSR. Berlin, deep inside the Soviet zone, was also split into four sectors. In 1947 the USA and Britain merged their zones and introduced a new currency. Stalin saw this as a threat: he wanted Germany weak and a Soviet buffer.',
          example: 'East Berlin and West Berlin: West Berlin was an island of Western control inside the Soviet zone.',
          question: {
            type: 'choice', prompt: 'Why was West Berlin vulnerable in 1948?', options: ['It was inside the Soviet zone, far from the Western zones of Germany', 'It was part of the USSR', 'It had no people living in it', 'It was controlled by France alone'], answer: 0,
            why: 'West Berlin was inside the Soviet zone of Germany, so the USSR could cut it off from the Western zones by closing roads and railways.',
            reteach: 'Look at a map of 1948 Germany. The Western zones were in the west, but Berlin lay far to the east, inside the Soviet zone. That meant Stalin could blockade the land routes to West Berlin.'
          }
        },
        {
          title: 'The Blockade and the Airlift',
          teach: 'In June 1948 Stalin closed all road, rail and canal links between West Germany and West Berlin. The Western powers responded with the Berlin Airlift (Operation Vittles): planes flew food, coal and supplies into West Berlin, landing almost continuously. By May 1949 the airlift had carried over two million tonnes, and Stalin lifted the blockade.',
          example: 'June 1948: blockade begins. 1948–49: Berlin Airlift. May 1949: blockade lifted. April 1949: NATO founded.',
          question: {
            type: 'numeric', prompt: 'In which year did the Soviet Union end the Berlin Blockade?', answer: 1949, tolerance: 0,
            why: 'Stalin lifted the blockade in May 1949 because the Airlift had succeeded and the Western powers would not give up West Berlin.',
            reteach: 'The blockade started in June 1948 and lasted almost a year. It ended in May 1949, after the Airlift kept West Berlin supplied through the winter.',
            hint: 'It lasted about eleven months, starting in June 1948.'
          }
        },
        {
          title: 'Consequences of the crisis',
          teach: 'The crisis deepened the Cold War. In April 1949 the USA and its allies formed NATO, a military alliance. In May 1949 the two German states were set up: the FRG (West Germany) and the GDR (East Germany). The USSR later formed the Warsaw Pact in 1955. Berlin remained a flashpoint, leading to the Berlin Wall in 1961.',
          example: 'NATO (1949), two German states (1949), Warsaw Pact (1955), Berlin Wall (1961).',
          question: {
            type: 'choice', prompt: 'What did the USA and its allies create in April 1949 as a response to the Berlin crisis?', options: ['The Warsaw Pact', 'NATO', 'The League of Nations', 'The Marshall Plan'], answer: 1,
            why: 'NATO (the North Atlantic Treaty Organization) was founded in April 1949 as a collective defence alliance.',
            reteach: 'The Western response to the Berlin Blockade was to strengthen military cooperation. In April 1949, the USA, Britain, France and others formed NATO. The USSR\'s rival alliance, the Warsaw Pact, came later in 1955.',
            hint: 'The North Atlantic Treaty Organization.'
          }
        }
      ],
      recap: { points: ['Germany and Berlin were split into four zones after World War Two.', 'Stalin blockaded West Berlin in June 1948; the West responded with the Berlin Airlift.', 'The blockade was lifted in May 1949.', 'The crisis led to NATO, two German states, and later the Warsaw Pact and Berlin Wall.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain why the Berlin Blockade was important for the Cold War. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'first major crisis / turning point of the Cold War', any: ['first major', 'first crisis', 'turning point', 'major crisis', 'important', 'deepend', 'deepened', 'worsened'] },
          { label: 'showed Western resolve / airlift succeeded / Stalin backed down', any: ['airlift', 'resolve', 'succeeded', 'backed down', 'gave in', 'lifted', 'supplied', 'would not give up'] },
          { label: 'led to NATO / two German states / division of Europe', any: ['nato', 'warsaw pact', 'two german', 'west germany', 'east germany', 'division', 'divided'] }
        ],
        model: 'The Berlin Blockade was the first major crisis of the Cold War. The Western airlift kept West Berlin supplied and showed Stalin that the West would not give in, so he lifted the blockade in 1949. It deepened the division of Europe: NATO was formed, Germany split into two states, and the contest over Berlin continued until the Wall in 1961.',
        why: 'It was a test of strength that the West won without fighting, and it led to NATO, two German states and a lasting division of Europe.',
        reteach: 'Include three things: it was the first big showdown; the airlift worked and Stalin backed down; and it changed the map, with NATO and two German states. That is why historians call it important.'
      }
    },
    {
      id: 'history-russian-revolution-a', title: 'A level History: why the Bolsheviks seized power in 1917', subject: 'History', category: 'history', level: 'A',
      topicKey: 'russian revolution', keywords: ['russian revolution', '1917', 'bolsheviks', 'lenin', 'a level history', 'october revolution', 'february revolution', 'kerensky', 'provisional government'], estimatedMin: 18,
      summary: 'Weigh the causes of the February and October revolutions and explain how the Bolsheviks consolidated power.',
      steps: [
        {
          title: 'The February Revolution and dual power',
          teach: 'World War One brought defeat, food shortages and inflation to Russia. In February 1917 (March by the Western calendar) strikes and bread riots in Petrograd led Tsar Nicholas II to abdicate. A Provisional Government of liberals took office, but the Petrograd Soviet of workers and soldiers also held power and issued Order No. 1, taking control of the armed forces. This dual power was unstable.',
          example: 'February 1917: strikes, bread riots, Tsar abdicates. Provisional Government shares power with the Petrograd Soviet.',
          question: {
            type: 'choice', prompt: 'What did the Petrograd Soviet\'s Order No. 1 do in March 1917?', options: ['Gave all power to the Provisional Government', 'Gave the Soviet control over the armed forces in Petrograd', 'Restored the Tsar to the throne', 'Ended Russian involvement in the war'], answer: 1,
            why: 'Order No. 1 placed soldiers under the authority of the Soviet and its committees, limiting the Provisional Government\'s control of the army.',
            reteach: 'After the Tsar abdicated, two bodies claimed authority: the Provisional Government and the Petrograd Soviet. Order No. 1 told soldiers to obey the Soviet rather than the Provisional Government. That is why historians call it "dual power".'
          }
        },
        {
          title: 'The October Revolution',
          teach: 'Lenin returned from exile in April 1917 with the April Theses: "Peace, Land and Bread" and "All power to the Soviets". The Provisional Government made the mistake of staying in the war and launched the disastrous June offensive. In the October Revolution (25 October Julian / 7 November Western) Bolshevik Red Guards seized the Winter Palace and key points in Petrograd. The Provisional Government collapsed with little resistance.',
          example: 'April Theses: "Peace, Land and Bread".\nOctober 1917: Bolsheviks seize power in Petrograd.',
          question: {
            type: 'numeric', prompt: 'In which year did the October Revolution take place?', answer: 1917, tolerance: 0,
            why: 'The October Revolution happened in 1917. The February Revolution of the same year had already toppled the Tsar.',
            reteach: 'Russia had two revolutions in one year. The February Revolution removed the Tsar, and the October Revolution brought the Bolsheviks to power. Both happened in 1917.',
            hint: 'The year the Tsar abdicated.'
          }
        },
        {
          title: 'Consolidating power and why the Bolsheviks won',
          teach: 'The Bolsheviks quickly consolidated power. They dissolved the Constituent Assembly in January 1918 after losing the election, signed the Treaty of Brest-Litovsk with Germany in March 1918 and won the Civil War (1918–21) against the Whites. Lenin\'s slogans appealed to workers, soldiers and peasants; Bolshevik discipline and organisation, and divisions among their opponents, helped them win.',
          example: 'April Theses, October seizure, dissolution of the Constituent Assembly (January 1918), Brest-Litovsk (March 1918), Civil War victory (1921).',
          question: {
            type: 'written', prompt: 'Why were the Bolsheviks able to seize power in October 1917? Explain two reasons in two or three sentences.', minPoints: 2,
            keyPoints: [
              { label: 'unpopularity of the Provisional Government / continuing the war / June offensive', any: ['provisional government', 'war', 'offensive', 'unpopular', 'failed', 'mistake', 'kerensky'] },
              { label: 'Lenin\'s slogans / appeal: Peace, Land and Bread', any: ['peace, land and bread', 'peace land and bread', 'peace', 'land', 'bread', 'april theses', 'all power to the soviets', 'slogan'] },
              { label: 'Bolshevik organisation / Red Guards / support in Petrograd', any: ['red guards', 'organisation', 'organization', 'disciplined', 'petrograd soviet', 'soviet', 'workers', 'soldiers', 'bolshevik'] },
              { label: 'weakness of opponents / little resistance', any: ['little resistance', 'weak', 'collapsed', 'divided', 'opponents', 'provisional government collapsed'] }
            ],
            model: 'The Provisional Government had lost support by continuing the unpopular war and launching the June offensive. Lenin offered clear slogans — "Peace, Land and Bread" and "All power to the Soviets" — that appealed to tired soldiers, workers and peasants. The Bolsheviks were tightly organised, controlled the Red Guards and the Petrograd Soviet, and the Provisional Government collapsed with little resistance.',
            why: 'The Bolsheviks seized power because the Provisional Government was weak and unpopular, while Lenin offered a simple message and the party was well organised.',
            reteach: 'Split your answer into "why the government was weak" and "why the Bolsheviks were strong". The Provisional Government stayed in the war and lost support. The Bolsheviks offered Peace, Land and Bread, had disciplined Red Guards and seized the key buildings in Petrograd while the government collapsed.'
          }
        }
      ],
      recap: { points: ['War, shortages and the February 1917 riots ended the Tsar\'s rule.', 'Dual power between the Provisional Government and Petrograd Soviet was unstable.', 'Lenin\'s April Theses and "Peace, Land and Bread" built Bolshevik support.', 'The October Revolution in 1917 brought the Bolsheviks to power; they consolidated with Brest-Litovsk and Civil War victory.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: why did the Provisional Government lose support in 1917? Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'continued World War One / June offensive / defeat', any: ['war', 'offensive', 'defeat', 'fighting', 'peace', 'brest-litovsk', 'withdraw'] },
          { label: 'food shortages / inflation / economic problems', any: ['food', 'shortage', 'bread', 'inflation', 'economic', 'hunger', 'prices'] },
          { label: 'shared power / did not give land or end war / Order No. 1', any: ['dual power', 'soviet', 'order no. 1', 'order number 1', 'land', 'provisional government', 'kerensky', 'weakness'] }
        ],
        model: 'The Provisional Government lost support because it kept Russia in the First World War, including the failed June offensive, which caused more deaths and hardship. Food shortages and inflation continued, and it shared power with the Petrograd Soviet without satisfying workers\' or peasants\' demands for peace, land and bread.',
        why: 'Its two biggest failures were staying in the war and failing to solve food shortages, while sharing power with the Soviet.',
        reteach: 'Pick two clear failings. First, it stayed in the war and launched the June offensive, which was a disaster. Second, people were still short of food and land while the government shared power with the Soviet. Those failures made the Bolsheviks\' promise of "Peace, Land and Bread" more attractive.'
      }
    },
    {
      id: 'geography-rivers-ks3', title: 'Rivers: erosion, transportation and waterfalls', subject: 'Geography', category: 'geography', level: 'KS3',
      topicKey: 'rivers', keywords: ['rivers', 'erosion', 'transportation', 'deposition', 'long profile', 'ks3 geography', 'waterfall', 'meander', 'river processes'], estimatedMin: 11,
      summary: 'Learn river erosion, transportation and how a waterfall forms.',
      steps: [
        {
          title: 'The river\'s long profile',
          teach: 'A river changes from source to mouth. In the upper course it is steep and energy is used cutting vertically downwards, making V-shaped valleys. In the middle course it winds from side to side, eroding sideways and forming meanders. In the lower course the land is flat, the river slows and deposition builds floodplains and oxbow lakes.',
          example: 'Upper course: V-shaped valley, rapids, waterfalls. Middle: meanders. Lower: floodplain, oxbow lakes, delta.',
          question: {
            type: 'choice', prompt: 'Which feature is most likely to be found in the upper course of a river?', options: ['Oxbow lake', 'Floodplain', 'Waterfall', 'Meander'], answer: 2,
            why: 'Waterfalls form where a river flows over hard rock onto softer rock, typically in the steep upper course.',
            reteach: 'The upper course is steep and fast, with lots of vertical erosion. That makes waterfalls and V-shaped valleys. Oxbow lakes, floodplains and large meanders belong lower down where the land is flat.'
          }
        },
        {
          title: 'Four processes of erosion',
          teach: 'Rivers erode in four ways. Hydraulic action is the force of water forcing air into cracks. Abrasion is the river\'s load scraping the bed and banks like sandpaper. Attrition is stones knocking against each other and becoming rounder. Solution is the dissolving of soluble rocks such as limestone.',
          example: 'Hydraulic action: water forces air into cracks. Abrasion: rocks scrape the channel. Attrition: stones collide. Solution: chemicals dissolve rock.',
          question: {
            type: 'choice', prompt: 'A river\'s load rubs against the bed and banks like sandpaper. Which process is this?', options: ['Hydraulic action', 'Abrasion', 'Attrition', 'Solution'], answer: 1,
            why: 'Abrasion is the scraping of the river\'s load against the bed and banks, like sandpaper wearing away a surface.',
            reteach: 'Match the picture to the word. Water forcing air into cracks is hydraulic action. Stones colliding with each other is attrition. Chemicals dissolving rock is solution. The load scraping the bed like sandpaper is abrasion.'
          }
        },
        {
          title: 'Transportation and deposition',
          teach: 'Rivers carry their load in four ways: traction (rolling large stones along the bed), saltation (small stones bouncing along the bed), suspension (fine particles carried in the water) and solution (dissolved minerals carried invisibly). When a river loses energy and slows, for example on the inside of a meander or as it meets the sea, it drops its load: deposition.',
          example: 'Traction: rolling. Saltation: bouncing. Suspension: carried in the water. Solution: dissolved. Deposition: dropped when energy falls.',
          question: {
            type: 'choice', prompt: 'Small stones bounce along the river bed. Which transportation process is this?', options: ['Traction', 'Saltation', 'Suspension', 'Solution'], answer: 1,
            why: 'Saltation is the bouncing or hopping movement of small stones along the river bed.',
            reteach: 'Traction is big stones rolling. Saltation is small stones hopping or bouncing. Suspension is tiny grains floating in the water. Solution is dissolved minerals. Bouncing stones means saltation.'
          }
        }
      ],
      recap: { points: ['Upper course: steep, V-shaped valleys and waterfalls; lower course: floodplains and deposition.', 'Erosion: hydraulic action, abrasion, attrition and solution.', 'Transportation: traction, saltation, suspension and solution.', 'Deposition happens when a river loses energy.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain how a waterfall is formed. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'hard rock over softer rock', any: ['hard rock', 'soft rock', 'softer rock', 'harder rock', 'resistant rock'] },
          { label: 'undercutting by hydraulic action or abrasion forms a plunge pool / overhang', any: ['undercut', 'plunge pool', 'overhang', 'hydraulic action', 'abrasion', 'erosion', 'eroded'] },
          { label: 'hard rock collapses and the waterfall retreats', any: ['collapse', 'collapses', 'retreat', 'retreats', 'falls', 'gorge'] }
        ],
        model: 'A river flows over hard rock onto softer rock. Hydraulic action and abrasion erode the softer rock, forming a plunge pool and an overhang of hard rock. The overhang becomes unsupported and collapses, so the waterfall retreats upstream and leaves a gorge.',
        why: 'The softer rock is eroded faster, leaving an overhang that collapses, which makes the waterfall move upstream.',
        reteach: 'Use three steps: (1) hard rock sits above softer rock; (2) the softer rock is eroded by hydraulic action and abrasion, creating a plunge pool and an overhang; (3) the overhang collapses, so the waterfall retreats upstream and leaves a gorge.'
      }
    },
    {
      id: 'geography-tectonic-hazards-gcse', title: 'Tectonic hazards: plate boundaries and management', subject: 'Geography', category: 'geography', level: 'GCSE',
      topicKey: 'tectonic hazards', keywords: ['tectonic hazards', 'plate boundaries', 'earthquakes', 'volcanoes', 'gcse geography', 'destructive margin', 'constructive', 'conservative', 'subduction'], estimatedMin: 12,
      summary: 'Compare plate boundaries, explain why volcanoes form, and evaluate ways to manage tectonic hazards.',
      steps: [
        {
          title: 'Three types of plate boundary',
          teach: 'At a constructive (divergent) boundary, plates move apart and magma rises to form new crust, with shallow earthquakes. At a destructive (convergent) boundary, a denser oceanic plate sinks beneath a continental plate (subduction), leaving a deep ocean trench and producing powerful earthquakes and composite volcanoes. At a conservative boundary, plates slide past each other; earthquakes occur but volcanoes do not. The San Andreas fault is a conservative boundary.',
          example: 'Constructive: plates apart, new crust. Destructive: subduction, composite volcano, trenches. Conservative: slide past, earthquakes only.',
          question: {
            type: 'choice', prompt: 'At which type of plate boundary does one plate sink beneath another?', options: ['Constructive', 'Destructive', 'Conservative', 'Transform'], answer: 1,
            why: 'At a destructive boundary, denser oceanic crust is forced down beneath the continental plate. This is subduction.',
            reteach: 'Say the names with their movement. Constructive: plates move apart and new crust is made. Destructive: the plates move together and the denser oceanic plate sinks under the other (subduction). Conservative: plates slide past. Sinking means destructive.'
          }
        },
        {
          title: 'Why composite volcanoes form',
          teach: 'At a destructive margin, the sinking oceanic plate melts in the heat and friction of the mantle. Magma is less dense than the surrounding rock, so it rises through cracks. It may erupt violently, building layers of ash and lava into a composite volcano (also called a stratovolcano).',
          example: 'Nazca Plate (oceanic) subducts beneath the South American Plate, forming the Andes volcanoes.',
          question: {
            type: 'typed', prompt: 'Name the type of volcano that forms at a destructive plate margin. One word.', accept: ['composite', 'stratovolcano', 'composite volcano', 'stratovolcanoes'],
            why: 'Composite volcanoes (stratovolcanoes) form at destructive margins from layers of ash and lava.',
            reteach: 'At a destructive margin, sticky magma erupts explosively, throwing out ash and lava in layers. That builds a steep-sided composite volcano, also called a stratovolcano.',
            hint: 'It is built from layers of ash and lava.'
          }
        },
        {
          title: 'Managing tectonic hazards',
          teach: 'Management uses the three Ps plus monitoring. Prediction uses seismometers to detect vibrations and equipment to measure gas, ground deformation and temperature at volcanoes. Protection includes earthquake-resistant buildings and sea defences against tsunamis. Planning includes hazard maps, drills, evacuation routes and education. Monitoring can warn people before a volcanic eruption, but earthquakes remain much harder to predict.',
          example: 'Earthquake-resistant buildings, seismometers, evacuation drills, hazard maps, early warning systems.',
          question: {
            type: 'choice', prompt: 'Which of these is the best example of management by planning?', options: ['Building a stronger roof', 'Training people to follow an evacuation route', 'Measuring gas from a volcano', 'Building a sea wall'], answer: 1,
            why: 'Training and evacuation routes prepare people in advance, which is planning. Measuring gas is monitoring; stronger buildings and sea walls are protection.',
            reteach: 'The three Ps: prediction (monitoring equipment), protection (stronger buildings, defences) and planning (maps, drills, evacuation routes, education). Training people to evacuate is preparation, so it is planning.'
          }
        }
      ],
      recap: { points: ['Constructive: plates move apart; destructive: subduction; conservative: plates slide past.', 'Destructive margins produce earthquakes, trenches and composite volcanoes.', 'Management uses prediction/monitoring, protection and planning.', 'Volcanoes give warning signs; earthquakes are much harder to predict.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain why earthquakes are harder to predict than volcanic eruptions. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'volcanoes show warning signs such as tremors, gas, ground swelling or temperature', any: ['tremor', 'gas', 'ground deformation', 'ground swell', 'bulge', 'temperature', 'warning sign', 'monitor'] },
          { label: 'earthquakes happen suddenly / faults give little or no warning', any: ['sudden', 'little warning', 'no warning', 'unpredictable', 'fault', 'pressure builds', 'strike without'] },
          { label: 'detail: seismometers or evacuation helps volcanoes but not exact earthquake timing', any: ['seismometer', 'evacuat', 'timing', 'exact', 'magnitude', 'can be predicted'] }
        ],
        model: 'Volcanoes often give warning signs before erupting, such as small earthquakes, gas emissions, ground swelling and rising temperature, so scientists can monitor them and order evacuations. Earthquakes happen suddenly when stress on a fault is released, and there is usually no reliable short-term warning, so they are much harder to predict.',
        why: 'Magma moving underground creates measurable signals; a fault can rupture without any clear warning.',
        reteach: 'Compare the signals. Before a volcano erupts, magma moving up causes small tremors, releases gas and makes the ground bulge. Scientists can measure those. An earthquake is a sudden slip on a fault, and the pressure builds invisibly until it snaps, so there is little warning.'
      }
    },
    {
      id: 'geography-climate-change-gcse', title: 'Climate change: greenhouse effect, evidence and responses', subject: 'Geography', category: 'geography', level: 'GCSE',
      topicKey: 'climate change', keywords: ['climate change', 'global warming', 'greenhouse effect', 'carbon dioxide', 'gcse geography', 'mitigation', 'adaptation', 'ice cores'], estimatedMin: 12,
      summary: 'Explain the greenhouse effect, evidence for climate change, its impacts, and mitigation vs adaptation.',
      steps: [
        {
          title: 'The greenhouse effect',
          teach: 'Greenhouse gases in the atmosphere — mainly water vapour, carbon dioxide, methane and nitrous oxide — absorb outgoing infrared radiation and re-radiate some back towards Earth. This natural greenhouse effect keeps the planet about 15 °C warmer than it would be. Human activities, especially burning fossil fuels, deforestation and agriculture, increase greenhouse gases and enhance the effect.',
          example: 'Sunlight warms Earth; warm Earth radiates infrared; greenhouse gases trap some and re-radiate it back.',
          question: {
            type: 'choice', prompt: 'What makes the greenhouse effect stronger?', options: ['More greenhouse gases in the atmosphere', 'Less sunlight reaching Earth', 'More ice reflecting sunlight', 'Fewer people living in cities'], answer: 0,
            why: 'More greenhouse gases trap more outgoing infrared radiation, so more heat is kept in the atmosphere.',
            reteach: 'Greenhouse gases act like a blanket. Adding more of them (mainly CO₂ from burning fossil fuels) makes the blanket thicker, so more heat is trapped and the planet warms.'
          }
        },
        {
          title: 'Evidence and impacts',
          teach: 'Evidence for climate change includes global temperature records, shrinking glaciers and ice sheets, rising sea levels, and air bubbles trapped in ice cores that show past CO₂ levels and temperatures. Impacts include more frequent heatwaves and droughts, heavier rainfall and flooding, rising sea levels threatening coasts, and pressure on water and food supplies.',
          example: 'Ice cores store ancient air; rising sea levels come from melting ice and thermal expansion of warming water.',
          question: {
            type: 'choice', prompt: 'Which is evidence that climate has changed over thousands of years?', options: ['A weather forecast for next week', 'Air bubbles trapped in ice cores', 'One cold winter day', 'A newspaper headline'], answer: 1,
            why: 'Ice cores preserve air bubbles from thousands of years ago. Scientists measure the CO₂ in them and date the ice, giving a record of past climate.',
            reteach: 'Weather is short-term; climate is long-term. Ice cores are long tubes of ice drilled from ice sheets. The bubbles in them contain ancient air, so they show what the atmosphere and temperature were like thousands of years ago.'
          }
        },
        {
          title: 'Mitigation and adaptation',
          teach: 'Mitigation reduces the causes of climate change: using renewable energy, planting trees, carbon capture, energy efficiency and international agreements. Adaptation reduces the harm caused by climate change: flood defences, sea walls, drought-resistant crops, water conservation and changing farming practices. Mitigation tackles the cause; adaptation tackles the effect.',
          example: 'Mitigation: wind and solar power, reforestation. Adaptation: sea walls, drought-resistant crops, flood warning systems.',
          question: {
            type: 'choice', prompt: 'Building sea walls is an example of what?', options: ['Mitigation', 'Adaptation', 'Deforestation', 'Fossil fuel use'], answer: 1,
            why: 'Adaptation means adjusting to the effects of climate change. Sea walls protect against rising sea levels and flooding, so they are adaptation.',
            reteach: 'Ask whether the action stops the cause or handles the result. Sea walls do not reduce greenhouse gases; they protect people from one effect of climate change, rising seas. That is adaptation.'
          }
        }
      ],
      recap: { points: ['Greenhouse gases trap outgoing infrared radiation; human activity enhances this.', 'Evidence includes temperature records, shrinking ice, sea-level rise and ice cores.', 'Impacts include floods, droughts, heatwaves and sea-level rise.', 'Mitigation reduces causes; adaptation reduces harm.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain one way to mitigate climate change and one way to adapt to it. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'mitigation: renewable energy / planting trees / reducing fossil fuels / carbon capture', any: ['renewable', 'solar', 'wind', 'planting trees', 'reforestation', 'afforestation', 'fossil fuel', 'carbon capture', 'energy efficiency', 'electric car'] },
          { label: 'adaptation: flood defences / sea walls / drought-resistant crops / water conservation', any: ['flood defence', 'flood defense', 'sea wall', 'drought-resistant', 'drought resistant', 'irrigation', 'water conservation', 'air conditioning', 'evacuation'] },
          { label: 'explains how one of them works / cause vs effect', any: ['reduces', 'cuts', 'less', 'lower', 'traps', 'greenhouse gas', 'protects', 'cope', 'adapts', 'causes', 'effects'] }
        ],
        model: 'To mitigate climate change we can switch to renewable energy such as solar and wind power, which cuts the greenhouse gases released by burning fossil fuels. To adapt, we can build flood defences and sea walls to protect coastal areas from rising sea levels, or grow drought-resistant crops.',
        why: 'Mitigation reduces emissions (the cause); adaptation protects people from the effects (the consequence).',
        reteach: 'Remember: mitigate = reduce the cause (renewable energy, planting trees). Adapt = live with the effect (sea walls, drought-resistant crops). Give one of each and add a short reason how it helps.'
      }
    }
  ];
});
