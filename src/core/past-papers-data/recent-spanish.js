/*
 * Real recent past-paper questions for Spanish 4SP1 (Round 24).
 *
 * Source: Pearson Edexcel International GCSE Spanish (4SP1), Paper 2:
 * Reading and Writing, June 2023, June 2024 and June 2025. Every prompt,
 * answer and mark-scheme point below was checked against the official
 * question paper and mark scheme PDFs listed in url / markSchemeUrl.
 *
 * The 4SP1 Paper 2 questions are reading, grammar, translation and writing
 * questions. The writing tasks are marked by level in the real exam; the
 * keyPoints below are the published bullet points / band requirements used
 * for the whiteboard point check, and marksNote states the real band grid.
 * These questions are mapped course-wide so every spanish-course lesson has
 * recent 4SP1 Paper 2 practice in its past-paper step. Vocabulary decks do
 * not use the past-paper step.
 */
'use strict';

const BASE = 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Spanish/2017/Exam-materials/';

function paper(session, year, qp, ms) {
  return {
    board: 'Edexcel', code: '4SP1', paperCode: '4SP1/02', session: session, year: year,
    paperTitle: 'Pearson Edexcel International GCSE Spanish, Paper 2: Reading and Writing (4SP1/02)',
    url: BASE + qp, markSchemeUrl: BASE + ms
  };
}

const Jun23 = paper('Jun 2023', 2023, '4sp1-02-que-20230607.pdf', '4sp1-02-rms-20230824.pdf');
const Jun24 = paper('Jun 2024', 2024, '4sp1-02-que-20240605.pdf', '4sp1-02-rms-20240822.pdf');
const Jun25 = paper('Jun 2025', 2025, '4sp1-02-que-20250611.pdf', '4sp1-02-rms-20250821.pdf');
const Jun24Listening = {
  board: 'Edexcel', code: '4SP1', paperCode: '4SP1/01', session: 'Jun 2024', year: 2024,
  paperTitle: 'Pearson Edexcel International GCSE Spanish, Paper 1: Listening (4SP1/01), June 2024',
  url: BASE + '4sp1-01-que-20240605.pdf', markSchemeUrl: BASE + '4sp1-01-rms-20240822.pdf'
};

// All 60 Spanish course lessons (the vocabulary decks are separate lessons and
// do not show the past-paper step).
const ALL_SPANISH = [
  'spanish-course-a01-present-ar-participar', 'spanish-course-a02-present-er-ir-aprender-descubrir',
  'spanish-course-a03-present-tense-warmup', 'spanish-course-a04-spotting-stem-changing-verbs',
  'spanish-course-a05-stem-changing-verbs-practice', 'spanish-course-a06-giving-opinions',
  'spanish-course-a07-regular-present-subjunctive-ar', 'spanish-course-a08-regular-present-subjunctive-er-ir',
  'spanish-course-a09-irregular-present-subjunctive', 'spanish-course-a10-subjunctive-vs-infinitive',
  'spanish-course-a11-es-importante-que-volunteering', 'spanish-course-a12-es-importante-que-sentences',
  'spanish-course-a13-mosaic-expressions', 'spanish-course-a14-mosaic-sentence-building',
  'spanish-course-a15-translating-a-speech',
  'spanish-course-b01-listening-practice-1', 'spanish-course-b02-listening-practice-2',
  'spanish-course-b03-reading-practice-festivals', 'spanish-course-b04-writing-article-traditions-festivals',
  'spanish-course-b05-article-last-christmas-preterite', 'spanish-course-b06-article-opinion-festivals-young-people',
  'spanish-course-b07-article-conditional-festival-spain', 'spanish-course-b08-christmas-grammar-revision-1',
  'spanish-course-b09-christmas-grammar-revision-2', 'spanish-course-b10-christmas-core-vocabulary',
  'spanish-course-b11-wow-phrases-1', 'spanish-course-b12-wow-phrases-2',
  'spanish-course-b13-edexcel-themes-quick-revision',
  'spanish-course-theme-house-home-1', 'spanish-course-theme-house-home-2',
  'spanish-course-theme-daily-routines-1', 'spanish-course-theme-daily-routines-2',
  'spanish-course-theme-role-models-1', 'spanish-course-theme-role-models-2',
  'spanish-course-theme-family-friends-1', 'spanish-course-theme-family-friends-2',
  'spanish-course-theme-childhood-1', 'spanish-course-theme-childhood-2',
  'spanish-course-theme-environment-1', 'spanish-course-theme-environment-2',
  'spanish-course-theme-weather-1', 'spanish-course-theme-weather-2',
  'spanish-course-theme-travel-1', 'spanish-course-theme-travel-2',
  'spanish-course-theme-special-occasions-1', 'spanish-course-theme-special-occasions-2',
  'spanish-course-theme-hobbies-1', 'spanish-course-theme-hobbies-2',
  'spanish-course-theme-shopping-1', 'spanish-course-theme-shopping-2',
  'spanish-course-theme-health-1', 'spanish-course-theme-health-2',
  'spanish-course-theme-food-drink-1', 'spanish-course-theme-food-drink-2',
  'spanish-course-theme-future-plans-1', 'spanish-course-theme-future-plans-2',
  'spanish-course-theme-time-expressions-1', 'spanish-course-theme-time-expressions-2',
  'spanish-course-recap-core-1', 'spanish-course-recap-core-2'
];

const ALL_SPANISH_NO_LISTENING = ALL_SPANISH.filter(function (id) { return !/^spanish-course-b0[12]-listening-practice-/.test(id); });
function W(id, base, ref, prompt, examMarks, marksNote, keyPoints, model, why, reteach, topics, lessonIds, extra) {
  return Object.assign({}, base, {
    id: id, subject: 'spanish', questionRef: ref, prompt: prompt,
    marks: keyPoints.length, examMarks: examMarks, marksNote: marksNote,
    questionType: 'written', keyPoints: keyPoints, minPoints: keyPoints.length,
    model: model, why: why, reteach: reteach, topics: topics, lessonIds: (lessonIds || ALL_SPANISH_NO_LISTENING).slice()
  }, extra || {});
}
function kp(label, any) { return { label: label, any: any }; }

module.exports = {
  questions: [
    /* ---------------- June 2025 ---------------- */
    W('spa-4sp1-jun2025-q1',
      Jun25, 'Q1',
      'Lee el texto y pon una equis en la casilla apropiada.\n\nFernando Alonso, piloto de Fórmula 1\n\nEn 2006, Fernando Alonso fue el mejor piloto del mundo, pero en 2018 decidió dejar la Fórmula 1. Ahora, con 41 años y conduciendo peores coches, el español tiene éxito en este deporte otra vez.\n\nNo siempre se lleva bien con la prensa, pero con sus aficionados sí. Los otros pilotos siempre han pensado que Alonso es el mejor. Para el presidente de la Fórmula 1, Alonso es algo más: «La vuelta de Fernando Alonso es algo maravilloso para el deporte y para todos. Es un modelo a imitar. Muestra lo que puedes lograr cuando nunca abandonas tus sueños».\n\nEjemplo: Este artículo es sobre … A los aviones. B un equipo famoso. C el atletismo. D un deportista famoso. (D)\n(a) En 2006, Fernando Alonso … A comenzó su carrera. B fue campeón. C dejó de conducir. D tenía 41 años.\n(b) Hoy en día, Alonso … A tiene un peor coche que antes. B trabaja con un buen equipo. C compite en los mejores coches. D ya no compite en Fórmula 1.\n(c) A Fernando Alonso, no le gustan los … A aficionados. B españoles. C periodistas. D pilotos.\n(d) En la opinión de los otros pilotos, Alonso es muy … A bueno. B malo. C trabajador. D viejo.\n(e) El presidente piensa que la Fórmula 1 … A tiene demasiados pilotos. B necesita tener más dinero. C es más emocionante con Alonso. D tiene los mejores aficionados.\n(f) Según el presidente, Alonso va a … A conducir más rápido el próximo año. B cambiar de equipo en el futuro. C ganar más competiciones. D tener una buena influencia.',
      6,
      'Official mark scheme: 1 mark for each correct option (Q1 = 6 marks).',
      [
        kp('(a) B — fue campeón', ['(a) b', 'a b', 'b fue campeón', 'b fue campeon', 'fue campeón', 'fue campeon']),
        kp('(b) A — tiene un peor coche que antes', ['(b) a', 'b a', 'a tiene un peor coche', 'tiene un peor coche que antes', 'un peor coche']),
        kp('(c) C — periodistas', ['(c) c', 'c c', 'c periodistas', 'periodistas', 'la prensa']),
        kp('(d) A — bueno', ['(d) a', 'd a', 'a bueno', 'bueno', 'el mejor']),
        kp('(e) C — es más emocionante con Alonso', ['(e) c', 'e c', 'c es más emocionante con alonso', 'c es mas emocionante con alonso', 'más emocionante con alonso', 'mas emocionante con alonso']),
        kp('(f) D — tener una buena influencia', ['(f) d', 'f d', 'd tener una buena influencia', 'tener una buena influencia', 'buena influencia'])
      ],
      '(a) B fue campeón. (b) A tiene un peor coche que antes. (c) C periodistas. (d) A bueno. (e) C es más emocionante con Alonso. (f) D tener una buena influencia.',
      'The mark scheme gives one mark for each letter: B, A, C, A, C, D. The text says Alonso was the best driver in 2006, now drives worse cars, does not always get on with the press, the other drivers think he is the best, and the president says he is exciting and a good influence.',
      'Find the exact words in the text for each option before choosing the letter. Watch the time words: 2006, ahora, siempre, va a.',
      ['sport', 'formula 1', 'fernando alonso', 'reading', 'multiple choice', 'present tense', 'future']),

    W('spa-4sp1-jun2025-q2',
      Jun25, 'Q2',
      'Contesta las preguntas en español basándote en el texto. Pon la letra adecuada en la casilla.\n\nEl portátil del futuro\n\n¿Piensas que tu portátil es demasiado pequeño? No te preocupes, porque pronto en México será posible comprar un portátil que tiene una pantalla mucho más grande que el teclado.\n\nEl Espaciolector usa gafas en vez de una pantalla. Ahora, los portátiles tienen una pantalla de unos 30 cm, pero el Espaciolector tiene una pantalla de 250 cm que se ve a través de las gafas.\n\nActualmente, solo hay 100 de estos portátiles; están producidos a mano y cuestan 5 000 dólares. No son portátiles normales porque tienen un tipo de estuche para las gafas.\n\nOtra ventaja es que, si estás estudiando en el tren, las otras personas no pueden ver tu pantalla porque, si no llevan las gafas, no ven nada.\n\nOpciones: A una pantalla · B similar · C grande · D unas gafas · E pocos · F tren · G nadie · H muchos · I una mesa · J diferente · K pequeño · L colegio · M todo el mundo\n\nEjemplo: Algunas personas quieren … más grande. A\n(a) El teclado del Espaciolector es más … que la pantalla.\n(b) Para usar un Espaciolector, necesitas …\n(c) Hoy en día hay … ejemplos de este nuevo portátil.\n(d) El Espaciolector es … a otros portátiles.\n(e) Puedes usar el Espaciolector cuando estás en el …\n(f) … puede ver lo que tú ves.',
      6,
      'Official mark scheme: 1 mark for each correct option (Q2 = 6 marks).',
      [
        kp('(a) K — pequeño', ['(a) k', 'a k', 'k pequeño', 'k pequeno', 'pequeño', 'pequeno']),
        kp('(b) D — unas gafas', ['(b) d', 'b d', 'd unas gafas', 'unas gafas', 'gafas']),
        kp('(c) E — pocos', ['(c) e', 'c e', 'e pocos', 'pocos', 'solo hay 100', 'sólo hay 100']),
        kp('(d) J — diferente', ['(d) j', 'd j', 'j diferente', 'diferente', 'no son portátiles normales', 'no son portatiles normales']),
        kp('(e) F — tren', ['(e) f', 'e f', 'f tren', 'tren', 'en el tren']),
        kp('(f) G — nadie', ['(f) g', 'f g', 'g nadie', 'nadie'])
      ],
      '(a) K pequeño. (b) D unas gafas. (c) E pocos. (d) J diferente. (e) F tren. (f) G nadie.',
      'The mark scheme gives one mark for each letter: K, D, E, J, F, G. Match each gap to the exact idea in the text: the keyboard is smaller than the screen, you need glasses, there are only 100, it is different from normal laptops, you can use it on the train, and nobody can see your screen without glasses.',
      'Underline the key noun or adjective in each sentence, then find the same idea in the text. “Solo hay 100” means “pocos”; “no son normales” means “diferente”.',
      ['technology', 'computers', 'future', 'reading', 'gap fill', 'adjectives']),

    W('spa-4sp1-jun2025-q4',
      Jun25, 'Q4',
      'Lee la opinión de Adela sobre un hotel y completa la tabla con palabras en español o con números.\n\nLo podrían mejorar\n\nAdela escribe:\nNos quedamos en este hotel durante una semana a finales de enero con nuestros hijos. La habitación era cómoda y limpia, pero el primer día faltaban toallas.\nLa comida nos gustó, aunque no servían zumo de fruta con el desayuno. Para el almuerzo y la cena había muchos platos diferentes. Los camareros siempre sonreían, no como el cocinero, que parecía de mal humor.\nLos que trabajaban en la recepción eran amables, sobre todo Daniel, que nos dio mucha ayuda e información.\nEl mayor problema del hotel era la piscina, donde un par de familias gritaban mientras tiraban balones. Era imposible nadar. Tampoco podíamos relajarnos a causa del agua que tiraban en sus juegos animados. La ducha de al lado estaba rota y los cubos de basura estaban llenos.\nLa última queja: por la noche los espectáculos eran a menudo en inglés, por eso a los turistas británicos les encantaban, pero nosotros no entendíamos nada.\n\nEjemplo: Alojamiento: hotel\n(a) Fecha de estancia: …\n(b) No había: … ni …\n(c) Comida – lo bueno: …\n(d) Personas simpáticas: … y …\n(e) Número de familias que jugaban: …\n(f) Piscina – lo peor: …\n(g) No funcionaba – ¿Qué?: …\n(h) Espectáculos – opinión de Adela: …',
      10,
      'Official mark scheme: Q4 = 10 marks, one mark for each accepted Spanish answer or number. OnTask checks the accepted answers shown in the mark scheme.',
      [
        kp('(a) a finales de enero / en enero / una semana', ['(a) a finales de enero', 'a finales de enero', 'finales de enero', 'en enero', 'enero', 'una semana']),
        kp('(b) toallas', ['toallas', 'faltaban toallas', 'toalla']),
        kp('(b) zumo (de fruta)', ['zumo', 'zumo de fruta', 'no servían zumo', 'no servian zumo', 'jugo']),
        kp('(c) platos variados / platos diferentes', ['platos variados', 'platos diferentes', 'muchos platos', 'platos distintos']),
        kp('(d) camareros', ['camareros', 'los camareros', 'camarero']),
        kp('(d) recepcionistas / Daniel', ['recepcionistas', 'recepcionista', 'daniel', 'los de la recepción', 'los de la recepcion', 'recepción', 'recepcion']),
        kp('(e) 2 / un par', ['2', 'dos', 'un par', 'un par de familias']),
        kp('(f) (era) ruidosa / imposible nadar / familias que gritaban / no podían relajarse', ['ruidosa', 'ruidoso', 'imposible nadar', 'familias que gritaban', 'familias gritaban', 'gritaban', 'tiraban balones', 'no podían relajarse', 'no podian relajarse', 'no podían relajar', 'no podian relajar']),
        kp('(g) la ducha', ['la ducha', 'ducha', 'la ducha de al lado']),
        kp('(h) mala / negativa / no le gustaron / no entendía nada', ['mala', 'malo', 'negativa', 'negativo', 'no le gustaron', 'no le gustó', 'no le gusto', 'no entendía', 'no entendia', 'no entendían', 'no entendian'])
      ],
      '(a) a finales de enero / una semana. (b) toallas y zumo de fruta. (c) platos variados / diferentes. (d) camareros y recepcionistas (Daniel). (e) 2 / un par. (f) era ruidosa / imposible nadar / familias que gritaban. (g) la ducha. (h) mala / negativa / no le gustaron / no entendía nada.',
      'The mark scheme accepts the answers in brackets above. For (a) it accepts “a finales de enero” or “en enero”; for (b) both “toallas” and “zumo de fruta” are needed; for (d) both “camareros” and “recepcionistas/Daniel” are needed.',
      'Copy the exact Spanish words from the text, not a translation. For two-part gaps, look for two separate details in the paragraph.',
      ['holidays', 'hotel', 'reading', 'note taking', 'opinions', 'food', 'past tense']),

    W('spa-4sp1-jun2025-q6',
      Jun25, 'Q6',
      'Escribe entre 60 y 75 palabras en español sobre “Mi casa”. Debes utilizar todas las palabras mencionadas: dormitorio, ayer, jardín, grande. (10 marks)',
      10,
      'Official mark scheme uses two 0–5 grids: Communication and Content (4 bullet points: dormitorio, jardín, ayer, grande) and Linguistic knowledge and accuracy. OnTask checks the four required bullet points; the full exam mark is level-based.',
      [
        kp('Mentions dormitorio (bedroom)', ['dormitorio', 'habitación', 'habitacion']),
        kp('Mentions jardín (garden)', ['jardín', 'jardin']),
        kp('Mentions ayer (yesterday)', ['ayer']),
        kp('Mentions grande (big)', ['grande', 'gran'])
      ],
      'Mi casa es bastante grande. En mi dormitorio tengo una cama y un escritorio. Ayer estuve estudiando allí. También hay un jardín pequeño detrás de la casa. Me gusta mucho mi casa porque es cómoda y tranquila.',
      'The mark scheme requires all four words: dormitorio, jardín, ayer and grande. It uses a Communication and Content band (0–5) and a Linguistic knowledge and accuracy band (0–5).',
      'Plan one short sentence for each word. Check that “ayer” uses a past tense, and make adjectives agree with the noun.',
      ['house', 'home', 'writing', 'short writing', 'past tense', 'description']),

    W('spa-4sp1-jun2025-q7b',
      Jun25, 'Q7(b)',
      'Escribe una entrada en tu blog sobre ir de compras. Debes mencionar:\n• por qué te gusta tu tienda favorita\n• la última vez que fuiste a un centro comercial\n• si prefieres ir de compras con amigos o con alguien de tu familia\n• lo que comprarás en las próximas rebajas.\nEscribe entre 130 y 150 palabras en español. (20 marks)',
      20,
      'Official mark scheme uses a 0–10 Communication and Content band and a 0–10 Linguistic knowledge and accuracy band. The four bullet points must all be addressed. OnTask checks the four bullet points; the full exam mark is level-based.',
      [
        kp('Explains why they like their favourite shop', ['tienda favorita', 'mi tienda', 'porque', 'me gusta', 'me encanta']),
        kp('Describes the last time they went to a shopping centre', ['centro comercial', 'la última vez', 'la ultima vez', 'fui', 'el mes pasado', 'ayer']),
        kp('Says whether they prefer shopping with friends or family', ['prefiero', 'amigos', 'familia', 'con mi madre', 'con mi padre', 'con mis padres']),
        kp('Says what they will buy in the next sales', ['rebajas', 'compraré', 'comprare', 'voy a comprar', 'ropa', 'zapatos', 'zapatillas'])
      ],
      'Ir de compras es una de mis actividades favoritas. Mi tienda favorita es una tienda de ropa en el centro porque tiene precios razonables y la ropa es muy moderna. La última vez que fui a un centro comercial fue el mes pasado con mi madre; compramos unos regalos y después tomamos un café. Prefiero ir de compras con amigos porque es más divertido y podemos dar nuestra opinión. En las próximas rebajas compraré una chaqueta nueva y unos zapatos para el invierno.',
      'The mark scheme awards up to 10 marks for Communication and Content and up to 10 marks for Linguistic knowledge and accuracy. All four bullet points must be covered, and the response should be 130–150 words.',
      'Write one short paragraph for each bullet. Use a past tense for “la última vez” and a future tense for “compraré / voy a comprar”.',
      ['shopping', 'blog', 'writing', 'future plans', 'past tense', 'opinions']),

    W('spa-4sp1-jun2025-q8',
      Jun25, 'Q8',
      'Corrige las palabras (a)–(j). Deben estar de acuerdo con la frase. ¡Ojo! No es siempre necesario cambiar las palabras.\n\nEl Festival de Cine Ecológico\n\nEn el colegio San Luis, Argentina, creen que el medioambiente es muy importante y cada año los estudiantes (a) [participar] en proyectos (b) [ecológico]. El mes pasado, cuatro chicos (c) [competir] en el Festival de Cine Ecológico y usaron sus móviles para (d) [producir] una película de 45 segundos sobre el calentamiento global y lo que nosotros (e) [poder] hacer.\nLa película del colegio San Luis es (f) [serio] pero graciosa y (g) [estar] entre las 22 (h) [mejor]. La entrega de premios se celebrará la semana que viene y los cuatro jóvenes argentinos (i) [viajar] a Portugal para ver si su película (j) [haber] ganado un premio.',
      10,
      'Official mark scheme: 1 mark for each correct word (Q8 = 10 marks). Accents must be correct where they change meaning (g, i).',
      [
        kp('(a) participan', ['(a) participan', 'a participan', 'participan']),
        kp('(b) ecológicos', ['(b) ecológicos', 'b ecologicos', 'ecológicos', 'ecologicos']),
        kp('(c) compitieron', ['(c) compitieron', 'c compitieron', 'compitieron']),
        kp('(d) producir', ['(d) producir', 'd producir', 'producir']),
        kp('(e) podemos / podríamos / podremos', ['(e) podemos', 'e podemos', 'podemos', 'podríamos', 'podriamos', 'podremos']),
        kp('(f) seria', ['(f) seria', 'f seria', 'seria']),
        kp('(g) está', ['(g) está', 'g está', 'g esta', 'está']),
        kp('(h) mejores', ['(h) mejores', 'h mejores', 'mejores']),
        kp('(i) viajarán', ['(i) viajarán', 'i viajaran', 'viajarán', 'viajaran']),
        kp('(j) ha', ['(j) ha', 'j ha', 'ha'])
      ],
      '(a) participan. (b) ecológicos. (c) compitieron. (d) producir. (e) podemos (also accepted: podríamos / podremos). (f) seria. (g) está. (h) mejores. (i) viajarán. (j) ha.',
      'The mark scheme accepts: (a) participan, (b) ecológicos, (c) compitieron, (d) producir, (e) podemos (also podríamos/podremos), (f) seria, (g) está, (h) mejores, (i) viajarán, (j) ha.',
      'Find the time phrase or subject that controls each verb: “cada año” → present; “el mes pasado” → preterite; “la semana que viene” → future. Check adjective agreement with the noun.',
      ['environment', 'grammar', 'verbs', 'tenses', 'adjectives', 'correction']),

    /* ---------------- June 2024 ---------------- */
    W('spa-4sp1-jun2024-q1',
      Jun24, 'Q1',
      'Lee el texto y pon una equis en la casilla apropiada.\n\nLos planes de Carlota\n\nMis sueños para los próximos años son: primero, terminar mis estudios. En la universidad utilizo las lenguas que conozco porque en el futuro quiero trabajar para el público. Estoy pensando en ser mujer de negocios, pero me interesa ser maestra también.\nSegundo, me gustaría viajar. Algunos de los países que espero visitar son: Cuba, El Salvador y Perú. Otro sueño que tengo es enseñar inglés a menores en Latinoamérica.\nTercero, quiero casarme y empezar una familia. Me gustaría tener gemelos. ¡Espero no tener niñas, porque hay demasiadas en mi familia! Más que nada, quiero sentirme contenta.\n\nEjemplo: Este blog es sobre … A dormir. B los estudios. C el futuro. D el pasado. (C)\n(a) Carlota es … A mujer de negocios. B profesora. C estudiante. D periodista.\n(b) Carlota … A habla más de un idioma. B trabaja con el público. C tiene una buena maestra. D ya terminó sus estudios.\n(c) Carlota … Cuba, El Salvador y Perú. A ha visitado B va a estudiar en C tiene familia en D quiere pasar tiempo en\n(d) A Carlota le gustaría ayudar … en América del Sur. A al medioambiente B a los niños C a los ancianos D a empresas nuevas\n(e) Una ambición de Carlota es … A empezar su propio negocio. B celebrar su propia boda. C ganar mucho dinero. D trabajar con su familia.\n(f) Carlota quiere tener … A una hija. B dos hijos. C algunas hijas. D cuatro hijos.',
      6,
      'Official mark scheme: 1 mark for each correct option (Q1 = 6 marks).',
      [
        kp('(a) C — estudiante', ['(a) c', 'a c', 'c estudiante', 'estudiante']),
        kp('(b) A — habla más de un idioma', ['(b) a', 'b a', 'a habla más de un idioma', 'a habla mas de un idioma', 'habla más de un idioma', 'habla mas de un idioma', 'las lenguas']),
        kp('(c) D — quiere pasar tiempo en', ['(c) d', 'c d', 'd quiere pasar tiempo en', 'quiere pasar tiempo en', 'espera visitar']),
        kp('(d) B — a los niños', ['(d) b', 'd b', 'b a los niños', 'b a los ninos', 'a los niños', 'a los ninos', 'menores']),
        kp('(e) B — celebrar su propia boda', ['(e) b', 'e b', 'b celebrar su propia boda', 'celebrar su propia boda', 'casarme']),
        kp('(f) B — dos hijos', ['(f) b', 'f b', 'b dos hijos', 'dos hijos', 'gemelos'])
      ],
      '(a) C estudiante. (b) A habla más de un idioma. (c) D quiere pasar tiempo en. (d) B a los niños. (e) B celebrar su propia boda. (f) B dos hijos.',
      'The mark scheme gives one mark for each letter: C, A, D, B, B, B. The text says Carlota is at university, uses the languages she knows, hopes to visit Cuba, El Salvador and Perú, wants to teach English to children, wants to get married, and would like twins.',
      'Look for synonyms: “enseñar inglés a menores” = “ayudar a los niños”; “casarme” = “celebrar su propia boda”; “gemelos” = “dos hijos”.',
      ['future plans', 'family', 'reading', 'multiple choice', 'dreams']),

    W('spa-4sp1-jun2024-q8',
      Jun24, 'Q8',
      'Corrige las palabras (a)–(j). Deben estar de acuerdo con la frase. ¡Ojo! No es siempre necesario cambiar las palabras.\n\nEl desarrollo de los niños\n\nA los seis años hay muchos cambios para los niños españoles. A esta edad, los niños pueden (a) [vestirse] por sí solos y coger una pelota con las manos. Los amigos se vuelven más (b) [importante]. Los niños a esta edad (c) [ir] a la escuela y (d) [mostrar] más independencia de los padres, pero hay que recordar que son todavía (e) [joven]. Cuando mi hermano (f) [tener] seis años, un día (g) [subirse] a un árbol y nuestros padres le (h) [regañar]. Cuando yo tenga un hijo, le acompañaré al polideportivo y le (i) [enseñar] a cocinar porque la actividad física y la comida (j) [sano] son esenciales.',
      10,
      'Official mark scheme: 1 mark for each correct word (Q8 = 10 marks).',
      [
        kp('(a) vestirse', ['(a) vestirse', 'a vestirse', 'vestirse']),
        kp('(b) importantes', ['(b) importantes', 'b importantes', 'importantes']),
        kp('(c) van', ['(c) van', 'c van', 'van']),
        kp('(d) muestran', ['(d) muestran', 'd muestran', 'muestran']),
        kp('(e) jóvenes', ['(e) jóvenes', 'e jovenes', 'jóvenes', 'jovenes']),
        kp('(f) tenía', ['(f) tenía', 'f tenia', 'tenía', 'tenia']),
        kp('(g) se subió', ['(g) se subió', 'g se subio', 'se subió', 'se subio', 'subió', 'subio']),
        kp('(h) regañaron', ['(h) regañaron', 'h reganaron', 'regañaron', 'reganaron']),
        kp('(i) enseñaré', ['(i) enseñaré', 'i enseñare', 'enseñaré', 'enseñare', 'voy a enseñar', 'voy a ensenar']),
        kp('(j) sana', ['(j) sana', 'j sana', 'sana', 'sanas'])
      ],
      '(a) vestirse. (b) importantes. (c) van. (d) muestran. (e) jóvenes. (f) tenía. (g) se subió. (h) regañaron. (i) enseñaré (also accepted: voy a enseñar). (j) sana.',
      'The mark scheme accepts: (a) vestirse, (b) importantes, (c) van, (d) muestran, (e) jóvenes, (f) tenía, (g) se subió, (h) regañaron, (i) enseñaré / voy a enseñar, (j) sana.',
      'Check subject agreement for adjectives (b, e, j), present tense for habits (c, d), imperfect for a past description (f), preterite for a single past action (g, h) and future for a plan (i).',
      ['children', 'family', 'grammar', 'verbs', 'tenses', 'adjectives', 'correction']),

    /* ---------------- June 2023 ---------------- */
    W('spa-4sp1-jun2023-q8',
      Jun23, 'Q8',
      'Corrige las palabras (a)–(j). Deben estar de acuerdo con la frase. ¡Ojo! No es siempre necesario cambiar las palabras.\n\nLos trabajos con un futuro\n\nSi tú (a) [buscar] un trabajo, debes recordar que algunos trabajos son menos (b) [necesario] ahora que en el pasado. Hace 30 años, trabajar en una agencia de viajes pagaba un (c) [bueno] salario y (d) [dar] la posibilidad de viajar. Ahora, ya que los viajeros (e) [reservar] sus vacaciones en línea, no se necesitan agentes. Igualmente, hay cada vez más bancos en Internet, por eso cajero de banco es (f) [otro] profesión que desaparecerá.\nHay trabajos que (g) [existir] en el futuro. Debes (h) [elegir] uno de estos. Afortunadamente, cuando yo salí del colegio, mis profesores me (i) [aconsejar] ser peluquero, una profesión que siempre seguirá (j) [ser] necesaria.',
      10,
      'Official mark scheme: 1 mark for each correct word (Q8 = 10 marks).',
      [
        kp('(a) buscas', ['(a) buscas', 'a buscas', 'buscas']),
        kp('(b) necesarios', ['(b) necesarios', 'b necesarios', 'necesarios']),
        kp('(c) buen', ['(c) buen', 'c buen', 'buen']),
        kp('(d) daba', ['(d) daba', 'd daba', 'daba']),
        kp('(e) reservan', ['(e) reservan', 'e reservan', 'reservan']),
        kp('(f) otra', ['(f) otra', 'f otra', 'otra']),
        kp('(g) existirán', ['(g) existirán', 'g existiran', 'existirán', 'existiran']),
        kp('(h) elegir', ['(h) elegir', 'h elegir', 'elegir']),
        kp('(i) aconsejaron', ['(i) aconsejaron', 'i aconsejaron', 'aconsejaron']),
        kp('(j) siendo', ['(j) siendo', 'j siendo', 'siendo'])
      ],
      '(a) buscas. (b) necesarios. (c) buen. (d) daba. (e) reservan. (f) otra. (g) existirán. (h) elegir. (i) aconsejaron. (j) siendo.',
      'The mark scheme accepts: (a) buscas, (b) necesarios, (c) buen, (d) daba, (e) reservan, (f) otra, (g) existirán, (h) elegir, (i) aconsejaron, (j) siendo.',
      'Use the time phrase and subject to choose the tense: “Hace 30 años” → imperfect; “cuando yo salí” → preterite; “en el futuro” → future. Check adjective agreement with the noun (b) and the shortened adjective “buen” (c).',
      ['work', 'future', 'grammar', 'verbs', 'tenses', 'adjectives', 'correction'])
    ,

    W('spa-4sp1-jun2024-q3-listening',
      Jun24Listening, 'Q3',
      '4SP1/01 Listening, Question 3. Read-aloud listening task: the real exam plays an audio recording. OnTask has no audio file. Read the official transcript aloud, tick the spoken-aloud check, then hide the transcript and answer the question without looking back.\n\nEscucha lo que dice Isabel. Completa la tabla en español o usando números cuando sea necesario.\n\nEjemplo: Actividad: comprar un regalo\n(a) ¿Para quién? ______\n(b) ¿Por qué? ______\n(c) ¿Día? ______\n(d) Comprar – ¿Dónde? ______\n(e) Regalo – ¿Qué? ______\n(f) Precio – ¿Cuánto? ______',
      6,
      'Official mark scheme 4SP1/01 June 2024 Q3: 1 mark for each correct answer. The real exam has an audio recording; OnTask has no audio file, so this is a read-aloud task using the official transcript printed in the Pearson mark scheme. No audio file or fake recording is used.',
      [
        kp('(a) mi hermana', ['(a) mi hermana', 'a mi hermana', 'mi hermana', 'hermana']),
        kp('(b) cumpleaños', ['(b) cumpleaños', 'b cumpleanos', 'cumpleaños', 'cumpleanos', 'es su cumpleaños', 'su cumpleanos']),
        kp('(c) viernes', ['(c) viernes', 'c viernes', 'viernes', 'el viernes', 'viernes por la mañana']),
        kp('(d) centro comercial', ['(d) centro comercial', 'd centro comercial', 'centro comercial', 'un centro comercial']),
        kp('(e) móvil', ['(e) móvil', 'e movil', 'móvil', 'movil', 'un móvil', 'un movil']),
        kp('(f) 150 euros', ['(f) 150 euros', 'f 150 euros', '150 euros', '150', 'ciento cincuenta euros'])
      ],
      '(a) mi hermana. (b) cumpleaños. (c) viernes. (d) centro comercial. (e) móvil. (f) 150 euros.',
      'Official mark scheme answers: (a) mi hermana; (b) cumpleaños; (c) viernes; (d) centro comercial; (e) móvil; (f) 150 euros. The transcript gives each detail: a present for her sister, next week is her birthday, Friday morning, a new shopping centre near work, a mobile phone, and 150 euros.',
      'Listen for the question words: ¿Para quién? = for whom, ¿Por qué? = why, ¿Día? = day, ¿Dónde? = where, ¿Qué? = what, ¿Cuánto? = how much. Then find the exact detail in the transcript.',
      ['listening', 'shopping', 'presents', 'birthday', 'numbers', 'prices', '4SP1/01'],
      ['spanish-course-b01-listening-practice-1', 'spanish-course-b02-listening-practice-2'],
      {
        listening: {
          kind: 'read-aloud',
          note: 'The real exam has an audio recording. OnTask has no audio file and does not use a fake recording. This task uses the official transcript from the Pearson mark scheme as a read-aloud activity.',
          instruction: 'Read the official transcript aloud twice. Then tick every spoken-aloud key phrase, press the button to hide the transcript, and answer the question without looking back.',
          transcript: 'F2: Soy Isabel. Tengo que comprar un regalo para mi hermana porque la próxima semana es su cumpleaños. Voy a ir de compras el viernes por la mañana. Cerca de mi trabajo hay un nuevo centro comercial que es muy grande. No sabía qué comprar, pero he decidido que lo mejor es comprarle un móvil. Estoy segura de que le va a encantar porque está todo el día chateando con sus amigos. Sé que los móviles son muy caros, pero el que voy a comprar cuesta 150 euros. No quiero gastar nada más.',
          spokenCheck: [
            { es: 'un regalo para mi hermana', en: 'a present for my sister' },
            { es: 'la próxima semana es su cumpleaños', en: 'next week is her birthday' },
            { es: 'el viernes por la mañana', en: 'on Friday morning' },
            { es: 'un nuevo centro comercial', en: 'a new shopping centre' },
            { es: 'comprarle un móvil', en: 'buy her a mobile phone' },
            { es: 'cuesta 150 euros', en: 'it costs 150 euros' }
          ]
        }
      })
  ]
};
