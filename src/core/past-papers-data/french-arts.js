/*
 * Real past-paper questions for French, Music and Art (Round 10).
 * Questions are verbatim from official AQA papers; mark points come from the
 * published mark schemes. Music is a listening paper, so the audio stimulus is
 * described in words before the verbatim question. Art is teacher-assessed NEA:
 * the externally set assignment starting point is real, and the whiteboard
 * answer is marked on the four published AQA assessment objectives.
 */
module.exports = {
  questions: [
    // ---------------- French ----------------
    {
      id: 'fr-8658-wh-jun22-q3',
      subject: 'french',
      board: 'AQA',
      code: '8658',
      paperCode: '8658/WH',
      session: 'Jun 2022',
      year: 2022,
      questionRef: 'Q3',
      paperTitle: 'AQA GCSE French Paper 4 Writing Higher Tier (8658/WH)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-8658WH-QP-JUN22.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-8658WH-MS-JUN22.PDF',
      prompt: 'Translate the following passage into French.\n\nI go to the cinema every month but my friend prefers films online. This morning we listened to music with our teacher. I would really like to play an instrument. I don’t like living in the countryside, so when I am older, I’ll buy a flat in the town centre, even if there is a lot of pollution.\n\n[12 marks]',
      marks: 7,
      examMarks: 12,
      marksNote: 'The real paper marks this translation out of 12 (6 key messages + 6 grammar). OnTask marks 7 grouped key messages from the mark scheme point by point.',
      questionType: 'written',
      keyPoints: [
        { label: 'I go to the cinema every month (je vais au cinéma tous les mois / chaque mois)', any: ['je vais au cinéma tous les mois', 'je vais au cinéma chaque mois', 'je vais au cine tous les mois', 'je vais au cine chaque mois', 'je vais au cinéma tous les mois', 'je vais au cinema tous les mois', 'je vais au cinema chaque mois'] },
        { label: 'but my friend prefers films online (mais mon ami(e) préfère les films en ligne)', any: ['mon ami préfère les films en ligne', 'mon amie préfère les films en ligne', 'mon copain préfère les films en ligne', 'ma copine préfère les films en ligne', 'mon ami prefere les films en ligne', 'mon amie prefere les films en ligne', 'mon copain prefere les films en ligne', 'ma copine prefere les films en ligne', 'mon ami aime mieux les films en ligne', 'mon amie aime mieux les films en ligne', 'mon ami préfère les films sur internet', 'mon amie préfère les films sur internet'] },
        { label: 'This morning we listened to music with our teacher (ce matin nous avons écouté de la musique avec notre professeur)', any: ['ce matin nous avons écouté de la musique avec notre professeur', 'ce matin nous avons ecoute de la musique avec notre professeur', 'ce matin nous avons écouté de la musique avec notre prof', 'ce matin nous avons ecoute de la musique avec notre prof', 'ce matin on a écouté de la musique avec notre professeur', 'ce matin on a ecoute de la musique avec notre professeur', 'ce matin on a écouté de la musique avec notre prof', "ce matin on a ecoute de la musique avec notre prof"] },
        { label: 'I would really like to play an instrument (je voudrais / j’aimerais vraiment jouer d’un instrument)', any: ["je voudrais vraiment jouer d'un instrument", "je voudrais vraiment jouer dun instrument", "j'aimerais vraiment jouer d'un instrument", "j'aimerais vraiment jouer dun instrument", "je voudrais jouer d'un instrument", "je voudrais jouer dun instrument", "j'aimerais jouer d'un instrument", "j'aimerais jouer dun instrument", "je voudrais vraiment jouer d'un instrument de musique", "j'aimerais vraiment jouer d'un instrument de musique"] },
        { label: 'I don’t like living in the countryside (je n’aime pas habiter / vivre à la campagne)', any: ["je n'aime pas habiter à la campagne", "je n'aime pas habiter a la campagne", "je n'aime pas vivre à la campagne", "je n'aime pas vivre a la campagne", "je ne aime pas habiter à la campagne", "je ne aime pas vivre à la campagne", "je déteste habiter à la campagne", "je déteste vivre à la campagne", "je deteste habiter a la campagne", "je deteste vivre a la campagne"] },
        { label: 'so when I am older, I’ll buy a flat (quand je serai plus âgé(e), j’achèterai un appartement)', any: ["quand je serai plus âgé j'achèterai un appartement", "quand je serai plus âgée j'achèterai un appartement", "quand je serai plus age j'acheterai un appartement", "quand je serai plus agee j'acheterai un appartement", "quand je serai vieux j'achèterai un appartement", "quand je serai vieille j'achèterai un appartement", "quand je serai vieux j'acheterai un appartement", "quand je serai vieille j'acheterai un appartement", "quand je serai plus grand j'achèterai un appartement", "quand je serai plus grande j'achèterai un appartement"] },
        { label: 'in the town centre, even if there is a lot of pollution (dans le centre-ville, même s’il y a beaucoup de pollution)', any: ["dans le centre-ville même s'il y a beaucoup de pollution", "dans le centre ville même s'il y a beaucoup de pollution", "dans le centre-ville meme s'il y a beaucoup de pollution", "dans le centre ville meme s'il y a beaucoup de pollution", "au centre-ville même s'il y a beaucoup de pollution", "au centre ville même s'il y a beaucoup de pollution", "dans le centre-ville même si il y a beaucoup de pollution", "dans le centre ville même si il y a beaucoup de pollution", "dans le centre-ville même s'il y a trop de pollution", "dans le centre ville même s'il y a trop de pollution"] }
      ],
      minPoints: 7,
      model: "Je vais au cinéma tous les mois mais mon ami préfère les films en ligne. Ce matin nous avons écouté de la musique avec notre professeur. Je voudrais vraiment jouer d'un instrument. Je n'aime pas habiter à la campagne, donc quand je serai plus âgé, j'achèterai un appartement dans le centre-ville, même s'il y a beaucoup de pollution.",
      why: 'The mark scheme checks each key message and the grammar. Watch the negative ne…pas, the future after quand, and the comparative meilleur/plus âgé.',
      reteach: 'Break the passage into short sentences and translate one idea at a time. Remember: I’ll buy becomes j’achèterai (future stem), and I don’t like becomes je n’aime pas.',
      topics: ['french', 'future', 'near future', 'negatives', 'ne pas', 'translation', 'writing'],
      lessonIds: ['french-near-future-ks3', 'french-negatives-gcse']
    },
    {
      id: 'fr-8658-rh-jun22-q8',
      subject: 'french',
      board: 'AQA',
      code: '8658',
      paperCode: '8658/RH',
      session: 'Jun 2022',
      year: 2022,
      questionRef: 'Q8',
      paperTitle: 'AQA GCSE French Paper 3 Reading Higher Tier (8658/RH)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-8658RH-QP-JUN22.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-8658RH-MS-JUN22.PDF',
      prompt: 'Un fantôme\n\nLisez cet extrait du roman Le Fantôme de l’Opéra de Gaston Leroux.\n\nComplétez le texte suivant avec les mots de la liste. Écrivez la bonne lettre dans chaque case.\n\nCe soir-là, on donnait une soirée de gala. La Sorelli, la danseuse principale, se maquillait dans sa chambre. Soudain, les demoiselles du corps de ballet, qui remontaient de scène après avoir ________, sont entrées en courant dans une grande confusion, poussant des cris de terreur.\n\nLa Sorelli, mécontente, a ________ ses camarades, s’inquiétant d’un aussi tumultueux désordre.\n\nLa petite Jammes a annoncé, d’une voix tremblante : « C’est le fantôme ! »\n\nLa chambre de la Sorelli paraissait un palais aux gamines du corps de ballet, qui étaient logées dans des salles communes, où elles ________ leur temps à chanter, à battre les coiffeurs, à se payer des petits verres de bière et à se ________.\n\nLa Sorelli était superstitieuse. Elle a fermé la porte à clef.\n\nEn ________ parler du fantôme, elle a frissonné et a dit :\n\n« Vous l’avez vu ? »\n\n« Comme je vous vois ! » a répondu la petite Jammes, qui, ne tenant plus sur ses jambes, est ________ sur une chaise.\n\n« Et il est bien laid ! »\n\nA asseoir   B criant   C dansé   D disputer   E entendant   F passaient   G réprimandé   H tombée\n\n[6 marks]\n\nOnTask version: write the missing word for each gap, in order (the AQA mark scheme also accepts the letter).',
      marks: 6,
      questionType: 'written',
      keyPoints: [
        { label: 'Gap 1: C – dansé (after avoir)', any: ['dansé', 'danse'] },
        { label: 'Gap 2: G – réprimandé (a réprimandé ses camarades)', any: ['réprimandé', 'reprimande'] },
        { label: 'Gap 3: F – passaient (imperfect: they used to spend their time)', any: ['passaient'] },
        { label: 'Gap 4: D – disputer (à se disputer)', any: ['disputer'] },
        { label: 'Gap 5: E – entendant (en entendant parler)', any: ['entendant'] },
        { label: 'Gap 6: H – tombée (est tombée sur une chaise)', any: ['tombée', 'tombee'] }
      ],
      minPoints: 6,
      model: '1 dansé (C)  2 réprimandé (G)  3 passaient (F)  4 disputer (D)  5 entendant (E)  6 tombée (H)  — C G F D E H',
      why: 'The gaps test the past participle after avoir (dansé, réprimandé), the imperfect for a habit in the past (passaient), an infinitive after à (disputer), a present participle with en (entendant) and past participle agreement with être (tombée).',
      reteach: 'Look at the word before and after each gap. After avoir you need a past participle; for a repeated action in the past use the imparfait; after à + se you need an infinitive; after en you need the present participle; with être the participle agrees with the feminine subject.',
      topics: ['french', 'imperfect', 'imparfait', 'past', 'grammar', 'gap fill', 'reading'],
      lessonIds: ['french-imperfect-gcse']
    },
    {
      id: 'fr-8658-wf-jun23-q3',
      subject: 'french',
      board: 'AQA',
      code: '8658',
      paperCode: '8658/WF',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q3',
      paperTitle: 'AQA GCSE French Paper 4 Writing Foundation Tier (8658/WF)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-8658WF-QP-JUN23.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-8658WF-MS-JUN23.PDF',
      prompt: 'Translate the following sentences into French.\n\nMy sister plays football.\nI like geography because it is interesting.\nThere is a small table in the bedroom.\nEvery day I go to the park by bus.\nLast week I lost my mobile phone at the market.\n\n[10 marks]',
      marks: 5,
      examMarks: 10,
      marksNote: 'The real paper marks these five sentences out of 10. OnTask marks one key point per sentence from the published mark scheme.',
      questionType: 'written',
      keyPoints: [
        { label: 'My sister plays football (Ma sœur joue au football)', any: ['ma sœur joue au football', 'ma soeur joue au football', 'ma sœur joue au foot', 'ma soeur joue au foot'] },
        { label: 'I like geography because it is interesting (J’aime la géographie parce qu’elle est intéressante)', any: ["j'aime la géographie parce qu'elle est intéressante", "j'aime la geographie parce qu'elle est interessante", "j'aime la géo parce qu'elle est intéressante", "j'aime la geo parce qu'elle est interessante", "j'aime la géographie car elle est intéressante", "j'aime la geographie car elle est interessante", "j'aime la géo car elle est intéressante", "j'aime la geo car elle est interessante", "j'aime la géographie parce que c'est intéressant", "j'aime la geographie parce que c'est interessant"] },
        { label: 'There is a small table in the bedroom (Il y a une petite table dans la chambre)', any: ['il y a une petite table dans la chambre', 'il y a une petite table dans ma chambre', 'il y a une petite table dans la chambre'] },
        { label: 'Every day I go to the park by bus (Chaque jour / tous les jours je vais au parc en bus)', any: ['chaque jour je vais au parc en bus', 'tous les jours je vais au parc en bus', 'chaque jour je vais au parc en autobus', 'tous les jours je vais au parc en autobus', 'chaque jour je vais au jardin public en bus', 'tous les jours je vais au jardin public en bus'] },
        { label: 'Last week I lost my mobile phone at the market (La semaine dernière j’ai perdu mon portable au marché)', any: ["la semaine dernière j'ai perdu mon portable au marché", "la semaine derniere j'ai perdu mon portable au marche", "la semaine dernière j'ai perdu mon téléphone portable au marché", "la semaine derniere j'ai perdu mon telephone portable au marche", "la semaine dernière j'ai perdu mon portable au marche", "la semaine derniere j'ai perdu mon portable au marché", "la semaine passée j'ai perdu mon portable au marché", "la semaine passee j'ai perdu mon portable au marche", "j'ai perdu mon portable au marché la semaine dernière", "j'ai perdu mon telephone portable au marche la semaine derniere"] }
      ],
      minPoints: 5,
      model: "Ma sœur joue au football. J'aime la géographie parce qu'elle est intéressante. Il y a une petite table dans la chambre. Chaque jour je vais au parc en bus. La semaine dernière j'ai perdu mon portable au marché.",
      why: 'Look for the present tense in the first four sentences and the passé composé in the last. Remember il y a for “there is”, and en bus for “by bus”.',
      reteach: 'Translate each sentence separately. Check the verb: present tense for routines, passé composé with j’ai perdu for “I lost”. Check adjective agreement: une petite table, intéressant → intéressante.',
      topics: ['french', 'present tense', 'avoir', 'etre', 'être', 'translation', 'writing', 'adjectives'],
      lessonIds: ['french-avoir-etre-ks3', 'french-adjectives-ks3']
    },

    // ---------------- Music ----------------
    {
      id: 'mu-8271-jun22-q05-3',
      subject: 'music',
      board: 'AQA',
      code: '8271',
      paperCode: '8271/W',
      session: 'Jun 2022',
      year: 2022,
      questionRef: 'Q05.3',
      paperTitle: 'AQA GCSE Music Component 1 Understanding Music (8271/W)',
      url: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2022.june.AQA-8271W-QP-JUN22-CR_PDF/e31690cf1a4a81be535e0783ac36a548aa42790e.pdf',
      markSchemeUrl: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2022.june.AQA-8271W-MS-JUN22-CR_PDF/fc23afd2cfa8a9d2df8f3a05657a30801d0e35e4.pdf',
      prompt: 'Context (the original AQA question is a listening question; OnTask has no audio, so the musical stimulus is described here): Excerpt B is “Close Every Door” from Joseph and the Amazing Technicolor Dreamcoat. A solo tenor sings a passage in three lines in F minor. The first two lines have the same melody; the third line has a different melody.\n\nWhich one of the following best matches the form of these three lines?\n\nAAA    AAB    AA1B    ABC\n\n[1 mark]\n\nWrite your answer (for example: AAB).',
      marks: 1,
      questionType: 'written',
      keyPoints: [
        { label: 'AAB (first two lines share melody A; third line is new melody B)', any: ['aab'] }
      ],
      minPoints: 1,
      model: 'AAB',
      why: 'The first line and the second line have the same melody (A), while the third line has a different melody (B). The three-line pattern is therefore AAB.',
      reteach: 'Label each phrase with a letter: give the first phrase “A”, repeat “A” if the next phrase has the same melody, and use “B” when the melody changes.',
      topics: ['music', 'form', 'forms', 'structure', 'aab', 'song form', 'ternary', 'binary'],
      lessonIds: ['music-forms-a']
    },
    {
      id: 'mu-8271-jun22-q05-5',
      subject: 'music',
      board: 'AQA',
      code: '8271',
      paperCode: '8271/W',
      session: 'Jun 2022',
      year: 2022,
      questionRef: 'Q05.5',
      paperTitle: 'AQA GCSE Music Component 1 Understanding Music (8271/W)',
      url: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2022.june.AQA-8271W-QP-JUN22-CR_PDF/e31690cf1a4a81be535e0783ac36a548aa42790e.pdf',
      markSchemeUrl: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2022.june.AQA-8271W-MS-JUN22-CR_PDF/fc23afd2cfa8a9d2df8f3a05657a30801d0e35e4.pdf',
      prompt: 'Context (the original AQA question is a listening question; OnTask has no audio, so the musical stimulus is described here): Excerpt B is “Close Every Door” from Joseph and the Amazing Technicolor Dreamcoat, in F minor. At the end of line 3, on the syllable “-lone”, the chord is built on C — the fifth degree of F minor (the notes C–E–G).\n\nDescribe the chord used on “-lone” at the end of line 3 as ‘tonic’, ‘subdominant’ or ‘dominant’.\n\n[1 mark]',
      marks: 1,
      questionType: 'written',
      keyPoints: [
        { label: 'dominant (chord V, built on the fifth degree of the scale)', any: ['dominant'] }
      ],
      minPoints: 1,
      model: 'dominant',
      why: 'In F minor the tonic is F, the subdominant is B♭ and the dominant is C. A chord built on C (C–E–G) is chord V, the dominant chord.',
      reteach: 'Remember the order in a key: tonic (1st degree), subdominant (4th degree), dominant (5th degree). In F minor the 5th degree is C, so a C chord is the dominant.',
      topics: ['music', 'triads', 'chords', 'dominant', 'tonic', 'subdominant', 'harmony', 'key signatures'],
      lessonIds: ['music-triads-gcse', 'music-key-signatures-gcse']
    },
    {
      id: 'mu-8271-jun23-q01-1',
      subject: 'music',
      board: 'AQA',
      code: '8271',
      paperCode: '8271/W',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q01.1',
      paperTitle: 'AQA GCSE Music Component 1 Understanding Music (8271/W)',
      url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-8271W-QP-JUN23-CR.PDF',
      markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-8271W-MS-JUN23-CR.PDF',
      prompt: 'Context (the original AQA question is a listening question; OnTask has no audio, so the musical stimulus is described here): Excerpt A is from the Chocolat soundtrack. After the first phrase of the melody, the panpipes repeat a falling interval from E down to C♯.\n\nName the repeating interval played by the panpipes after the first phrase of the melody.\n\n[1 mark]',
      marks: 1,
      questionType: 'written',
      keyPoints: [
        { label: 'minor third (the interval from E down to C♯)', any: ['minor third', 'minor 3rd', 'm3'] }
      ],
      minPoints: 1,
      model: 'minor third',
      why: 'The notes E and C♯ are three semitones apart, so the interval is a minor third. The AQA mark scheme accepts “third/3rd” but no other kind of third.',
      reteach: 'Count the letter names for the interval number (C–D–E is a 3rd) and the semitones for the quality: three semitones is a minor third.',
      topics: ['music', 'interval', 'intervals', 'minor third', 'third', 'pitch'],
      lessonIds: ['music-intervals-a']
    },

    // ---------------- Art ----------------
    {
      id: 'art-8202-jan24-q05',
      subject: 'art',
      board: 'AQA',
      code: '8202',
      paperCode: '8202/X',
      session: 'Jan 2024',
      year: 2024,
      questionRef: 'Q05',
      paperTitle: 'AQA GCSE Art and Design (Fine Art) Component 2 Externally Set Assignment (8202/X)',
      url: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.january.AQA-8202X-QP-JAN24_PDF/e0c16cf7c751a3d0a63b95d3e5d5fbe9b07a8668.pdf',
      markSchemeUrl: 'https://www.aqa.org.uk/files/resources.art-and-design.specifications.AQA-ART-GCSE-SP-2016_PDF/86e3fd18dc31114f8fd0bfc77260ca151ca0a421.pdf',
      sourceNote: 'AQA 8202/X January 2024 externally set assignment paper (official AQA PDF). AQA does not publish a separate written mark scheme for this NEA; the four assessment objectives are in the AQA specification PDF.',
      prompt: 'Fragments\n\nArtists have explored ways to combine fragments to create interesting outcomes. Mohamad Hafez contrasts scenes of devastation with messages of hope in his architectural sculptures made from found objects. Georges Braque and Pablo Picasso experimented with fragmenting and reassembling subject matter in their early Cubist art works. Inspired by maps, Val Britton works with paper to make fragmented, exploded landscapes and Nigel Henderson made layered collages from fragments of printed matter, photography and paint. Working in the Japanese kintsugi style, Yeesookyung produces unusual sculptures by fusing porcelain fragments with gold.\n\nRefer to suitable sources and develop your own work in response to Fragments.\n\n[OnTask whiteboard task: write a short plan for your personal response — the sources/artists you will study, the media and techniques you will experiment with, what you will observe and record, and your intended final outcome.]',
      marks: 4,
      examMarks: 96,
      marksNote: 'AQA GCSE Art and Design is 100% teacher-assessed NEA and has no written mark scheme. The full externally set assignment is worth 96 marks. OnTask marks this planning answer on the four published AQA assessment objectives (one point each).',
      questionType: 'written',
      keyPoints: [
        { label: 'AO1: develop ideas through investigation of appropriate sources/artists', any: ['braque', 'picasso', 'cubist', 'cubism', 'artist', 'artists', 'source', 'sources', 'research', 'investigate', 'study'] },
        { label: 'AO2: refine ideas by experimenting with media, materials, techniques and processes', any: ['collage', 'media', 'materials', 'technique', 'techniques', 'process', 'processes', 'experiment', 'experimenting', 'layers', 'paper', 'mixed media'] },
        { label: 'AO3: record observations, ideas and insights', any: ['drawing', 'drawings', 'observe', 'observation', 'observations', 'sketch', 'sketches', 'record', 'annotate', 'notes', 'photograph', 'photographs'] },
        { label: 'AO4: present a personal, meaningful final response', any: ['final outcome', 'final piece', 'final artwork', 'personal response', 'own work', 'own response', 'resolved outcome', 'meaningful response', 'final composition', 'final response'] }
      ],
      minPoints: 4,
      model: "For Fragments I would study Georges Braque and Pablo Picasso's early Cubist works, where subjects are broken into angular fragments and reassembled from several viewpoints. I would experiment with collage and layered paper, combining printed matter, photographs and paint. I would record close-up observational drawings of broken objects and annotate how the fragments fit together. My final outcome would be a large mixed-media composition built from overlapping fragments, with muted colours and one sharp accent.",
      why: 'The four assessment objectives each carry one point here: sources (AO1), media and techniques (AO2), recording observations (AO3) and a personal final response (AO4).',
      reteach: 'Use the four assessment objectives as a checklist: which artists/sources will you study? which media and techniques will you test? what will you draw, photograph or annotate? what final piece will you make?',
      topics: ['art', 'cubism', 'picasso', 'braque', 'fragments', 'collage', 'composition', 'multiple viewpoints'],
      lessonIds: ['art-cubism-a', 'art-composition-gcse']
    },
    {
      id: 'art-8202-jun23-q01',
      subject: 'art',
      board: 'AQA',
      code: '8202',
      paperCode: '8202/X',
      session: 'Jun 2023',
      year: 2023,
      questionRef: 'Q01',
      paperTitle: 'AQA GCSE Art and Design (Fine Art) Component 2 Externally Set Assignment (8202/X)',
      url: 'https://progressay-production-static.fra1.cdn.digitaloceanspaces.com/media/past_papers/d3e3c3713140dcdeacc5cc2fa9d9905336c6ea9e.pdf',
      markSchemeUrl: 'https://www.aqa.org.uk/files/resources.art-and-design.specifications.AQA-ART-GCSE-SP-2016_PDF/86e3fd18dc31114f8fd0bfc77260ca151ca0a421.pdf',
      sourceNote: 'AQA 8202/X June 2023 externally set assignment paper (AQA PDF mirrored by Progressay). AQA does not publish a separate written mark scheme for this NEA; the four assessment objectives are in the AQA specification PDF.',
      prompt: 'Objects\n\nObjects have been created or painted by artists throughout history. Objects such as boats and chariots were made in Ancient Egypt to accompany the dead into the afterlife. The artist Jo Barrett is inspired by the precise painting of everyday objects in 17th century Dutch still life studies. Unrelated objects were brought together in unexpected arrangements in Surrealist sculptures. Household objects were often photographed from unusual viewpoints by William Eggleston. Chema Madoz uses the technique of photomontage to question the identity of objects.\n\nExplore appropriate sources and develop your personal response to Objects.\n\n[OnTask whiteboard task: write a short plan for your personal response — the sources/artists you will study, the media and techniques you will experiment with, what you will observe and record, and your intended final outcome.]',
      marks: 4,
      examMarks: 96,
      marksNote: 'AQA GCSE Art and Design is 100% teacher-assessed NEA and has no written mark scheme. The full externally set assignment is worth 96 marks. OnTask marks this planning answer on the four published AQA assessment objectives (one point each).',
      questionType: 'written',
      keyPoints: [
        { label: 'AO1: develop ideas through investigation of appropriate sources/artists', any: ['jo barrett', 'william eggleston', 'chema madoz', 'artist', 'artists', 'source', 'sources', 'research', 'investigate', 'still life'] },
        { label: 'AO2: refine ideas by experimenting with media, materials, techniques and processes', any: ['media', 'materials', 'technique', 'techniques', 'process', 'processes', 'experiment', 'experimenting', 'photomontage', 'paint', 'painting', 'photography', 'charcoal', 'ink'] },
        { label: 'AO3: record observations, ideas and insights', any: ['drawing', 'drawings', 'observe', 'observation', 'observations', 'sketch', 'sketches', 'record', 'annotate', 'notes', 'photograph', 'photographs'] },
        { label: 'AO4: present a personal, meaningful final response', any: ['final outcome', 'final piece', 'final artwork', 'personal response', 'own work', 'own response', 'resolved outcome', 'meaningful response', 'final composition', 'final response'] }
      ],
      minPoints: 4,
      model: "For Objects I would study still life paintings by Jo Barrett and William Eggleston's photographs of everyday objects from unusual viewpoints. I would experiment with charcoal, ink and photomontage, testing how scale and arrangement change an object's meaning. I would record close-up observational drawings of household objects and annotate my ideas. My final outcome would be a still life painting that arranges ordinary objects in an unexpected composition.",
      why: 'The four assessment objectives each carry one point here: sources (AO1), media and techniques (AO2), recording observations (AO3) and a personal final response (AO4).',
      reteach: 'Use the four assessment objectives as a checklist: which artists/sources will you study? which media and techniques will you test? what will you draw, photograph or annotate? what final piece will you make?',
      topics: ['art', 'objects', 'still life', 'composition', 'everyday', 'shading', 'tone', 'light', 'impressionism'],
      lessonIds: ['art-composition-gcse', 'art-shading-light-gcse', 'art-impressionism-a']
    }
  ]
};
