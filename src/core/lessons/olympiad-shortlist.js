/* OnTask olympiad lesson bank: real IMO Shortlist proof bank (P1–P6 bands). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'), require('../olympiad-proof-data'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit, root.OnTaskOlympiadProofData);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K, Data) {
  'use strict';
  const { written, lesson } = K;
  const BANDS = [
    { band: 'P1', id: 'imo-sl-p1', title: 'Shortlist P1 band: foundations', summary: 'Four real IMO Shortlist problems at the P1 end of the range: number theory bases and starting arguments.' },
    { band: 'P2', id: 'imo-sl-p2', title: 'Shortlist P2 band: first steps in proof', summary: 'Four real IMO Shortlist problems at the P2 band: factorisation, exchanges, averages and double counting.' },
    { band: 'P3', id: 'imo-sl-p3', title: 'Shortlist P3 band: invariants and structure', summary: 'Four real IMO Shortlist problems at the P3 band: invariants, colourings, greedy structure and rounding.' },
    { band: 'P4', id: 'imo-sl-p4', title: 'Shortlist P4 band: mid-range proofs', summary: 'Four real IMO Shortlist problems at the P4 band: chords, polynomial growth, areas in geometry and AM-GM over a period.' },
    { band: 'P5', id: 'imo-sl-p5', title: 'Shortlist P5 band: hard proofs', summary: 'Four real IMO Shortlist problems at the P5 band: recursive constructions, valuations, geometry centres and divisibility.' },
    { band: 'P6', id: 'imo-sl-p6', title: 'Shortlist P6 band: hardest proofs', summary: 'Four real IMO Shortlist problems at the P6 band: functional equations, misère games and prime supports.' }
  ];
  const byBand = {};
  Data.PROBLEMS.forEach(function (p) { (byBand[p.band] = byBand[p.band] || []).push(p); });

  function proofQuestion(p) {
    const prompt = 'Source: ' + p.sourceLabel + ' — official statement and official solution: ' + p.url +
      (p.aopsUrl ? ' — AoPS community thread: ' + p.aopsUrl : '') + '\n\n' +
      p.statement + '\n\nProof cycle: try this for 40–60% of your time before asking for any help. Write the full proof on the whiteboard. The rubric rows below are OnTask’s own, not the official mark scheme.';
    var q = written(prompt, p.rubric, 3, p.model, p.model, p.reteach, p.reteach || p.hints[0] || 'Start by listing the definitions and one small case.');
    q.requiresReasoning = true;
    q.logicMinWords = 12;
    return q;
  }

  function proofStep(p) {
    return {
      title: p.sourceLabel + ' · ' + p.band + ' band · ' + p.area,
      teach: 'Proof cycle. Spend 40–60% of this problem’s time trying it before opening a hint: write down definitions, test one small case, and look for a structural relation. When ready, write the complete proof on the whiteboard. OnTask marks it against the written rubric below; missed rubric rows are saved and shown again later. Source: ' + p.sourceLabel + ' (' + p.url + ')' + (p.aopsUrl ? ' · AoPS community thread: ' + p.aopsUrl : '') + '. The linked official PDF includes the official solution; the OnTask worked outline is our own, not the official solution.',
      example: 'Source record: ' + p.sourceLabel + ' · proposer: ' + p.proposer + ' · official PDF: ' + p.url + (p.aopsUrl ? ' · AoPS community thread: ' + p.aopsUrl : '') + ' · ' + p.officialNote,
      question: proofQuestion(p)
    };
  }

  return BANDS.map(function (b, idx) {
    const list = byBand[b.band] || [];
    const qs = list.map(proofQuestion);
    const steps = list.slice(0, 3).map(function (p) { return proofStep(p); });
    const last = list[3] || list[list.length - 1];
    return lesson({
      id: b.id, title: 'IMO Shortlist ' + b.band + ' bank: 4 real problems (2023–2024)', subject: 'Mathematics', category: 'maths', level: 'A',
      track: 'imo', unit: 'imo-shortlist', unitTitle: 'Real IMO Shortlist problem bank (P1–P6)', topicKey: 'imo shortlist ' + b.band.toLowerCase() + ' real problems proof cycle',
      keywords: ['imo', 'shortlist', b.band.toLowerCase(), 'proof', 'real problem', 'whiteboard', 'rubric', '2023', '2024'],
      estimatedMin: 100, minQuestions: 4, proofTrack: true, proofBand: b.band,
      summary: b.summary + ' Real sourced statements (IMO 2023/2024 Shortlist), full-proof whiteboard cycle and OnTask rubric.',
      sourceNote: '4 real IMO Shortlist problems from the official 2023/2024 Shortlist PDFs (imo-official.org). Statements are official; OnTask worked outlines and rubrics are ours, not official mark schemes.',
      sourceUrl: 'https://www.imo-official.org/problems/IMO2024SL.pdf',
      practicePrefix: '',
      glossary: [
        { term: 'IMO Shortlist', definition: 'The shortlist of problems proposed for the International Mathematical Olympiad; official PDFs are published by the IMO after the next Olympiad.' },
        { term: 'P-band', definition: 'OnTask’s grouping of shortlist problems into six difficulty bands P1 (accessible) to P6 (hardest). It is an OnTask grouping, not an official label.' },
        { term: 'Rubric row', definition: 'One proof milestone OnTask checks in your written answer. Missed rows are saved for spaced review.' },
        { term: 'Whiteboard proof', definition: 'A full written solution submitted on the lesson whiteboard and marked point by point against the rubric.' }
      ],
      steps: steps,
      recap: ['Real source: every problem is labelled with its IMO Shortlist year, code, proposer and official PDF link.', 'Proof cycle: try 40–60% before help; full whiteboard proof; rubric rows mark the proof; missed rows return later.'],
      final: proofQuestion(last)
    });
  });
});
