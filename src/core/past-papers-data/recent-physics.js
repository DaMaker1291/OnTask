/*
 * Real recent past-paper questions for Round 24:
 * Pearson Edexcel International GCSE Physics (4PH1), June 2023, June 2024,
 * November 2024 and June 2025 papers.
 *
 * Every prompt is taken from the official question paper PDF in `url`; every
 * mark-scheme point and model answer comes from the official mark scheme PDF
 * in `markSchemeUrl`. PDFs were downloaded and text-extracted for checking.
 */
'use strict';

const BASE = 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Physics/2017/Exam-materials/';
function paper(code, session, year, qp, ms) {
  return {
    board: 'Edexcel', code: '4PH1', paperCode: code, session: session, year: year,
    paperTitle: 'Pearson Edexcel International GCSE Physics, Paper ' + code.split('/')[1] + ' (' + code + ')',
    url: BASE + qp, markSchemeUrl: BASE + ms
  };
}

const Jun23_1P = paper('4PH1/1P', 'Jun 2023', 2023, '4ph1-1p-que-20230526.pdf', '4ph1-1p-rms-20230824.pdf');
const Jun24_1P = paper('4PH1/1P', 'Jun 2024', 2024, '4ph1-1p-que-20240523.pdf', '4ph1-1p-rms-20240822.pdf');
const Nov24_1P = paper('4PH1/1P', 'Nov 2024', 2024, '4ph1-1p-que-20241115.pdf', '4ph1-1p-rms-20250123.pdf');
const Jun25_1P = paper('4PH1/1P', 'Jun 2025', 2025, '4ph1-1p-que-20250523.pdf', '4ph1-1p-rms-20250821.pdf');
const Jun23_2P = paper('4PH1/2P', 'Jun 2023', 2023, '4ph1-2p-que-20230617.pdf', '4ph1-2p-rms-20230824.pdf');

const FORCES = ['physics-course-forces-units-scalars-vectors', 'physics-course-forces-distance-time-graphs', 'physics-course-forces-speed-calculation', 'physics-course-forces-acceleration', 'physics-course-forces-velocity-time-graphs', 'physics-course-forces-suvat-equation', 'physics-course-forces-types-effects', 'physics-course-forces-resultant-forces', 'physics-course-forces-fma', 'physics-course-forces-weight', 'physics-course-forces-terminal-velocity', 'physics-course-forces-stopping-distance', 'physics-course-forces-hookes-law', 'physics-course-forces-elastic-behaviour', 'physics-course-forces-momentum', 'physics-course-forces-impulse', 'physics-course-forces-conservation-momentum', 'physics-course-forces-safety-features', 'physics-course-forces-newton-third', 'physics-course-forces-moments-calculation', 'physics-course-forces-centre-gravity', 'physics-course-forces-principle-moments', 'physics-course-forces-beam-supports', 'physics-course-forces-free-body-diagrams'];
const ELEC = ['physics-course-elec-current-charge', 'physics-course-elec-mains-ac-dc', 'physics-course-elec-plugs-fuses-earthing', 'physics-course-elec-series-circuits', 'physics-course-elec-parallel-circuits', 'physics-course-elec-measuring-circuits', 'physics-course-elec-resistance-ohms-law', 'physics-course-elec-iv-characteristics', 'physics-course-elec-power-iv', 'physics-course-elec-power-i2r', 'physics-course-elec-energy-charge-voltage', 'physics-course-elec-energy-power-time', 'physics-course-elec-potential-divider', 'physics-course-elec-ldr-thermistor', 'physics-course-elec-static-charge', 'physics-course-elec-electric-fields'];
const WAVES = ['physics-course-waves-types', 'physics-course-waves-wave-equation', 'physics-course-waves-measuring-speed', 'physics-course-waves-reflection', 'physics-course-waves-refraction', 'physics-course-waves-refractive-index', 'physics-course-waves-critical-angle', 'physics-course-waves-em-spectrum', 'physics-course-waves-em-uses-dangers', 'physics-course-waves-sound-ultrasound'];
const ENERGY = ['physics-course-energy-stores-transfers', 'physics-course-energy-conservation', 'physics-course-energy-efficiency', 'physics-course-energy-work-done', 'physics-course-energy-gpe', 'physics-course-energy-ke', 'physics-course-energy-power', 'physics-course-energy-thermal-transfer', 'physics-course-energy-resources'];
const SLG = ['physics-course-slg-density', 'physics-course-slg-pressure', 'physics-course-slg-pressure-difference', 'physics-course-slg-particles-states', 'physics-course-slg-changes-state', 'physics-course-slg-specific-heat-capacity', 'physics-course-slg-specific-heat-calculations', 'physics-course-slg-kelvin-temperature', 'physics-course-slg-gas-pressure-motion', 'physics-course-slg-gas-law-pressure-temperature', 'physics-course-slg-gas-law-pressure-volume'];
const MAG = ['physics-course-mag-magnets-fields', 'physics-course-mag-electromagnets', 'physics-course-mag-motor-effect', 'physics-course-mag-force-bil', 'physics-course-mag-electromagnetic-induction', 'physics-course-mag-generators', 'physics-course-mag-transformers', 'physics-course-mag-transmission'];
const RAD = ['physics-course-rad-atom-structure', 'physics-course-rad-alpha-beta-gamma', 'physics-course-rad-decay-equations', 'physics-course-rad-half-life', 'physics-course-rad-background-safety', 'physics-course-rad-uses', 'physics-course-rad-fission-fusion', 'physics-course-rad-nuclear-power'];
const ASTRO = ['physics-course-astro-scale-universe', 'physics-course-astro-gravity-fields', 'physics-course-astro-orbits', 'physics-course-astro-orbital-speed', 'physics-course-astro-star-formation', 'physics-course-astro-star-lifecycle', 'physics-course-astro-redshift', 'physics-course-astro-hubble-law', 'physics-course-astro-big-bang'];
const MATH = ['physics-course-math-units-prefixes', 'physics-course-math-standard-form', 'physics-course-math-significant-figures', 'physics-course-math-rearranging-equations', 'physics-course-math-substitution-units', 'physics-course-math-graph-gradients', 'physics-course-math-graph-areas', 'physics-course-math-ratios-percentages', 'physics-course-math-estimates-geometry', 'physics-course-math-geometry-area-volume', 'physics-course-math-trigonometry', 'physics-course-math-data-charts'];

function kp(label, any) { return { label: label, any: any }; }
function W(id, base, ref, prompt, marks, examMarks, keyPoints, model, why, reteach, topics, lessonIds, marksNote) {
  return Object.assign({}, base, {
    id: id, subject: 'physics', questionRef: ref, prompt: prompt,
    marks: marks, examMarks: examMarks || marks, whiteboardMarks: marks,
    marksNote: marksNote || '', questionType: 'written',
    keyPoints: keyPoints, minPoints: keyPoints.length,
    model: model, why: why, reteach: reteach, topics: topics, lessonIds: lessonIds
  });
}

const questions = [
  W('phys4ph1-r24-jun25-1p-q1aii', Jun25_1P, 'Q1(a)(ii)',
    'A puck travels at a constant speed of 2.8 m/s across smooth ice.\n\nCalculate the distance moved by the puck in a time of 3.5 s. (3 marks)',
    3, 3,
    [
      kp('uses speed = distance / time, or rearranges to distance = speed × time', ['distance = speed × time', 'distance = speed x time', 'distance = speed * time', 'distance = speed * time', 'd = v t', 'd=vt', 's = v t', 's=vt', 'speed = distance / time', 'distance / time']),
      kp('substitutes 2.8 × 3.5', ['2.8 × 3.5', '2.8 x 3.5', '2.8*3.5', '2.8(3.5)', '2.8 × 3.5 m']),
      kp('evaluates distance = 9.8 m', ['9.8 m', '9.8', '9.8m'])
    ],
    'distance = speed × time = 2.8 × 3.5 = 9.8 m.',
    'The mark scheme gives marks for substitution into distance = speed × time, correct working and the evaluation 9.8 m.',
    'Use the speed equation. Rearrange it so distance is on its own, then substitute speed 2.8 m/s and time 3.5 s.',
    ['speed', 'distance', 'constant speed', 'distance moved', 'motion'],
    FORCES.concat(MATH)),
  W('phys4ph1-r24-jun25-1p-q1bii', Jun25_1P, 'Q1(b)(ii)',
    'A puck is travelling across rough ice. The rough ice exerts a frictional force on the puck.\n\nExplain how the force of friction changes the velocity of the puck. (2 marks)',
    2, 2,
    [
      kp('the speed or velocity of the puck decreases (it slows down / decelerates)', ['velocity decreases', 'speed decreases', 'slows down', 'slows', 'decelerates', 'decelerate', 'reduces speed', 'decrease in velocity', 'speed will decrease', 'velocity will decrease']),
      kp('the resultant force acts in the opposite direction to the velocity / motion', ['opposite direction', 'opposite to velocity', 'opposite to the motion', 'opposite to motion', 'opposes motion', 'acts against motion', 'backwards force', 'opposite direction to travel', 'opposite to the puck', 'in the opposite direction'])
    ],
    'The frictional force acts in the opposite direction to the puck\'s velocity. It gives a resultant force opposite to the motion, so the puck decelerates and its speed decreases.',
    'The mark scheme gives 1 mark for speed/velocity decreasing and 1 mark for a resultant force in the opposite direction to the velocity.',
    'Decide which way the puck moves and which way friction acts. Then state what that resultant force does to the velocity.',
    ['friction', 'resultant force', 'velocity', 'deceleration', 'rough ice', 'forces and motion'],
    FORCES),
  W('phys4ph1-r24-nov24-1p-q2aii', Nov24_1P, 'Q2(a)(ii)',
    'An athlete has a mass of 85 kg and leaves the ground with an upwards velocity of 4.5 m/s.\n\nCalculate the athlete\'s kinetic energy at a speed of 4.5 m/s. (2 marks)',
    2, 2,
    [
      kp('substitutes into kinetic energy = ½ × mass × speed²: ½ × 85 × 4.5²', ['1/2 × 85 × 4.5^2', '1/2 x 85 x 4.5^2', '0.5 × 85 × 4.5^2', '0.5 x 85 x 4.5^2', '½ × 85 × 4.5²', '0.5 × 85 × 20.25', '1/2 × 85 × 20.25', '0.5*85*4.5^2', '0.5 × 85 × 4.5 × 4.5', '85 × 4.5^2 / 2']),
      kp('evaluates kinetic energy = 860 J', ['860 j', '860', '861', '860.6', '860.62', '860.625'])
    ],
    'KE = ½ × m × v² = ½ × 85 × 4.5² = 860.625 J ≈ 860 J.',
    'The mark scheme gives 1 mark for substitution into the kinetic energy equation and 1 mark for the evaluation 860 J (allow 861, 860.6, 860.62 or 860.625 J).',
    'Write the kinetic energy formula, square the speed before multiplying, and keep the unit joules.',
    ['kinetic energy', 'energy stores', 'speed', 'mass', 'athlete', 'calculation'],
    FORCES.concat(MATH)),
  W('phys4ph1-r24-jun23-2p-q4d', Jun23_2P, 'Q4(d)',
    'Two birds X and Y are travelling horizontally at constant velocity just before bird X catches the smaller bird Y. Bird X has mass 0.41 kg and velocity 13 m/s. Bird Y has mass 0.17 kg. The total momentum of the birds just before the catch is 5.48 kg m/s.\n\nAfter bird X catches bird Y they move together. Calculate the velocity of the birds just after bird X has caught bird Y. (3 marks)',
    3, 3,
    [
      kp('finds the total mass after the catch: 0.41 + 0.17 = 0.58 kg', ['0.58 kg', '0.58', 'total mass = 0.58', '0.41 + 0.17']),
      kp('uses total momentum = total mass × velocity, substituting 5.48 / 0.58', ['5.48 / 0.58', '5.48 ÷ 0.58', '5.48/0.58', 'v = p / m', 'velocity = momentum / mass', '5.48 = 0.58 × v', '5.48 = 0.58 v', 'p = m v', 'p = mv']),
      kp('evaluates velocity ≈ 9.4 m/s', ['9.4 m/s', '9.4', '9.45', '9.448', '9.48'])
    ],
    'After the catch the birds move together, so total mass = 0.41 + 0.17 = 0.58 kg. By conservation of momentum, velocity = total momentum / total mass = 5.48 / 0.58 = 9.45 ≈ 9.4 m/s.',
    'The mark scheme gives marks for the total mass 0.58 kg, substitution of the total momentum into momentum = mass × velocity, and evaluation of the velocity (about 9.4 m/s).',
    'After the catch the two birds have one combined mass and one combined momentum. Divide total momentum by total mass.',
    ['momentum', 'conservation of momentum', 'collision', 'velocity', 'mass', 'birds'],
    FORCES.concat(MATH)),
  W('phys4ph1-r24-jun23-1p-q2biii', Jun23_1P, 'Q2(b)(iii)',
    'A student investigates how the current in a filament lamp changes when the voltage across the lamp is varied. At a voltage of 7.2 V, the graph shows a current of 2.4 A.\n\nUse the graph to determine the resistance of the filament lamp when the voltage across the lamp is 7.2 V. (3 marks)',
    3, 3,
    [
      kp('uses voltage = current × resistance, or rearranges to R = V / I', ['r = v/i', 'r=v/i', 'resistance = voltage / current', 'v = ir', 'v = i × r', 'v=ir', 'voltage = current × resistance', 'voltage = current x resistance', 'r = v / i']),
      kp('substitutes 7.2 / 2.4', ['7.2 / 2.4', '7.2 ÷ 2.4', '7.2/2.4', '7.2 = 2.4 × r', '7.2 = 2.4r', '7.2 = 2.4 × resistance']),
      kp('evaluates resistance = 3.0 Ω', ['3.0 ω', '3.0 ohm', '3.0 ohms', '3 ω', '3 ohm', '3.0', '3 ohms'])
    ],
    'R = V / I = 7.2 / 2.4 = 3.0 Ω.',
    'The mark scheme gives marks for substitution into V = IR, rearrangement and evaluation. It accepts currents from 2.40 to 2.45 A and resistance answers from 2.9 to 3.0 Ω.',
    'Read the current at 7.2 V from the graph, then use R = V / I.',
    ['resistance', 'Ohm\'s law', 'filament lamp', 'current-voltage graph', 'IV characteristics'],
    ELEC.concat(MATH)),
  W('phys4ph1-r24-jun24-1p-q7bii', Jun24_1P, 'Q7(b)(ii)',
    'The diagram shows a domestic lighting circuit connected to a 230 V mains supply. When switch 1 is closed, the current in lamp 1 is 22 mA.\n\nShow that lamp 1 has a power of about 5 W. (3 marks)',
    3, 3,
    [
      kp('uses power = voltage × current', ['p = v × i', 'p = v x i', 'p = vi', 'p=vi', 'p = iv', 'power = voltage × current', 'power = current × voltage', 'power = voltage x current']),
      kp('converts 22 mA to 0.022 A', ['0.022 a', '0.022', '22 × 10^-3', '22 × 10-3', '22/1000', '÷1000', '22 ma = 0.022']),
      kp('evaluates power ≈ 5.1 W (about 5 W)', ['5.1 w', '5.06 w', '5.0 w', '5 w', '5.1', '5.06', '5.0'])
    ],
    'P = V × I = 230 × 0.022 = 5.06 W ≈ 5 W.',
    'The mark scheme gives marks for substitution into a power equation, conversion of 22 mA to 0.022 A, and evaluation to 5.1 W or 5.06 W (about 5 W).',
    'Convert milliamps to amps first, then multiply voltage by current.',
    ['electrical power', 'power equation', 'mains electricity', 'current', 'voltage', 'energy transfer'],
    ELEC.concat(MATH)),
  W('phys4ph1-r24-jun25-1p-q3aii', Jun25_1P, 'Q3(a)(ii)',
    'A student builds a series circuit with a 6.0 V supply, a thermistor and a 290 Ω resistor. At 20 °C the voltage across the thermistor is 3.9 V, so the voltage across the resistor is 2.1 V.\n\nCalculate the current in the resistor. Use voltage = current × resistance. (3 marks)',
    3, 3,
    [
      kp('substitutes V = I × R: 2.1 = I × 290', ['2.1 = i × 290', '2.1 = i x 290', '2.1 = 290 i', '2.1 = 290i', '2.1 = i × 290', '2.1 = current × 290', '2.1 = 290 × i', '2.1 = 290 × current']),
      kp('rearranges I = 2.1 / 290', ['2.1 / 290', '2.1 ÷ 290', '2.1/290', 'i = v / r', 'current = voltage / resistance']),
      kp('evaluates current = 0.0072 A', ['0.0072 a', '0.0072', '0.00724', '0.007 a', '7.2 × 10^-3', '7.24 × 10^-3'])
    ],
    'The resistor has 2.1 V across it, so 2.1 = I × 290. Rearranging gives I = 2.1 / 290 = 0.00724 A ≈ 0.0072 A.',
    'The mark scheme gives marks for correct substitution into V = I × R, rearrangement and evaluation. It accepts 0.0072 A (allow 0.007 or 0.00724 A).',
    'Use the voltage across the resistor, not across the thermistor. Rearrange V = IR for current and divide by 290 Ω.',
    ['current', 'resistance', 'series circuit', 'thermistor', 'Ohm\'s law', 'potential difference'],
    ELEC.concat(MATH)),
  W('phys4ph1-r24-jun23-1p-q4aii', Jun23_1P, 'Q4(a)(ii)',
    'Ground-penetrating radar uses radio waves with a frequency of 170 MHz. The speed of radio waves is 3.0 × 10^8 m/s.\n\nCalculate the wavelength of the waves. (3 marks)',
    3, 3,
    [
      kp('uses speed = frequency × wavelength, or rearranges to wavelength = speed / frequency', ['v = f × λ', 'v = f λ', 'v=fλ', 'λ = v/f', 'wavelength = speed / frequency', 'speed = frequency × wavelength', 'speed = frequency x wavelength', 'v=f*lambda', 'v = fλ']),
      kp('converts 170 MHz to 170 × 10^6 Hz and substitutes 3.0 × 10^8 / (170 × 10^6)', ['3.0 × 10^8 / 170', '3.0 × 108 / 170', '3.0 × 10^8 ÷ 170', '3.0 × 108 ÷ 170', '170 × 10^6', '170 × 106', '170 mhz = 170 000 000', '1.7 × 10^8', '170 000 000', '170000000']),
      kp('evaluates wavelength ≈ 1.8 m', ['1.8 m', '1.8', '1.76', '1.764', '1.8m'])
    ],
    'v = f × λ, so λ = v / f = 3.0 × 10^8 / (170 × 10^6) = 1.76 m ≈ 1.8 m.',
    'The mark scheme gives marks for substitution into v = fλ, rearrangement and evaluation. It accepts wavelength 1.8 m or 1.76 m and deducts 1 mark for a power-of-ten error from not converting MHz to Hz.',
    'Convert 170 MHz to hertz first. Then divide wave speed by frequency.',
    ['wave equation', 'wavelength', 'frequency', 'radio waves', 'speed of waves'],
    WAVES.concat(MATH)),
  W('phys4ph1-r24-nov24-1p-q6bii', Nov24_1P, 'Q6(b)(ii)',
    'A student investigates a rectangular transparent block. The refractive index of the material is 1.2.\n\nThe formula linking refractive index and critical angle is sin(c) = 1/n.\n\nCalculate the critical angle of this material. (2 marks)',
    2, 2,
    [
      kp('substitutes sin(c) = 1 / 1.2 (or c = sin⁻¹(1 / 1.2))', ['sin(c) = 1 / 1.2', 'sin c = 1/1.2', 'sin^-1(1/1.2)', 'sin−1(1/1.2)', 'sin-1(1/1.2)', 'sin⁻¹(1/1.2)', '1/1.2', '0.833', '0.83']),
      kp('evaluates critical angle = 56°', ['56°', '56 degrees', '56.4', '56.4°', '56', '56.44'])
    ],
    'sin c = 1 / n = 1 / 1.2 = 0.833..., so c = sin⁻¹(0.833...) = 56.4° ≈ 56°.',
    'The mark scheme gives 1 mark for substitution or rearrangement of sin c = 1/n and 1 mark for the evaluation 56° (allow 56.4°).',
    'Find 1 ÷ 1.2 first. Then use the inverse sine function to get the angle in degrees.',
    ['critical angle', 'refractive index', 'total internal reflection', 'refraction', 'waves'],
    WAVES),
  W('phys4ph1-r24-jun25-1p-q8bii', Jun25_1P, 'Q8(b)(ii)',
    'A ripple tank dipper produces water waves with a frequency of 15 Hz. The wavelength of the water waves is 2.0 cm.\n\nCalculate the speed of the waves. (3 marks)',
    3, 3,
    [
      kp('converts 2.0 cm to 0.020 m', ['0.020 m', '0.02 m', '2.0 cm = 0.020 m', '÷100', '2 / 100', '0.020', '0.02']),
      kp('uses v = f × λ with 15 × 0.020', ['15 × 0.020', '15 × 0.02', '15 x 0.020', 'v = f × λ', 'v = fλ', 'v=fλ', 'wave speed = frequency × wavelength', 'speed = frequency × wavelength']),
      kp('evaluates wave speed = 0.30 m/s', ['0.30 m/s', '0.3 m/s', '0.30', '0.3', '0.27', '0.33', '0.30 m / s'])
    ],
    'λ = 2.0 cm = 0.020 m. v = f × λ = 15 × 0.020 = 0.30 m/s.',
    'The mark scheme gives marks for converting cm to m, substitution into v = fλ and evaluation. It accepts 0.30 m/s (allow 0.27 to 0.33 m/s); not converting cm to m scores at most 2 marks.',
    'Convert the wavelength to metres before multiplying by the frequency in hertz.',
    ['wave speed', 'wave equation', 'wavelength', 'frequency', 'ripple tank', 'water waves'],
    WAVES.concat(MATH)),
  W('phys4ph1-r24-jun24-1p-q3c', Jun24_1P, 'Q3(c)',
    'Infrared heating lamps are placed 1.5 m from a car. Infrared waves travel at 3.0 × 10^8 m/s.\n\nCalculate the time taken for infrared waves emitted from a lamp to reach the car. (3 marks)',
    3, 3,
    [
      kp('uses speed = distance / time, or rearranges to time = distance / speed', ['speed = distance / time', 'time = distance / speed', 't = d/v', 't = s/v', 't = distance / speed', 'v = d/t', 'time = distance ÷ speed']),
      kp('substitutes time = 1.5 / (3.0 × 10^8)', ['1.5 / 3.0 × 10^8', '1.5 ÷ 3.0 × 10^8', '1.5 / (3.0 × 10^8)', '1.5 ÷ 3 × 10^8', '1.5 / 300000000', '1.5 ÷ 300 000 000', '1.5 / 3 × 10^8']),
      kp('evaluates time = 5.0 × 10^-9 s', ['5.0 × 10^-9', '5 × 10^-9', '5.0 × 10-9', '5 × 10-9', '0.000 000 005', '5e-9', '5.0e-9', '5.0 × 10⁻⁹'])
    ],
    'time = distance / speed = 1.5 / (3.0 × 10^8) = 5.0 × 10^-9 s.',
    'The mark scheme gives marks for substitution into speed = distance / time, rearrangement and evaluation to 5.0 × 10^-9 s (allow 5 × 10^-9 s).',
    'Rearrange speed = distance / time for time, then divide 1.5 m by the speed of infrared waves.',
    ['speed', 'distance', 'time', 'infrared', 'waves', 'energy transfer'],
    ENERGY.concat(WAVES, MATH)),
  W('phys4ph1-r24-nov24-1p-q10aiv', Nov24_1P, 'Q10(a)(iv)',
    'A student investigates energy transfer by conduction in different metal rods. The student improves the validity of the investigation.\n\nDescribe what the student should do to improve the reliability of their results. (2 marks)',
    2, 2,
    [
      kp('repeat the experiment', ['repeat', 'repeat the experiment', 'repeat readings', 'repeat measurements', 'do it again', 'multiple times', 'several times', 'repeat each']),
      kp('calculate the mean time for each rod, or identify and ignore anomalies', ['calculate the mean', 'mean time', 'average', 'calculate the average', 'identify anomalies', 'ignore anomalies', 'ignore anomalous', 'anomalous', 'ignore anomalies'])
    ],
    'Repeat the experiment for each metal rod and calculate the mean time for each rod, ignoring anomalous results.',
    'The mark scheme gives 1 mark for repeating the experiment and 1 mark for calculating the mean (or identifying and ignoring anomalies).',
    'Reliability is about repeating readings. Say that you repeat the experiment, then say how you process the repeated times.',
    ['reliability', 'repeat readings', 'mean', 'anomalies', 'thermal conduction', 'investigation'],
    ENERGY),
  W('phys4ph1-r24-jun25-1p-q6biii', Jun25_1P, 'Q6(b)(iii)',
    'Two students investigate power when running up 24 steps, each of height 19 cm. Student B has mass 67 kg and gains about 3055 J of gravitational potential energy. Her mean time is 4.63 s.\n\nCalculate the mean power of student B transferring energy to her gravitational store as she runs up the steps. (2 marks)',
    2, 2,
    [
      kp('uses power = energy transferred / time and substitutes 3055 / 4.63', ['p = e/t', 'p=e/t', 'power = energy / time', 'power = energy transferred / time', '3055 / 4.63', '3055 ÷ 4.63', '3055.2 / 4.63', '3055.2 ÷ 4.63', '3000 / 4.63']),
      kp('evaluates mean power ≈ 660 W', ['660 w', '660', '646', '671', '661', '650 w', '660w', '659.9'])
    ],
    'P = E / t = 3055.2 / 4.63 = 659.9 W ≈ 660 W.',
    'The mark scheme gives 1 mark for substitution into P = E / t and 1 mark for evaluation. It accepts 660 W (allow 646 to 671 W).',
    'Divide the gravitational potential energy gained by the mean time. Keep the answer in watts.',
    ['power', 'energy transferred', 'gravitational potential energy', 'time', 'calculation'],
    ENERGY.concat(MATH)),
  W('phys4ph1-r24-jun23-1p-q9a', Jun23_1P, 'Q9(a)',
    'A manometer measures the pressure difference between gas from a gas tap and the atmosphere. The liquid has density 14 000 kg/m³ and the height difference between its surfaces is 0.094 m. Use g = 10 N/kg.\n\nThe formula is pressure difference = density × g × height difference.\n\nCalculate the pressure difference. (2 marks)',
    2, 2,
    [
      kp('substitutes 14 000 × 10 × 0.094', ['14 000 × 10 × 0.094', '14000 × 10 × 0.094', '14 000 x 10 x 0.094', '14,000 × 10 × 0.094', '14000*10*0.094', '14 000 × 9.8 × 0.094', '14000 × 9.8 × 0.094']),
      kp('evaluates pressure difference = 13 000 Pa', ['13 000 pa', '13000 pa', '13 000', '13000', '13200', '13160', '13 200', '13 160', '13 160 pa'])
    ],
    'pressure difference = ρ g h = 14 000 × 10 × 0.094 = 13 160 Pa ≈ 13 000 Pa.',
    'The mark scheme gives 1 mark for substitution into the given formula and 1 mark for evaluation. It accepts 13 000 Pa (allow 13 200 or 13 160 Pa).',
    'Multiply the density, g and the height difference. Do not forget that the height is in metres.',
    ['pressure difference', 'manometer', 'density', 'pressure in fluids', 'height difference'],
    SLG.concat(MATH)),
  W('phys4ph1-r24-jun24-1p-q9b', Jun24_1P, 'Q9(b)',
    'A passenger drinks water from a plastic bottle on an aeroplane and seals the top. When the aeroplane lands, the bottle has collapsed.\n\nExplain why the bottle has collapsed. (2 marks)',
    2, 2,
    [
      kp('pressure inside the aeroplane increases (or the pressure outside the bottle becomes greater than inside)', ['pressure increases', 'pressure in aeroplane increases', 'pressure inside increases', 'outside pressure is greater', 'greater outside pressure', 'higher pressure outside', 'pressure outside bottle greater', 'pressure outside greater than inside', 'pressure outside increases', 'pressure inside the cabin increases', 'pressure inside the aeroplane increases']),
      kp('a resultant inward force acts on the bottle (decreasing its volume raises the pressure inside)', ['force inwards', 'inward force', 'force on bottle', 'resultant force', 'squeezes', 'pushes in', 'decrease in volume', 'decreasing volume', 'volume decreases', 'pressure inside bottle increases', 'inwards'])
    ],
    'As the aeroplane descends, the air pressure inside the cabin increases. The greater external pressure produces an inward resultant force on the bottle, so it collapses.',
    'The mark scheme gives marks for pressure in the aeroplane increasing (or greater pressure outside) and for a resultant inward force on the bottle (or decreasing volume increasing pressure inside).',
    'Compare the air pressure outside the bottle with the lower pressure trapped inside it. The difference makes a resultant force inwards.',
    ['air pressure', 'pressure difference', 'forces', 'gas pressure', 'bottle'],
    SLG),
  W('phys4ph1-r24-jun25-1p-q7aii', Jun25_1P, 'Q7(a)(ii)',
    'Air bubbles are rising through water in a container. Explain why the bubbles increase in volume as they get nearer to the surface of the water. Assume that the temperature of the water is the same throughout the container. (3 marks)',
    3, 3,
    [
      kp('pressure decreases as the bubbles get nearer the surface because there is less water above them', ['pressure decreases', 'less pressure', 'pressure is less', 'less water above', 'smaller depth', 'depth decreases', 'less weight of water', 'decreases as', 'pressure on it decreases', 'water pressure on it decreases']),
      kp('volume is inversely proportional to pressure (pV = constant, or p₁V₁ = p₂V₂)', ['inversely proportional', 'p × v = constant', 'pv = constant', 'p1v1 = p2v2', 'p1 v1 = p2 v2', 'boyle', 'pressure × volume = constant', 'pressure x volume = constant']),
      kp('the forces outside the bubble decrease as pressure decreases, so the bubble expands', ['forces outside decrease', 'outward force greater', 'expands', 'expand', 'volume increases', 'larger volume', 'increases volume', 'bubble gets bigger'])
    ],
    'As a bubble rises, the depth of water above it decreases, so the water pressure on it decreases. At constant temperature, the volume of a fixed mass of gas is inversely proportional to pressure (pV = constant). A lower external pressure therefore allows the bubble to expand.',
    'The mark scheme gives marks for pressure decreasing nearer the surface, less weight of water above, and either volume inversely proportional to pressure or the forces outside decreasing so the bubble expands.',
    'Link depth to pressure, then link pressure to gas volume at constant temperature. Use pV = constant or Boyle\'s law.',
    ['pressure in fluids', 'gas pressure', 'volume', 'Boyle\'s law', 'bubbles', 'depth'],
    SLG),
  W('phys4ph1-r24-jun23-1p-q12bii', Jun23_1P, 'Q12(b)(ii)',
    'A metal detector has a transmitter coil carrying alternating current. A gold ring lies in the soil below the detector.\n\nExplain why there is an alternating current in the gold ring. (3 marks)',
    3, 3,
    [
      kp('the alternating current in the transmitter coil produces a changing magnetic field', ['changing magnetic field', 'alternating magnetic field', 'changing field', 'magnetic field changes', 'ac in coil produces', 'changing magnetic field around', 'field is changing']),
      kp('the gold ring cuts the changing field lines (or the changing field passes through the ring)', ['cuts field lines', 'cutting field lines', 'cuts the field', 'field lines cut', 'field lines through ring', 'field moving through ring', 'changing flux', 'flux through ring', 'cuts magnetic field lines', 'cuts these changing field lines', 'cuts the changing field lines']),
      kp('a changing voltage (e.m.f.) is induced in the gold ring, causing an alternating current', ['induced voltage', 'induced emf', 'induced e.m.f.', 'induced potential difference', 'voltage induced', 'emf induced', 'induced current', 'electromagnetic induction'])
    ],
    'The alternating current in the transmitter coil creates a changing magnetic field. The gold ring cuts these changing field lines, so an alternating voltage is induced in the ring. This induced voltage drives an alternating current in the ring.',
    'The mark scheme gives marks for the changing magnetic field from the transmitter coil, the ring cutting field lines, and an induced voltage in the ring.',
    'Think of electromagnetic induction: a changing field from the transmitter reaches the metal ring, and the ring experiences a changing magnetic field.',
    ['electromagnetic induction', 'alternating current', 'changing magnetic field', 'metal detector', 'coil'],
    MAG),
  W('phys4ph1-r24-nov24-1p-q5c', Nov24_1P, 'Q5(c)',
    'A rectangular loop of wire carrying a direct current is placed in a uniform magnetic field between two magnetic poles. The loop starts to turn, but stops when it is vertical.\n\nExplain why the loop starts to turn but stops when it is vertical. (4 marks)',
    4, 4,
    [
      kp('the current in the coil/wire has a magnetic field', ['current has a magnetic field', 'field around wire', 'field of coil', 'coil has magnetic field', 'current produces magnetic field', 'wire has a magnetic field', 'current in coil has a magnetic field', 'coil produces its own magnetic field', 'current in the coil produces']),
      kp('the field of the coil interacts with the field of the magnet, producing a force on wire AB and CD', ['field interacts', 'fields interact', 'interaction between fields', 'experiences a force', 'force on wire', 'force on coil', 'force on sides', 'fields overlap']),
      kp('the forces on opposite sides are in opposite directions, so there is a turning effect', ['opposite directions', 'opposite direction', 'turning effect', 'turns', 'rotate', 'moment', 'couple', 'torque']),
      kp('when vertical the forces are in the same line / there is no net moment (or the current cannot reverse without a split-ring commutator)', ['no moment', 'no net moment', 'forces in same line', 'in line', 'no turning effect', 'cannot swap direction', 'does not change direction', 'no commutator', 'no split ring', 'current cannot reverse', 'stops'])
    ],
    'The current in the coil produces its own magnetic field. This field interacts with the field of the permanent magnet, producing forces on sides AB and CD. The forces act in opposite directions, so they create a turning effect and the loop rotates. When the loop reaches the vertical position the forces are in the same line and there is no net moment, so it stops. Without a split-ring commutator the current cannot reverse to keep it turning.',
    'The mark scheme gives marks for the coil\'s magnetic field, interaction with the magnet\'s field, a force on the wire, opposite forces on the two sides, and no net moment when vertical (or no commutator to reverse the current).',
    'Name the two magnetic fields that interact. Decide the direction of the force on each side, then explain what happens to the moment when the coil is vertical.',
    ['motor effect', 'force on a current-carrying wire', 'magnetic field', 'turning effect', 'coil', 'moment'],
    MAG),
  W('phys4ph1-r24-jun25-1p-q5', Jun25_1P, 'Q5',
    'The diagram shows a simple direct current (d.c.) electric motor with a coil, magnets, brushes and a split-ring commutator.\n\nExplain why the coil turns continuously when the motor is connected to a direct current supply. You should refer to the brushes and the split-ring commutator in your answer. (6 marks)',
    5, 6,
    [
      kp('the current in the coil produces a magnetic field', ['current has magnetic field', 'current in coil creates magnetic field', 'current in coil has magnetic field', 'coil becomes electromagnet', 'magnetic field around coil', 'current/coil has magnetic field', 'current in the coil creates a magnetic field', 'current in the coil produces a magnetic field']),
      kp('the field of the coil interacts with the field of the magnet, producing a force on the coil', ['interaction between fields', 'fields interact', 'overlap', 'force on coil', 'force on wire', 'force on each side', 'coil experiences a force']),
      kp('the brushes make sliding contact between the split-ring commutator and the wires so current flows continuously', ['brushes', 'sliding contact', 'contact between split ring', 'contact between commutator', 'current flows', 'wires do not tangle', 'continuous contact']),
      kp('the split-ring commutator reverses the direction of the current in the coil every half turn', ['reverses direction of current', 'reverses current', 'changes direction of current', 'swap positive and negative', 'commutator reverses', 'every half turn', 'reverses the current']),
      kp('reversing the current reverses the direction of the force on each side of the coil, so the coil keeps turning', ['reverses direction of force', 'reverses force', 'force direction reverses', 'continues to turn', 'keeps turning', 'turns continuously', 'same direction'])
    ],
    'Current in the coil creates a magnetic field. This field interacts with the magnetic field of the permanent magnet, producing a force on each side of the coil and a turning effect. The brushes make sliding contact with the split-ring commutator so current stays connected as the coil spins. Every half turn the commutator reverses the current in the coil. This reverses the direction of the force on each side of the coil, so the coil keeps turning in the same direction.',
    'The mark scheme awards 6 marks: current/coil has a magnetic field, interaction between magnetic fields, force on the coil, brushes allow sliding contact, commutator reverses the current, and the force reverses every half turn. OnTask groups these into 5 checkable mark-scheme points.',
    'Follow the sequence: current makes a field, the fields interact to make a force, the commutator flips the current each half turn, so the force flips and the coil keeps turning.',
    ['electric motor', 'motor effect', 'split-ring commutator', 'brushes', 'magnetic field', 'force on a coil'],
    MAG, 'Official mark scheme awards 6 marks from these points; OnTask checks 5 grouped mark-scheme points.'),
  W('phys4ph1-r24-jun23-1p-q1ciii', Jun23_1P, 'Q1(c)(iii)',
    'A teacher measures the count rate of a radioactive sample over time. The graph shows that the count rate halves from 40 counts/s to 20 counts/s in 15 s.\n\nUse the graph to determine the half-life of the radioactive sample. (2 marks)',
    2, 2,
    [
      kp('identifies a halving of the count rate, for example 40 counts/s to 20 counts/s', ['halving', 'halves', 'half', '40 to 20', '40 → 20', '40 -> 20', '40 counts/s to 20', '÷2', '÷ 2', '× ½', 'half the activity']),
      kp('half-life = 15 s (allow 14 to 16 s)', ['15 s', '15', '15 seconds', '14 s', '16 s', '14-16', '14 to 16'])
    ],
    'The count rate halves from 40 counts/s to 20 counts/s in 15 s. Therefore the half-life is 15 s.',
    'The mark scheme gives 1 mark for showing a halving of activity and 1 mark for the half-life 15 s (allow 14 to 16 s).',
    'Find the time for the count rate to fall to half its value. Read that time from the graph.',
    ['half-life', 'radioactivity', 'count rate', 'decay curve', 'random decay'],
    RAD),
  W('phys4ph1-r24-jun24-1p-q2e', Jun24_1P, 'Q2(e)',
    'A radioactive isotope has an initial activity of 400 Bq. The half-life of the isotope is 8 hours.\n\nWhat is the activity of the isotope after 16 hours?\nA 25 Bq\nB 50 Bq\nC 100 Bq\nD 200 Bq (1 mark)',
    1, 1,
    [
      kp('correct option C: 100 Bq (after two half-lives)', ['c', '100 bq', '100', 'option c', 'c 100 bq', 'two half-lives', '2 half-lives'])
    ],
    '16 hours is 2 half-lives (8 hours each). Activity halves twice: 400 Bq → 200 Bq → 100 Bq. The answer is C.',
    'The mark scheme gives 1 mark for option C, 100 Bq, because 16 hours is two half-lives.',
    'Divide 16 hours by the 8-hour half-life to count the number of halvings, then halve 400 Bq that many times.',
    ['half-life', 'radioactive decay', 'activity', 'becquerel', 'isotope'],
    RAD),
  W('phys4ph1-r24-jun25-1p-q4diii', Jun25_1P, 'Q4(d)(iii)',
    'The diagram shows some parts of a nuclear reactor, including shielding around the reactor vessel.\n\nExplain the role of shielding in a nuclear reactor. (3 marks)',
    3, 3,
    [
      kp('radiation emitted in the reactor is harmful (for example it can damage cells or cause cancer)', ['harmful', 'cell damage', 'cancer', 'dangerous', 'ionising', 'damages cells', 'harmful effect']),
      kp('the shielding absorbs or blocks the radiation', ['absorbs radiation', 'blocks radiation', 'absorbs', 'blocks', 'stops radiation', 'shields radiation', 'absorbs the radiation', 'blocks the radiation']),
      kp('less radiation reaches people or workers, or radiation is prevented from escaping', ['less radiation', 'no radiation', 'zero radiation', 'prevents radiation escaping', 'radiation does not escape', 'workers', 'people', 'reduces radiation reaching'])
    ],
    'Radiation emitted in the reactor is harmful and can damage cells or cause cancer. The shielding absorbs or blocks this radiation, so less radiation reaches workers and the public and less escapes from the reactor.',
    'The mark scheme gives marks for radiation being harmful, shielding absorbing/blocking radiation, and less radiation reaching people or escaping.',
    'State why the radiation is dangerous, what the shielding does to it, and who is protected as a result.',
    ['nuclear reactor', 'shielding', 'radiation safety', 'ionising radiation', 'fission'],
    RAD),
  W('phys4ph1-r24-nov24-1p-q1c', Nov24_1P, 'Q1(c)',
    'A planet completes one orbit of a star in a time of 2.5 × 10^8 s. The radius of the planet\'s orbit is 8.7 × 10^10 m.\n\nCalculate the orbital speed of the planet. Give your answer to two significant figures. (3 marks)',
    3, 3,
    [
      kp('uses orbital speed = 2πr / T and substitutes 2π × 8.7 × 10^10 / 2.5 × 10^8', ['2π × 8.7 × 10^10', '2π × 8.7 × 1010', '2π × 8.7', '2*pi*8.7', '2πr / t', '2πr/t', '2 × π × 8.7', '2 × 3.14 × 8.7', '2π × 8.7 × 10^10 / 2.5 × 10^8']),
      kp('evaluates 2186.5 m/s (allow 2185 to 2187 m/s)', ['2186.5', '2185', '2187', '2186.54848', '2186']),
      kp('gives the answer to 2 significant figures: 2200 m/s or 2.2 × 10^3 m/s', ['2200 m/s', '2200', '2.2 × 10^3', '2.2 × 103', '2.2e3', '2.2 × 10^3 m/s', '2.2 × 10³'])
    ],
    'v = 2πr / T = 2π × 8.7 × 10^10 / (2.5 × 10^8) = 2186.5 m/s = 2200 m/s to 2 significant figures.',
    'The mark scheme gives marks for substitution into 2πr/T, correct evaluation, and a final answer to 2 significant figures (2200 m/s or 2.2 × 10^3 m/s).',
    'Use the orbit circumference 2πr divided by the orbital period. Round the final answer to two significant figures.',
    ['orbital speed', 'orbit', 'period', 'gravitational field', 'astrophysics', 'calculation'],
    ASTRO.concat(MATH)),
  W('phys4ph1-r24-jun24-1p-q4c', Jun24_1P, 'Q4(c)',
    'A red giant star eventually becomes a white dwarf star.\n\nDiscuss the differences between a red giant star and a white dwarf star. (4 marks)',
    4, 4,
    [
      kp('a red giant has greater brightness/luminosity/power than a white dwarf', ['greater brightness', 'brighter', 'more luminous', 'greater luminosity', 'greater power', 'emits more light', 'more light', 'higher luminosity']),
      kp('nuclear fusion takes place in a red giant (core) but not in a white dwarf', ['fusion takes place', 'fusion occurs', 'fusion in red giant', 'no fusion in white dwarf', 'fusion not in white dwarf', 'has more hydrogen', 'no nuclear fusion', 'fusion still takes place', 'nuclear fusion still takes place']),
      kp('a red giant is larger than a white dwarf', ['larger', 'bigger', 'greater size', 'red giant is larger', 'white dwarf is smaller', 'smaller than red giant', 'much larger']),
      kp('a red giant has a lower surface temperature than a white dwarf, and a white dwarf is denser', ['lower temperature', 'lower surface temperature', 'cooler', 'colder', 'white dwarf is hotter', 'denser', 'density', 'higher density', 'planetary nebula'])
    ],
    'A red giant is much larger and brighter than a white dwarf and has a lower surface temperature. Nuclear fusion still takes place in the core of a red giant, but not in a white dwarf. A white dwarf is much denser and is surrounded by a planetary nebula.',
    'The mark scheme gives marks for brightness, fusion in the red giant but not the white dwarf, larger size, lower surface temperature, greater density of the white dwarf, and the planetary nebula.',
    'Compare the two stars on size, brightness, temperature, density and whether fusion is still happening.',
    ['star lifecycle', 'red giant', 'white dwarf', 'astrophysics', 'nuclear fusion'],
    ASTRO),
  W('phys4ph1-r24-jun25-1p-q2bii', Jun25_1P, 'Q2(b)(ii)',
    'Table 2 gives information about four stars in the same galaxy as the Sun:\nAntares — red — red supergiant\nCapella — yellow — main sequence\nSirius B — white — white dwarf\nVega — blue-white — main sequence\n\nExplain how the stars in Table 2 can be classified according to their colour. (3 marks)',
    3, 3,
    [
      kp('colour depends on temperature (colour shows how hot or cool a star is)', ['colour depends on temperature', 'color depends on temperature', 'colour is temperature', 'colour shows how hot', 'colour indicates temperature', 'temperature determines colour', 'colour depends on how hot', 'colour depends on its surface temperature', 'colour depends on surface temperature']),
      kp('red stars such as Antares are the coolest; blue-white stars such as Vega are the hottest', ['antares is coolest', 'red is coolest', 'red stars are coolest', 'vega hottest', 'blue-white is hottest', 'blue white hottest', 'blue is hottest', 'hottest']),
      kp('gives the full temperature order: Antares, Capella, Sirius B, Vega (red, yellow, white, blue-white)', ['antares, capella, sirius b, vega', 'antares capella sirius b vega', 'red, yellow, white, blue-white', 'red yellow white blue-white', 'coolest to hottest', 'red → yellow → white → blue-white', 'red -> yellow -> white -> blue-white'])
    ],
    'A star\'s colour depends on its surface temperature. Red stars such as Antares are the coolest and blue-white stars such as Vega are the hottest. The order from coolest to hottest is Antares (red), Capella (yellow), Sirius B (white), Vega (blue-white).',
    'The mark scheme gives marks for colour depending on temperature, red/Antares being coolest and blue-white/Vega being hottest, and the full temperature order: Antares, Capella, Sirius B, Vega.',
    'Link each colour to temperature: red is coolest, then yellow, white and blue-white hottest.',
    ['stars', 'colour', 'temperature', 'classification', 'star lifecycle', 'astrophysics'],
    ASTRO)

];

module.exports = { questions: questions };
