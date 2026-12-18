'use strict';
/* The 15 handwriting samples used by the OCR unit tests and fixtures. */
const bioQ = {
  type: 'written',
  prompt: 'Describe how the structure of the alveoli and the lungs allows efficient gas exchange between air and blood. (6 marks)',
  why: 'Alveoli are tiny air sacs. Many of them give a large surface area. Their walls are one cell thick and next to a capillary, so gases diffuse a short distance. Breathing keeps the concentration gradients steep. Oxygen goes into the blood and carbon dioxide goes into the air.',
  reteach: 'Use these headings: surface area, wall thickness, capillaries, ventilation, concentration gradient, and what diffuses where.',
  minPoints: 6,
  keyPoints: [
    { label: 'many alveoli give a large surface area', any: ['large surface area', 'many alveoli', 'millions of alveoli'] },
    { label: 'alveoli walls are one cell thick so diffusion distance is short', any: ['one cell thick', 'thin wall', 'short diffusion distance', 'short distance'] },
    { label: 'alveoli are surrounded by a dense capillary network', any: ['capillary', 'capillaries', 'blood supply'] },
    { label: 'ventilation brings fresh air and removes stale air', any: ['ventilation', 'breathing', 'fresh air', 'breathing in and out'] },
    { label: 'steep concentration gradient of oxygen and carbon dioxide', any: ['concentration gradient', 'steep gradient', 'high to low concentration'] },
    { label: 'oxygen diffuses into blood and carbon dioxide diffuses out', any: ['oxygen diffuses', 'carbon dioxide diffuses', 'oxygen into the blood', 'carbon dioxide into the alveoli'] }
  ],
  model: 'The lungs contain millions of alveoli, giving a large surface area. Each alveolus has a wall one cell thick, so the diffusion distance is short. A dense network of capillaries carries blood close to the alveoli. Ventilation brings fresh air rich in oxygen and removes air rich in carbon dioxide. This, and blood flow, keeps a steep concentration gradient of both gases. Oxygen diffuses from the alveolus into the blood, and carbon dioxide diffuses from the blood into the alveolus.'
};
const mathsQ = {
  type: 'written',
  prompt: 'A force of 20 N acts on a 5 kg mass. Work out the acceleration. Show your working and include the unit. (3 marks)',
  why: 'Acceleration = force / mass = 20 / 5 = 4 m/s^2.',
  reteach: 'Write a = F / m, substitute 20 / 5, then give 4 with the unit m/s^2.',
  minPoints: 3,
  keyPoints: [
    { label: 'uses force divided by mass (a = F / m or 20 / 5)', any: ['20 / 5', '20/5', 'a = f / m', 'a = f/m', 'f / m', 'force divided by mass'] },
    { label: 'gets the correct value 4', any: ['= 4', '=4', 'is 4', ' 4 '] },
    { label: 'gives the unit m/s^2 (metres per second squared)', any: ['m/s^2', 'm/s2', 'm/s²', 'metres per second squared', 'meters per second squared'] }
  ],
  model: 'a = F / m = 20 / 5 = 4 m/s^2'
};
const chemQ = {
  type: 'written',
  prompt: 'Describe the test and result for chlorine gas. (2 marks)',
  why: 'Chlorine is a pale green gas that bleaches damp litmus paper white.',
  reteach: 'Learn the test and the colour: damp litmus bleaches; the gas is pale green.',
  minPoints: 2,
  keyPoints: [
    { label: 'damp litmus paper is bleached white', any: ['bleach', 'white', 'litmus'] },
    { label: 'chlorine is a pale green gas', any: ['green', 'pale green'] }
  ],
  model: 'Chlorine bleaches damp litmus paper white. It is a pale green gas.'
};
const CASES = [
  { id: 'bio-neat-full', subject: 'Biology', style: 'neat', target: 6, total: 6, question: bioQ, text: 'Alveoli have a large surface area. The alveolus wall is one cell thick so the diffusion distance is short. A dense capillary network surrounds each alveolus. Ventilation brings fresh air and removes stale air. This keeps a steep concentration gradient. Oxygen diffuses into the blood and carbon dioxide diffuses out.' },
  { id: 'bio-joined-partial', subject: 'Biology', style: 'joined', target: 5, total: 6, question: bioQ, text: 'Alveoli have a large surface area and one cell thick walls so oxygen diffuses into the blood. Ventilation keeps a steep concentration gradient.' },
  { id: 'bio-tilted-full', subject: 'Biology', style: 'tilted', target: 6, total: 6, question: bioQ, text: 'Many alveoli give a large surface area. Thin walls give a short diffusion distance. A dense capillary network surrounds each alveolus. Breathing brings fresh air. This keeps a steep concentration gradient. Oxygen diffuses into the blood and carbon dioxide diffuses out.' },
  { id: 'bio-small-wrong', subject: 'Biology', style: 'small', target: 0, total: 6, question: bioQ, text: 'The lungs are in the thorax and the heart pumps blood around the body.' },
  { id: 'bio-crossings-full', subject: 'Biology', style: 'crossings', target: 6, total: 6, question: bioQ, text: 'Alveoli have a large surface area. ~~The lungs are in the thorax.~~ The alveolus wall is one cell thick so diffusion distance is short. A dense capillary network surrounds each alveolus. Ventilation brings fresh air and removes stale air. This keeps a steep concentration gradient. Oxygen diffuses into the blood and carbon dioxide diffuses out.' },
  { id: 'maths-neat-right', subject: 'Mathematics', style: 'neat', target: 3, total: 3, question: mathsQ, text: 'a = F / m = 20 / 5 = 4 m/s^2' },
  { id: 'maths-joined-right', subject: 'Mathematics', style: 'joined', target: 3, total: 3, question: mathsQ, text: 'a = F / m = 20 / 5 = 4 m/s^2' },
  { id: 'maths-tilted-wrong-value', subject: 'Mathematics', style: 'tilted', target: 2, total: 3, question: mathsQ, text: 'a = F / m = 20 / 5 = 5 m/s^2' },
  { id: 'maths-small-no-unit', subject: 'Mathematics', style: 'small', target: 2, total: 3, question: mathsQ, text: 'a = F / m = 20 / 5 = 4' },
  { id: 'maths-crossings-right', subject: 'Mathematics', style: 'crossings', target: 3, total: 3, question: mathsQ, text: 'a = F / m = 20 / 5 = ~~5~~ 4 m/s^2' },
  { id: 'chem-neat-right', subject: 'Chemistry', style: 'neat', target: 2, total: 2, question: chemQ, text: 'Chlorine bleaches damp litmus paper white. It is a pale green gas.' },
  { id: 'chem-joined-right', subject: 'Chemistry', style: 'joined', target: 2, total: 2, question: chemQ, text: 'Chlorine is a pale green gas and bleaches damp litmus paper white.' },
  { id: 'chem-tilted-partial', subject: 'Chemistry', style: 'tilted', target: 1, total: 2, question: chemQ, text: 'Chlorine bleaches damp litmus paper.' },
  { id: 'chem-small-right', subject: 'Chemistry', style: 'small', target: 2, total: 2, question: chemQ, text: 'It is a pale green gas and bleaches damp litmus paper white.' },
  { id: 'chem-crossings-right', subject: 'Chemistry', style: 'crossings', target: 2, total: 2, question: chemQ, text: '~~It pops with a lighted splint.~~ Chlorine bleaches damp litmus paper white and is a pale green gas.' }
];
module.exports = { CASES, bioQ, mathsQ, chemQ };
