/* AQA GCSE Design and Technology 8552/8555 - NEA guidance for the autonomous ball-collecting robot (12 lessons). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552Nea = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var lessons = [
    {
      id: 'nea-overview-8552', sec: 'nea', sp: 'NEA', diff: 'foundation',
      title: 'NEA Overview and Assessment',
      summary: 'How the AQA 8552 non-exam assessment is structured, marked and evidenced. The NEA has no written paper; past-paper practice uses real 8552 Paper 1 written-paper questions.',
      teach: 'The NEA has no written paper: it is teacher-assessed coursework, marked by the centre and moderated. The past-paper step uses real 8552 Paper 1 written-paper questions on the same design and making content. The non-exam assessment (NEA) is worth 50 percent of the AQA GCSE Design and Technology 8552 grade. Students choose a design problem and produce a design portfolio and a working prototype. AQA expects the project to be developed iteratively, with clear evidence of investigation, design thinking, making, testing and evaluation. The written paper (Paper 1, 2 hours, 100 marks, 50 percent) tests core technical principles, specialist technical principles and designing and making principles, including questions based on a given design context. The NEA should show a clear design brief and specification, a range of creative ideas, development using materials and processes, a made prototype, and objective evaluation against the specification. Every page should evidence a decision and its reason; photographs and test data are stronger than unsupported claims. Work must be safe, ethical and show understanding of manufacturing and sustainability.',
      examples: [
        'A portfolio contents page lists investigation, brief, specification, concepts, development, making diary, testing and evaluation so the moderator can follow the project.',
        'Each design change page states the problem found in testing, the change made and the measured improvement in performance.'
      ],
      terms: [
        ['NEA', 'non-exam assessment: the school-based design and make project that is marked by teachers and moderated'],
        ['design portfolio', 'the structured record of a student design project showing research, ideas, development, making and evaluation'],
        ['moderation', 'the process where an external moderator checks the school marking of NEA work against national standards'],
        ['iterative design', 'developing a product through repeated cycles of prototype, test, evaluate and improve']
      ],
      recap: 'The NEA is 50 percent of 8552 and needs a clear iterative portfolio plus prototype; Paper 1 is 2 hours and 100 marks.'
    },
    {
      id: 'robot-design-brief-client', sec: 'nea', sp: 'NEA', diff: 'core', rich: true,
      title: 'Writing the Design Brief and Client Profile',
      summary: 'Turning the ball-collecting robot problem into a clear, focused design brief.',
      teach: 'A design brief is a short statement of the problem to solve, who it is for and the main constraints, while a client profile describes the person or organisation the product is made for. For the autonomous ball-collecting robot, start with primary research: talk to a PE teacher or sports coach, observe pupils collecting tennis balls and measure the court and balls. Then write a brief such as: design and make an autonomous robot that collects tennis balls from a school sports hall floor for a PE department, within a school budget and workshop capability. A good brief is specific enough to guide decisions but open enough to allow creative solutions. It should state the user, the task, the environment and any key constraints such as cost, size, safety and manufacturing method. The client profile humanises the user: age, abilities, storage space, noise tolerance and how often the product is used. The brief becomes the anchor for the specification and final evaluation. Avoid vague briefs like make a robot because they give no criteria to test against.',
      examples: [
        'Brief: design and build an autonomous robot to collect up to 20 tennis balls from a sports hall floor for a school PE department, using workshop processes and a budget of £60.',
        'Client profile: the PE department stores equipment in a small cupboard, uses the robot twice a week and needs a loud warning if the battery is low.'
      ],
      analogy: 'A design brief is like a match plan for a football team: it says who you are playing, where and what success looks like, without dictating every pass.',
      formal: 'Write the design brief as a concise statement of user, task, environment and constraints; write the client profile from research and use both to derive measurable specification points.',
      faded: { prompt: 'Complete the brief constraint for a school ball-collecting robot: a PE teacher says the cupboard shelf is 30 cm high, so the robot height must be what?', steps: ['The robot must fit on the storage shelf.', 'The shelf clearance is 30 cm.', 'The height constraint is therefore no more than 30 cm.'], answer: 'under 30 cm', accept: ['under 30 cm', 'less than 30 cm', 'no more than 30 cm', 'below 30 cm', '30 cm'], hint: 'State a maximum height that fits the shelf.', why: 'A measured storage limit becomes a clear size constraint in the brief.' },
      misconception: 'dt-nea',
      teachBack: ['State user, task, environment and constraints in the brief.', 'Base the client profile on real research, not guesses.', 'Turn brief constraints into numbered specification criteria.'],
      keywords: ['design brief', 'client profile', 'constraints', 'ball-collecting robot'],
      terms: [
        ['design brief', 'a short statement of the design problem, user, environment and key constraints'],
        ['client profile', 'a description of the intended user or organisation based on research'],
        ['constraint', 'a fixed limit such as budget, size, safety or available tools'],
        ['design specification', 'a numbered list of measurable requirements derived from the brief']
      ],
      recap: 'A strong brief names the user, task, environment and constraints; the client profile adds real user needs that feed the specification.'
    },
    {
      id: 'robot-specification', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Writing a Measurable Design Specification',
      summary: 'Converting the brief into numbered criteria that can be tested and evaluated.',
      teach: 'A design specification lists the requirements a successful product must meet, ideally as measurable criteria linked to the brief. Each point should have a criterion, a target value and a way to test it. For the ball-collecting robot, examples include: collects at least 18 of 20 tennis balls from a 3 m x 3 m floor area within 90 seconds; fits within a 30 cm high shelf; weighs no more than 2.5 kg with an empty bin; runs for at least 20 minutes on one charge; can be emptied by a Year 8 pupil in under 10 seconds; costs no more than £60 in materials; has a clearly visible stop button; and uses materials that can be recycled or separated. Group points into function, performance, user, safety, size, cost, aesthetics and sustainability. Specification criteria must be realistic and verifiable by the student, not wish lists. Later, the evaluation references each numbered point with test evidence.',
      examples: [
        'Criterion 4: the robot shall hold at least 20 standard tennis balls in a removable bin with a capacity of at least 2.5 litres.',
        'Criterion 7: the robot shall stop within 300 mm of a detected obstacle in testing, measured by ruler in three trials.'
      ],
      terms: [
        ['design specification', 'a numbered list of measurable requirements a product must meet to satisfy the brief'],
        ['performance criterion', 'a measurable target describing what the product must achieve, such as balls collected in a time'],
        ['constraint', 'a fixed limit on the design, such as budget, size, materials or safety rules'],
        ['acceptance test', 'a test that checks whether a product meets a specific specification criterion']
      ],
      recap: 'Turn the brief into numbered, measurable criteria and plan how each will be tested and reported in the evaluation.'
    },
    {
      id: 'robot-ideas-and-design-strategies', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Generating and Selecting Robot Concepts',
      summary: 'Creating a range of autonomous ball-collecting concepts and choosing one with criteria.',
      teach: 'Idea generation should produce several genuinely different concepts before selecting one. Start from the specification and the core functions: move around the floor, find or sweep balls, collect them into storage and stop safely. Use SCAMPER and biomimicry to move beyond a simple floor scoop: concepts could include a rotating brush roller, a conveyor intake, a vacuum nozzle, a wide funnel scoop, a beater bar and a sweeper arm. Sketch each concept with annotations showing how it collects balls, how it is driven and where balls are stored. Evaluate concepts using an idea matrix scored against criteria such as balls collected, reliability, build difficulty, cost, weight and user safety. The selected concept should be justified with evidence, not just personal preference. Record rejected ideas and why they lost, because it shows design thinking. The best concept is often the one that is simplest to make reliably within the time and tools available.',
      examples: [
        'Concept A is a fixed front scoop; Concept B is a rotating brush feeding a conveyor; Concept C is a wide funnel with a rear bin. A matrix scores C highest on capacity and build simplicity.',
        'SCAMPER Reverse leads to a concept that drives over the balls onto a low ramp so they roll into a bin without a powered brush.'
      ],
      terms: [
        ['concept', 'an early broad idea for how a product could solve the design problem'],
        ['idea matrix', 'a table that scores design ideas against weighted criteria to support selection'],
        ['SCAMPER', 'a checklist of prompts - Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse - used to generate ideas'],
        ['divergent thinking', 'generating a wide range of different ideas before evaluating them']
      ],
      recap: 'Generate several distinct concepts, sketch and annotate them and select one using a criteria matrix with recorded reasons.'
    },
    {
      id: 'robot-materials-and-components', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Selecting Materials and Components for the Robot',
      summary: 'Justifying the materials, motors, wheels and electronics for the ball-collecting robot.',
      teach: 'Once the concept is selected, list every part and decide whether to make or buy it. Structural parts such as the chassis and scoop can be laser-cut from 6 mm plywood for stiffness and low cost, or cut from recycled aluminium for lower mass. Grip parts such as wheel tyres and scoop lips can use rubber or high-impact polystyrene. Bought standard components include geared DC motors, wheels, ball bearings, machine screws, a motor driver board, an ultrasonic distance sensor, a microcontroller and a rechargeable battery pack with a switch. For each choice, write the requirement, the options and the reason for the final selection. Check compatibility: motor voltage and stall current against the driver and battery, wheel diameter and gear ratio against the required speed and torque, and shaft diameter against bearings and hubs. Choosing a motor that is too weak causes stalling on ramps; too powerful adds mass and current draw. Keep a bill of materials with supplier, quantity and cost.',
      examples: [
        'The chassis uses 6 mm FSC plywood for easy laser cutting and stiffness; the scoop lip uses a 3 mm high-impact polystyrene strip for low friction.',
        'Two 6 V geared motors with 1:48 gearboxes drive 65 mm rubber wheels; the motor driver is rated at 2 A per channel, above the 1.2 A stall current.'
      ],
      terms: [
        ['bill of materials', 'a complete list of materials, parts and quantities needed to build a product, often with costs'],
        ['geared motor', 'a motor combined with a gearbox to reduce speed and increase output torque'],
        ['make or buy decision', 'choosing whether to manufacture a part in-house or purchase a ready-made standard component'],
        ['compatibility', 'how well components suit each other in voltage, current, size, load and interface']
      ],
      recap: 'List every part, choose make or buy, justify materials and check electrical, torque, size and fixing compatibility.'
    },
    {
      id: 'robot-structure-and-drive', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Robot Structure, Drive and Steering',
      summary: 'Designing a stable chassis, drive layout and movement control for ball collection.',
      teach: 'The structure must hold the battery, motors, electronics and full ball bin without flexing, tipping or blocking the wheels. A low centre of mass improves stability, so place the battery and motors low and near the centre. A three- or four-wheel chassis with two driven wheels and a castor or skid is simple; skid steering turns by running the wheels at different speeds or directions. Track width and wheelbase affect turning circle and stability: wider and longer is steadier but needs more space to turn. The drive system must deliver enough torque to start moving and push balls, and enough grip to avoid wheel spin on smooth floors. Motor mounts must keep gears meshed at the correct centre distance and axles parallel. Caster wheels should swivel freely and not carry too much load. Design the chassis with slots and screw holes for adjustment, and check wheel arches clear the tyres through the full steering and suspension movement.',
      examples: [
        'A two-wheel drive plus rear castor robot turns in place by reversing one wheel and driving the other, allowing tight turns near walls.',
        'The battery pack is mounted low between the motors so the centre of mass stays near the axle line even when the 20-ball bin is full.'
      ],
      terms: [
        ['chassis', 'the main structural frame of the robot that carries the motors, battery, electronics and bin'],
        ['skid steering', 'steering a vehicle by varying the speed or direction of its left and right drive wheels'],
        ['wheelbase', 'the distance between the front and rear axles, or between the drive axle and castor, affecting stability and turning'],
        ['centre of mass', 'the point where the weight of an object is considered to act; a low position improves stability']
      ],
      recap: 'Keep mass low and central, size wheelbase and track for stability and turning, and ensure the drive has torque and grip without wheel spin.'
    },
    {
      id: 'robot-ball-collection-mechanism', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Designing the Ball Collection Mechanism',
      summary: 'How to design a scoop, brush or intake that picks up tennis balls reliably.',
      teach: 'The collection mechanism is the heart of the robot. A tennis ball is about 67 mm in diameter, so the intake opening and scoop lip must be sized around this. A floor-level scoop uses a curved lip that meets the floor with a very small gap; too high and balls pass under, too low and it drags. Side walls funnel balls inward, and a slight upward slope lifts them into the bin. A rotating brush or roller can sweep balls up and is more effective on uneven floors but needs a motor, bearings and a way to stop balls jamming. The bin needs enough volume for 20 balls (about 2.5 to 3 litres) and shaped walls so balls do not roll out when the robot turns or stops. Test with real tennis balls on the actual floor: measure collection percentage, jams and how easily balls are emptied. A simple reliable scoop often beats a complex mechanism that jams.',
      examples: [
        'A curved plywood scoop with a rubber lip set 1 mm above the floor and 140 mm wide catches three balls at once and lifts them into a 3-litre bin.',
        'A rotating brush with soft bristles sweeps balls up a 25 degree ramp; tests show it collects 19 of 20 balls but jams when a ball is trapped sideways.'
      ],
      terms: [
        ['intake', 'the opening or mechanism where balls enter the robot collection system'],
        ['scoop lip', 'the leading edge of a scoop that meets the floor to guide balls upward'],
        ['jamming', 'when balls or material become stuck and stop a mechanism working'],
        ['collection efficiency', 'the percentage of balls a robot collects from a test area within a set time']
      ],
      recap: 'Size the intake around the ball, keep the lip close to the floor, funnel with side walls, test for jams and give the bin enough volume.'
    },
    {
      id: 'robot-control-electronics-programming', sec: 'nea', sp: 'NEA', diff: 'core', rich: true,
      title: 'Robot Control Electronics and Programming',
      summary: 'Building the input-process-output control system for an autonomous ball collector.',
      teach: 'Autonomous behaviour needs a control system that senses, decides and acts. Inputs may include an ultrasonic distance sensor for obstacles and bin level, an infrared line or floor sensor, a button for start and stop, and a battery voltage monitor. The microcontroller reads these inputs in a loop, runs the control program and sends signals to outputs: the motor driver for left and right drive motors, the intake motor, a buzzer and status LEDs. The program should be structured into clear states, such as waiting for start, searching for balls, collecting, returning or emptying, and stopping safely. Use threshold values and debounce so sensor noise does not cause erratic movement, and add a fail-safe that stops motors if the robot is lifted or the battery is low. Motor power must come from the battery through a driver, with common ground to the microcontroller, and a fuse or switch for safety. Test each input and output on its own, then test the complete control loop in a simple enclosed area before a full court trial. Record a flowchart or pseudocode in the portfolio.',
      examples: [
        'State SEARCH: drive forward slowly while sweeping left and right; if the ultrasonic sensor reads under 200 mm, switch to AVOID and reverse-turn away from the obstacle.',
        'State COLLECT: drive the intake motor and move forward; if the bin full switch is pressed or collection time exceeds 90 seconds, stop the intake and sound the buzzer.'
      ],
      analogy: 'The control program is like a referee: it watches what is happening through sensors, applies the rules and tells the motors what to do next.',
      formal: 'Structure robot software as a loop of input reading, state decision and output writing; use a motor driver between microcontroller and motors, debounce noisy inputs and define safe stop states for faults.',
      faded: { prompt: 'Complete the control rule: if the ultrasonic sensor reads less than 200 mm in front of the robot, what should the drive state do?', steps: ['The reading is an input giving distance to an obstacle.', 'The process compares 200 mm with the set threshold.', 'When closer than the threshold, the output should avoid a collision.'], answer: 'stop and turn away', accept: ['stop and turn away', 'avoid the obstacle', 'stop and reverse', 'turn away'], hint: 'The robot must not drive into the obstacle.', why: 'The controller should switch to an avoid state that stops forward motion and turns away.' },
      misconception: 'dt-systems',
      teachBack: ['Read inputs, decide state, write outputs in a repeating loop.', 'Use a motor driver and common ground; never power motors from a microcontroller pin.', 'Add debounce, low-battery stop and obstacle avoidance fail-safes.'],
      keywords: ['microcontroller', 'ultrasonic sensor', 'motor driver', 'state machine', 'flowchart', 'robot program'],
      terms: [
        ['microcontroller', 'a small programmable chip that reads inputs, runs a program and drives outputs'],
        ['motor driver', 'a circuit that supplies motor current controlled by a low-power microcontroller signal'],
        ['ultrasonic sensor', 'an input sensor that measures distance by sending and timing reflected sound pulses'],
        ['state', 'a named mode in a control program, such as searching, collecting or avoiding']
      ],
      recap: 'Design the control system as input-process-output with clear states, a motor driver, safe stop rules and staged testing.'
    },
    {
      id: 'robot-prototype-making-tolerances', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Making and Assembling the Prototype',
      summary: 'Planning the build, applying tolerances and keeping a making diary.',
      teach: 'Building the prototype should follow a clear making plan with a cutting list, tools, safety checks and assembly sequence. Cut and drill flat chassis parts first, using a jig for matching axle holes, then dry-assemble to check fit before gluing or final tightening. Keep tolerances realistic: laser-cut slots may need 0.1 mm kerf allowance, press-fit axles need an interference fit while rotating shafts need a clearance fit, and 3D-printed holes often come out slightly small. Photograph each stage and record problems and fixes in a making diary: this is evidence for the NEA. Check electrical connections before connecting the battery, keep wires clear of gears and add strain relief. After assembly, test the robot unloaded, then with empty bin, then with a full load. Record the final build changes compared with the design drawings so the evaluation can explain deviations.',
      examples: [
        'Axle holes are drilled with a 4 mm bit in a jig; a 4 mm steel axle is test-fitted through bearings and the fit is adjusted with a reamer before final assembly.',
        'The making diary notes that the first 3D-printed motor mount holes were 0.2 mm too small, so the model was reprinted with a 0.2 mm hole allowance.'
      ],
      terms: [
        ['making diary', 'a dated record of build steps, problems, decisions and photographs kept during prototype manufacture'],
        ['clearance fit', 'a fit where the hole is slightly larger than the shaft so parts can move freely'],
        ['interference fit', 'a fit where the shaft is slightly larger than the hole so the parts grip tightly when pressed together'],
        ['kerf allowance', 'extra size added to a slot or subtracted from a part to compensate for material removed by cutting']
      ],
      recap: 'Plan the build and assembly order, use jigs and sensible fits, keep a photographed making diary and record deviations from drawings.'
    },
    {
      id: 'robot-testing-and-evaluation', sec: 'nea', sp: 'NEA', diff: 'core', rich: true,
      title: 'Testing and Evaluating the Robot',
      summary: 'Running fair tests against the specification and turning results into improvements.',
      teach: 'Testing proves whether the robot meets its specification. Plan a test for each numbered criterion, with clear method, equipment, conditions and success target. For the ball-collecting robot, run tests such as collection efficiency from a marked 3 m x 3 m grid with 20 balls over three trials, time to empty the bin by a representative user, ramp climbing angle, battery runtime, stopping distance from an obstacle and noise level. Keep conditions fair: same floor, ball type, battery charge and start position. Record raw results in a table, calculate averages and compare with the target. Photograph or video tests so evidence is credible. Evaluation is not just listing scores: explain why each result happened, identify the most important weakness, propose a specific design change and, where possible, test the improved version to show the effect. Also evaluate the design process: what research helped, what was difficult, what you would change about materials, manufacture, cost, safety and sustainability. A strong evaluation uses evidence, distinguishes specification met and not met, and suggests realistic next steps rather than vague claims.',
      examples: [
        'Collection test: 20 balls on a 3 m x 3 m marked area, three trials give 17, 18 and 18 balls for an average of 17.7, just below the 18-ball target, so the scoop lip is lowered by 1 mm and retested.',
        'User test: five Year 8 pupils empty a full bin; average time is 7.4 seconds against a 10 second target, and all say the clip is easy to use.'
      ],
      analogy: 'Testing is like a mock exam: the mark is useful only if you use it to find the weak topics and improve before the real one.',
      formal: 'Evaluate by comparing measured test results with each specification criterion, explaining causes, proposing specific changes and testing the improved prototype; report limitations and next steps.',
      faded: { prompt: 'A robot collects 14, 16 and 15 balls in three trials against a target of 18. Calculate the mean and decide whether the criterion is met.', steps: ['Add the trials: 14 + 16 + 15 = 45.', 'Divide by 3 trials: 45 / 3 = 15.', 'Compare 15 with the target of 18.'], answer: '15, target not met', accept: ['15 target not met', '15 not met', 'mean 15 not met', '15, not met'], hint: 'Find the mean and compare it with 18.', why: 'The mean is 15, which is below 18, so the criterion is not met and the scoop needs improvement.' },
      misconception: 'dt-nea',
      teachBack: ['Test each specification criterion with a fair, repeated method and record raw data.', 'Explain causes of results and test the improved version.', 'Evaluate sustainability, cost, safety and the design process honestly.'],
      keywords: ['testing', 'evaluation', 'specification', 'collection efficiency', 'mean', 'iteration'],
      terms: [
        ['fair test', 'a test where one variable is changed and all other conditions are kept the same'],
        ['mean', 'the average of a set of results, found by adding and dividing by the number of values'],
        ['specification criterion', 'a measurable target the prototype must meet to be judged successful'],
        ['iteration', 'a cycle of testing, evaluating and changing a design to improve it']
      ],
      recap: 'Test each criterion fairly, compare with targets, explain causes, retest improvements and evaluate limitations, safety and sustainability.'
    },
    {
      id: 'nea-documentation-and-evidence', sec: 'nea', sp: 'NEA', diff: 'foundation',
      title: 'Portfolio Documentation and Evidence',
      summary: 'Presenting research, ideas, development, making and testing clearly for assessment. The NEA has no written paper; past-paper practice uses real 8552 Paper 1 written-paper questions.',
      teach: 'The NEA has no written paper: it is teacher-assessed coursework, marked by the centre and moderated. The past-paper step uses real 8552 Paper 1 written-paper questions on the same design and making content. The NEA portfolio should tell a clear story from problem to evaluation. Organise it into sections: investigation and research, design brief and specification, concept ideas, development and testing, final design, making and assembly, testing and evaluation. Each page should have a clear heading, purpose and evidence: annotated sketches, CAD screenshots, photographs, test tables, graphs, costings and short explanations of decisions. Write in concise paragraphs or bullet points, explaining what was done, what happened and what changed. Label images and keep a contents page so the moderator can find evidence quickly. Do not rely on decorative presentation boards with little content; credit comes from evidence of thinking and making. Check that every specification point is tested and evaluated, and that sources of research and any help are acknowledged. Keep a digital backup and check image quality before submission.',
      examples: [
        'A development page shows the v1 scoop photograph, test table of 14/16/15 balls, the changed CAD curve and v2 test result of 18/19/18.',
        'A contents page maps each AQA assessment strand to page numbers so the moderator can locate research, design, making and evaluation evidence.'
      ],
      terms: [
        ['portfolio', 'the organised collection of evidence showing the design, making and evaluation of the NEA project'],
        ['annotation', 'notes added to a sketch, photograph or diagram explaining features, materials, dimensions or decisions'],
        ['evidence', 'recorded data, photographs, test results or drawings that support a claim in the portfolio'],
        ['appendix', 'a section at the end of a document containing supporting material such as full test tables or component data sheets']
      ],
      recap: 'Organise the portfolio into a clear evidence trail with labelled images, test data, decisions and a contents page.'
    },
    {
      id: 'nea-final-evaluation-and-improvements', sec: 'nea', sp: 'NEA', diff: 'core',
      title: 'Final Evaluation and Next Steps',
      summary: 'Writing a balanced final evaluation and realistic plan for further improvement. The NEA has no written paper; past-paper practice uses real 8552 Paper 1 written-paper questions.',
      teach: 'The NEA has no written paper: it is teacher-assessed coursework, marked by the centre and moderated. The past-paper step uses real 8552 Paper 1 written-paper questions on the same design and making content. The final evaluation brings the project together. Start by revisiting the brief and each numbered specification point, stating clearly whether it was met, exceeded or not met, with test evidence. Comment on the prototype strengths and weaknesses in use: performance, reliability, safety, ergonomics, cost, manufacture and sustainability. Explain key problems and how they were solved during the project, and what you would do differently with more time or better tools. Propose specific next-step improvements, such as a lighter battery mount, a jam-clearing sensor, a brushless intake, a quieter gearbox or a recyclable single-material scoop, and say what effect each should have. Evaluate the design process as well as the product: which research was most useful, which prototype taught the most and how well the time was managed. Be honest about limits and avoid vague claims. A good evaluation is evidence-based, balanced and forward-looking, and it should make clear what the product achieves for its user.',
      examples: [
        'Criterion 1 met: mean collection was 18.3 of 20 after lowering the scoop lip, exceeding the target of 18; the improvement is traced to the lip test data.',
        'Next step: fit an infrared ball-present sensor to stop the intake when no ball is ahead, reducing battery use by an estimated 25 percent in long sessions.'
      ],
      terms: [
        ['final evaluation', 'an evidence-based judgement of how well the finished prototype meets the brief and specification'],
        ['limitation', 'a constraint or weakness that restricts how well the product or test performed'],
        ['next step', 'a specific, realistic improvement proposed after evaluation'],
        ['specification met', 'a criterion that has been achieved according to test evidence']
      ],
      recap: 'Judge every specification point with evidence, discuss strengths, limits and process, and propose specific, realistic next steps.'
    }
  ];
  // Round 29: checkable NEA milestones across research, specification, design ideas, development, making and evaluation.
  var MILESTONES = {
    'nea-overview-8552': { stage: 'research', title: 'Set up the NEA portfolio and assessment map', evidence: 'Portfolio contents page, assessment objective map and project timeline', doneWhen: ['Contents page lists research, brief, specification, ideas, development, making, testing and evaluation', 'Timeline shows at least 6 dated milestones from research to final evaluation'] },
    'robot-design-brief-client': { stage: 'research', title: 'Research the user and write the design brief', evidence: 'Client interview notes, sports hall measurements and a one-paragraph design brief', doneWhen: ['Brief names the user, task, environment and at least 3 constraints', 'At least 5 primary or secondary research notes are dated and referenced in the brief'] },
    'robot-specification': { stage: 'specification', title: 'Write a measurable specification', evidence: 'Numbered specification table with criterion, target value, test method and priority', doneWhen: ['At least 8 numbered criteria are measurable', 'Each criterion has a target value and a test method'] },
    'robot-ideas-and-design-strategies': { stage: 'design ideas', title: 'Generate and evaluate design ideas', evidence: 'At least 6 annotated concept sketches plus a scored decision matrix', doneWhen: ['At least 6 distinct concepts are sketched and annotated', 'A decision matrix scores concepts against the specification and justifies the chosen idea'] },
    'robot-materials-and-components': { stage: 'design ideas', title: 'Select materials and components with justification', evidence: 'Materials and component table with properties, cost, availability and sustainability notes', doneWhen: ['Every material and component choice is linked to a specification criterion', 'Costs are totalled and checked against the budget'] },
    'robot-structure-and-drive': { stage: 'development', title: 'Develop chassis, drive and steering', evidence: 'CAD or dimensioned drawings, gear ratio calculation and a tested chassis prototype', doneWhen: ['Dimensioned drawings show chassis size, wheelbase and ground clearance', 'Drive speed or gear ratio is calculated and checked by a physical test'] },
    'robot-ball-collection-mechanism': { stage: 'development', title: 'Develop the ball collection mechanism', evidence: 'Mechanism sketches, intake test video or photos and measured collection data', doneWhen: ['Mechanism is tested on at least 3 ball positions or densities', 'Test data records balls collected out of 20 and a design change made in response'] },
    'robot-control-electronics-programming': { stage: 'development', title: 'Develop control electronics and program', evidence: 'Circuit diagram, annotated code listing and sensor test log', doneWhen: ['Circuit diagram matches the built circuit and labels inputs and outputs', 'Code is tested for forward, turn, stop and sensor conditions with recorded results'] },
    'robot-prototype-making-tolerances': { stage: 'making', title: 'Make and assemble the prototype', evidence: 'Making diary with dated photos, tools list, tolerance checks and safety notes', doneWhen: ['Making diary has at least 6 dated entries with photos', 'Critical dimensions are measured against drawings and out-of-tolerance parts are corrected'] },
    'robot-testing-and-evaluation': { stage: 'evaluation', title: 'Run structured tests and evaluate against specification', evidence: 'Test table with at least 3 repeat trials, results and evaluation against numbered criteria', doneWhen: ['At least 3 repeat trials are recorded with mean results', 'Every numbered specification criterion is marked met, exceeded or not met with evidence'] },
    'nea-documentation-and-evidence': { stage: 'making', title: 'Complete portfolio documentation and evidence trail', evidence: 'Portfolio contents check, labelled photos, test data and decision log', doneWhen: ['Every portfolio section has a page number and labelled evidence', 'All design changes are dated and linked to test evidence'] },
    'nea-final-evaluation-and-improvements': { stage: 'evaluation', title: 'Write final evaluation and next steps', evidence: 'Final evaluation page and a specific improvement plan', doneWhen: ['Strengths, limitations and process are judged with test evidence', 'At least 3 specific next-step improvements are proposed with expected effects'] }
  };
  var order = ['research', 'specification', 'design ideas', 'development', 'making', 'evaluation'];
  lessons.forEach(function (l) {
    var m = MILESTONES[l.id];
    if (m) l.neaMilestones = [Object.assign({ id: 'nea-milestone-' + l.id, stageOrder: order.indexOf(m.stage) + 1 }, m)];
  });
  lessons.MILESTONES = lessons.reduce(function (acc, l) { return acc.concat(l.neaMilestones || []); }, []);
  return lessons;
});
