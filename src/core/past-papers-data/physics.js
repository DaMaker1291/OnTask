/*
 * Real past-paper questions for Physics.
 * All wording and mark-scheme points are taken from official Pearson Edexcel
 * International GCSE Physics (4PH1) question papers and mark schemes.
 * Source PDFs were downloaded and read from qualifications.pearson.com.
 */
module.exports = {
  questions: [
    {
      id: 'phys-4ph1-jan2020-q2biii',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q2(b)(iii)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'A ship floats on the sea.\n\nExplain why the bottom of the ship is deeper below the surface of the sea when the ship is fully loaded with cargo. (2 marks)',
      marks: 2,
      whiteboardMarks: 2,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the weight of the ship / downward force is greater when loaded',
          any: ['weight of the ship is greater', 'weight of the ship increases', 'greater weight', 'more weight', 'ship is heavier', 'ship has more mass', 'more mass', 'downward force is greater', 'downwards force is greater', 'heavier']
        },
        {
          label: 'a larger pressure difference / larger upthrust is needed when deeper',
          any: ['larger pressure difference', 'greater pressure difference', 'pressure difference is larger', 'larger pressure', 'greater pressure', 'more upthrust', 'larger upthrust', 'greater upthrust', 'upthrust increases', 'upthrust is larger', 'needs more upthrust']
        }
      ],
      minPoints: 2,
      model: 'When the ship is fully loaded its weight is greater. The ship sinks deeper until the pressure difference between the bottom and the surface gives a larger upthrust that balances the greater weight.',
      why: 'The mark scheme awards 1 mark for the greater weight of the loaded ship and 1 mark for the larger pressure difference or larger upthrust needed when it sits deeper in the water.',
      reteach: 'Think about the two vertical forces on a floating ship. What happens to its weight when cargo is added, and what must happen to the upthrust (and the depth) to balance it?',
      topics: ['pressure in fluids', 'pressure difference', 'upthrust', 'floating', 'forces on a ship', 'density', 'pressure', 'balanced forces'],
      lessonIds: ['physics-course-slg-pressure-difference', 'physics-course-forces-resultant-forces']
    },
    {
      id: 'phys-4ph1-jan2020-q3d',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q3(d)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'Diagram 2 shows a circuit containing a battery, an ammeter and a thermistor.\n\nExplain how the thermistor can be used to vary the current in this circuit. (3 marks)',
      marks: 3,
      whiteboardMarks: 3,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the resistance of the thermistor changes with temperature',
          any: ['resistance of the thermistor changes', 'resistance of thermistor changes', 'thermistor resistance changes', 'resistance changes', 'resistance of the thermistor decreases', 'resistance of the thermistor increases', 'resistance of thermistor decreases', 'resistance of thermistor increases', 'thermistor resistance decreases', 'thermistor resistance increases']
        },
        {
          label: 'when temperature increases, resistance decreases (or the reverse)',
          any: ['resistance decreases', 'resistance falls', 'resistance drops', 'resistance increases when temperature decreases', 'resistance increases as temperature decreases', 'resistance decreases as temperature increases', 'resistance decreases when temperature increases', 'higher temperature gives lower resistance', 'lower temperature gives higher resistance']
        },
        {
          label: 'the current increases when temperature increases (or the reverse)',
          any: ['current increases', 'current rises', 'current goes up', 'larger current', 'more current', 'current decreases when temperature decreases', 'current falls when temperature falls', 'current decreases as temperature decreases']
        }
      ],
      minPoints: 3,
      model: 'The resistance of the thermistor changes with temperature: as the temperature increases, its resistance decreases. With the same battery voltage, this allows a larger current to flow, so the current increases as the temperature increases.',
      why: 'The mark scheme awards 1 mark for saying the thermistor resistance changes, 1 mark for the temperature-resistance relationship (resistance decreases as temperature increases), and 1 mark for the effect on current (current increases as temperature increases).',
      reteach: 'A thermistor is a temperature-dependent resistor. Say what happens to its resistance when it gets hotter, then use V = I × R with a fixed battery voltage to explain what happens to the current.',
      topics: ['thermistor', 'resistance', 'temperature', 'current', 'circuits', 'Ohm law', 'I-V characteristics', 'potential divider'],
      lessonIds: ['physics-course-elec-ldr-thermistor', 'physics-course-elec-iv-characteristics', 'physics-course-elec-potential-divider']
    },
    {
      id: 'phys-4ph1-jan2020-q6',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q6',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'A cup designed to keep a hot drink hot has a plastic lid, shiny metal inner and outer surfaces, and a vacuum between the inner and outer walls.\n\nExplain how the design of the cup keeps the drink hot. Refer to methods of energy transfer in your answer. (6 marks)',
      marks: 6,
      whiteboardMarks: 6,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the vacuum contains no particles and stops conduction through the sides',
          any: ['vacuum has no particles', 'vacuum contains no particles', 'no particles in the vacuum', 'vacuum stops conduction', 'vacuum prevents conduction', 'vacuum reduces conduction', 'stops conduction', 'prevents conduction', 'reduces conduction', 'no conduction']
        },
        {
          label: 'the plastic lid is a poor conductor / good insulator',
          any: ['plastic lid is a poor conductor', 'plastic is a poor conductor', 'plastic lid is a good insulator', 'plastic is a good insulator', 'plastic lid is an insulator', 'plastic is an insulator', 'plastic lid', 'plastic']
        },
        {
          label: 'the lid traps air and stops convection from the surface',
          any: ['lid traps air', 'air is trapped by the lid', 'trapped air', 'stops convection', 'prevents convection', 'reduces convection', 'no convection']
        },
        {
          label: 'the shiny inner surface reflects infrared radiation back into the drink',
          any: ['shiny inner surface reflects', 'inner surface reflects', 'reflects infrared', 'reflects radiation', 'reflects heat', 'shiny inner surface is a poor absorber', 'shiny inner surface is a good reflector', 'inner surface is shiny']
        },
        {
          label: 'the shiny outer surface is a poor emitter of infrared radiation',
          any: ['shiny outer surface is a poor emitter', 'outer surface is a poor emitter', 'shiny outer surface', 'poor emitter', 'low emitter', 'reduces radiation', 'less radiation emitted']
        },
        {
          label: 'the design reduces energy transfer to the surroundings and keeps the drink hot',
          any: ['reduces energy transfer', 'reduce energy transfer', 'slows down energy transfer', 'slows energy transfer', 'stops energy transfer', 'reduces heat loss', 'slows heat loss', 'stops heat loss', 'traps energy', 'keeps the drink hot', 'keeps the drink warm', 'insulates']
        }
      ],
      minPoints: 6,
      model: 'The vacuum between the walls stops conduction through the sides because it contains no particles. The plastic lid is a poor conductor and traps air, which stops convection from the surface. The shiny inner surface reflects infrared radiation back into the drink, and the shiny outer surface is a poor emitter of infrared radiation. Together these reduce energy transfer to the surroundings and keep the drink hot.',
      why: 'The mark scheme gives 1 mark for each of six valid points about conduction, convection and radiation: the vacuum, the plastic lid, trapped air, the shiny inner surface reflecting radiation, the shiny outer surface reducing emission, and the overall reduction in energy transfer.',
      reteach: 'Go through the three methods of energy transfer one at a time. Conduction: what is inside the gap? Convection: what does the lid do to the air? Radiation: what do shiny surfaces do to infrared?',
      topics: ['thermal transfer', 'conduction', 'convection', 'radiation', 'energy transfer', 'insulation', 'energy stores', 'efficiency', 'keeping warm'],
      lessonIds: ['physics-course-energy-thermal-transfer', 'physics-energy-efficiency-gcse', 'physics-course-energy-efficiency']
    },
    {
      id: 'phys-4ph1-jan2020-q7b',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q7(b)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'A student uses a syringe containing trapped air to investigate pressure. The pressure gauge reads 24 kPa at the initial volume. The piston is pushed in so that the volume of trapped air in the syringe is halved. The temperature of the trapped air remains constant.\n\nExplain how the reading on the pressure gauge will change when the piston is pushed in. (3 marks)',
      marks: 3,
      whiteboardMarks: 3,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the pressure / gauge reading increases',
          any: ['pressure increases', 'reading increases', 'gauge reading increases', 'reading on the pressure gauge increases', 'pressure gauge reading increases', 'reading goes up', 'pressure goes up', 'pressure rises', 'higher pressure', 'greater pressure', 'pressure is higher']
        },
        {
          label: 'the pressure doubles / the reading becomes 48 kPa',
          any: ['doubles', 'pressure doubles', 'reading doubles', '48 kpa', '48kpa', 'twice the pressure', 'twice as large', 'twice the original', 'two times']
        },
        {
          label: 'air particles collide with the walls more often / pressure × volume is constant',
          any: ['collide with the walls more often', 'collide with walls more often', 'hit the walls more often', 'hit the walls of the syringe more often', 'collide more often', 'more frequent collisions', 'more often', 'p x v is constant', 'p × v is constant', 'pressure times volume is constant', 'pressure is inversely proportional to volume', 'inversely proportional']
        }
      ],
      minPoints: 3,
      model: 'The reading on the pressure gauge increases. Because the volume is halved at constant temperature, the pressure doubles, so the gauge reads 48 kPa. The air particles collide with the walls of the syringe more often, which increases the pressure.',
      why: 'The mark scheme gives 1 mark for the pressure/reading increasing, 1 mark for the pressure doubling (to 48 kPa), and 1 mark for stating that the particles collide with the walls more often or that pressure × volume is constant.',
      reteach: 'At constant temperature, pressure and volume are inversely proportional (p₁V₁ = p₂V₂). If the volume halves, what happens to the pressure? Then link that to how often particles hit the walls.',
      topics: ['gas pressure', 'pressure and volume', 'Boyle law', 'gas laws', 'particles', 'syringe', 'pressure'],
      lessonIds: ['physics-course-slg-gas-law-pressure-volume', 'physics-course-slg-gas-pressure-motion', 'physics-gas-pressure-a']
    },
    {
      id: 'phys-4ph1-jan2020-q8aii',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q8(a)(ii)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'The car has an initial velocity of 26 m/s. The car then accelerates at 1.2 m/s² until it reaches a velocity of 35 m/s.\n\nCalculate the time taken for the car to accelerate to 35 m/s. (3 marks)',
      marks: 3,
      whiteboardMarks: 2,
      marksNote: 'Official question is worth 3 marks (formula, substitution/rearrangement, evaluation). The whiteboard marks the final value and the unit (2 points).',
      questionType: 'numeric',
      answer: 7.5,
      tolerance: 0.05,
      unit: 's',
      display: '7.5',
      keyPoints: [],
      minPoints: 0,
      model: 'Using a = (v − u) / t: 1.2 = (35 − 26) / t, so t = 9 / 1.2 = 7.5 s.',
      why: 'The mark scheme awards marks for using acceleration = change in velocity / time, substituting the values, and evaluating 7.5 s.',
      reteach: 'Rearrange a = (v − u) / t to make t the subject: t = (v − u) / a. Then substitute v = 35 m/s, u = 26 m/s and a = 1.2 m/s².',
      topics: ['acceleration', 'velocity', 'time', 'SUVAT', 'motion', 'kinematics', 'change in velocity'],
      lessonIds: ['physics-course-forces-acceleration', 'physics-course-forces-velocity-time-graphs', 'physics-course-forces-suvat-equation', 'physics-course-forces-speed-calculation']
    },
    {
      id: 'phys-4ph1-jan2020-q8b',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q8(b)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'A radar speed gun is used to measure the speed of the moving car. The radar speed gun emits radio waves towards the moving car. The moving car reflects the radio waves back to a detector on the gun. The detected radio waves have a different frequency from the emitted radio waves. This change in frequency is used to measure the speed of the moving car.\n\nExplain this change in frequency when the car is moving towards the radar speed gun. (4 marks)',
      marks: 4,
      whiteboardMarks: 4,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the detected frequency increases',
          any: ['frequency increases', 'frequency is higher', 'higher frequency', 'frequency rises', 'frequency goes up', 'greater frequency']
        },
        {
          label: 'the car acts as a moving source of the reflected waves (Doppler effect)',
          any: ['doppler', 'car acts as a moving source', 'car acts as the source', 'car behaves as a moving source', 'car behaves as the source', 'car is a moving source', 'moving source', 'source of the reflected waves', 'source of reflected waves']
        },
        {
          label: 'the reflected wavefronts are closer together / wavelength decreases',
          any: ['wavefronts closer together', 'wavefronts are closer together', 'waves are closer together', 'closer together', 'bunched up', 'wavelength decreases', 'wavelength is shorter', 'shorter wavelength', 'decreased wavelength', 'wavelength decreases']
        },
        {
          label: 'the wave speed stays constant (v = f × λ)',
          any: ['speed stays constant', 'speed of the waves stays constant', 'speed of the radio waves stays constant', 'speed of the waves is constant', 'speed of the radio waves is constant', 'speed is constant', 'same speed', 'wave speed is constant', 'v = f', 'v = f x', 'v = f ×']
        }
      ],
      minPoints: 4,
      model: 'This is the Doppler effect. The moving car acts as a moving source of the reflected radio waves. The reflected wavefronts are closer together, so the wavelength decreases. The speed of the radio waves stays constant, so the frequency increases.',
      why: 'The mark scheme awards up to 4 marks for: the detected frequency increases; the Doppler effect / the car behaving as the source of the reflected waves; the reflected wavefronts being closer together or the wavelength decreasing; and the wave speed staying constant.',
      reteach: 'When the car moves towards the gun, it chases the reflected wavefronts, so they bunch closer together. Use v = f × λ with unchanged wave speed to decide what happens to the frequency.',
      topics: ['waves', 'Doppler effect', 'frequency', 'wavelength', 'wave speed', 'radio waves', 'EM spectrum', 'wave equation'],
      lessonIds: ['physics-waves-gcse', 'physics-course-waves-wave-equation', 'physics-course-waves-types']
    },
    {
      id: 'phys-4ph1-jan2020-q10aiv',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q10(a)(iv)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'A light ray is shone into a glass prism. The refractive index for the glass in this prism is 1.6.\n\nCalculate the critical angle for the glass in this prism. (3 marks)\n\nGive your answer in degrees (°).',
      marks: 3,
      whiteboardMarks: 2,
      marksNote: 'Official question is worth 3 marks (formula, substitution/rearrangement, evaluation). The whiteboard marks the final value and the degree unit (2 points).',
      questionType: 'numeric',
      answer: 39,
      tolerance: 0.7,
      unit: '°',
      display: '39',
      keyPoints: [],
      minPoints: 0,
      model: 'Using sin c = 1 / n: sin c = 1 / 1.6 = 0.625, so c = sin⁻¹(0.625) = 38.7° ≈ 39°.',
      why: 'The mark scheme awards marks for using sin c = 1 / n, substituting or rearranging, and evaluating c = 39° (allow 38.68…°).',
      reteach: 'For the critical angle, sin c = 1 / n. Put n = 1.6 into the formula, then use the inverse sine button on your calculator.',
      topics: ['critical angle', 'total internal reflection', 'refractive index', 'refraction', 'light', 'prism', 'Snell law'],
      lessonIds: ['physics-course-waves-critical-angle', 'physics-course-waves-refractive-index']
    },
    {
      id: 'phys-4ph1-jan2020-q11bii',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2020',
      year: 2020,
      questionRef: 'Q11(b)(ii)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf',
      prompt: 'Technetium-99m has a half-life of 6 hours and can be used as a medical tracer. It is injected into a patient’s blood and moves around the patient’s body. Technetium-99m emits gamma radiation, which is used to locate the position of the tracer in the patient’s body.\n\nExplain why technetium-99m is an effective isotope to use as a medical tracer. (2 marks)',
      marks: 2,
      whiteboardMarks: 2,
      questionType: 'written',
      keyPoints: [
        {
          label: 'gamma radiation penetrates out of the body and can be detected outside',
          any: ['gamma penetrates out of the body', 'gamma can penetrate out of the body', 'gamma penetrates', 'gamma can penetrate', 'penetrates out of the body', 'passes out of the body', 'gamma radiation can pass through the body', 'detected outside the body', 'detected outside', 'gamma is detected outside']
        },
        {
          label: 'the half-life is long enough for the procedure but short enough to be safe',
          any: ['half-life is long enough', 'long enough to complete', 'long enough for the procedure', 'to halve', 'activity falls to a safe level', 'falls to a safe level', 'safe level in a day', 'safe level within a day', 'short half-life', 'decays quickly', 'not in the body for long', 'safe after a day']
        }
      ],
      minPoints: 2,
      model: 'Technetium-99m emits gamma radiation that can penetrate out of the patient’s body and be detected outside the body. Its half-life is long enough to complete the procedure, but its activity falls to a safe level within a day.',
      why: 'The mark scheme requires one mark for gamma radiation that can penetrate out of the body (and be detected outside), and one mark for a half-life that is long enough for the procedure and short enough for the activity to fall to a safe level quickly.',
      reteach: 'For a medical tracer, the radiation must escape the body so it can be detected. Also think about why a very long or very short half-life would be unsuitable.',
      topics: ['radioactivity', 'medical tracer', 'gamma radiation', 'half-life', 'uses of radiation', 'nuclear radiation'],
      lessonIds: ['physics-course-rad-uses', 'physics-radioactivity-gcse']
    },
    {
      id: 'phys-4ph1-jan2021-q4ciii',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2021',
      year: 2021,
      questionRef: 'Q4(c)(iii)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210304.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210304.pdf',
      prompt: 'A hair dryer is plugged into the mains supply. The hair dryer contains a coil of wire which is used to heat air passing through the hair dryer.\n\nExplain why the coil of wire heats up when there is a current in it. (3 marks)',
      marks: 3,
      whiteboardMarks: 3,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the coil of wire has resistance',
          any: ['coil has resistance', 'coil of wire has resistance', 'wire has resistance', 'coil has some resistance', 'resistance of the coil', 'resistance of the wire', 'resistance']
        },
        {
          label: 'electrons transfer / lose energy as they flow through the coil',
          any: ['electrons transfer energy', 'electrons lose energy', 'electrons transfer', 'electrons lose', 'transfer energy', 'lose energy', 'energy is transferred', 'energy transferred']
        },
        {
          label: 'electrons collide with lattice ions / atoms in the coil',
          any: ['collide with lattice ions', 'collisions with lattice ions', 'lattice ions', 'collide with ions', 'collisions with ions', 'collide with atoms', 'collisions with atoms', 'collide with particles', 'collisions with particles', 'collide with atoms in the coil', 'collisions with particles in the coil']
        }
      ],
      minPoints: 3,
      model: 'The coil of wire has resistance. As the electrons flow through the coil, they transfer energy in collisions with the lattice ions, so the coil heats up.',
      why: 'The mark scheme awards 1 mark for the coil having resistance, 1 mark for electrons transferring/losing energy as they flow through the coil, and 1 mark for electron collisions with the lattice ions (or atoms/particles) in the coil.',
      reteach: 'Think about what carries charge through the wire and what happens when moving electrons collide with the fixed ions in a resistance wire. Where does their energy go?',
      topics: ['electrical heating', 'resistance', 'current', 'energy transfer', 'electrons', 'power', 'mains electricity', 'circuits', 'hairdryer'],
      lessonIds: ['physics-course-elec-power-i2r', 'physics-course-elec-energy-power-time', 'physics-course-elec-plugs-fuses-earthing', 'physics-course-elec-power-iv']
    },
    {
      id: 'phys-4ph1-jan2021-q5di',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2021',
      year: 2021,
      questionRef: 'Q5(d)(i)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210304.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210304.pdf',
      prompt: 'A teacher uses a radioactive source containing atoms of the isotope radium-226. The number of radium-226 atoms in the source decreases over time, with a half-life of 1600 years.\n\nState what is meant by the term half-life. (2 marks)',
      marks: 2,
      whiteboardMarks: 2,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the time taken',
          any: ['time taken', 'time it takes', 'time for', 'period of time', 'amount of time', 'length of time']
        },
        {
          label: 'for the activity to halve, or for half of the radioactive nuclei / atoms to decay',
          any: ['to halve', 'activity halves', 'activity to halve', 'half the activity', 'half of the radioactive nuclei', 'half the radioactive nuclei', 'half of the nuclei', 'half the nuclei', 'half of the atoms', 'half the atoms', 'half of the isotope', 'half the isotope', 'half of the radioactive atoms', 'decay to half its value']
        }
      ],
      minPoints: 2,
      model: 'Half-life is the time taken for the activity of a radioactive source to halve, or for half of the radioactive nuclei in a sample to decay.',
      why: 'The mark scheme awards 1 mark for “time taken” and 1 mark for the activity halving (or half of the radioactive nuclei/atoms decaying).',
      reteach: 'A half-life is a length of time, not a fraction. Finish the sentence: “Half-life is the time taken for …”',
      topics: ['half-life', 'radioactive decay', 'activity', 'radioactivity', 'nuclei', 'radium'],
      lessonIds: ['physics-course-rad-half-life', 'physics-radioactivity-gcse']
    },
    {
      id: 'phys-4ph1-jan2021-q7bi',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2021',
      year: 2021,
      questionRef: 'Q7(b)(i)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210304.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210304.pdf',
      prompt: 'A neodymium magnet lifts an iron ball from a table. At the instant shown, the iron ball has just left the surface of the table.\n\nExplain why the iron ball experiences an upward magnetic force. (2 marks)',
      marks: 2,
      whiteboardMarks: 2,
      questionType: 'written',
      keyPoints: [
        {
          label: 'iron is a magnetic material and becomes magnetised by the magnet',
          any: ['iron is magnetic', 'iron is a magnetic material', 'iron is ferromagnetic', 'becomes magnetised', 'becomes magnetized', 'becomes a magnet', 'becomes an induced magnet', 'induced magnet', 'magnetised by the magnet', 'magnetized by the magnet', 'magnetised by the magnetic field', 'magnetized by the magnetic field']
        },
        {
          label: 'the iron ball is attracted to the magnet',
          any: ['attracted to the magnet', 'attracted upwards to the magnet', 'attracted upwards', 'attracted by the magnet', 'magnetic attraction', 'pulled towards the magnet', 'pulled toward the magnet', 'attracts the iron ball', 'magnetic force pulls', 'upward force', 'upward magnetic force']
        }
      ],
      minPoints: 2,
      model: 'Iron is a magnetic material. The magnet induces magnetism in the iron ball, so the ball becomes magnetised and is attracted upwards to the magnet.',
      why: 'The mark scheme awards marks for any two of: iron is a magnetic material; the iron ball becomes magnetised (becomes a magnet); the iron ball is attracted to the magnet.',
      reteach: 'Iron is a magnetic material. When it is placed near a strong magnet, the ball itself becomes magnetised. Which way does the magnet then pull it?',
      topics: ['magnetism', 'magnetic materials', 'induced magnetism', 'magnetic force', 'magnets', 'iron', 'forces'],
      lessonIds: ['physics-course-mag-magnets-fields', 'physics-course-forces-resultant-forces', 'physics-course-forces-types-effects']
    },
    {
      id: 'phys-4ph1-jan2021-q7biv',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2021',
      year: 2021,
      questionRef: 'Q7(b)(iv)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210304.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210304.pdf',
      prompt: 'A neodymium magnet lifts an iron ball from a table. At the instant shown, the iron ball has just left the surface of the table. The resultant force acting on the iron ball is 124 mN and the magnetic force is 165 mN.\n\nCalculate the mass of the iron ball. (4 marks)',
      marks: 4,
      whiteboardMarks: 2,
      marksNote: 'Official question is worth 4 marks (weight, substitution into W = m g, rearrangement, evaluation). The whiteboard marks the final value and the unit (2 points).',
      questionType: 'numeric',
      answer: 0.0041,
      tolerance: 0.0002,
      unit: 'kg',
      display: '0.0041',
      keyPoints: [],
      minPoints: 0,
      model: 'Weight = magnetic force − resultant force = 165 − 124 = 41 mN = 0.041 N. Using W = m g with g = 10 N/kg: m = 0.041 / 10 = 0.0041 kg.',
      why: 'The mark scheme awards marks for calculating the weight (165 − 124 = 41 mN), converting to 0.041 N, substituting into weight = mass × gravitational field strength with g = 10 N/kg, and evaluating 0.0041 kg.',
      reteach: 'The resultant force is the difference between the upward magnetic force and the downward weight. Find the weight first, convert mN to N, then use W = m g with g = 10 N/kg.',
      topics: ['weight', 'mass', 'resultant force', 'magnetic force', 'gravity', 'forces', 'Newton second law', 'magnetism'],
      lessonIds: ['physics-course-forces-weight', 'physics-course-forces-resultant-forces', 'physics-course-mag-magnets-fields', 'physics-course-forces-fma']
    },
    {
      id: 'phys-4ph1-jan2021-q10b',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/1P',
      session: 'Jan 2021',
      year: 2021,
      questionRef: 'Q10(b)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 1P (4PH1/1P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210304.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210304.pdf',
      prompt: 'A hurdle bar painted black and white is heated by the Sun. The air near the bar receives energy by heating.\n\nExplain how a convection current is formed in the air near the bar. (4 marks)',
      marks: 4,
      whiteboardMarks: 4,
      questionType: 'written',
      keyPoints: [
        {
          label: 'the temperature of the air increases',
          any: ['temperature of the air increases', 'air temperature increases', 'temperature increases', 'air is heated', 'air gets hotter', 'air warms', 'warmer air', 'heated air']
        },
        {
          label: 'the air expands and its density decreases',
          any: ['air expands', 'expands', 'density decreases', 'density of the air decreases', 'less dense', 'lower density', 'density falls', 'particles move further apart', 'particles spread out']
        },
        {
          label: 'the warm air rises',
          any: ['warm air rises', 'hot air rises', 'heated air rises', 'warmer air rises', 'air rises', 'rises']
        },
        {
          label: 'cool air replaces the warm air and the process repeats',
          any: ['cool air replaces', 'cooler air replaces', 'cool air moves in', 'cooler air moves in', 'replaces the warm air', 'replaces the rising air', 'replace it', 'process repeats', 'cycle continues', 'cycle repeats']
        }
      ],
      minPoints: 4,
      model: 'The air near the bar is heated, so its temperature increases. The air expands and its density decreases. The warmer, less dense air rises, and cooler air moves in to replace it. This process repeats to form a convection current.',
      why: 'The mark scheme awards any four from: temperature of the air increases; air expands / particles move further apart; density of the air decreases; warm air rises; cool air replaces the warmed air; and the process repeats.',
      reteach: 'Convection happens because heated air expands, becomes less dense, and rises. Cooler, denser air then moves in to take its place, and the cycle repeats.',
      topics: ['convection', 'thermal transfer', 'density', 'temperature', 'heating', 'fluids', 'energy transfer', 'conduction', 'radiation'],
      lessonIds: ['physics-course-energy-thermal-transfer', 'physics-energy-efficiency-gcse', 'physics-course-slg-particles-states']
    },
    {
      id: 'phys-4ph1-jun2021-q7b',
      subject: 'physics',
      board: 'Edexcel',
      code: '4PH1',
      paperCode: '4PH1/2P',
      session: 'Jun 2021',
      year: 2021,
      questionRef: 'Q7(b)',
      paperTitle: 'Pearson Edexcel International GCSE Physics, Paper 2P (4PH1/2P)',
      url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4ph1-2p-que-20210430.pdf',
      markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/exam-materials/4PH1_2P_rms_20210604.pdf',
      prompt: 'Two blocks are at rest on a table, viewed from above. A spring is attached to the large block (mass 75 g). The small block (mass 17 g) is attached by a piece of string to a fixed point on the table. The student pushes the two blocks together so that the spring is compressed and releases them. The small block has a speed of 6 m/s when the blocks are no longer in contact.\n\nUsing ideas about momentum, show that the speed of the large block is about 1 m/s after the blocks are no longer in contact. (4 marks)',
      marks: 4,
      whiteboardMarks: 4,
      questionType: 'written',
      keyPoints: [
        {
          label: 'conservation of momentum applies',
          any: ['conservation of momentum', 'momentum is conserved', 'total momentum before equals', 'total momentum after equals', 'total momentum stays constant']
        },
        {
          label: 'total momentum before release is zero / the momenta are equal and opposite',
          any: ['momentum before release', 'total momentum before is zero', 'total momentum before was zero', 'total momentum is zero', 'equal in magnitude', 'equal and opposite', 'momenta are equal', 'momenta are equal and opposite', 'momentum before the release is zero']
        },
        {
          label: 'momentum of the small block = 17 × 6 = 102 g m/s',
          any: ['102', '17 × 6', '17 x 6', '17*6', '0.102', 'momentum of the small block is 102', 'momentum of the small block = 102']
        },
        {
          label: 'speed of the large block = 102 / 75 = 1.36 m/s',
          any: ['102 / 75', '102/75', '1.36', '1.3 m/s', '1.4 m/s', '1.31', '1.32', '136']
        }
      ],
      minPoints: 4,
      model: 'By conservation of momentum, the total momentum before release is zero, so the two blocks have equal and opposite momenta. The momentum of the small block is 17 × 6 = 102 g m/s. The large block has momentum 102 g m/s in the opposite direction, so its speed is 102 / 75 = 1.36 m/s, which is about 1 m/s.',
      why: 'The mark scheme awards marks for conservation of momentum, the total momentum before release being zero (or equal and opposite momenta), working out the small block momentum as 17 × 6 = 102 g m/s, and evaluating the large block speed as 102 / 75 = 1.36 m/s.',
      reteach: 'Momentum before = momentum after. Initially both blocks are at rest, so total momentum is zero. That means the large block’s momentum must be equal and opposite to the small block’s momentum. Use p = m v for each block.',
      topics: ['momentum', 'conservation of momentum', 'collisions', 'explosion', 'spring', 'impulse', 'Newton third law'],
      lessonIds: ['physics-course-forces-momentum', 'physics-course-forces-conservation-momentum', 'physics-momentum-impulse-gcse', 'physics-course-forces-impulse', 'physics-course-forces-newton-third']
    }
  ]
};
