/* AQA GCSE Design and Technology 8552/8555 - Section 3.3 Designing and making principles, part B (18 lessons). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552DesignB = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'cad-and-prototyping', sec: 'designing', sp: '3.3.5', diff: 'core',
      title: 'CAD Modelling and Digital Prototyping',
      summary: 'How 3D CAD models, assemblies and simulations help develop ideas before making.',
      teach: 'CAD software lets designers build accurate 3D models, assemblies and drawings. A good workflow starts with fully constrained sketches, then extrudes, revolves or lofts features, adds fillets and holes, and checks dimensions. Assembly tools let the designer test whether wheels, shafts, gears and bin fit without collisions, and simulation tools can check motion range, interference, weight or stress. Rendering gives realistic images for presentation, while drawings and STL or DXF files export data to CAM. CAD speeds up changes and reduces material waste, but a model is only as good as its inputs: wrong dimensions, ignored tolerances or unrealistic material properties give false confidence. Designers combine CAD with physical prototypes because digital models do not show everything, such as grip, balance, dust or how real balls jam.',
      examples: [
        'A robot chassis assembly is checked in CAD for wheel clearance and steering arc before any parts are cut from plywood.',
        'A student uses the CAD measuring tool to check that a 20-tooth gear and 40-tooth gear centre distance matches the motor mount slots.'
      ],
      terms: [
        ['CAD model', 'a digital three-dimensional representation of a product built in computer-aided design software'],
        ['assembly', 'a CAD file or drawing that combines several parts to check how they fit and move together'],
        ['interference check', 'a CAD test that detects where two parts overlap or collide in an assembly'],
        ['export', 'saving CAD data in a format such as STL, DXF or STEP for CAM machines or sharing']
      ],
      recap: 'CAD helps shape, test assemblies and export CAM files; verify dimensions and tolerances and still test physical prototypes.'
    },
    {
      id: 'prototype-materials', sec: 'designing', sp: '3.3.6', diff: 'foundation',
      title: 'Prototyping Materials and Methods',
      summary: 'Choosing quick, cheap materials to test form, fit and function at each stage.',
      teach: 'A prototype is a test version of a design. Early concept prototypes use cheap, fast materials such as cardboard, foam board, paper, modelling clay or tape to check size and form. Functional prototypes use materials closer to the final product so mechanisms, strength and joints can be tested realistically. A scale model checks proportions and appearance; a mock-up checks ergonomics with a real user; a functional prototype checks that the product actually works. Designers choose prototype materials by what question they need to answer: cardboard is fine for bin volume but not for testing a motor shaft, and a 3D-printed part is useful for checking fit but may not have the same strength as the final moulded part. Record what each prototype was testing and what was learned.',
      examples: [
        'A cardboard scoop mock-up is taped to the robot to check the width needed to catch three balls at once before cutting plywood.',
        'A 3D-printed motor bracket is test-fitted to check screw holes align, then the final bracket is cut from aluminium for strength.'
      ],
      terms: [
        ['prototype', 'a test version of a product built to check an idea, fit, appearance or function'],
        ['mock-up', 'a full-size simple model, often of cardboard or foam, used to check size, layout or ergonomics'],
        ['scale model', 'a model made at a fixed proportion smaller or larger than the real product'],
        ['functional prototype', 'a prototype built with working parts to test whether the product performs its function']
      ],
      recap: 'Match prototype material and method to the question being tested; record what was learned and use it to improve the design.'
    },
    {
      id: 'modelling-and-testing', sec: 'designing', sp: '3.3.6', diff: 'core',
      title: 'Modelling, Testing and Recording Results',
      summary: 'How to plan fair tests, collect data and use evidence to develop a prototype.',
      teach: 'Testing turns a prototype into useful evidence. A good test defines the goal, the conditions, the variables kept constant and the measurements to record. For the ball-collecting robot, tests could measure balls collected in 60 seconds, percentage of balls collected from a grid, ramp climbing angle, battery runtime and user emptying time. Run each test more than once and calculate an average; record failures as well as successes. Use a table with trial number, condition, result and notes, then compare against the specification. A fair test changes one independent variable at a time and keeps floor surface, ball type and battery charge the same. Photographs or short videos of tests are strong NEA evidence. The evaluation should state what the data shows and what design change follows, not just whether the result felt good.',
      examples: [
        'A scoop test releases 20 balls on a smooth floor and counts how many enter the bin in 60 seconds across three trials, giving 14, 16 and 15 for an average of 15.',
        'A ramp test raises the slope in 5 degree steps until wheels slip, recording the maximum climb angle for each tyre type.'
      ],
      terms: [
        ['fair test', 'a test where only one variable is changed while all other conditions are kept the same'],
        ['independent variable', 'the factor a designer deliberately changes in a test, such as ramp angle or motor voltage'],
        ['dependent variable', 'the factor measured in a test, such as balls collected or time taken'],
        ['anomaly', 'a result that does not fit the pattern and should be checked or repeated']
      ],
      recap: 'Plan fair tests, keep conditions constant, repeat and average results against the specification, and turn evidence into a design change.'
    },
    {
      id: '3d-printing-cnc', sec: 'designing', sp: '3.3.6', diff: 'core',
      title: '3D Printing and CNC for Prototypes',
      summary: 'Using additive and computer-controlled machines to make accurate prototype parts quickly.',
      teach: '3D printing builds a part layer by layer from a digital model, usually by melting filament (FDM) or curing resin. It is excellent for complex shapes, custom brackets, gear spacers and quick design changes, but printed parts are often weaker across layers and have a visible layer texture. CNC routers, laser cutters and vinyl cutters use CAM files to cut or engrave sheet material accurately and quickly. Both need correct machine settings: layer height, infill, bed adhesion and orientation for 3D printing; focus, power and speed for laser cutting. Designers design for the process by adding wall thickness, avoiding unsupported overhangs and allowing for kerf (the width of the laser cut). Prototype parts should be checked against the drawing and fitted to the assembly before a final material is chosen.',
      examples: [
        'A robot wheel hub is 3D printed with 40 percent infill and oriented so layers run around the hub, resisting the torque from the drive gear.',
        'Laser-cut plywood finger joints are designed with 0.1 mm kerf allowance so the slots fit tightly after the beam removes material.'
      ],
      terms: [
        ['FDM', 'fused deposition modelling: a 3D printing process that melts and lays down thermoplastic filament layer by layer'],
        ['infill', 'the internal pattern and density inside a 3D-printed part that affects strength, weight and print time'],
        ['kerf', 'the width of material removed by a laser or saw blade, which must be allowed for in joint design'],
        ['layer adhesion', 'the strength of the bond between successive layers in a 3D-printed part']
      ],
      recap: '3D printing suits quick complex prototypes but is weaker across layers; CNC cutting is accurate and fast; design for each process limits.'
    },
    {
      id: 'selecting-for-robot', sec: 'designing', sp: '3.3.7', diff: 'core',
      title: 'Selecting Materials and Components for the Robot',
      summary: 'Applying selection criteria to the autonomous ball-collecting robot build.',
      teach: 'For the robot, material and component selection must suit the school workshop, budget and performance needs. The chassis needs stiffness and low mass: 6 mm plywood is easy to laser cut and stiff enough, while aluminium is lighter and stronger but harder to cut. The scoop needs a low-friction, tough surface that slides over the floor: high-impact polystyrene or polypropylene sheet works well. The wheels need grip: rubber tyres on a light polymer or 3D-printed hub. Structural fasteners should be steel machine screws with nuts for serviceability, while non-structural brackets can use printed parts. Motors need enough torque at the chosen wheel diameter, a gear ratio that trades speed for torque, and a motor driver rated above the stall current. A selection table should score options and record final choices with reasons.',
      examples: [
        'A plywood chassis with laser-cut slots is chosen over an aluminium frame because it is cheaper, available in school and stiff enough for a 1 kg robot.',
        'A 12 V geared motor with a 1:30 gearbox is chosen because it delivers around 0.6 kg cm at the wheel after gearing, enough to climb a ramp.'
      ],
      terms: [
        ['chassis', 'the main frame or body of a vehicle or robot that supports the other components'],
        ['torque', 'the turning effect of a force, measured in newton-metres or kilogram-centimetres'],
        ['stall current', 'the current a motor draws when its shaft is held still, used to check driver and battery ratings'],
        ['serviceable', 'designed so parts can be accessed, removed and replaced easily for repair or maintenance']
      ],
      recap: 'Select robot materials and components by stiffness, mass, friction, grip, torque, current rating, workshop tools and serviceability.'
    },
    {
      id: 'sustainability-in-selection', sec: 'designing', sp: '3.3.7', diff: 'core',
      title: 'Sustainability in Material and Component Choices',
      summary: 'Balancing performance with environmental impact when selecting materials and parts.',
      teach: 'Sustainability in selection means comparing not just performance and cost but where each material comes from and where it will go at end of life. Designers favour recycled content, certified timber, recyclable single-material parts and standard components that can be reused from old equipment. Mixed materials such as laminated composites and glued assemblies are harder to recycle, so mechanical fastenings and snap fits may be better. Designers should avoid over-specifying: using carbon fibre for a school robot may be unnecessary if plywood performs well. They should also plan for battery recycling and safe disposal of electronics. A simple scoring table can include an environmental column so the trade-off is visible. The final selection should show a reasoned balance, not a token green claim.',
      examples: [
        'The robot frame uses FSC-certified plywood and recycled aluminium tube, with screws so parts can be separated for recycling at end of life.',
        'A designer rejects a glued-on plastic scoop and uses two bolts instead, so the scoop can be replaced when worn and the materials separated.'
      ],
      terms: [
        ['recycled content', 'the proportion of a material made from recovered waste rather than new raw material'],
        ['single-material design', 'designing a part or product from one material so it is easier to recycle'],
        ['over-specification', 'using a material or component with higher performance than needed, wasting cost and resources'],
        ['end-of-life plan', 'the intended route for a product or its parts after use, such as reuse, recycling or safe disposal']
      ],
      recap: 'Include environmental criteria in selection: recycled or certified materials, single-material parts, fasteners over glue and a clear end-of-life plan.'
    },
    {
      id: 'tolerances', sec: 'designing', sp: '3.3.8', diff: 'core', rich: true,
      title: 'Tolerances and Dimensional Accuracy',
      summary: 'Why exact sizes are impossible and how tolerances keep parts fitting and working.',
      teach: 'No manufacturing process is perfectly exact, so designers give tolerances: the acceptable upper and lower limits for a dimension. A hole dimension of 4.00 +/- 0.05 mm means any size from 3.95 to 4.05 mm is acceptable. Tolerances allow for machine accuracy, tool wear, material movement and operator variation while still letting parts fit and work. A clearance fit leaves a small gap so a shaft turns freely in a bearing; an interference fit makes the shaft slightly larger than the hole so it grips tightly. Tighter tolerances improve precision but cost more because they need better machines, slower processes and more inspection. Designers choose the loosest tolerance that still meets function, and consider how tolerances stack when several parts assemble in a chain. For a robot axle and wheel hub, the hub hole and axle must be specified together so the wheel fits without wobble or being impossible to push on.',
      examples: [
        'A 4 mm axle with a 4.2 +/- 0.05 mm wheel hub hole gives a clearance fit so the wheel spins freely without wobble.',
        'A 3 mm laser-cut slot is specified at 3.1 mm to allow for kerf and paint thickness so the 3 mm plywood tab still fits snugly.'
      ],
      analogy: 'A tolerance is like a recipe saying add 1 to 2 teaspoons of spice: any amount in that range still makes an edible dish.',
      formal: 'A tolerance is the permitted variation around a nominal dimension; clearance fits leave a gap for movement, interference fits grip by overlap, and tighter tolerances raise manufacturing cost.',
      faded: { prompt: 'A shaft is 10.00 +/- 0.02 mm and a bush hole is 10.00 +/- 0.02 mm. What is the smallest possible clearance between them?', steps: ['Smallest clearance occurs with the smallest hole and the largest shaft.', 'Smallest hole = 10.00 - 0.02 = 9.98 mm.', 'Largest shaft = 10.00 + 0.02 = 10.02 mm.', 'Clearance = hole - shaft = 9.98 - 10.02.'], answer: '-0.04 mm, an interference fit', accept: ['-0.04 mm an interference fit', '-0.04', 'interference fit', '-0.04mm'], hint: 'A negative clearance means the parts overlap and must be forced together.', why: 'Worst-case minimum clearance is -0.04 mm, meaning an interference fit is possible.' },
      misconception: 'dt-tolerances',
      teachBack: ['Tolerance is the acceptable range around a nominal size.', 'Clearance fits allow movement; interference fits grip tightly.', 'Tighter tolerances cost more, so specify only as tight as function requires.'],
      keywords: ['tolerance', 'clearance fit', 'interference fit', 'nominal size', 'accuracy'],
      terms: [
        ['tolerance', 'the acceptable range by which a dimension may vary from its nominal value'],
        ['clearance fit', 'a fit where the hole is slightly larger than the shaft so parts can move freely'],
        ['interference fit', 'a fit where the shaft is slightly larger than the hole so parts grip tightly'],
        ['nominal size', 'the stated target dimension before tolerances are applied']
      ],
      recap: 'Tolerances set acceptable limits around a nominal size; match fit type to function and avoid tighter tolerances than needed.'
    },
    {
      id: 'accuracy-precision', sec: 'designing', sp: '3.3.8', diff: 'core',
      title: 'Accuracy, Precision and Quality',
      summary: 'The difference between accuracy and precision and how to check both in making.',
      teach: 'Accuracy is how close a measurement or part is to the true intended value. Precision is how repeatable or finely resolved the measurement or process is: a ruler with 1 mm marks is more precise than one with 5 mm marks, and a machine that repeats the same off-size part is precise but not accurate. In making, check dimensions with suitable tools such as a steel rule, vernier caliper or micrometer, and compare with the drawing. A part within tolerance is acceptable even if not perfect. Process capability matters: a laser cutter may hold 0.1 mm while a hand fretsaw may drift by 1 mm, so designers match tolerances to the process. Calibration of tools and zeroing calipers prevents systematic errors that make every part identical but wrong.',
      examples: [
        'A 3D printer repeatedly prints a 20.3 mm hole when 20.0 mm was designed: the output is precise but inaccurate until the flow or hole compensation is adjusted.',
        'A student checks each laser-cut robot panel with a steel rule against the 1 mm tolerance before assembly rather than assuming the machine is correct.'
      ],
      terms: [
        ['accuracy', 'how close a measured or made value is to the true target value'],
        ['precision', 'how repeatable a measurement or process is and how fine its resolution is'],
        ['calibration', 'checking or adjusting a measuring tool against a known standard so readings are accurate'],
        ['quality control', 'checking products against specifications during or after production and rejecting or correcting faults']
      ],
      recap: 'Accuracy is closeness to target; precision is repeatability and resolution; calibrate tools and check parts against tolerances.'
    },
    {
      id: 'quality-control-quality-assurance', sec: 'designing', sp: '3.3.8', diff: 'core',
      title: 'Quality Control and Quality Assurance',
      summary: 'How checking at each stage prevents defects and keeps products consistent.',
      teach: 'Quality control (QC) checks finished or in-process products against a specification and rejects or reworks those that fail. Common QC checks include measuring dimensions with a gauge, checking surface finish, testing electrical continuity and running a function test. Quality assurance (QA) is wider: it sets up the systems, standards, training and checks at every stage so defects are prevented rather than found at the end. QA includes correct drawings, calibrated tools, approved materials, standard operating procedures and staff training. For a robot production run, QA might include an incoming check on motors and boards, jigs to position holes and a final function test of every robot. Costs of poor quality include wasted material, rework, returns and damaged reputation, which is why checking early is cheaper than fixing at the end.',
      examples: [
        'QC: every 20th laser-cut chassis is measured against the 0.2 mm tolerance and any out-of-spec sheet is re-cut before assembly.',
        'QA: the workshop writes a standard assembly checklist and trains pupils to test each robot battery polarity before connecting the controller.'
      ],
      terms: [
        ['quality control', 'inspecting and testing products against a specification and dealing with faults'],
        ['quality assurance', 'the system of procedures, training and checks designed to prevent defects throughout production'],
        ['tolerance limit', 'the highest or lowest acceptable value for a dimension in a specification'],
        ['rework', 'correcting a faulty product so it meets the specification instead of scrapping it']
      ],
      recap: 'QC detects and rejects defects against a specification; QA sets systems and checks to prevent defects at every stage.'
    },
    {
      id: 'cutting-lists-nesting', sec: 'designing', sp: '3.3.9', diff: 'core',
      title: 'Cutting Lists and Nesting',
      summary: 'Planning material use with cutting lists and efficient nesting before making.',
      teach: 'A cutting list is a table of every part needed, with material, stock form, quantity and finished dimensions including allowances. It helps the designer buy the right amount, avoid shortages and plan cuts. Nesting is arranging the 2D parts on a sheet or fabric width so they fit closely with minimum waste, grain direction and kerf considered. For laser cutting, parts can share an edge or sit inside cut-outs to save material. Nesting software can optimise layouts, but designers should still check that grain, screw direction and finish requirements are respected. Efficient nesting saves cost, reduces offcuts and supports sustainability. The cutting list should be checked against the drawing before any material is cut because errors are expensive to undo.',
      examples: [
        'A cutting list for one robot lists two 120 x 80 mm chassis sides, one 150 x 100 mm base, four 40 mm wheel hubs and one 130 x 70 mm scoop from 6 mm plywood.',
        'Nesting robot panels on a 600 x 400 mm sheet places the small brackets inside the waste area of larger panels, cutting material use by about 18 percent.'
      ],
      terms: [
        ['cutting list', 'a table listing every part needed for a product with its material, quantity and dimensions'],
        ['nesting', 'arranging flat parts closely on a sheet or fabric to minimise waste and use stock efficiently'],
        ['allowance', 'extra material added to a dimension for cutting, jointing, folding or finishing'],
        ['offcut', 'a piece of material left over after cutting that may be reused for smaller parts']
      ],
      recap: 'Use a cutting list to plan every part and nest layouts to minimise waste while respecting grain, kerf and allowances.'
    },
    {
      id: 'material-costing', sec: 'designing', sp: '3.3.9', diff: 'core',
      title: 'Material Costing and Quantities',
      summary: 'How to calculate material quantities, wastage and cost per product.',
      teach: 'Material costing works out how much material is needed and what it costs per product. Start from the cutting list, calculate the area, length or volume of each part, add a wastage percentage for offcuts and mistakes, then multiply by the material price per unit area or length. For batch production, divide the total set-up and material cost by the batch size to find cost per item. Designers compare quotes from suppliers, include fasteners, components, finishes and packaging, and check that the selling price covers costs and profit. For a school project, a simple costing table still helps compare options and justify choices in the NEA. Reducing waste through better nesting or smaller parts lowers cost and environmental impact at the same time.',
      examples: [
        'A 600 x 400 mm plywood sheet costs £8.40 and yields five robot bases of 200 x 180 mm; after 15 percent waste the material cost per base is £1.68.',
        'A batch of 30 robot kits needs 4 motors at £2.50 each, so motor cost alone is £10 per kit and £300 for the batch.'
      ],
      terms: [
        ['material costing', 'calculating the cost of materials and components needed to make a product'],
        ['wastage allowance', 'an extra percentage of material added to cover offcuts, defects and mistakes'],
        ['unit cost', 'the total cost to make one item, found by dividing total costs by the number made'],
        ['break-even', 'the point where total income from sales equals total costs, so no profit or loss is made']
      ],
      recap: 'Calculate part quantities from the cutting list, add wastage, price materials and components and divide batch costs to find unit cost.'
    },
    {
      id: 'waste-reduction', sec: 'designing', sp: '3.3.9', diff: 'foundation',
      title: 'Reducing Waste in Making',
      summary: 'Practical ways to cut material, energy and rejected-part waste in the workshop.',
      teach: 'Waste in making includes offcuts, rejected parts, shavings, packaging and energy. Designers reduce waste by measuring accurately before cutting, nesting parts, using standard stock sizes carefully, choosing a process with less waste for the shape and reusing offcuts for small brackets or test pieces. Avoiding mistakes prevents rework: check the cutting list, mark out twice, use jigs for repeated cuts and keep tools sharp. Rejected 3D prints can sometimes be cut into smaller parts or returned to a plastic recycling scheme. Designers should also design parts with simple shapes that fit stock efficiently and avoid over-thick material where thinner stock is strong enough. Reducing waste saves money, time and raw materials, and lower waste is a clear sustainability criterion in the NEA evaluation.',
      examples: [
        'Offcuts from laser-cut robot chassis are used to make cable clips and sensor brackets instead of being thrown away.',
        'A student checks the laser cutter kerf and sheet size on scrap first, avoiding a wasted full sheet after a scale error.'
      ],
      terms: [
        ['rework', 'repairing or redoing a part that failed to meet the specification'],
        ['scrap', 'material or parts rejected and not used in the final product'],
        ['jig', 'a guide or template that holds work in the same position so repeated cuts or holes are accurate'],
        ['offcut', 'usable leftover material from a larger stock piece']
      ],
      recap: 'Cut accurately, nest and reuse offcuts, use jigs, check before cutting and choose efficient stock and processes to reduce waste.'
    },
    {
      id: 'measuring-marking-tools', sec: 'designing', sp: '3.3.10', diff: 'foundation',
      title: 'Measuring and Marking Tools',
      summary: 'Selecting and using measuring and marking tools accurately for different materials.',
      teach: 'Accurate making starts with accurate marking out. A steel rule gives straight measurements; a try square checks and marks 90 degree corners; a marking gauge scribes a line parallel to an edge in timber; a vernier caliper measures outside, inside and depth dimensions to 0.1 mm or better; and a micrometer measures small thicknesses precisely. For metal, a centre punch makes a starting point for drilling, engineer squares and scribers mark lines, and dividers draw circles. For textiles, a tape measure, tailors chalk and pattern weights are used. Always use a sharp pencil or scriber, measure from a single datum edge to avoid accumulated error, and check twice before cutting. Using the right tool for the material and accuracy needed prevents costly mistakes.',
      examples: [
        'A try square and steel rule mark a 90 degree line 80 mm from the edge of a plywood chassis panel before cutting.',
        'A vernier caliper measures a 4.00 mm axle at 3.98 mm, confirming it is within the tolerance before fitting the wheel hub.'
      ],
      terms: [
        ['steel rule', 'a rigid marked measuring tool used for straight measurements and guiding cuts'],
        ['try square', 'a tool with a fixed 90 degree blade used to check and mark square corners'],
        ['vernier caliper', 'a sliding measuring tool used to measure outside, inside and depth dimensions accurately'],
        ['datum edge', 'a chosen reference edge or face from which all measurements are taken to avoid accumulated error']
      ],
      recap: 'Use steel rules, squares, gauges and calipers suited to the material; measure from one datum edge and check twice before cutting.'
    },
    {
      id: 'cutting-shaping-tools', sec: 'designing', sp: '3.3.10', diff: 'foundation',
      title: 'Cutting and Shaping Tools',
      summary: 'Hand tools and machines for cutting, drilling, filing and shaping common workshop materials.',
      teach: 'Cutting tools must match the material: a tenon saw cuts timber accurately, a coping saw cuts curves, a hacksaw cuts metal and plastic, a fretsaw cuts thin sheet and a scalpel or craft knife cuts card and foam. Drilling uses twist bits for metal and wood, flat bits for large wood holes and hole saws for larger circles; a pillar drill gives perpendicular holes and controlled depth. Shaping tools include files, rasps, abrasive paper, planes, chisels, spoke shaves and deburring tools. Machines such as the scroll saw, disc sander, bandsaw, laser cutter and CNC router speed up repeat work but need training and guarding. Select the tool by material, shape, accuracy and safety, and always clamp small work rather than holding it by hand.',
      examples: [
        'A coping saw cuts the curved wheel arch in a plywood side panel, then a file smooths the edge before testing wheel clearance.',
        'A pillar drill with a 4 mm bit drills perpendicular axle holes through both chassis sides at once using a drilling jig.'
      ],
      terms: [
        ['coping saw', 'a hand saw with a thin blade held in a deep frame for cutting curves in thin material'],
        ['pillar drill', 'a machine drill mounted on a column that feeds a drill bit vertically into clamped work'],
        ['file', 'a hardened steel tool with cut teeth used to shape, smooth or remove burrs from material'],
        ['deburring', 'removing sharp raised edges left by cutting or drilling with a file or deburring tool']
      ],
      recap: 'Match saws, drill bits and shaping tools to the material and shape; clamp work, drill perpendicular and remove sharp burrs.'
    },
    {
      id: 'health-and-safety-workshop', sec: 'designing', sp: '3.3.10', diff: 'core',
      title: 'Workshop Health and Safety',
      summary: 'Managing risks and following safe practice when making products and working with electronics.',
      teach: 'Health and safety in the workshop protects the maker and others. Hazards include sharp tools, moving machine parts, dust, fumes, hot surfaces, electricity and lithium batteries. Designers and makers assess risk by identifying hazards, who is at risk, how severe and likely the harm is, and the controls needed. Controls follow a hierarchy: eliminate the hazard, use guards and extraction, change the process, then use personal protective equipment such as goggles, aprons and dust masks. Specific rules include clamping work, keeping guards in place, tying back hair, not leaving machines running, using a battery charging bag and never shorting lithium cells. Safe design also considers the end user: smooth edges, guarded moving parts, clear stop controls and insulated wiring reduce risk in the product itself.',
      examples: [
        'When soldering the robot board, the maker uses a stand, safety glasses, fume extraction and checks the iron is switched off after use.',
        'A risk assessment for lithium battery testing identifies fire risk and sets charging on a non-flammable surface with a fire blanket nearby.'
      ],
      terms: [
        ['hazard', 'a source of potential harm in a product, process or activity'],
        ['risk assessment', 'a careful look at what could cause harm, how severe it is and what controls are needed'],
        ['PPE', 'personal protective equipment such as safety glasses, aprons and dust masks worn to reduce risk'],
        ['guarding', 'a fixed or interlocked cover that prevents access to dangerous moving machine parts']
      ],
      recap: 'Identify hazards, assess risk, apply controls in order and use PPE; design products with guarded parts, safe edges and clear stop controls.'
    },
    {
      id: 'hand-and-machine-processes', sec: 'designing', sp: '3.3.11', diff: 'core',
      title: 'Hand and Machine Making Processes',
      summary: 'Selecting and sequencing hand and machine processes to make accurate, reliable parts.',
      teach: 'Making often combines hand skills and machine processes. Hand processes such as marking out, sawing, drilling, filing, sanding, bending and soldering give flexibility for one-off and complex work. Machine processes such as laser cutting, CNC routing, 3D printing, vacuum forming and injection moulding give speed and repeatability. Designers sequence operations so datums are established first, holes are drilled before shaping where possible, and finishing happens last. Jigs and fixtures hold parts consistently, and test fits check each stage before committing to the next. In a robot build, the order might be: mark and cut chassis, drill axle holes using a jig, dry-assemble and check fit, then glue or bolt, fit wiring and test. Good sequencing avoids rework, protects finished surfaces and keeps safety under control.',
      examples: [
        'A robot build first cuts and drills the chassis flat, then assembles the frame, then fits motors and wheels and finally tests wiring before fitting the scoop.',
        'A batch of 30 identical brackets uses a drilling jig for hand-drilling because a CNC machine is not available, keeping hole positions consistent.'
      ],
      terms: [
        ['datum', 'a reference point, line or surface from which measurements and machining are located'],
        ['fixture', 'a device that holds work securely in the correct position during a making operation'],
        ['dry assembly', 'putting parts together without glue or final fastening to check fit and alignment first'],
        ['sequencing', 'planning the order of making operations so each stage can be done accurately and safely']
      ],
      recap: 'Combine hand and machine processes, locate from datums, use jigs and dry-assemble before final fixing to avoid rework.'
    },
    {
      id: 'electronics-and-mechanisms-making', sec: 'designing', sp: '3.3.11', diff: 'core',
      title: 'Making Electronics and Mechanisms',
      summary: 'Practical techniques for building reliable robot wiring, boards and mechanisms.',
      teach: 'Reliable robots need careful electronics and mechanisms. Solder joints should be shiny, not blobby, with wires held mechanically before soldering and insulated with heat-shrink. Keep positive and negative supply wires colour-coded, use connectors for removable parts and add strain relief so cables do not pull on joints. Motor circuits need a driver board or transistor because microcontroller pins cannot supply motor current, and a flyback diode protects against back EMF from coils. Mechanisms should run freely: check axle alignment, bearing holes, gear meshing and wheel clearance before powering motors. Secure motors and brackets against vibration, route wires away from moving gears and add a main power switch. Test each subsystem separately before combining them, then test the complete robot under realistic conditions.',
      examples: [
        'A robot motor is tested separately on a bench supply before connecting the motor driver, confirming it spins freely and draws expected current.',
        'Wires from the battery to the switch are soldered, covered with heat-shrink and clipped to the chassis so movement cannot pull the joint apart.'
      ],
      terms: [
        ['flyback diode', 'a diode fitted across an inductive load to safely dissipate the voltage spike when it switches off'],
        ['back EMF', 'a voltage spike produced by a motor or coil when its current is suddenly switched off'],
        ['strain relief', 'a clamp or tie that stops force being applied directly to a wire connection'],
        ['subsystem', 'a separate functional part of a product, such as the drive, intake or power system, tested before full assembly']
      ],
      recap: 'Solder cleanly, colour-code and strain-relieve wiring, protect inductive loads and test each subsystem before full assembly.'
    },
    {
      id: 'surface-finish-selection', sec: 'designing', sp: '3.3.12', diff: 'foundation',
      title: 'Choosing and Evaluating Surface Finishes',
      summary: 'Selecting finishes for protection, function and appearance, and judging their quality.',
      teach: 'Surface finishes are chosen to protect a material, improve function and give a desired appearance. A finish must suit the material, the environment and the making process: timber needs sealing against damp, steel needs protection from rust, aluminium can be anodised or left bare in dry conditions, and polymers may only need polishing or a printed label. A finish should not be chosen only for looks: a glossy varnish on a robot handle can become slippery, and thick paint can add to tolerances or crack when parts flex. Designers plan preparation, number of coats, drying or curing time and ventilation. When evaluating a finish, check coverage, adhesion, smoothness, colour consistency, protection against water or wear and whether it still allows parts to fit. A good finish is even, appropriate and durable in real use.',
      examples: [
        'A robot plywood chassis is sealed with two thin coats of satin lacquer so damp gym floors do not swell the wood or raise the grain.',
        'A steel scoop edge is left unpainted where balls slide but lightly oiled to resist rust, while the outer frame is powder coated for colour and wear.'
      ],
      terms: [
        ['surface finish', 'a treatment or coating applied to a material to protect it, change its appearance or improve its function'],
        ['adhesion', 'the ability of a finish or adhesive to stick firmly to the surface'],
        ['curing', 'the chemical process by which a finish such as powder coat or epoxy hardens to its final properties'],
        ['coverage', 'how evenly and completely a finish covers the surface without missed patches or thin areas']
      ],
      recap: 'Choose finishes for protection, function and appearance, prepare correctly and evaluate adhesion, coverage, durability and fit.'
    }
  ];
});
