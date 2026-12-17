/* OnTask built-in lesson bank: languages. */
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
      id: 'languages-spanish-preterite-gcse', title: 'Spanish preterite: talking about the past', subject: 'Spanish', category: 'languages', level: 'GCSE',
      topicKey: 'spanish preterite', keywords: ['spanish preterite', 'preterite', 'spanish past tense', 'spanish', 'gcse spanish', 'pretérito', 'yesterday in spanish', 'preterite endings'], estimatedMin: 14,
      summary: 'Form and use the Spanish preterite for completed actions in the past, including key irregulars.',
      steps: [
        {
          title: 'Regular -ar verbs',
          teach: 'The preterite talks about completed actions in the past. For regular -ar verbs, remove -ar and add: -é (yo), -aste (tú), -ó (él/ella/usted), -amos (nosotros), -asteis (vosotros), -aron (ellos/ellas/ustedes).',
          example: 'hablar → hablé, hablaste, habló, hablamos, hablasteis, hablaron\nAyer hablé con mi amiga. — Yesterday I spoke to my friend.',
          question: {
            type: 'typed', prompt: 'Complete with the preterite of hablar: Ayer yo ___ con mi profesora.', accept: ['hablé', 'hable'],
            why: 'For yo with an -ar verb, add -é to the stem habl-: hablé. Accents are part of correct spelling; "hable" is accepted here if you cannot type the accent.',
            reteach: 'Take the infinitive hablar, remove -ar to get habl-, and add the yo ending -é. The result is hablé. Remember the accent on the final é for yo.',
            hint: 'Drop -ar and add -é for yo.'
          }
        },
        {
          title: 'Regular -er and -ir verbs',
          teach: 'Regular -er and -ir verbs share the same preterite endings: -í (yo), -iste (tú), -ió (él/ella/usted), -imos (nosotros), -isteis (vosotros), -ieron (ellos/ellas/ustedes).',
          example: 'comer → comí, comiste, comió, comimos, comisteis, comieron\nvivir → viví, viviste, vivió, vivimos, vivisteis, vivieron\nAnoche comimos paella. — Last night we ate paella.',
          question: {
            type: 'typed', prompt: 'Complete with the preterite of comer: Anoche nosotros ___ paella.', accept: ['comimos'],
            why: 'Nosotros with -er verbs takes -imos: com- + -imos = comimos.',
            reteach: 'Remove -er from comer to get com-. The nosotros ending for -er (and -ir) verbs is -imos. So comimos.',
            hint: 'Remove -er and add -imos.'
          }
        },
        {
          title: 'Key irregulars: ser, ir, hacer, tener',
          teach: 'Some common verbs are irregular and must be learned. ser (to be) and ir (to go) share the same preterite forms: fui, fuiste, fue, fuimos, fuisteis, fueron. hacer (to do/make): hice, hiciste, hizo, hicimos, hicisteis, hicieron. tener (to have): tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron.',
          example: 'El año pasado fui a España y hice un viaje. — Last year I went to Spain and took a trip.\nAyer tuve un examen. — Yesterday I had an exam.',
          question: {
            type: 'typed', prompt: 'Complete with the preterite of ir: El año pasado ella ___ a Madrid.', accept: ['fue'],
            why: 'The preterite of ir for él/ella/usted is fue. (It is the same as ser in the preterite.)',
            reteach: 'ir (to go) and ser (to be) share the same preterite: fui, fuiste, fue, fuimos, fuisteis, fueron. For ella, the form is fue. In El año pasado ella fue a Madrid, context tells you it means "went".',
            hint: 'ir and ser share the same preterite forms.'
          }
        },
        {
          title: 'Time markers and translation',
          teach: 'Preterite sentences often include a past time marker: ayer (yesterday), anoche (last night), la semana pasada (last week), el año pasado (last year), hace dos años (two years ago). Use the preterite because the action is finished.',
          example: 'La semana pasada fui al cine. — Last week I went to the cinema.\nHace dos años visité Barcelona. — Two years ago I visited Barcelona.',
          question: {
            type: 'written', prompt: 'Translate into Spanish: "Last week I went to the cinema."', minPoints: 3,
            keyPoints: [
              { label: 'la semana pasada', any: ['la semana pasada'] },
              { label: 'fui (ir in the preterite)', any: ['fui'] },
              { label: 'al cine', any: ['al cine'] }
            ],
            model: 'La semana pasada fui al cine.',
            why: 'La semana pasada is the time phrase, ir in the yo preterite is fui, and "to the cinema" is al cine.',
            reteach: 'Build it in three parts: "Last week" is la semana pasada; "I went" is fui (ir, yo preterite); "to the cinema" is al cine (a + el = al). Put them together: La semana pasada fui al cine.'
          }
        }
      ],
      recap: { points: ['-ar preterite endings: -é, -aste, -ó, -amos, -asteis, -aron.', '-er and -ir endings: -í, -iste, -ió, -imos, -isteis, -ieron.', 'Irregulars: fui (ir/ser), hice (hacer), tuve (tener).', 'Past time markers such as ayer and la semana pasada trigger the preterite.'] },
      finalCheck: {
        type: 'typed', prompt: 'Final check: complete with the preterite of tener: Ayer ellos ___ que estudiar.', accept: ['tuvieron'],
        why: 'tener is irregular in the preterite: tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron. For ellos the form is tuvieron.',
        reteach: 'The preterite of tener is tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron. For ellos, add -ieron to the stem tuv-: tuvieron.',
        hint: 'tener → tuv- + -ieron for ellos.'
      }
    },
    {
      id: 'languages-spanish-ser-estar-gcse', title: 'Spanish: ser and estar', subject: 'Spanish', category: 'languages', level: 'GCSE',
      topicKey: 'ser and estar', keywords: ['ser and estar', 'ser vs estar', 'ser', 'estar', 'spanish grammar', 'spanish', 'gcse spanish'], estimatedMin: 11,
      summary: 'Choose between ser and estar for identity, location and temporary states.',
      steps: [
        {
          title: 'ser for identity and lasting traits',
          teach: 'ser means "to be" for identity, origin, nationality, profession, personality and time or events. Its present forms are soy, eres, es, somos, sois, son. Use it for things that define who or what something is.',
          example: 'Soy de Londres. — I am from London.\nElla es profesora. — She is a teacher.\nMi hermano es muy simpático. — My brother is very kind.',
          question: {
            type: 'typed', prompt: 'Complete with the correct form of ser: Mi hermano ___ muy simpático.', accept: ['es'],
            why: 'We are describing a lasting part of the brother\'s personality, so use ser. For él (my brother), ser is es.',
            reteach: 'ser is for who someone is, including their personality. The subject is mi hermano (he), and the ser form for he/she is es. So "Mi hermano es muy simpático."',
            hint: 'Describe personality with ser. The subject is he.'
          }
        },
        {
          title: 'estar for location and states',
          teach: 'estar means "to be" for location and temporary states or feelings. Its present forms are estoy, estás, está, estamos, estáis, están. It is also used with the gerund for an action in progress: estoy estudiando (I am studying).',
          example: 'Estoy en casa. — I am at home.\nMadrid está en España. — Madrid is in Spain.\nEstoy cansado. — I am tired (right now).',
          question: {
            type: 'choice', prompt: 'Which sentence is correct?', options: ['Estoy en casa porque estoy enfermo.', 'Soy en casa porque soy enfermo.', 'Estoy inglés.', 'Soy cansado hoy.'], answer: 0,
            why: 'Location uses estar (estoy en casa) and a temporary state uses estar (estoy enfermo). "Soy en casa" wrongly uses ser for location, and "Soy cansado" wrongly uses ser for a temporary feeling.',
            reteach: 'Ask what is being said. Where someone is → location → estar. How someone feels right now → temporary state → estar. So "Estoy en casa" and "estoy enfermo" are both correct. "Soy en casa" mixes ser with location, which is wrong.'
          }
        },
        {
          title: 'When the meaning changes',
          teach: 'Some adjectives change meaning with ser and estar. ser aburrido = to be boring (personality); estar aburrido = to be bored (state). ser listo = to be clever; estar listo = to be ready. ser rico = to be rich; estar rico = to be tasty. The choice changes what you mean.',
          example: 'Es aburrido. — He is boring.\nEstá aburrido. — He is bored.\nLa sopa está rica. — The soup is tasty.',
          question: {
            type: 'choice', prompt: 'What does "La sopa está rica" mean?', options: ['The soup is tasty.', 'The soup is rich (wealthy).', 'The soup is ready.', 'The soup is boring.'], answer: 0,
            why: 'With estar, rico means tasty (a temporary quality of the food right now). With ser, rico would mean rich or wealthy.',
            reteach: 'estar describes a state or how something is right now. Food being tasty is a state, so "está rica" means "is tasty". "Es rica" would describe the soup as wealthy, which makes no sense.'
          }
        }
      ],
      recap: { points: ['ser: identity, origin, nationality, profession, personality, time.', 'estar: location, temporary states and feelings, actions in progress.', 'Some adjectives change meaning: es aburrido (boring) vs está aburrido (bored).', 'Check whether the sentence is about identity or a current state/location.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: explain when to use ser and when to use estar in Spanish, with one example of each. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'ser for identity, origin, nationality, profession, personality or lasting traits', any: ['identity', 'origin', 'nationality', 'profession', 'personality', 'permanent', 'lasting', 'who someone is', 'what something is'] },
          { label: 'estar for location or temporary states/feelings', any: ['location', 'where', 'temporary', 'state', 'feeling', 'mood', 'right now', 'ongoing action'] },
          { label: 'examples with ser and estar', any: ['soy', 'eres', 'es ', 'somos', 'son ', 'estoy', 'estás', 'estas', 'está', 'esta ', 'estamos', 'están', 'estan'] }
        ],
        model: 'Use ser for identity and lasting characteristics: origin, nationality, profession and personality, for example "Soy de Londres" or "Ella es profesora". Use estar for location and temporary states or feelings, for example "Estoy en casa" or "Estoy cansado".',
        why: 'ser defines what something is; estar describes where it is or how it is right now.',
        reteach: 'Remember two questions. What is it? (identity, origin, job, personality) → ser. Where is it, or how does it feel right now? → estar. Give one example of each, such as "Soy estudiante" and "Estoy en casa".'
      }
    },
    {
      id: 'languages-french-present-ks3', title: 'French present tense: regular -er verbs', subject: 'French', category: 'languages', level: 'KS3',
      topicKey: 'french present tense', keywords: ['french present tense', 'present tense french', 'french', 'er verbs', 'ks3 french', 'je regarde', 'regular verbs', 'negation french'], estimatedMin: 10,
      summary: 'Conjugate regular -er verbs in the present tense, understand the endings and make sentences negative.',
      steps: [
        {
          title: 'Subject pronouns and -er endings',
          teach: 'Regular -er verbs follow a pattern. Remove -er to get the stem, then add: -e (je), -es (tu), -e (il/elle/on), -ons (nous), -ez (vous), -ent (ils/elles). For example, regarder → je regarde, tu regardes, il regarde, nous regardons, vous regardez, ils regardent.',
          example: 'jouer (to play): je joue, tu joues, il joue, nous jouons, vous jouez, ils jouent.\nJe joue au football. — I play football.',
          question: {
            type: 'typed', prompt: 'Complete with the present tense of jouer: Je ___ au football.', accept: ['joue'],
            why: 'The je ending for an -er verb is -e: jou- + -e = joue.',
            reteach: 'Take jouer, remove -er to get jou-. For je, add -e. The result is joue. "Je joue au football" means "I play football".',
            hint: 'Drop -er and add -e for je.'
          }
        },
        {
          title: 'Silent endings and pronunciation',
          teach: 'Several present-tense endings are silent: -e, -es, -e and -ent are not pronounced. So je parle, tu parles, il parle and ils parlent all sound the same. The nous ending -ons and vous ending -ez are pronounced clearly.',
          example: 'il parle (sounds like "parl")\nnous parlons (you hear the "on" sound)\nvous parlez (you hear the "ay" sound)',
          question: {
            type: 'choice', prompt: 'Which form is pronounced with a clear "on" sound at the end?', options: ['je parle', 'nous parlons', 'tu parles', 'ils parlent'], answer: 1,
            why: 'The nous ending -ons is pronounced. The endings -e, -es and -ent are silent in these forms.',
            reteach: 'Say the forms aloud in your head: je parl, tu parl, il parl, nous parl-ON, vous parl-AY, ils parl. The only one with a clear "on" sound is nous parlons.'
          }
        },
        {
          title: 'Making sentences negative',
          teach: 'To make a sentence negative, put ne before the verb and pas after it: je joue → je ne joue pas. Before a vowel or a silent h, ne becomes n\': il regarde → il ne regarde pas; elle aime → elle n\'aime pas.',
          example: 'Je ne mange pas de viande. — I do not eat meat.\nIl n\'aime pas le football. — He does not like football.',
          question: {
            type: 'typed', prompt: 'Make this sentence negative: Je regarde la télé.', accept: ['je ne regarde pas la télé', 'je ne regarde pas la tele'],
            why: 'Place ne before the verb and pas after it: Je ne regarde pas la télé.',
            reteach: 'Think of ne...pas as a pair of brackets around the verb. Je regarde becomes je ne regarde pas. Keep the rest of the sentence the same: la télé.',
            hint: 'Put ne before regarde and pas after it.'
          }
        }
      ],
      recap: { points: ['For regular -er verbs, remove -er and add -e, -es, -e, -ons, -ez, -ent.', 'The endings -e, -es, -e and -ent are silent; -ons and -ez are pronounced.', 'Make a sentence negative with ne ... pas around the verb (n\' before a vowel).'] },
      finalCheck: {
        type: 'typed', prompt: 'Final check: complete with the present tense of aimer: Nous ___ le français.', accept: ['aimons'],
        why: 'The nous ending for an -er verb is -ons: aim- + -ons = aimons.',
        reteach: 'Remove -er from aimer to get aim-. For nous, add -ons. The result is aimons. Remember the "on" sound is pronounced.',
        hint: 'The nous ending is -ons.'
      }
    },
    {
      id: 'languages-french-perfect-gcse', title: 'French perfect tense: passé composé', subject: 'French', category: 'languages', level: 'GCSE',
      topicKey: 'french perfect tense', keywords: ['french perfect tense', 'passé composé', 'passe compose', 'french past tense', 'gcse french', 'avoir', 'être verbs'], estimatedMin: 13,
      summary: 'Form the French perfect tense with avoir and être, agree past participles and use time phrases.',
      steps: [
        {
          title: 'avoir + past participle',
          teach: 'The perfect tense talks about completed past actions. Most verbs use the present tense of avoir (j\'ai, tu as, il a, nous avons, vous avez, ils ont) plus a past participle. For regular verbs: -er → -é (joué), -ir → -i (fini), -re → -u (vendu).',
          example: 'Hier j\'ai joué au tennis. — Yesterday I played tennis.\nElle a fini ses devoirs. — She finished her homework.',
          question: {
            type: 'typed', prompt: 'Complete with the perfect tense of manger: Hier, nous ___ au restaurant.', accept: ['avons mangé', 'avons mange'],
            why: 'The nous form of avoir is avons, and the past participle of manger is mangé: nous avons mangé.',
            reteach: 'Two parts: the helper verb and the past participle. For nous, avoir is avons. For an -er verb like manger, the past participle ends in -é: mangé. Put them together: nous avons mangé.',
            hint: 'Use the nous form of avoir plus mangé.'
          }
        },
        {
          title: 'être verbs and agreement',
          teach: 'A small group of verbs use être instead of avoir, mostly verbs of movement or change (aller, venir, arriver, partir, entrer, sortir, rester, tomber, naître, mourir, retourner, monter, descendre, revenir, devenir, passer) and reflexive verbs. With être, the past participle agrees with the subject: add -e for feminine, -s for plural, -es for feminine plural.',
          example: 'Marie est partie à huit heures. — Marie left at eight.\nIls sont allés au cinéma. — They went to the cinema.\nElles sont restées. — They (girls) stayed.',
          question: {
            type: 'typed', prompt: 'Complete with the perfect tense of aller: Elle ___ au cinéma.', accept: ['est allée', 'est allee'],
            why: 'aller uses être. For elle, the helper is est, and the past participle allé agrees with the feminine subject by adding -e: est allée.',
            reteach: 'aller is a movement verb, so it uses être, not avoir. For elle, être is est. The participle allé must agree with a girl: add -e. So "Elle est allée au cinéma."',
            hint: 'Movement verbs use être. Add -e for elle.'
          }
        },
        {
          title: 'Negatives and time phrases',
          teach: 'In a negative perfect-tense sentence, ne...pas goes around the helper verb, not around the past participle: J\'ai fini → Je n\'ai pas fini. Common time phrases are hier (yesterday), la semaine dernière (last week), l\'année dernière (last year), il y a deux jours (two days ago).',
          example: 'Je n\'ai pas mangé. — I did not eat.\nLa semaine dernière j\'ai visité Paris. — Last week I visited Paris.',
          question: {
            type: 'typed', prompt: 'Make this sentence negative: J\'ai fini mes devoirs.', accept: ['je n\'ai pas fini mes devoirs', 'je nai pas fini mes devoirs', 'je n ai pas fini mes devoirs'],
            why: 'Place ne...pas around the helper verb ai: Je n\'ai pas fini mes devoirs. The past participle fini stays after pas.',
            reteach: 'Find the helper verb: ai. Put ne before it and pas after it. Before a vowel, ne becomes n\': je n\'ai pas. Then keep the past participle and the rest: fini mes devoirs.',
            hint: 'Put ne...pas around "ai", not around "fini".'
          }
        }
      ],
      recap: { points: ['Perfect tense = present tense of avoir or être + past participle.', 'Regular participles: -er → -é, -ir → -i, -re → -u.', 'Movement and reflexive verbs use être, and the participle agrees with the subject.', 'Put ne...pas around the helper verb.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: translate "Yesterday I went to the cinema." into French.', minPoints: 3,
        keyPoints: [
          { label: 'hier', any: ['hier'] },
          { label: 'je suis allé / allée', any: ['suis allé', 'suis allée', 'suis alle', 'suis allee'] },
          { label: 'au cinéma', any: ['au cinéma', 'au cinema'] }
        ],
        model: 'Hier, je suis allé au cinéma. (or: Hier, je suis allée au cinéma. if the speaker is female.)',
        why: 'hier = yesterday; aller uses être in the perfect tense, so "I went" is je suis allé(e); "to the cinema" is au cinéma.',
        reteach: 'Build it in three parts: hier (yesterday), je suis allé(e) (I went — aller uses être, and the participle agrees if the speaker is female), au cinéma (to the cinema). Put them together: Hier, je suis allé au cinéma.'
      }
    }
  ];
});
