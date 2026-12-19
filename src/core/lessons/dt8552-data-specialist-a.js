/* AQA GCSE Design and Technology 8552/8555 - Section 3.2 Specialist technical principles, part A (16 lessons). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552SpecA = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'selection-factors', sec: 'specialist', sp: '3.2.1', diff: 'foundation', rich: true,
      title: 'Selection of Materials and Components',
      summary: 'How designers choose materials and bought-in components using a clear set of criteria.',
      teach: 'Selecting materials and components is a structured decision, not a guess. A designer lists the product requirements, such as strength, stiffness, weight, cost, appearance, working properties, availability, sustainability, safety and manufacture volume, then compares candidate materials against them. Bought-in standard components, such as bearings, gears, switches, motors and fasteners, save design time and give known specifications, but they must fit the size, load and voltage of the rest of the product. For a prototype the designer balances performance against school workshop tools and budget; for a production run the balance shifts to repeatability, tooling cost and supply reliability. A good selection table scores each option against weighted criteria and records why the final choice was made, which is also useful evidence for the NEA evaluation.',
      examples: [
        'A robot chassis comparison scores plywood, acrylic and aluminium for stiffness, mass, cost and laser-cutting suitability. Aluminium wins on stiffness and mass but needs specialist cutting, so plywood is chosen for the first prototype.',
        'A drive motor is chosen because its stall torque at 6 V exceeds the calculated wheel torque, its gearbox ratio gives the target speed and its shaft matches the available wheel hub.'
      ],
      analogy: 'Choosing materials is like picking a football team: you list what each position needs, compare players against those needs and pick the best overall balance, not just the fastest runner.',
      formal: 'Material selection compares candidate materials against weighted product criteria such as function, cost, working properties, sustainability and availability; standard components are chosen when their published specification meets the calculated load, size and electrical limits.',
      faded: { prompt: 'Complete the selection decision for a robot bumper.', steps: ['Criteria: must absorb impact without shattering, be light and be easy to cut.', 'Candidates: plywood, acrylic, high-impact polystyrene.', 'Acrylic is brittle; plywood is heavier; high-impact polystyrene is tough and light.'], answer: 'high-impact polystyrene', accept: ['high-impact polystyrene', 'hips', 'polystyrene'], hint: 'Choose the material that best meets toughness and low mass.', why: 'High-impact polystyrene combines toughness, low density and easy cutting for a bumper.' },
      misconception: 'dt-tolerances',
      teachBack: ['List weighted criteria before comparing materials.', 'Check working properties and manufacture volume, not just strength.', 'Standard components must match load, size and voltage specifications.'],
      keywords: ['material selection', 'standard components', 'criteria', 'specification'],
      terms: [
        ['material selection', 'choosing a material by comparing it against weighted product requirements'],
        ['standard component', 'a pre-made part with a known specification bought ready to use'],
        ['working property', 'how a material behaves when cut, shaped, joined or finished'],
        ['specification', 'a measurable requirement the product or component must meet']
      ],
      recap: 'Select materials against weighted criteria; use standard components when their published specification meets the need.'
    },
    {
      id: 'material-properties-selection', sec: 'specialist', sp: '3.2.1', diff: 'core',
      title: 'Matching Material Properties to Product Needs',
      summary: 'Using mechanical, physical and working properties to justify material choices.',
      teach: 'A material choice is only justified when it links a property to a product need. A robot wheel needs grip, wear resistance and low mass, so rubber or a rubber tyre on a light polymer hub meets all three. A battery holder needs electrical insulation and heat resistance, so a thermoplastic such as ABS or PETG is suitable. A structural bracket needs stiffness and strength, so metal or a composite may be better than a thin thermoplastic. Working properties also matter: some plastics cut cleanly with a laser but melt near heat, some timbers split when drilled unless pilot holes are used, and some metals need specialist tools. Designers should state the property, explain why the product needs it and name a suitable material or process.',
      examples: [
        'A robot intake roller needs high friction and low mass, so a rubber sleeve is fitted over a hollow aluminium tube, giving grip without a heavy solid roller.',
        'A battery box cover needs electrical insulation and toughness, so ABS sheet is chosen because it is easy to cut, non-conductive and resists knocks.'
      ],
      terms: [
        ['working property', 'how a material behaves when it is cut, shaped, joined or finished'],
        ['density', 'the mass of a material per unit volume; low density means light for its size'],
        ['wear resistance', 'the ability of a material to resist gradual loss of surface material through rubbing'],
        ['electrical insulator', 'a material that does not allow electric current to pass through easily']
      ],
      recap: 'Justify a material by naming the needed property, explaining why the product needs it and showing how the material delivers it.'
    },
    {
      id: 'standard-components', sec: 'specialist', sp: '3.2.1', diff: 'foundation',
      title: 'Standard Components',
      summary: 'Pre-made components that save time and give reliable, known performance.',
      teach: 'Standard components are pre-manufactured parts bought ready to use, such as ball bearings, gears, pulleys, shafts, screws, nuts, bolts, switches, LEDs, resistors, motors and microcontrollers. They save design and making time, are tested and interchangeable, and can be replaced if they wear out. Designers still need to check dimensions, tolerances, material, load rating and voltage so the part fits the design. Using a standard component can reduce manufacturing cost for small batches because no special tooling is needed, but it may limit the appearance or force the design to fit standard sizes.',
      examples: [
        'A robot uses standard 20-tooth and 40-tooth plastic gears on 4 mm steel shafts because they mesh reliably and can be replaced cheaply.',
        'Instead of making a switch, a student fits a standard lever microswitch rated for the robot battery current and wires it to the microcontroller input.'
      ],
      terms: [
        ['standard component', 'a pre-made part made to a known size and specification that is bought ready to use'],
        ['interchangeable', 'able to be swapped for another identical part without modification'],
        ['microswitch', 'a standard snap-action switch that clicks at a set lever position and is used as a sensor or limit switch'],
        ['catalogue specification', 'the published data for a standard component, such as dimensions, rating and material']
      ],
      recap: 'Standard components give known specifications and replaceability; always check size, load rating and voltage before choosing them.'
    },
    {
      id: 'buying-criteria', sec: 'specialist', sp: '3.2.1', diff: 'foundation',
      title: 'Cost, Availability and Sustainability in Selection',
      summary: 'Practical criteria beyond performance that affect which material or component is chosen.',
      teach: 'Designers also judge materials and components by cost, availability, lead time, quality consistency and environmental impact. A cheap material that is out of stock or only sold in huge quantities can stop a project. Local supply and standard sizes reduce transport and cost, while recycled or certified sustainable materials may cost more but meet a client brief. For a school NEA, the designer needs materials that can be bought or found in the workshop and worked safely within the time available. For a commercial product, the designer estimates unit cost at the planned production volume and checks that supply can meet demand reliably.',
      examples: [
        'A student chooses 6 mm birch plywood from the school workshop instead of imported carbon fibre because it is available, affordable and safe to cut.',
        'A company selects a recycled ABS sheet for robot housings because the client brief requires at least 30 percent recycled content and the supplier can deliver in five days.'
      ],
      terms: [
        ['lead time', 'the time between placing an order and receiving the materials or components'],
        ['unit cost', 'the cost to produce or buy one item, found by dividing total cost by quantity'],
        ['supply chain', 'the sequence of suppliers and processes that provide materials, parts and delivery to the maker'],
        ['batch quantity', 'the number of items produced together in one production run']
      ],
      recap: 'Check cost, availability, lead time, quality and environmental impact alongside performance when selecting materials.'
    },
    {
      id: 'types-of-forces', sec: 'specialist', sp: '3.2.2', diff: 'core', rich: true,
      title: 'Types of Forces and Stresses',
      summary: 'How tension, compression, shear, torsion and bending act on materials and products.',
      teach: 'Forces are pushes or pulls that act on a product, and stress is the internal reaction of the material. Tension stretches a material, as in a cable pulled tight or a robot lifting strap under a load. Compression squeezes a material, as in a chair leg or a ball pushed into a storage tube. Shear slides layers past each other in opposite directions, as when scissors cut paper or a wheel spindle is loaded across its axis. Torsion twists a material, as in a drive shaft transmitting motor torque. Bending combines tension on one side and compression on the other. Designers identify where each force acts, choose a material strong in that mode and add material or bracing where stress concentrates. Sharp inside corners and holes concentrate stress, so rounded corners and washers help spread the load.',
      examples: [
        'A robot lifting strap is in tension when raising a full ball bin, so a woven strap or strong cable is chosen instead of a brittle plastic strip.',
        'A robot chassis beam loaded by the battery in the middle bends: the top surface is in compression and the bottom surface is in tension, so a deeper beam is stiffer.'
      ],
      analogy: 'Forces on a material are like a group of friends pulling and pushing a rope: some pull apart, some squeeze together, some twist or slide side by side.',
      formal: 'Classify forces as tension (pulling apart), compression (squeezing), shear (sliding layers), torsion (twisting) or bending (tension plus compression); choose materials and cross-sections that resist the dominant stress.',
      faded: { prompt: 'Name the main stress in a drive shaft transmitting torque from a motor to a wheel.', steps: ['The motor applies a turning force at one end.', 'The wheel resists turning at the other end.', 'The shaft is twisted along its length.'], answer: 'torsion', accept: ['torsion', 'torsional', 'twisting', 'twist'], hint: 'Think about what a twisting force is called.', why: 'A shaft transmitting torque is loaded in torsion, or twisting.' },
      misconception: 'dt-forces',
      teachBack: ['Tension pulls apart, compression squeezes, shear slides layers, torsion twists.', 'Bending puts one side in tension and the other in compression.', 'Round inside corners to reduce stress concentration.'],
      keywords: ['tension', 'compression', 'shear', 'torsion', 'bending', 'stress'],
      terms: [
        ['tension', 'a pulling force that stretches a material'],
        ['compression', 'a squeezing force that pushes material together'],
        ['shear', 'a force that makes layers or sections slide past each other in opposite directions'],
        ['torsion', 'a twisting force acting on a material or shaft']
      ],
      recap: 'Identify the dominant force mode, then choose a material and shape that resists it; round corners to reduce stress concentration.'
    },
    {
      id: 'stress-strain-and-reinforcement', sec: 'specialist', sp: '3.2.2', diff: 'core',
      title: 'Stress, Strain and Reinforcement',
      summary: 'How stress and strain are defined and how materials are reinforced or stiffened.',
      teach: 'Stress is force per unit area, measured in newtons per square millimetre or pascals: stress = force / cross-sectional area. Strain is the change in length divided by the original length. For a given force, a larger cross-sectional area reduces stress, which is why a thicker strap carries a heavier load. Stiffness is shown by the slope of a stress-strain graph and is measured by the Young modulus for materials within their elastic limit. Materials can be reinforced by increasing cross-section, adding ribs or gussets, using a stronger material, changing shape to a tube or I-beam, or using a composite. A tube resists bending and torsion well for its mass because material is placed far from the neutral axis. Designers balance stiffness with weight and cost.',
      examples: [
        'A robot arm tube of diameter 20 mm resists bending better than a solid rod of the same mass because more material sits away from the centre.',
        'A strap carrying a 60 N load with a cross-section of 12 mm squared has stress 60 / 12 = 5 N/mm squared; doubling the width halves the stress.'
      ],
      terms: [
        ['stress', 'force acting per unit cross-sectional area of a material'],
        ['strain', 'the change in length of a material divided by its original length'],
        ['elastic limit', 'the maximum stress a material can take and still return to its original shape'],
        ['gusset', 'a triangular reinforcing plate fitted at a joint to spread load and resist bending']
      ],
      recap: 'Stress = force / area and strain = extension / original length; reinforce with larger sections, ribs, gussets, tubes or composites.'
    },
    {
      id: 'materials-under-load', sec: 'specialist', sp: '3.2.2', diff: 'core',
      title: 'Materials Under Load and Failure',
      summary: 'How materials deform, crack or buckle under load, and how designers prevent failure.',
      teach: 'Under load a material first deforms elastically and returns to shape when unloaded. Beyond the elastic limit it deforms plastically and stays bent; beyond its ultimate strength it fractures. Brittle materials such as acrylic and ceramics crack suddenly with little warning, while tough materials such as polypropylene and mild steel absorb energy and bend before breaking. Long thin members under compression can buckle sideways before the material itself crushes, so bracing and shorter unsupported lengths help. Fatigue occurs when repeated loads cause cracks over time, as in a repeatedly flexed robot cable. Good design avoids sharp corners, loose joints and overload, and tests the product under realistic worst-case loads.',
      examples: [
        'A robot acrylic wheel guard cracks after a collision because acrylic is brittle; replacing it with polypropylene allows the guard to flex and spring back.',
        'A long thin lifting rod for the robot scoop buckles when raised; adding a sliding guide sleeve halves the unsupported length and prevents buckling.'
      ],
      terms: [
        ['elastic deformation', 'temporary change in shape that disappears when the load is removed'],
        ['plastic deformation', 'permanent change in shape that remains after the load is removed'],
        ['buckling', 'sudden sideways bending of a thin member under compression'],
        ['fatigue', 'weakening and cracking of a material after repeated loading and unloading cycles']
      ],
      recap: 'Elastic deformation recovers, plastic deformation stays, fracture breaks; prevent buckling with bracing and fatigue by reducing repeated stress.'
    },
    {
      id: 'robot-chassis-forces', sec: 'specialist', sp: '3.2.2', diff: 'core',
      title: 'Forces in the Ball-Collecting Robot',
      summary: 'Applying force analysis to the chassis, drive, scoop and storage bin of the NEA robot.',
      teach: 'A force analysis of the ball-collecting robot helps choose materials and shapes. The chassis carries the weight of motors, battery, electronics and collected balls in bending between the wheels; the wheel axles are in shear and torsion; the drive shaft twists under motor torque; the ball scoop cantilever is in bending when it pushes through balls; and the lifting cord is in tension. Impact from a wall or ramp adds sudden loads. Designers identify the highest load case, such as a full bin plus a collision, add safety margins, spread loads with washers and gussets, and position heavy parts like the battery low and near the centre to improve stability. Testing with weights and ramps shows whether the frame flexes or the scoop bends before the competition.',
      examples: [
        'With 12 tennis balls of 0.06 kg each, the bin carries about 0.72 kg extra; the chassis beam must resist that load without touching the wheels.',
        'The scoop pivots on a 4 mm steel bolt in shear; adding a second matching pivot bolt doubles the shear area and reduces the stress on each.'
      ],
      terms: [
        ['cantilever', 'a beam fixed at one end and free at the other, loaded so it bends'],
        ['load case', 'a specific combination of forces and conditions used to check whether a design is strong enough'],
        ['safety factor', 'the extra strength designed above the expected maximum load to cover uncertainty and misuse'],
        ['axle', 'a shaft that carries a rotating wheel or gear and transmits forces to the frame']
      ],
      recap: 'Check chassis bending, axle shear, shaft torsion, scoop bending and cord tension; position mass low and add gussets and safety factors.'
    },
    {
      id: 'improving-strength-stiffness', sec: 'specialist', sp: '3.2.3', diff: 'core',
      title: 'Improving Strength and Stiffness',
      summary: 'Design changes that make products stronger and stiffer without unnecessary mass.',
      teach: 'Strength is the ability to resist breaking, while stiffness is the ability to resist bending or stretching. Designers can improve both by changing the material, increasing the cross-section, changing the shape or adding reinforcement where stress is highest. Ribs, webs, corrugations, fillets and box sections add stiffness with less mass than simply thickening the whole part. A hollow tube is stiffer in bending and torsion than a solid rod of the same mass because material sits further from the centre. Composite layers can be aligned with the main load direction. Adding material indiscriminately wastes cost and weight, so the designer finds the high-stress areas through testing or calculation and reinforces only those.',
      examples: [
        'A robot lift arm is changed from a solid 10 mm nylon rod to a 12 mm outside diameter tube, making it lighter and stiffer in bending.',
        'Moulded ribs on the underside of a 3D-printed battery tray stop it flexing without using a solid block of filament.'
      ],
      terms: [
        ['stiffness', 'the resistance of a material or structure to bending or stretching under load'],
        ['rib', 'a raised ridge added to a thin component to increase stiffness with little extra material'],
        ['box section', 'a hollow rectangular or square tube that resists bending and torsion well for its mass'],
        ['fillet', 'a rounded inside corner added to spread stress and avoid a crack starting point']
      ],
      recap: 'Increase strength or stiffness by better material, deeper or hollow sections, ribs, gussets, fillets and aligned composites.'
    },
    {
      id: 'durability-corrosion', sec: 'specialist', sp: '3.2.3', diff: 'core',
      title: 'Durability and Corrosion Resistance',
      summary: 'How materials degrade and how design and finishes extend product life.',
      teach: 'Durability is the ability of a product to keep working without significant deterioration over its life. Ferrous metals rust when iron reacts with oxygen and water; aluminium forms a protective oxide layer but can corrode in salty conditions; some polymers degrade in sunlight (UV) and become brittle. Designers improve durability by choosing resistant materials, applying suitable finishes such as paint, oil, anodising or powder coating, avoiding water traps, using compatible metals to reduce galvanic corrosion, and designing parts that can be replaced. For a robot used outdoors or on damp sports hall floors, protecting steel fasteners and keeping electronics dry extends life and keeps performance reliable.',
      examples: [
        'Mild steel robot screws are replaced with stainless steel screws because the robot may be used on damp floors and rust would seize the threads.',
        'An aluminium scoop is anodised to give a hard, corrosion-resistant surface that also reduces friction as balls slide into the bin.'
      ],
      terms: [
        ['durability', 'the ability of a product or material to resist wear, corrosion and damage over time'],
        ['corrosion', 'the gradual chemical breakdown of a material by its environment, such as rusting of iron'],
        ['anodising', 'an electrochemical finish that thickens the natural oxide layer on aluminium for hardness and corrosion resistance'],
        ['galvanic corrosion', 'corrosion caused when two different metals are in electrical contact in a damp environment']
      ],
      recap: 'Improve durability with resistant materials, finishes, drainage, compatible metals and replaceable wear parts.'
    },
    {
      id: 'shock-absorption-elasticity', sec: 'specialist', sp: '3.2.3', diff: 'core',
      title: 'Shock Absorption and Elasticity',
      summary: 'How elastic materials and shapes absorb impact and protect products.',
      teach: 'Elastic materials deform under load and return to shape, which lets them absorb shock and store energy. Rubber bumpers, foam padding, springs, flexible mounts and pneumatic tyres cushion impact by stretching the time of a collision and reducing the peak force. The design must stay within the elastic limit so the part does not permanently deform. Shock absorption protects both the product and its surroundings: a robot bumper protects the chassis and motors, while a soft grip protects the user. Designers choose the material thickness, shape and stiffness so it compresses enough to cushion without bottoming out or bouncing the product out of control.',
      examples: [
        'A robot bumper uses a folded corrugated cardboard or rubber block that compresses on impact, protecting the ultrasonic sensor mounted behind it.',
        'Motors are mounted on flexible rubber grommets so vibration from the wheels is not passed into the electronics board and battery contacts.'
      ],
      terms: [
        ['elasticity', 'the property of a material that lets it return to its original shape after a load is removed'],
        ['shock absorption', 'reducing the peak force of an impact by spreading it over a longer time or distance'],
        ['bumper', 'a protective part fitted to absorb impact and protect the product behind it'],
        ['vibration isolation', 'separating a component from a vibration source using a flexible material such as rubber']
      ],
      recap: 'Elastic materials absorb shock by deforming within their elastic limit; use bumpers, springs and flexible mounts to protect products.'
    },
    {
      id: 'adding-functionality', sec: 'specialist', sp: '3.2.3', diff: 'foundation',
      title: 'Improving Functionality',
      summary: 'Ways designers make a product easier, safer and more useful to its user.',
      teach: 'Improving functionality means changing a product so it performs its job better, not just looks different. Designers add features such as adjustable handles, non-slip surfaces, clear controls, storage, drainage, modular parts, automatic shut-off and accessibility features. They remove unnecessary steps and make feedback clear so the user knows what is happening. Every added feature must earn its place: it should solve a real user problem without making the product heavier, more expensive, harder to repair or more likely to fail. For a ball-collecting robot, useful improvements include a removable ball bin for quick emptying, a low-friction scoop, a battery level indicator and a clear emergency stop button.',
      examples: [
        'A robot ball bin is made removable with a simple clip so the user can empty 12 balls in seconds instead of picking them out one by one.',
        'A large red stop button is added within easy reach on top of the robot so the user can cut motor power safely during testing.'
      ],
      terms: [
        ['functionality', 'how well a product performs the job it was designed to do'],
        ['usability', 'how easy and safe a product is for its intended user to operate'],
        ['modular design', 'designing a product from separate parts that can be swapped, replaced or upgraded easily'],
        ['feedback', 'information given to the user about what the product is doing, such as a light or sound']
      ],
      recap: 'Improve functionality by solving real user needs with clear feedback, safe controls and practical features that do not add needless cost or complexity.'
    },
    {
      id: 'six-rs', sec: 'specialist', sp: '3.2.4', diff: 'core', rich: true,
      title: 'The 6 Rs of Sustainable Design',
      summary: 'A framework for reducing environmental impact across a product life cycle.',
      teach: 'The 6 Rs are a set of questions designers ask to reduce environmental impact. Rethink means questioning whether the product is needed and how else the problem could be solved. Refuse means avoiding unnecessary materials or features. Reduce means using less material, energy and packaging. Reuse means designing parts or products that can be used again. Recycle means choosing materials that can be separated and recycled easily. Repair means making products that can be fixed rather than thrown away. The 6 Rs work best when applied early: choosing a single recyclable polymer or a glued composite or deciding whether a robot bin can be removed for reuse changes the whole life-cycle impact. Designers evaluate trade-offs, because a lighter product may use a harder-to-recycle composite, and a repairable product may need extra fasteners.',
      examples: [
        'Rethink: instead of a disposable cardboard ball scoop, the robot scoop becomes a permanent reusable part clipped to the chassis.',
        'Repair: the robot battery box is fixed with screws rather than glue so the battery can be replaced when it wears out, extending product life.'
      ],
      analogy: 'The 6 Rs are like packing for a trip: rethink whether you need it, refuse extras, reduce weight, reuse containers, recycle what is left and repair broken straps.',
      formal: 'The 6 Rs are Rethink, Refuse, Reduce, Reuse, Recycle and Repair; apply each at the design stage and weigh environmental benefit against function, cost and safety.',
      faded: { prompt: 'Which R is applied when a designer makes the robot bin clip off so it can be used again on the next model?', steps: ['The bin is not thrown away after one use.', 'It is designed to be used again, possibly for a new purpose.', 'The action is about using the item again.'], answer: 'reuse', accept: ['reuse', 're-use', 'reuse the bin'], hint: 'Think of using a part again rather than recycling it.', why: 'Reuse means using a part or product again instead of discarding it.' },
      misconception: 'dt-six-rs',
      teachBack: ['The 6 Rs are Rethink, Refuse, Reduce, Reuse, Recycle and Repair.', 'Apply the 6 Rs early when choices are still open.', 'Weigh trade-offs between sustainability, function and cost.'],
      keywords: ['6 rs', 'rethink', 'refuse', 'reduce', 'reuse', 'recycle', 'repair'],
      terms: [
        ['rethink', 'questioning whether a product is needed and how else the problem could be solved'],
        ['reduce', 'using less material, energy and packaging while still meeting the need'],
        ['reuse', 'using a part or product again instead of discarding it'],
        ['repair', 'designing so a product can be fixed rather than replaced']
      ],
      recap: 'Use the 6 Rs - Rethink, Refuse, Reduce, Reuse, Recycle, Repair - early in design and record the trade-offs.'
    },
    {
      id: 'carbon-footprint', sec: 'specialist', sp: '3.2.4', diff: 'core',
      title: 'Carbon Footprint and Life Cycle Assessment',
      summary: 'How designers measure and reduce the carbon emissions of a product over its life.',
      teach: 'A carbon footprint is the total greenhouse gas emissions caused by a product, usually expressed as carbon dioxide equivalent. A life cycle assessment (LCA) looks at every stage: extracting and processing raw materials, manufacturing and assembly, transport and packaging, use and maintenance, and end-of-life disposal or recycling. For many products most emissions happen in the material and use stages, not at the point of sale. Designers reduce footprint by using less material, choosing lower-carbon or recycled materials, using local suppliers, designing for energy efficiency, extending life through repair and designing for recycling. A designer should avoid moving impact from one stage to another, such as using a lightweight material that fails early and must be replaced.',
      examples: [
        'A robot made from local plywood offcuts and a reused battery has a lower carbon footprint than one built from imported carbon fibre and a new lithium pack.',
        'An LCA of a kettles shows repeated boiling and use-phase electricity dominate its footprint, so a well-insulated body and clear fill marks cut more emissions than changing packaging.'
      ],
      terms: [
        ['carbon footprint', 'the total greenhouse gas emissions caused directly or indirectly by a product or activity'],
        ['life cycle assessment', 'a method of assessing environmental impact at every stage of a product life from materials to disposal'],
        ['embodied carbon', 'the carbon emissions released in extracting, processing and manufacturing a material or product'],
        ['carbon dioxide equivalent', 'a unit that expresses the global warming effect of different greenhouse gases as an amount of carbon dioxide']
      ],
      recap: 'A carbon footprint sums emissions across the life cycle; target the biggest stages and avoid shifting impact elsewhere.'
    },
    {
      id: 'social-footprint', sec: 'specialist', sp: '3.2.4', diff: 'core',
      title: 'Social Footprint and Ethical Design',
      summary: 'How products affect people, communities and working conditions around the world.',
      teach: 'A product has a social footprint: the effect it has on the people who make it, use it, live near its factories or dispose of it. Designers consider fair pay, safe working conditions, child labour, health and safety of users, accessibility, privacy and the impact on local communities. Cheap products can hide poor working conditions in a long supply chain, so designers and companies check suppliers and choose ethical certification where possible. Good design also improves lives, for example by making products accessible to people with disabilities or by providing a repair service that keeps local skills and jobs. The social footprint should be evaluated alongside environmental and economic factors.',
      examples: [
        'A school chooses a supplier with a published code of conduct for robot components so the parts are not made using unsafe labour.',
        'A ball-collecting robot is designed with a large handle and simple one-button operation so a younger or less able student can use it safely.'
      ],
      terms: [
        ['social footprint', 'the effect of a product on people, communities and working conditions across its life cycle'],
        ['ethical sourcing', 'choosing materials and components made with fair pay, safe conditions and respect for human rights'],
        ['accessibility', 'designing products so people with a wide range of abilities can use them'],
        ['supply chain transparency', 'knowing and sharing where materials and components come from and how they are made']
      ],
      recap: 'Social footprint covers workers, users and communities; check supply chains and design for accessibility, safety and fairness.'
    },
    {
      id: 'fairtrade-ethics', sec: 'specialist', sp: '3.2.4', diff: 'foundation',
      title: 'Fairtrade, Certification and Designer Responsibility',
      summary: 'How certification schemes and professional ethics guide responsible design.',
      teach: 'Certification labels help buyers identify products that meet a recognised standard. Fairtrade focuses on fair prices, decent working conditions, community investment and environmental standards for farmers and workers. Forest Stewardship Council (FSC) certification shows timber comes from responsibly managed forests, and energy labels show appliance efficiency. Designers have professional responsibilities: design safely, be honest about claims, protect user data, avoid planned obsolescence and consider who is affected by the product. A designer should check evidence behind a green claim rather than using vague words. Ethical choices often involve trade-offs, such as higher material cost for certified timber, and the designer should explain those choices clearly to the client.',
      examples: [
        'A designer specifies FSC-certified plywood for the robot chassis and records the certification on the materials list in the NEA portfolio.',
        'A company avoids claiming a robot is eco-friendly just because it uses a recyclable box; it provides evidence for the material and energy claims instead.'
      ],
      terms: [
        ['Fairtrade', 'a certification scheme that guarantees fair prices, working conditions and community benefits for producers'],
        ['FSC certification', 'a label confirming that timber or paper comes from responsibly managed forests'],
        ['planned obsolescence', 'deliberately designing a product to become outdated or fail so the user buys a replacement'],
        ['greenwashing', 'making misleading environmental claims to make a product seem more sustainable than it is']
      ],
      recap: 'Use credible certification such as Fairtrade and FSC, avoid planned obsolescence and greenwashing, and justify ethical trade-offs.'
    }
  ];
});
