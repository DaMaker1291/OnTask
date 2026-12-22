/*
 * OnTask olympiad tracks: IMO (mathematical olympiad), IChO (chemistry
 * olympiad) and BIO/IOI (informatics olympiad). Defines the ordered syllabus:
 * tracks, units, prerequisites and topic lesson ids. No network, no API key.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskOlympiad = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const TRACKS = [
    {
      id: 'imo', code: 'IMO', short: 'IMO Maths', name: 'Mathematical Olympiad', subject: 'Mathematics',
      tagline: 'Proof, number theory, algebra, combinatorics and geometry for IMO-style problems.',
      exam: 'IMO 2028 track · BMO1 / BMO2 style',
      prerequisites: 'Confident GCSE algebra and geometry. No olympiad experience needed: start with Number theory or Combinatorics.',
      units: [
        { id: 'imo-number-theory', title: 'Number theory', prereq: [], topics: ['imo-nt-divisibility', 'imo-nt-gcd-lcm', 'imo-nt-modular', 'imo-nt-congruences', 'imo-nt-fermat-euler', 'imo-nt-valuation'], hard: 'imo-hard-number-theory' },
        { id: 'imo-algebra', title: 'Algebra and inequalities', prereq: ['imo-number-theory'], topics: ['imo-alg-quadratics', 'imo-alg-polynomials', 'imo-alg-functions', 'imo-alg-amgm', 'imo-alg-cauchy', 'imo-alg-substitution'], hard: 'imo-hard-algebra' },
        { id: 'imo-combinatorics', title: 'Combinatorics', prereq: [], topics: ['imo-comb-pigeonhole', 'imo-comb-counting', 'imo-comb-bijection', 'imo-comb-invariants', 'imo-comb-colouring', 'imo-comb-extremal'], hard: 'imo-hard-combinatorics' },
        { id: 'imo-geometry', title: 'Geometry', prereq: [], topics: ['imo-geo-angles', 'imo-geo-triangles', 'imo-geo-circles', 'imo-geo-trig', 'imo-geo-coords', 'imo-geo-complex'], hard: 'imo-hard-geometry' },
        { id: 'imo-proof', title: 'Proof technique and problem solving', prereq: ['imo-algebra', 'imo-combinatorics'], topics: ['imo-proof-direct', 'imo-proof-induction', 'imo-proof-extremal', 'imo-proof-infinite', 'imo-proof-construct', 'imo-proof-mixed'], hard: 'imo-hard-proof' },
        { id: 'imo-shortlist', title: 'Real IMO Shortlist problem bank (P1–P6)', prereq: ['imo-proof'], topics: ['imo-sl-p1', 'imo-sl-p2', 'imo-sl-p3', 'imo-sl-p4', 'imo-sl-p5', 'imo-sl-p6'] },
        { id: 'imo-shortlist-extra', title: 'Extra real IMO Shortlist bank (2020–2022)', prereq: ['imo-shortlist'], topics: ['imo-sl-extra-algebra', 'imo-sl-extra-combinatorics', 'imo-sl-extra-geometry', 'imo-sl-extra-number-theory'] },
        { id: 'imo-handouts', title: 'Real handout lessons (Evan Chen, Yufei Zhao)', prereq: ['imo-proof'], topics: ['imo-ho-proofwriting', 'imo-ho-orders', 'imo-ho-crt', 'imo-ho-ineq', 'imo-ho-doublecount', 'imo-ho-tiling'] },
        { id: 'imo-advanced', title: 'Advanced toolkit', prereq: ['imo-number-theory', 'imo-algebra', 'imo-combinatorics'], topics: ['imo-adv-genfunc', 'imo-adv-recurrence', 'imo-adv-graphs', 'imo-adv-games', 'imo-adv-geo-advanced', 'imo-adv-mock'], hard: 'imo-hard-advanced' }
      ]
    },
    {
      id: 'icho', code: 'IChO', short: 'IChO Chemistry', name: 'Chemistry Olympiad', subject: 'Chemistry',
      tagline: 'Physical, inorganic, organic and analytical chemistry with olympiad calculations and mechanisms.',
      exam: 'UK Chemistry Olympiad / IChO style',
      prerequisites: 'GCSE chemistry and confident algebra. Start with Stoichiometry, then work through Physical, Equilibrium, Kinetics, Inorganic and Organic.',
      units: [
        { id: 'icho-stoich', title: 'Stoichiometry and analytical calculations', prereq: [], topics: ['icho-stoich-moles', 'icho-stoich-formula', 'icho-stoich-gas', 'icho-stoich-solutions', 'icho-stoich-titration', 'icho-stoich-redox'], hard: 'icho-hard-stoich' },
        { id: 'icho-thermo', title: 'Thermochemistry and thermodynamics', prereq: ['icho-stoich'], topics: ['icho-thermo-calorimetry', 'icho-thermo-hess', 'icho-thermo-bond', 'icho-thermo-entropy', 'icho-thermo-gibbs', 'icho-thermo-temp'], hard: 'icho-hard-thermo' },
        { id: 'icho-equilibria', title: 'Equilibrium and acid-base chemistry', prereq: ['icho-thermo'], topics: ['icho-eq-kc', 'icho-eq-ice', 'icho-eq-lechatelier', 'icho-eq-acids', 'icho-eq-buffers', 'icho-eq-solubility'], hard: 'icho-hard-equilibria' },
        { id: 'icho-kinetics', title: 'Kinetics and electrochemistry', prereq: ['icho-thermo'], topics: ['icho-kin-arrhenius', 'icho-kin-first-order', 'icho-kin-mechanisms', 'icho-kin-faraday', 'icho-kin-electrodes', 'icho-kin-nernst'], hard: 'icho-hard-kinetics' },
        { id: 'icho-inorganic', title: 'Inorganic and coordination chemistry', prereq: ['icho-equilibria'], topics: ['icho-inorg-periodic', 'icho-inorg-bonding', 'icho-inorg-redox', 'icho-inorg-transition', 'icho-inorg-coordination', 'icho-inorg-qual'], hard: 'icho-hard-inorganic' },
        { id: 'icho-organic', title: 'Organic chemistry and synthesis', prereq: ['icho-stoich', 'icho-equilibria'], topics: ['icho-org-alkenes', 'icho-org-haloalkanes', 'icho-org-carbonyls', 'icho-org-acids', 'icho-org-aromatics', 'icho-org-synthesis'], hard: 'icho-hard-organic' },
        { id: 'ukcho-round1', title: 'UKChO Round 1 (real 2024 paper items)', prereq: ['icho-stoich'], topics: ['ukcho-r1-bronze', 'ukcho-r1-iodate', 'ukcho-r1-thermo', 'ukcho-r1-mri'] },
        { id: 'icho-prep-stoich', title: 'IChO preparation: Stoichiometry and analytical calculations', prereq: ['ukcho-round1'], topics: ['icho-prep-stoich-1', 'icho-prep-stoich-2', 'icho-prep-stoich-3', 'icho-prep-stoich-4'] },
        { id: 'icho-prep-eq', title: 'IChO preparation: Chemical equilibrium and acid-base chemistry', prereq: ['icho-prep-stoich'], topics: ['icho-prep-eq-1', 'icho-prep-eq-2', 'icho-prep-eq-3', 'icho-prep-eq-4'] },
        { id: 'icho-prep-kin', title: 'IChO preparation: Chemical kinetics and reaction mechanisms', prereq: ['icho-prep-eq'], topics: ['icho-prep-kin-1', 'icho-prep-kin-2', 'icho-prep-kin-3', 'icho-prep-kin-4'] },
        { id: 'icho-prep-thermo', title: 'IChO preparation: Thermodynamics and thermochemistry', prereq: ['icho-prep-stoich'], topics: ['icho-prep-thermo-1', 'icho-prep-thermo-2', 'icho-prep-thermo-3', 'icho-prep-thermo-4'] },
        { id: 'icho-prep-electro', title: 'IChO preparation: Electrochemistry and redox systems', prereq: ['icho-prep-thermo'], topics: ['icho-prep-electro-1', 'icho-prep-electro-2', 'icho-prep-electro-3', 'icho-prep-electro-4'] },
        { id: 'icho-prep-org', title: 'Organic mechanisms and stereochemistry', prereq: ['icho-prep-stoich'], topics: ['icho-prep-org-1', 'icho-prep-org-2', 'icho-prep-org-3', 'icho-prep-org-4'] },
        { id: 'icho-prep-spec', title: 'Spectroscopy', prereq: ['icho-prep-org'], topics: ['icho-prep-spec-1', 'icho-prep-spec-2', 'icho-prep-spec-3', 'icho-prep-spec-4'] },
        { id: 'icho-prep-struct', title: 'Structure and bonding', prereq: ['icho-prep-eq'], topics: ['icho-prep-struct-1', 'icho-prep-struct-2', 'icho-prep-struct-3', 'icho-prep-struct-4'] },
        { id: 'icho-prep-anal', title: 'Analytical chemistry', prereq: ['icho-prep-eq'], topics: ['icho-prep-anal-1', 'icho-prep-anal-2', 'icho-prep-anal-3', 'icho-prep-anal-4'] },
        { id: 'icho-prep-prac', title: 'Practical reasoning', prereq: ['icho-prep-anal'], topics: ['icho-prep-prac-1', 'icho-prep-prac-2', 'icho-prep-prac-3', 'icho-prep-prac-4'] }
      ]
    },
    {
      id: 'bio', code: 'BIO', short: 'BIO Informatics', name: 'British Informatics Olympiad', subject: 'Computer Science',
      tagline: 'Python and C++, algorithms, data structures and BIO/IOI-style coding problems.',
      exam: 'British Informatics Olympiad / IOI style',
      prerequisites: 'Basic Python or C++ helps. Start with Programming foundations, then Algorithms, Data structures, Greedy/DP, Graphs and BIO problem solving.',
      units: [
        { id: 'bio-programming', title: 'Programming foundations', prereq: [], topics: ['bio-prog-python-io', 'bio-prog-python-control', 'bio-prog-python-functions', 'bio-prog-cpp-io', 'bio-prog-cpp-control', 'bio-prog-integers'], hard: 'bio-hard-programming' },
        { id: 'bio-algorithms', title: 'Algorithms and complexity', prereq: ['bio-programming'], topics: ['bio-alg-complexity', 'bio-alg-binary', 'bio-alg-sorting', 'bio-alg-prefix', 'bio-alg-bit', 'bio-alg-number-theory'], hard: 'bio-hard-algorithms' },
        { id: 'bio-structures', title: 'Data structures', prereq: ['bio-programming'], topics: ['bio-ds-stacks-queues', 'bio-ds-hashing', 'bio-ds-heaps', 'bio-ds-trees', 'bio-ds-dsu', 'bio-ds-segtree'], hard: 'bio-hard-structures' },
        { id: 'bio-greedy-dp', title: 'Greedy and dynamic programming', prereq: ['bio-algorithms', 'bio-structures'], topics: ['bio-greedy-intervals', 'bio-greedy-coins', 'bio-dp-intro', 'bio-dp-knapsack', 'bio-dp-grid', 'bio-dp-lis'], hard: 'bio-hard-greedy-dp' },
        { id: 'bio-graphs', title: 'Graph search and graph algorithms', prereq: ['bio-structures'], topics: ['bio-graph-dfs-bfs', 'bio-graph-grid', 'bio-graph-toposort', 'bio-graph-shortest', 'bio-graph-mst', 'bio-graph-trees-lca'], hard: 'bio-hard-graphs' },
        { id: 'bio-problems', title: 'BIO-style problem solving', prereq: ['bio-greedy-dp', 'bio-graphs'], topics: ['bio-prob-parsing', 'bio-prob-strings', 'bio-prob-simulation', 'bio-prob-constructive', 'bio-prob-ioi', 'bio-prob-mock'], hard: 'bio-hard-problems' }
      ]
    },
    {
      id: 'bbo', code: 'BBO', short: 'BBO Biology', name: 'British Biology Olympiad', subject: 'Biology',
      tagline: 'Real BBO sample questions, cell biology, plant and animal physiology, genetics and exam technique for the January BBO.',
      exam: 'BBO 2027 · 15–25 January 2027 (two 45-minute papers)',
      prerequisites: 'GCSE and A-level biology foundations. Start with Cell biology and biochemistry, then Plant, animal and applied biology.',
      units: [
        { id: 'bbo-cells-biochem', title: 'Cell biology and biochemistry', prereq: [], topics: ['bbo-cell-membrane', 'bbo-cell-organelles', 'bbo-cell-transport', 'bbo-cell-genetics'] },
        { id: 'bbo-plant-animal', title: 'Plant, animal and applied biology', prereq: ['bbo-cells-biochem'], topics: ['bbo-biochem-plant', 'bbo-plant-hormones', 'bbo-plant-photosynthesis', 'bbo-plant-anatomy'] },
        { id: 'bbo-depth', title: 'BBO depth: real sample questions with reasoning', prereq: ['bbo-cells-biochem'], topics: ['bbo-depth-01', 'bbo-depth-02', 'bbo-depth-03', 'bbo-depth-04', 'bbo-depth-05', 'bbo-depth-06', 'bbo-depth-07', 'bbo-depth-08', 'bbo-depth-09', 'bbo-depth-10', 'bbo-depth-11', 'bbo-depth-12', 'bbo-depth-13', 'bbo-depth-14', 'bbo-depth-15', 'bbo-depth-16'] }
      ]
    }
  ];

  const BY_ID = {};
  TRACKS.forEach(function (t) { BY_ID[t.id] = t; });
  const TOPIC_INDEX = {};
  TRACKS.forEach(function (t) {
    t.units.forEach(function (u, ui) {
      u.order = ui + 1;
      u.track = t.id;
      u.topics.forEach(function (id, ti) {
        TOPIC_INDEX[id] = { track: t.id, unit: u.id, unitTitle: u.title, unitOrder: ui + 1, order: ti + 1, index: Object.keys(TOPIC_INDEX).length };
      });
    });
  });

  function track(id) { return BY_ID[id] || null; }
  function trackLabel(id) { const t = BY_ID[id]; return t ? t.code : ''; }
  function trackName(id) { const t = BY_ID[id]; return t ? t.name : ''; }
  function unit(trackId, unitId) {
    const t = BY_ID[trackId]; if (!t) return null;
    return t.units.find(function (u) { return u.id === unitId; }) || null;
  }
  function topicIds(trackId) {
    const t = BY_ID[trackId]; if (!t) return [];
    return t.units.reduce(function (acc, u) { return acc.concat(u.topics); }, []);
  }
  function allTopicIds() { return Object.keys(TOPIC_INDEX); }
  function topicInfo(lessonId) { return TOPIC_INDEX[lessonId] || null; }
  function unitTitles(trackId, unitIds) {
    const t = BY_ID[trackId]; if (!t) return [];
    return (unitIds || []).map(function (id) { const u = t.units.find(function (x) { return x.id === id; }); return u ? u.title : id; });
  }
  function hardIds(trackId) { const t = BY_ID[trackId]; if (!t) return []; return t.units.map(function (u) { return u.hard; }).filter(Boolean); }
  function allLessonIds(trackId) { return topicIds(trackId).concat(hardIds(trackId)); }
  function lessonCount(trackId) { return allLessonIds(trackId).length; }
  TRACKS.forEach(function (t) { t.hardSets = hardIds(t.id); t.lessonCount = allLessonIds(t.id).length; });

  return { TRACKS: TRACKS, BY_ID: BY_ID, TOPIC_INDEX: TOPIC_INDEX, track: track, trackLabel: trackLabel, trackName: trackName, unit: unit, topicIds: topicIds, allTopicIds: allTopicIds, topicInfo: topicInfo, unitTitles: unitTitles, hardIds: hardIds, allLessonIds: allLessonIds, lessonCount: lessonCount };
});
