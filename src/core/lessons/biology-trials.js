/* OnTask built-in lesson bank: biology 6-mark trial practice (Round 10). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { choice, written, lesson } = K;
  return [
    lesson({
      id: 'biology-gas-exchange-six-mark-gcse', title: 'Gas exchange: six-mark answer practice', subject: 'Biology', category: 'biology', level: 'GCSE',
      topicKey: 'gas exchange', keywords: ['gas exchange', 'alveoli', 'six mark', '6 mark', 'ventilation', 'diffusion', 'gcse biology'], summary: 'Practise a full six-mark biology answer on alveoli and gas exchange, with every mark-scheme point checked.',
      steps: [
        ['Alveoli and gas exchange', 'Gas exchange happens in the alveoli of the lungs. Alveoli are tiny air sacs surrounded by a dense network of capillaries. Their walls are one cell thick, so oxygen and carbon dioxide only diffuse a short distance. Ventilation brings fresh air in and removes stale air, keeping a steep concentration gradient. Oxygen diffuses from the alveolus into the blood; carbon dioxide diffuses from the blood into the alveolus.', 'An alveolus has a one-cell-thick wall, close to a capillary. Oxygen diffuses across the wall into the blood down its concentration gradient.', choice('Why does ventilation help gas exchange in the alveoli?', ['It makes the alveoli smaller', 'It keeps a steep concentration gradient', 'It stops diffusion', 'It produces oxygen'], 1, 'Ventilation brings fresh air rich in oxygen and removes air rich in carbon dioxide, so the concentration gradients for both gases stay steep.', 'Diffusion needs a concentration difference. Breathing in brings fresh oxygen and breathing out removes carbon dioxide, so the difference stays large.', 'What does breathing in and out keep steep across the alveolus wall?')],
        ['The capillary network', 'Each alveolus is surrounded by many capillaries, giving a large surface area for exchange. Blood flow carries oxygen away and brings carbon dioxide to the lungs, which also helps maintain steep concentration gradients. Red blood cells pick up oxygen in the capillaries.', 'The dense capillary network carries oxygenated blood away from the alveoli quickly, keeping the oxygen concentration in the blood low.', choice('What is the main job of the capillary network around the alveoli?', ['To warm the air', 'To carry gases away and keep a concentration gradient', 'To make oxygen', 'To store air'], 1, 'Blood flow carries oxygen away and brings carbon dioxide to the alveoli, keeping the concentration gradients for diffusion steep.', 'Capillaries carry blood past the alveoli. Taking oxygen away keeps blood oxygen lower than air in the alveolus, so oxygen keeps diffusing in.', 'Think about keeping the concentration difference across the alveolus wall.')]
      ],
      recap: ['Alveoli have a large surface area through many tiny air sacs.', 'Walls are one cell thick and close to capillaries for a short diffusion distance.', 'Ventilation and blood flow keep steep concentration gradients.'],
      final: written('Describe how the structure of the alveoli and the lungs allows efficient gas exchange between air and blood. (6 marks)', [
        ['many alveoli give a large surface area', ['large surface area', 'many alveoli', 'millions of alveoli']],
        ['alveoli walls are one cell thick so diffusion distance is short', ['one cell thick', 'thin wall', 'short diffusion distance', 'short distance']],
        ['alveoli are surrounded by a dense capillary network', ['capillary', 'capillaries', 'blood supply']],
        ['ventilation brings fresh air and removes stale air', ['ventilation', 'breathing', 'fresh air', 'breathing in and out']],
        ['steep concentration gradient of oxygen and carbon dioxide', ['concentration gradient', 'steep gradient', 'high to low concentration']],
        ['oxygen diffuses into blood and carbon dioxide diffuses out', ['oxygen diffuses', 'carbon dioxide diffuses', 'oxygen into the blood', 'carbon dioxide into the alveoli']]
      ], 6, 'The lungs contain millions of alveoli, giving a large surface area. Each alveolus has a wall one cell thick, so the diffusion distance is short. A dense network of capillaries carries blood close to the alveoli. Ventilation brings fresh air rich in oxygen and removes air rich in carbon dioxide. This, and blood flow, keeps a steep concentration gradient of both gases. Oxygen diffuses from the alveolus into the blood, and carbon dioxide diffuses from the blood into the alveolus.', 'Alveoli are tiny air sacs. Many of them give a large surface area. Their walls are one cell thick and next to a capillary, so gases diffuse a short distance. Breathing keeps the concentration gradients steep. Oxygen goes into the blood and carbon dioxide goes into the air.', 'Use these headings: surface area, wall thickness, capillaries, ventilation, concentration gradient, and what diffuses where.')
    })
  ];
});
