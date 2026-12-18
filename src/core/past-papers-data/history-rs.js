/*
 * Real past-paper questions: GCSE History and GCSE Religious Studies.
 * Every prompt, paper reference and mark-scheme point below was checked
 * against the official AQA / Pearson Edexcel question paper and mark scheme
 * PDFs downloaded in out/papers/history-rs/ (URLs on each question).
 *
 * Some History and RS questions are level-marked in the real exam. For those,
 * `marks` is the number of mark-scheme key points used by the whiteboard,
 * `examMarks` is the official allocation, and `marksNote` says so.
 */
module.exports = {
  questions: [
    // ------------------------------------------------------------------
    // History
    // ------------------------------------------------------------------
    {
      id: 'hist-81451ba-jun23-q04',
      subject: 'history',
      board: 'AQA',
      code: '8145',
      paperCode: '8145/1B/A',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q04',
      paperTitle: 'AQA GCSE History Paper 1 Section B/A: Conflict and tension: the First World War, 1894–1918',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-81451BA-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-81451BA-MS-JUN23.PDF',
      prompt: '‘The assassination of Archduke Franz Ferdinand was the main reason for the start of the First World War.’ How far do you agree with this statement? Explain your answer. [16 marks] [SPaG 4 marks]',
      marks: 4,
      examMarks: 16,
      marksNote: 'Level-marked in the exam (16 marks plus 4 SPaG marks). Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Assassination of Archduke Franz Ferdinand and the July Crisis',
          any: ['archduke franz ferdinand', 'franz ferdinand', 'assassination of archduke', 'assassinated', 'black hand', 'sarajevo', 'july crisis', 'austria declared war on serbia', 'austria-hungary declared war', 'austria declared war']
        },
        {
          label: 'The alliance system pulled the great powers into the war',
          any: ['alliance system', 'triple entente', 'triple alliance', 'alliances', 'alliance', 'entente', 'morocco', 'moroccan crisis', 'supported serbia', 'supported austria']
        },
        {
          label: 'Militarism, the arms race and war plans',
          any: ['arms race', 'militarism', 'dreadnought', 'dreadnoughts', 'naval race', 'schlieffen plan', 'war plans', 'mobilised', 'mobilised its army', 'mobilization', 'mobilisation', 'large armies', 'standing armies']
        },
        {
          label: 'Imperialism, nationalism and rivalry in the Balkans',
          any: ['imperialism', 'nationalism', 'balkans', 'balkan', 'alsace-lorraine', 'alsace lorraine', 'rivalry', 'colonial rivalry', 'slav nationalism', 'pan-slavism', 'empire']
        }
      ],
      minPoints: 3,
      model: 'The assassination at Sarajevo was a very important trigger: it gave Austria-Hungary a reason to declare war on Serbia, and the alliance system then pulled in the great powers. However, it was not the only cause. The alliance system divided Europe into the Triple Alliance and Triple Entente, militarism and the arms race (including the naval race and the Schlieffen Plan) made war more likely, and imperialism and nationalism in the Balkans increased rivalry. The assassination set off the July Crisis, but longer-term factors meant a local dispute escalated into a world war.',
      why: 'A top answer explains the assassination and at least one other cause, then reaches a judgement about which mattered most.',
      reteach: 'Name one long-term cause of the First World War, then explain how the assassination helped turn it into a war.',
      topics: ['world war one', 'ww1', 'first world war', 'causes of world war one', 'archduke', 'franz ferdinand', 'sarajevo', 'alliances', 'militarism', 'assassination'],
      lessonIds: ['history-ww1-causes-gcse']
    },
    {
      id: 'hist-81451ac-jun22-q06',
      subject: 'history',
      board: 'AQA',
      code: '8145',
      paperCode: '8145/1A/C',
      session: 'Jun 2022',
      year: 2022,
      questionRef: 'Q06',
      paperTitle: 'AQA GCSE History Paper 1 Section A/C: Russia, 1894–1945: Tsardom and communism',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-81451AC-QP-JUN22.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-81451AC-MS-JUN22.PDF',
      prompt: 'Which of the following saw more change as a result of Lenin’s policies: • the way Russia was ruled and controlled • the economy of Russia? Explain your answer with reference to both bullet points. [12 marks]',
      marks: 4,
      examMarks: 12,
      marksNote: 'Level-marked in the exam (12 marks). Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Lenin closed the Constituent Assembly and ruled by decree',
          any: ['constituent assembly', 'ruled by decree', 'decrees', 'congress of soviets', 'banned opposition', 'banned opposition parties', 'non-bolshevik newspapers', 'closed down the constituent assembly']
        },
        {
          label: 'Lenin used the Cheka and a one-party dictatorship to keep control',
          any: ['cheka', 'secret police', 'one-party', 'one party', 'communist dictatorship', 'dictatorship', 'political opposition', 'crushed opposition', 'red terror', 'banned opposition']
        },
        {
          label: 'War Communism changed the economy during the Civil War',
          any: ['war communism', 'nationalised industry', 'nationalisation', 'grain requisitioning', 'requisitioning', 'famine', 'food shortages', 'state control of industry']
        },
        {
          label: 'The New Economic Policy (1921) brought back limited private trade',
          any: ['new economic policy', 'nep', '1921', 'surplus grain', 'sell their surplus', 'private trade', 'for profit', 'private ownership', 'reintroduced capitalism', 'limited capitalism']
        }
      ],
      minPoints: 3,
      model: 'Lenin’s policies changed both control and the economy. For control, he closed the Constituent Assembly, ruled by decree through the Congress of Soviets, banned opposition parties and non-Bolshevik newspapers, and used the Cheka to crush opponents, creating a one-party Communist dictatorship. For the economy, War Communism brought nationalisation and grain requisitioning during the Civil War, but the New Economic Policy of 1921 allowed peasants to sell surplus grain and permitted private trade for profit while the state kept control of heavy industry. Overall, the economy changed direction more, while the dictatorship remained the continuous feature of Lenin’s rule.',
      why: 'You need to cover both bullets (control and the economy) and reach a judgement about where the greater change was.',
      reteach: 'Explain one way Lenin controlled Russia, then one way his economic policy changed between War Communism and the NEP.',
      topics: ['russian revolution', 'bolsheviks', 'lenin', '1917', 'ussr', 'october revolution', 'civil war', 'war communism', 'new economic policy'],
      lessonIds: ['history-russian-revolution-a']
    },
    {
      id: 'hist-1hi0-p4-nov21-q3-berlin',
      subject: 'history',
      board: 'Edexcel',
      code: '1HI0',
      paperCode: '1HI0/P4',
      session: 'Nov 2021',
      year: 2021,
      questionRef: 'Q3 (Berlin Crisis option)',
      paperTitle: 'Pearson Edexcel GCSE History Paper 2 Period Study Option P4: Superpower relations and the Cold War, 1941–91',
      url: 'https://qualifications.pearson.com/content/dam/pdf/GCSE/History/2016/exam-materials/1HIA_P4_que_20211203.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/GCSE/History/2016/exam-materials/1HIA_P4_rms_20220224.pdf',
      prompt: 'Explain the importance of the Berlin Crisis (1948–49) for the development of the Cold War. [8 marks]',
      marks: 4,
      examMarks: 8,
      marksNote: 'Level-marked in the exam (8 marks). The printed Q3 asks students to explain two of three options; this question asks for the Berlin Crisis option. Marked here point by point on 4 key points from Pearson’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Stalin blockaded West Berlin in 1948 after the Western powers introduced a new currency',
          any: ['berlin blockade', 'berlin crisis', 'blockade', 'blocked land', 'land access', 'land routes', 'single currency', 'new currency', 'deutschmark', 'trizonia', 'june 1948', '1948']
        },
        {
          label: 'Stalin wanted to force the West out of Berlin, which increased Western fears of Soviet expansion',
          any: ['force the west', 'force the western', 'give up their sectors', 'give up west berlin', 'western fears', 'soviet expansion', 'soviet influence', 'expand', 'stalin']
        },
        {
          label: 'Truman launched the Berlin Airlift to supply West Berlin and contain communism',
          any: ['berlin airlift', 'airlift', 'airlifted', 'flew supplies', 'flying supplies', 'supplies', 'truman', 'containment', 'keep west berlin', 'operation vittles']
        },
        {
          label: 'The blockade failed and Germany was divided into the FRG and GDR',
          any: ['blockade failed', 'failure of the blockade', 'failure of the berlin blockade', 'divided germany', 'divided into', 'frg', 'gdr', 'west germany', 'east germany', 'federal republic', 'nato', 'warsaw pact']
        }
      ],
      minPoints: 3,
      model: 'The Berlin Crisis was important because it turned Cold War tension into a direct confrontation over Germany. The Western powers introduced a single currency in their sectors, so Stalin launched the Berlin Blockade in June 1948, cutting land access to West Berlin to force the West out and increase Western fears of Soviet expansion. Truman responded with the Berlin Airlift, flying supplies into West Berlin and showing the USA’s commitment to containment. The blockade failed, reinforced East–West tension, and led to a divided Germany with the FRG and GDR.',
      why: 'Explain how the blockade and airlift changed relations between the superpowers and helped divide Europe.',
      reteach: 'Name one action Stalin took in the Berlin Crisis and one response from the West, then say how each increased tension.',
      topics: ['berlin blockade', 'berlin airlift', 'berlin crisis', 'cold war', 'stalin', 'truman', 'containment', 'west berlin', 'germany'],
      lessonIds: ['history-berlin-blockade-gcse']
    },
    {
      id: 'hist-81452ba-jun23-q02',
      subject: 'history',
      board: 'AQA',
      code: '8145',
      paperCode: '8145/2B/A',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q02',
      paperTitle: 'AQA GCSE History Paper 2 Section B/A: Norman England, c1066–c1100',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-81452BA-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-81452BA-MS-JUN23.PDF',
      prompt: 'Explain what was important about towns in Norman England. [8 marks]',
      marks: 4,
      examMarks: 8,
      marksNote: 'Level-marked in the exam (8 marks). Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Towns grew in number and size under the Normans',
          any: ['21 new towns', 'new towns', 'towns grew', 'towns grew in number', 'more towns', 'town growth', 'attracted people', 'grew in size', 'growth of towns', 'towns got bigger']
        },
        {
          label: 'Markets, fairs and trade increased',
          any: ['markets', 'fairs', 'king encouraged markets', 'grants', 'trade increased', 'trade grew', 'wool trade', 'wool', 'mainland europe', 'boston', 'london', 'southampton', 'international trade']
        },
        {
          label: 'Burgesses, merchants and guilds gave townspeople legal protections and status',
          any: ['burgesses', 'burgess', 'merchants', 'craftsmen', 'guilds', 'legal protections', 'legal protection', 'freedom of movement', 'social hierarchy', 'self-government']
        },
        {
          label: 'The Normans built castles and cathedrals in towns',
          any: ['cathedrals', 'cathedral', 'durham', 'ely', 'castles', 'castle', 'built castles', 'erect castles', 'knocked down buildings']
        }
      ],
      minPoints: 3,
      model: 'Towns were important in Norman England because they grew in number and size: about 21 new towns were built between 1066 and 1100, attracting people and making towns more peaceful. The king encouraged markets and fairs through grants, and trade increased, especially the wool trade and links with mainland Europe through ports such as London, Boston and Southampton. Townspeople such as burgesses, merchants and craftsmen formed guilds and had legal protections and freedom of movement, creating a new social hierarchy. The Normans also built castles and cathedrals such as Durham and Ely in towns, which encouraged further growth.',
      why: 'Give at least three developed reasons why towns mattered, using specific Norman examples.',
      reteach: 'Name one way Norman towns changed and one piece of evidence, such as a new town, a market grant or a castle.',
      topics: ['norman conquest', 'norman england', '1066', 'towns', 'boroughs', 'burgesses', 'domesday', 'william the conqueror'],
      lessonIds: ['history-norman-conquest-ks3']
    },
    {
      id: 'hist-81452aa-jun23-q03',
      subject: 'history',
      board: 'AQA',
      code: '8145',
      paperCode: '8145/2A/A',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q03',
      paperTitle: 'AQA GCSE History Paper 2 Section A/A: Britain: Health and the people: c1000 to the present day',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-81452AA-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-81452AA-MS-JUN23.PDF',
      prompt: 'Explain two ways in which the work of Edward Jenner and Robert Koch was similar. [8 marks]',
      marks: 4,
      examMarks: 8,
      marksNote: 'Level-marked in the exam (8 marks). Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Both improved on existing treatments or earlier work',
          any: ['improved', 'improved upon', 'improved on', 'built on', 'built upon', 'improved on pasteur', 'built on pasteur', 'inoculation', 'existing treatments', 'existing work']
        },
        {
          label: 'Both made important discoveries about preventing or treating disease',
          any: ['smallpox', 'cowpox', 'vaccination', 'vaccine', 'vaccines', 'tuberculosis', 'tb', 'identified', 'germ', 'germs', 'germ theory', 'specific germ', 'disease']
        },
        {
          label: 'Both influenced later scientists and treatments',
          any: ['later scientists', 'influenced', 'rabies', 'behring', 'diphtheria', 'ehrlich', 'salvarsan', 'salvarsan 606', 'techniques', 'studying germs']
        },
        {
          label: 'Both faced opposition or rivalry',
          any: ['opposition', 'rivalry', 'rivals', 'opposed', 'doctors who inoculated', 'criticised', 'criticized', 'conflict', 'recognition']
        }
      ],
      minPoints: 3,
      model: 'Jenner and Koch were similar because both improved on existing work: Jenner improved inoculation by using cowpox to protect against smallpox, and Koch built on Pasteur’s germ theory by developing techniques to identify specific germs. Both made important discoveries about disease: Jenner created vaccination and Koch identified the tuberculosis germ. Their work influenced later scientists and treatments, such as Pasteur’s rabies vaccine, Behring’s diphtheria treatment and Ehrlich’s Salvarsan 606. Both also faced opposition or rivalry: Jenner was opposed by doctors who inoculated, and Koch had a rivalry with Pasteur.',
      why: 'You need two developed similarities, with specific examples of what each scientist did.',
      reteach: 'Give one similarity between Jenner and Koch, then add a specific detail about each scientist’s work.',
      topics: ['medicine through time', 'public health', 'germ theory', 'jenner', 'koch', 'pasteur', 'vaccination', 'smallpox', 'tuberculosis', 'medical history'],
      lessonIds: ['history-medicine-public-health-a']
    },

    // ------------------------------------------------------------------
    // Religious Studies
    // ------------------------------------------------------------------
    {
      id: 'rs-806213-jun23-q01-2',
      subject: 'religious-studies',
      board: 'AQA',
      code: '8062',
      paperCode: '8062/13',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q01.2',
      paperTitle: 'AQA GCSE Religious Studies A Paper 1: Christianity (8062/13)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-806213-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-806213-MS-JUN23.PDF',
      prompt: 'Give two Christian beliefs about Jesus’ Incarnation. [2 marks]',
      marks: 2,
      questionType: 'written',
      keyPoints: [
        {
          label: 'Jesus is God in human form (the Incarnation means God became flesh/man)',
          any: ['in flesh', 'enfleshed', 'becoming flesh', 'made into flesh', 'taking human form', 'took human form', 'god in flesh', 'god become man', 'god became man', 'god became human', 'god in human form', 'fully god and fully human', 'god with us', 'emmanuel']
        },
        {
          label: 'Jesus is the Son of God, born of the Holy Spirit and part of the Trinity',
          any: ['son of god', 'god the son', 'holy spirit', 'born of the holy spirit', 'virgin', 'virgin mary', 'trinity', 'born of mary', 'conceived by the holy spirit']
        }
      ],
      minPoints: 2,
      model: 'Christians believe that in the Incarnation Jesus is God in human form: God became flesh and lived among people as ‘Emmanuel’, meaning ‘God with us’. They also believe Jesus is fully God and fully human, the Son of God, conceived by the Holy Spirit and a member of the Trinity.',
      why: 'One mark for each of two correct beliefs from the mark scheme.',
      reteach: 'What does ‘incarnate’ mean, and what does the Incarnation show about who Jesus is?',
      topics: ['christian beliefs', 'incarnation', 'jesus', 'trinity', 'resurrection', 'salvation', 'christianity'],
      lessonIds: ['rs-christian-beliefs-gcse']
    },
    {
      id: 'rs-806215-jun23-q01-3',
      subject: 'religious-studies',
      board: 'AQA',
      code: '8062',
      paperCode: '8062/15',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q01.3',
      paperTitle: 'AQA GCSE Religious Studies A Paper 1: Islam (8062/15)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-806215-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-806215-MS-JUN23.PDF',
      prompt: 'Explain two ways in which the revelation of the Qur’an influences Muslims today. [4 marks]',
      marks: 4,
      examMarks: 4,
      marksNote: 'In the exam each way is marked 1 mark for a simple explanation and 2 marks for a detailed explanation. Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'The Qur’an is the direct word/divine revelation of Allah, so Muslims obey it and live good lives',
          any: ['direct word of allah', 'word of allah', 'divine revelation', 'revelation from allah', 'god talking', 'obey it', 'live a good life', 'live good lives', 'word of god']
        },
        {
          label: 'It guides worship and the Five Pillars / Six Articles of Faith',
          any: ['five pillars', 'six articles', 'zakah', 'zakat', 'fasting', 'sawm', 'hajj', 'pilgrimage', 'prayer', 'salah', 'ten obligatory acts', 'worship', 'night of power']
        },
        {
          label: 'It guides daily life, Shariah law and halal dietary rules',
          any: ['shariah', 'sharia', 'halal', 'haram', 'dietary laws', 'avoid sins', 'prohibits', 'lying', 'stealing', 'shirk', 'laws of the qur']
        },
        {
          label: 'Muslims show respect by reciting, memorising and handling the Qur’an carefully',
          any: ['recite', 'reciting', 'recited', 'memorise', 'hifz', 'wudu', 'touch it', 'cover the qur', 'high place', 'respect', 'daily prayers']
        }
      ],
      minPoints: 2,
      model: 'The Qur’an is the direct word of Allah, so Muslims obey it and try to live good lives. Its teachings guide worship and practice, including the Five Pillars such as salah, zakah, sawm and hajj. It also guides daily life through Shariah law and halal dietary rules, so Muslims avoid sins such as lying, stealing and shirk. Muslims show respect for the Qur’an by performing wudu before touching it, reciting it in daily prayers and memorising it (hifz).',
      why: 'Give two ways, each with a detail about how the belief influences what Muslims do.',
      reteach: 'Name one way the Qur’an guides a Muslim, then add one example of how that changes what they do.',
      topics: ['islamic beliefs', 'islam', 'quran', 'qu’ran', 'qur’an', 'revelation', 'tawhid', 'prophethood', 'five pillars', 'afterlife'],
      lessonIds: ['rs-islamic-beliefs-gcse']
    },
    {
      id: 'rs-806211-jun23-q01-3',
      subject: 'religious-studies',
      board: 'AQA',
      code: '8062',
      paperCode: '8062/11',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q01.3',
      paperTitle: 'AQA GCSE Religious Studies A Paper 1: Buddhism (8062/11)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-806211-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-806211-MS-JUN23.PDF',
      prompt: 'Explain two ways in which the concept of dependent arising (paticcasamuppada) influences Buddhists today. [4 marks]',
      marks: 4,
      examMarks: 4,
      marksNote: 'In the exam each way is marked 1 mark for a simple explanation and 2 marks for a detailed explanation. Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Everything arises dependent on conditions, so actions have consequences',
          any: ['dependent arising', 'dependent on conditions', 'depends on conditions', 'arises and continues', 'when this is', 'from the arising of this', 'arises dependent', 'consequences of their actions', 'consequences of actions']
        },
        {
          label: 'Nothing is permanent; everything is constantly changing, so Buddhists avoid attachments',
          any: ['nothing is permanent', 'impermanent', 'impermanence', 'anicca', 'constant process of change', 'constantly changing', 'not form attachments', 'avoid attachments', 'attachment', 'attachments', 'no fixed']
        },
        {
          label: 'Life is an interdependent web, so Buddhists show compassion and loving kindness',
          any: ['interdependent', 'interconnected', 'web of conditions', 'depend on certain conditions', 'compassion', 'karuna', 'loving kindness', 'metta']
        },
        {
          label: 'Actions lead to rebirth (karma), so Buddhists try to break craving',
          any: ['rebirth', 'previous life', 'karma', 'wheel of life', 'good actions lead', 'favourable rebirth', 'favourable', 'break the habit', 'craving', 'tanha']
        }
      ],
      minPoints: 2,
      model: 'Dependent arising teaches that everything arises and continues dependent on conditions, so Buddhists think carefully about the consequences of their actions. It also teaches that nothing is permanent and everything is constantly changing (anicca), so Buddhists try not to form attachments. Because life is an interdependent web of conditions, Buddhists practise compassion (karuna) and loving kindness (metta) towards others. Actions lead to consequences and rebirth (karma), so Buddhists try to break the habit of craving (tanha) and follow the Noble Eightfold Path.',
      why: 'Give two ways, each explaining how the belief changes how a Buddhist thinks or acts.',
      reteach: 'What does ‘dependent arising’ mean, and what should a Buddhist do differently because of it?',
      topics: ['buddhist beliefs', 'buddhism', 'dependent arising', 'paticcasamuppada', 'four noble truths', 'eightfold path', 'dukkha', 'anicca', 'anatta', 'nibbana', 'karma'],
      lessonIds: ['rs-buddhist-beliefs-gcse']
    },
    {
      id: 'rs-80622a-jun23-q02-5',
      subject: 'religious-studies',
      board: 'AQA',
      code: '8062',
      paperCode: '8062/2A',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q02.5',
      paperTitle: 'AQA GCSE Religious Studies A Paper 2A: Thematic Studies (8062/2A) — Theme B: Religion and life',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-80622A-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-80622A-MS-JUN23.PDF',
      prompt: '‘Euthanasia is never the best option.’ Evaluate this statement. In your answer you: • should give reasoned arguments in support of this statement • should give reasoned arguments to support a different point of view • should refer to religious arguments • may refer to non-religious arguments • should reach a justified conclusion. [12 marks] [Plus SPaG 3 marks]',
      marks: 4,
      examMarks: 12,
      marksNote: 'Level-marked in the exam (12 marks plus 3 SPaG marks). Marked here point by point on 4 key points from AQA’s indicative content.',
      questionType: 'written',
      keyPoints: [
        {
          label: 'Sanctity of life: only God has the right to end life; euthanasia may be seen as murder',
          any: ['sanctity of life', 'only god', 'god has the right', 'god gives life', 'god created life', 'murder', 'taking a life', 'take life', 'created in the image of god', 'life is sacred', 'life is a gift from god']
        },
        {
          label: 'Quality of life and compassion: suffering, dignity and mercy killing',
          any: ['quality of life', 'suffering', 'dignity', 'die with dignity', 'compassion', 'mercy killing', 'merciful', 'love thy neighbour', 'no hope of recovery', 'terminally ill']
        },
        {
          label: 'Autonomy: the person should have a choice / self-determination',
          any: ['choice', 'choose', 'self-determination', 'autonomy', 'wants his or her life to end', 'wants their life to end', 'personal choice', 'decision']
        },
        {
          label: 'Alternatives and safeguards: palliative care, hospices, or risk of abuse/inheritance/regret',
          any: ['palliative care', 'palliative', 'hospice', 'hospices', 'relatives', 'inherit', 'inheritance', 'regret', 'forced', 'pressured', 'trivial reasons', 'other options', 'resources']
        }
      ],
      minPoints: 3,
      model: 'Many religious believers argue that euthanasia is never the best option because of the sanctity of life: life is a gift from God and only God has the right to end it, so euthanasia can be seen as murder. They also point to alternatives such as palliative care and hospices, and warn that relatives might pressure a vulnerable person or hope to inherit money. However, others argue that quality of life matters: a terminally ill person may be suffering with no hope of recovery and euthanasia can be a compassionate mercy killing that allows them to die with dignity. They also appeal to autonomy and self-determination, saying the person should be able to choose. In conclusion, religious believers generally prefer palliative care, but many accept that euthanasia may be compassionate in extreme cases.',
      why: 'A top answer gives religious arguments for and against, considers non-religious views such as autonomy, and reaches a justified judgement.',
      reteach: 'State one religious reason against euthanasia and one religious or non-religious reason in favour, then give your conclusion.',
      topics: ['medical ethics', 'euthanasia', 'sanctity of life', 'quality of life', 'abortion', 'medical ethics gcse', 'religion and life'],
      lessonIds: ['rs-medical-ethics-gcse']
    },
    {
      id: 'rs-80622a-jun22-q03-2',
      subject: 'religious-studies',
      board: 'AQA',
      code: '8062',
      paperCode: '8062/2A',
      session: 'Jun 2022',
      year: 2022,
      questionRef: 'Q03.2',
      paperTitle: 'AQA GCSE Religious Studies A Paper 2A: Thematic Studies (8062/2A) — Theme C: The existence of God and revelation',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-80622A-QP-JUN22.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-80622A-MS-JUN22.PDF',
      prompt: 'Give two strengths of the Design Argument for the existence of God. [2 marks]',
      marks: 2,
      questionType: 'written',
      keyPoints: [
        {
          label: 'The argument fits what people observe: order, purpose and design in the world',
          any: ['order', 'ordered', 'purpose', 'paley', 'watch', 'watchmaker', 'newton', 'thumb', 'design', 'designed', 'interdependence', 'interconnected', 'fine-tuning', 'fine tuning', 'anthropic', 'scripture', 'what people see', 'complex', 'too complex']
        },
        {
          label: 'Many people find it logical and persuasive and it explains awe and wonder',
          any: ['logical', 'persuasive', 'convincing', 'compelling', 'random chance', 'awe', 'wonder', 'why', 'explains', 'strong argument', 'evidence of']
        }
      ],
      minPoints: 2,
      model: 'One strength is that the Design Argument is logical and fits with what people see in the world: Paley’s watch and Newton’s thumb show order, purpose and interdependence in nature, which many people think is too complex to come about by random chance. Another strength is that many people find it persuasive and compelling, and it explains the awe and wonder people feel when they look at the natural world.',
      why: 'One mark for each of two correct strengths from the mark scheme.',
      reteach: 'What does Paley’s watch analogy suggest about the universe, and why do some people find that convincing?',
      topics: ['arguments for god', 'existence of god', 'design argument', 'teleological', 'paley', 'aquinas', 'cosmological', 'ontological', 'problem of evil'],
      lessonIds: ['rs-arguments-for-god-a']
    }
  ]
};
