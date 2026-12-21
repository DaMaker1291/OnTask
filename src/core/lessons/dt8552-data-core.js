/* AQA GCSE Design and Technology 8552/8555 - Section 3.1 Core technical principles (28 lessons). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552Core = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'new-emerging-technologies-overview', sec: 'core', sp: '3.1.1', diff: 'foundation',
      title: 'New and Emerging Technologies',
      summary: 'How new technologies change products, jobs and society, and how designers judge their impact.',
      teach: 'New and emerging technologies are recent developments that change how products are designed, made and used. Examples include artificial intelligence, robotics, the internet of things, wearable technology, CAD/CAM and additive manufacturing. Designers judge each technology by its effect on the product, the maker, the user, society and the environment. A new technology is not automatically better: it must solve a real problem, be affordable, be safe and be sustainable over its whole life cycle.',
      examples: [
        'A factory introduces robotic arms to weld robot chassis brackets. Production is faster and more consistent, but some manual welding jobs change and workers need retraining.',
        'A ball-collecting robot uses a camera and AI image recognition to tell tennis balls from stones. The technology improves accuracy but adds cost, power use and programming complexity.'
      ],
      terms: [
        ['automation', 'using machines and control systems to carry out tasks with little or no human effort'],
        ['robotics', 'the design and use of programmable machines that can sense, move and carry out tasks'],
        ['emerging technology', 'a new technology that is still developing and has not yet become fully established'],
        ['life cycle', 'all the stages of a product from extracting materials through to disposal or recycling']
      ],
      recap: 'New and emerging technologies include AI, robotics, IoT, wearables, CAD/CAM and 3D printing; evaluate them by cost, benefit, jobs, safety and life-cycle impact.'
    },
    {
      id: 'robotics-automation', sec: 'core', sp: '3.1.1', diff: 'core', rich: true,
      title: 'Robotics and Automation',
      summary: 'How robots and automated systems work in manufacturing and in autonomous products.',
      teach: 'Robotics is the design and use of programmable machines that can sense their surroundings, make decisions and carry out physical tasks. Automation means using control systems to run a process with little or no human effort. In manufacturing, robots repeat the same task with high accuracy and can work in dangerous places, but they have high set-up costs and need skilled programmers and maintenance. In products such as an autonomous ball-collecting robot, sensors gather information, a microcontroller decides what to do and motors act on that decision. Designers must weigh productivity, consistency, safety, cost and the effect on jobs. A robot is only useful if its sensors, decisions and actuators work together reliably in the real environment.',
      examples: [
        'A robot vacuum cleaner uses a bump sensor and a camera to map a room, then spins its brushes and drive wheels. It automates a chore but needs regular cleaning of the brush and sensor.',
        'A school workshop uses a CNC router to cut identical robot side panels. Every panel matches the CAD drawing, so the ball-collecting robot frame assembles without hand-trimming.'
      ],
      analogy: 'A robot is like a football team: sensors are the eyes and ears, the microcontroller is the captain choosing the play, and motors are the legs carrying it out.',
      formal: 'Automation replaces or assists human effort with a programmed control system; robotics adds sensing, decision making and physical movement, so designers evaluate set-up cost, accuracy, safety, jobs and reliability.',
      faded: { prompt: 'Complete the last link in the control chain of an automated ball collector.', steps: ['Input: a distance sensor detects a ball in front of the robot.', 'Process: the microcontroller compares the reading with the target range.', 'Output: the motor driver switches on the intake motor.'], answer: 'motor driver switches on the intake motor', accept: ['motor driver switches on the intake motor', 'the intake motor is switched on', 'motor turns on'], hint: 'The output stage does the physical action.', why: 'The output actuator carries out the decision made in the process stage.' },
      misconception: 'dt-systems',
      teachBack: ['Sensors are inputs, the controller processes the signal and actuators give outputs.', 'Automation suits repetitive or dangerous tasks but has high set-up cost.', 'Robots need accurate sensors and reliable maintenance to work safely.'],
      keywords: ['automation', 'robotics', 'cnc', 'robot vacuum'],
      terms: [
        ['robotics', 'the design and use of programmable machines that can sense, move and act'],
        ['automation', 'using control systems to run a task with little or no human effort'],
        ['actuator', 'a component that turns an electrical signal into movement, light, sound or heat'],
        ['sensor', 'an input device that detects a physical condition and turns it into a signal']
      ],
      recap: 'Robotics combines sensors, a programmed controller and actuators; automation improves consistency and safety but changes jobs and costs.'
    },
    {
      id: 'artificial-intelligence', sec: 'core', sp: '3.1.1', diff: 'core',
      title: 'Artificial Intelligence and Machine Learning',
      summary: 'What AI is, how machine learning uses data, and the benefits and risks for designers.',
      teach: 'Artificial intelligence (AI) is software that can perform tasks that normally need human thinking, such as recognising images, understanding speech or making choices. Machine learning trains a model on large amounts of example data so it can spot patterns. In products, AI can improve personalisation, accessibility and automation, for example a robot camera recognising which coloured balls to collect. Risks include bias in training data, errors in unusual situations, privacy, high energy use and unclear responsibility when something goes wrong. Designers should test AI in realistic conditions and provide safe fallback behaviour.',
      examples: [
        'A sorting robot is trained on 2,000 photos of tennis balls and stones. It collects balls accurately on a dry floor but fails on shiny wet surfaces not in the training data.',
        'A smart speaker uses speech recognition to help a user set a reminder; the designer adds a physical mute switch so the microphone can be disabled for privacy.'
      ],
      terms: [
        ['artificial intelligence', 'software that can carry out tasks that normally need human intelligence'],
        ['machine learning', 'a method where a computer improves at a task by learning patterns from data'],
        ['training data', 'the set of examples used to teach a machine learning model'],
        ['algorithm', 'a step-by-step set of rules or instructions used to solve a problem']
      ],
      recap: 'AI makes decisions from patterns; machine learning depends on data quality, so test for bias, edge cases, privacy and safety.'
    },
    {
      id: 'internet-of-things', sec: 'core', sp: '3.1.1', diff: 'core',
      title: 'The Internet of Things',
      summary: 'How everyday objects connect to networks and exchange data, with benefits and security risks.',
      teach: 'The internet of things (IoT) describes everyday objects with sensors and network connections that send and receive data. A smart thermostat, fitness tracker or remote-controlled robot dock can report status to a phone app. IoT can improve convenience, energy saving and monitoring, but it depends on reliable wireless connections and raises concerns about privacy, hacking, data ownership and electronic waste. Designers should protect data, allow updates and make sure the product still works safely if the connection drops.',
      examples: [
        'A robot charging dock sends a notification to a phone when the battery drops below 20 percent, so the user can recharge it before a competition.',
        'A smart plant sensor logs soil moisture to the cloud and waters the plant automatically, but a lost Wi-Fi link must not make it flood the pot.'
      ],
      terms: [
        ['internet of things', 'a network of physical objects fitted with sensors and connectivity that exchange data'],
        ['sensor', 'a device that detects a change in the environment and turns it into a signal'],
        ['connectivity', 'the ability of a device to send and receive data over a network'],
        ['data privacy', 'protecting personal information from unauthorised access or misuse']
      ],
      recap: 'IoT devices sense, connect and exchange data; benefits include monitoring and automation, while risks include hacking, privacy and dependence on networks.'
    },
    {
      id: 'wearable-and-smart-devices', sec: 'core', sp: '3.1.1', diff: 'foundation',
      title: 'Wearable Technology and Smart Devices',
      summary: 'Design factors for products worn on the body or used in smart environments.',
      teach: 'Wearable technology is designed to be worn on the body, such as fitness watches, smart glasses and medical monitors. Smart devices combine sensors, processing and connectivity to respond to users or surroundings. Designers must consider weight, comfort, skin contact, washability, battery life, size, safety and appearance. A wearable that is uncomfortable or needs charging constantly will not be used, so ergonomics and usability matter as much as the electronics.',
      examples: [
        'A wristband heart-rate monitor uses a soft skin-safe strap and a low-power display so it can be worn during a whole football match.',
        'Smart glasses for a workshop show a digital checklist; the designer moves the battery to the arm to keep the front light and balanced.'
      ],
      terms: [
        ['wearable technology', 'electronic products designed to be worn on the body or as part of clothing'],
        ['ergonomics', 'designing products so they are comfortable, efficient and safe for the user'],
        ['smart device', 'a product that uses sensors and processing to respond automatically or connect to other devices'],
        ['battery life', 'the length of time a device can operate on one charge or battery']
      ],
      recap: 'Wearables must be light, comfortable, safe and practical; smart devices use sensors and connectivity to respond to users or surroundings.'
    },
    {
      id: 'cad-cam-and-additive-manufacturing', sec: 'core', sp: '3.1.1', diff: 'core',
      title: 'CAD, CAM and Additive Manufacturing',
      summary: 'How digital design and computer-controlled making speed up prototyping and production.',
      teach: 'Computer-aided design (CAD) uses software to create 3D models, drawings and simulations. Computer-aided manufacturing (CAM) uses that digital data to control machines such as laser cutters, CNC routers and 3D printers. Additive manufacturing builds a part layer by layer, which makes complex shapes and quick changes easy. CAD/CAM improves accuracy and lets designers share and test ideas quickly, but it needs training, reliable machines and careful choice of material. Subtractive processes cut material away, while additive processes add material, which affects waste and strength.',
      examples: [
        'A student models a robot ball scoop in CAD, checks it fits the chassis, then sends the file to a 3D printer to test the shape before cutting metal.',
        'A laser cutter cuts robot chassis side panels from plywood from a 2D CAD file, giving identical parts and clean edges in minutes.'
      ],
      terms: [
        ['CAD', 'computer-aided design: using software to create and test digital designs'],
        ['CAM', 'computer-aided manufacturing: using computer data to control making machines'],
        ['additive manufacturing', 'making a part by building it up layer by layer, such as 3D printing'],
        ['subtractive process', 'a making process that removes material to create a shape, such as cutting or milling']
      ],
      recap: 'CAD creates digital models and CAM turns them into machine instructions; additive manufacturing builds up layers while subtractive processes cut material away.'
    },
    {
      id: 'energy-generation-overview', sec: 'core', sp: '3.1.2', diff: 'foundation',
      title: 'Energy Generation Overview',
      summary: 'How electricity is generated and the difference between renewable and non-renewable sources.',
      teach: 'Energy generation converts stored or natural energy into electricity. Renewable sources such as solar, wind, hydro, tidal and biomass are naturally replenished, while non-renewable sources such as coal, oil and gas are finite and release carbon dioxide when burned. Nuclear power is non-renewable but produces very little carbon dioxide during operation, though it creates radioactive waste. Designers choose power sources by considering availability, cost, reliability, environmental impact and the energy demand of the product.',
      examples: [
        'A school robot club charges its competition robot from roof solar panels during the summer term, reducing mains electricity use during daylight hours.',
        'A remote weather station in a field uses a small solar panel and rechargeable battery instead of mains power because running a cable is impractical.'
      ],
      terms: [
        ['renewable energy', 'energy from sources that are naturally replenished, such as wind, solar or hydro'],
        ['non-renewable energy', 'energy from finite sources such as coal, oil, gas or nuclear fuel'],
        ['fossil fuel', 'a fuel such as coal, oil or gas formed from ancient living matter that releases carbon dioxide when burned'],
        ['generator', 'a machine that converts movement or another energy form into electrical energy']
      ],
      recap: 'Renewables are replenished; fossil fuels are finite and emit carbon dioxide; nuclear is non-renewable with low operational carbon but radioactive waste.'
    },
    {
      id: 'renewable-energy-sources', sec: 'core', sp: '3.1.2', diff: 'core',
      title: 'Renewable Energy Sources',
      summary: 'How solar, wind, hydro, tidal and biomass energy work and their advantages and limits.',
      teach: 'Solar photovoltaic panels convert light directly into electricity; solar thermal panels heat water. Wind turbines turn moving air into electricity, while hydroelectric and tidal systems use moving water. Biomass burns or digests plant material. Renewables produce little carbon dioxide in use and reduce reliance on finite fuels, but output can be variable, land or turbines can affect habitats, and equipment has a manufacturing and disposal footprint. A reliable design often combines a renewable source with storage or a backup supply.',
      examples: [
        'A wind turbine on a coastal site generates more power in winter, so a remote sensor also has a battery to cover calm days.',
        'A small hydro scheme uses a river flow to charge a community robot hub, but designers check it does not harm fish migration.'
      ],
      terms: [
        ['photovoltaic cell', 'a device that converts light energy directly into electrical energy'],
        ['wind turbine', 'a machine that converts the kinetic energy of moving air into electricity'],
        ['hydroelectric power', 'electricity generated from the energy of moving or falling water'],
        ['biomass', 'biological material such as wood or crops burned or digested to release energy']
      ],
      recap: 'Solar, wind, hydro, tidal and biomass are renewable; they cut carbon in use but can be variable and have manufacturing and habitat impacts.'
    },
    {
      id: 'non-renewable-energy-and-nuclear', sec: 'core', sp: '3.1.2', diff: 'core',
      title: 'Non-Renewable Energy and Nuclear Power',
      summary: 'How fossil fuels and nuclear power generate electricity and their trade-offs.',
      teach: 'Fossil fuels such as coal, oil and natural gas are burned to heat water and make steam that turns turbines. They give reliable, on-demand electricity but are finite and release carbon dioxide and other pollutants. Nuclear power uses nuclear fission to produce heat for steam turbines. It produces large amounts of low-carbon electricity on demand but has high construction costs, radioactive waste and safety risks. Designers and engineers compare reliability, cost, emissions and waste when choosing an energy strategy.',
      examples: [
        'A base load power station runs continuously to supply evening demand, while a robot factory adds solar panels to reduce peak mains demand.',
        'A country builds offshore wind and nuclear together to cut carbon emissions while keeping supply reliable on calm days.'
      ],
      terms: [
        ['fossil fuel', 'a finite fuel formed from ancient organisms, such as coal, oil or natural gas'],
        ['nuclear fission', 'splitting heavy atomic nuclei to release heat energy for generating electricity'],
        ['base load', 'the continuous minimum demand for electricity that must always be supplied'],
        ['carbon dioxide emissions', 'carbon dioxide released into the atmosphere, mainly from burning fossil fuels']
      ],
      recap: 'Fossil fuels are reliable but finite and polluting; nuclear gives low-carbon base load but creates radioactive waste and high costs.'
    },
    {
      id: 'energy-storage-systems', sec: 'core', sp: '3.1.2', diff: 'core', rich: true,
      title: 'Energy Storage Systems',
      summary: 'How batteries, capacitors and other stores keep products running when supply is variable.',
      teach: 'Energy storage holds energy so it can be used later. Rechargeable batteries such as lithium-ion store chemical energy and power phones, robots and electric vehicles; they are rated by capacity, voltage and cycle life. Capacitors store charge and release it quickly, which suits short bursts such as camera flashes. Kinetic flywheels, pumped hydro and hydrogen store energy at larger scales. Storage matters because renewable supply and product demand rarely match perfectly: a robot needs power between charges, and a home needs electricity after sunset. Designers check energy density, weight, charging time, safety, cost and end-of-life recycling. A battery choice is therefore a design trade-off, not just a component pick.',
      examples: [
        'An autonomous ball-collecting robot uses a 7.4 V lithium-ion battery pack because it has high energy density for its weight, allowing a full practice session.',
        'A solar garden light stores daytime solar energy in a small rechargeable cell and a capacitor to smooth brief peaks when the LED switches on.'
      ],
      analogy: 'A battery is like a water tank on a roof: it stores a supply you filled earlier and releases it when the tap is opened.',
      formal: 'Electrical energy storage converts and holds energy until needed; battery capacity in amp-hours and voltage determine stored energy, while charge time, mass and cycle life limit product performance.',
      faded: { prompt: 'Complete the energy calculation for a robot battery.', steps: ['Energy = power x time.', 'The robot motor uses 12 W and runs for 2 hours.', 'Energy used = 12 W x 2 h.'], answer: '24 Wh', accept: ['24 wh', '24wh', '24 watt-hours', '24'], hint: 'Multiply watts by hours.', why: '12 x 2 = 24 watt-hours of energy.' },
      misconception: 'dt-energy-store',
      teachBack: ['Batteries store chemical energy and release it as electrical energy.', 'Capacity, voltage, weight, charge time and cycle life are key battery criteria.', 'Storage lets energy be used when the source is not available.'],
      keywords: ['battery', 'lithium-ion', 'capacitor', 'capacity'],
      terms: [
        ['energy storage', 'holding energy so it can be used later when needed'],
        ['battery capacity', 'the amount of electrical charge a battery can store, often measured in amp-hours'],
        ['energy density', 'the amount of energy stored per unit mass or volume of a storage device'],
        ['capacitor', 'a component that stores electrical charge and can release it quickly']
      ],
      recap: 'Energy storage bridges supply and demand; compare batteries by capacity, voltage, energy density, charge time, safety and recycling.'
    },
    {
      id: 'embedded-systems-and-control', sec: 'core', sp: '3.1.2', diff: 'core',
      title: 'Embedded Systems and Control',
      summary: 'How microcontrollers embedded in products read inputs and control outputs.',
      teach: 'An embedded system is a small computer built into a product to control it, such as a washing machine controller or a robot board. It repeatedly reads inputs from sensors or switches, runs a stored program and drives outputs such as motors, LEDs or buzzers. Embedded systems are cheap, compact and reliable for a single job, but their software must be tested for all realistic conditions. Designers also consider power consumption, firmware updates, user feedback and fail-safe behaviour if a sensor fails.',
      examples: [
        'A robot line-following module reads two infrared sensors and adjusts left and right motor speeds many times per second to stay on a black line.',
        'A hand dryer uses a microcontroller to read a proximity sensor, run its heater and fan for a set time, then switch off automatically to save energy.'
      ],
      terms: [
        ['embedded system', 'a small computer built into a product to control a specific function'],
        ['microcontroller', 'a compact programmable chip with inputs, outputs, processing and memory on one device'],
        ['firmware', 'software stored permanently on a device that controls its basic operation'],
        ['fail-safe', 'a design feature that makes a product return to a safe state if something goes wrong']
      ],
      recap: 'Embedded systems loop input-process-output continuously; firmware must be tested and designed to fail safely.'
    },
    {
      id: 'modern-materials-graphene-carbon-fibre', sec: 'core', sp: '3.1.3', diff: 'core',
      title: 'Modern Materials: Graphene and Carbon Fibre',
      summary: 'How modern engineered materials give high strength with low weight and where they are used.',
      teach: 'Modern materials are developed through engineering to give improved properties, not necessarily to respond to their environment. Graphene is a sheet of carbon one atom thick with very high strength, electrical conductivity and low weight. Carbon fibre reinforced polymer is made from carbon fibres in a resin matrix and has a very high strength-to-weight ratio. Both are costly and energy-intensive to make, so they suit high-performance products such as sports equipment, aircraft parts and lightweight robot arms rather than disposable packaging.',
      examples: [
        'A competition robot arm uses carbon fibre tube because it is stiff and light, reducing the torque needed from the motor.',
        'A tennis racket frame uses carbon fibre composite to stay strong under impact while staying easy to swing.'
      ],
      terms: [
        ['modern material', 'an engineered material developed to have improved properties for a specific use'],
        ['graphene', 'a single layer of carbon atoms with very high strength and electrical conductivity'],
        ['carbon fibre reinforced polymer', 'a composite of carbon fibres set in a resin matrix with a high strength-to-weight ratio'],
        ['strength-to-weight ratio', 'how much load a material can carry compared with its mass']
      ],
      recap: 'Modern materials are engineered for properties such as high strength-to-weight ratio; graphene and carbon fibre are strong and light but costly.'
    },
    {
      id: 'smart-materials-overview', sec: 'core', sp: '3.1.3', diff: 'core', rich: true,
      title: 'Smart Materials Overview',
      summary: 'How smart materials change in response to a stimulus and how designers use that behaviour.',
      teach: 'Smart materials change one or more of their properties in response to a stimulus such as temperature, light, electricity, stress or moisture, and often reverse when the stimulus is removed. Shape memory alloy returns to a remembered shape when heated; piezoelectric materials produce a voltage when squeezed; thermochromic materials change colour with temperature; photochromic materials darken in UV light; and electroluminescent materials glow when a current passes. Designers use these behaviours to sense, indicate or actuate without extra moving parts. The material must be chosen for a real trigger and the change must be reliable, safe and repeatable. Smart materials are different from modern materials such as carbon fibre, which are engineered for fixed properties and do not react to a stimulus.',
      examples: [
        'A toy robot bumper uses a piezoelectric strip to sense impact and light an LED, turning a knock into a visible warning without a switch.',
        'A thermochromic sticker on a robot battery pack changes colour above 45 degrees Celsius to warn the user that the cell is overheating.'
      ],
      analogy: 'A smart material is like a kettle that boils and switches itself off: something in its surroundings changes and it responds automatically.',
      formal: 'A smart material changes a property reversibly in response to a specific stimulus; classify it by stimulus and effect, for example temperature changes shape in shape memory alloy or colour in thermochromic material.',
      faded: { prompt: 'Name the smart material that changes shape when warmed and returns to its remembered shape.', steps: ['The trigger is a change in temperature.', 'The effect is a change of shape back to a set form.', 'Metal wires in a heat-sensitive robot gripper use this behaviour.'], answer: 'shape memory alloy', accept: ['shape memory alloy', 'sma', 'nitinol'], hint: 'Think of the alloy used in heat-activated springs.', why: 'Shape memory alloy returns to a remembered shape when heated.' },
      misconception: 'dt-smart-materials',
      teachBack: ['Smart materials respond reversibly to a stimulus such as heat, light or stress.', 'Modern materials are engineered for fixed properties; smart materials change on cue.', 'Always match the stimulus and effect to the product need.'],
      keywords: ['smart material', 'shape memory', 'piezoelectric', 'thermochromic'],
      terms: [
        ['smart material', 'a material that changes a property in response to a stimulus such as heat, light or stress'],
        ['stimulus', 'a change in conditions such as temperature, light, force or electricity that triggers a smart material'],
        ['shape memory alloy', 'a metal alloy that returns to a remembered shape when heated'],
        ['thermochromic', 'a material that changes colour as its temperature changes']
      ],
      recap: 'Smart materials react to a stimulus such as heat, light, force or electricity; name the trigger and the property change.'
    },
    {
      id: 'shape-memory-and-piezoelectric', sec: 'core', sp: '3.1.3', diff: 'core',
      title: 'Shape Memory Alloy and Piezoelectric Materials',
      summary: 'Two smart materials that convert heat or stress into movement or electrical signals.',
      teach: 'Shape memory alloy (SMA), commonly nickel-titanium, can be deformed when cool and returns to a set shape when heated above a transition temperature. It is used in heat-activated springs, dental wires and small robot grippers. Piezoelectric materials, such as quartz or piezoelectric ceramics, generate a small voltage when compressed or bent, and change shape slightly when a voltage is applied. They are used in impact sensors, buzzers, lighters and vibration energy harvesters. Both are useful in robots for compact sensing and movement, but SMA is slow and needs heat while piezoelectric output is small, so signal amplification is usually needed.',
      examples: [
        'A robot gripper uses a shape memory alloy wire that contracts when warmed by current and loosens its grip when cooled.',
        'A piezoelectric buzzer in a robot bumper clicks and produces a voltage when tapped, acting as both a sound output and an impact sensor.'
      ],
      terms: [
        ['shape memory alloy', 'a metal alloy that returns to a remembered shape when heated above a set temperature'],
        ['piezoelectric material', 'a material that produces a voltage when stressed and changes shape when a voltage is applied'],
        ['transition temperature', 'the temperature at which a shape memory alloy changes back to its remembered shape'],
        ['actuator', 'a component that converts a signal into movement or another physical output']
      ],
      recap: 'SMA turns heat into shape change; piezoelectric materials turn stress into voltage and voltage into small movement.'
    },
    {
      id: 'thermochromic-photochromic-electrochromic', sec: 'core', sp: '3.1.3', diff: 'foundation',
      title: 'Colour-Changing Smart Materials',
      summary: 'Thermochromic, photochromic and electrochromic materials and their design uses.',
      teach: 'Thermochromic materials change colour as temperature changes, such as heat-sensitive mugs or battery warm-up labels. Photochromic materials darken when exposed to UV light and lighten again in shade, as in reactive spectacle lenses and UV indicator beads. Electrochromic materials change colour or opacity when a small voltage is applied, used in smart glass and dimmable mirrors. These materials give visual feedback without a screen or moving parts. Designers must check the temperature or light range where the change happens, how long it lasts and whether the effect fades over time.',
      examples: [
        'A thermochromic strip stuck to a robot motor changes colour as the motor warms, warning the builder to add cooling slots.',
        'Photochromic beads sewn onto a school outdoor kit bag turn from white to purple in strong sunlight, reminding the user to apply sun cream.'
      ],
      terms: [
        ['thermochromic', 'a material that changes colour in response to a change in temperature'],
        ['photochromic', 'a material that changes colour or darkness in response to light, especially UV'],
        ['electrochromic', 'a material that changes colour or opacity when an electric voltage is applied'],
        ['visual indicator', 'a feature that shows the user a condition through colour, light or another visible signal']
      ],
      recap: 'Thermochromic reacts to heat, photochromic to light and electrochromic to voltage; use them for clear visual feedback.'
    },
    {
      id: 'composites-and-technical-textiles', sec: 'core', sp: '3.1.3', diff: 'core',
      title: 'Composites and Technical Textiles',
      summary: 'How combining materials creates properties no single material has alone.',
      teach: 'A composite is made from two or more materials combined so the result has better properties than either alone. In a fibre-reinforced composite, strong fibres carry tension and a resin matrix holds them in shape and spreads load, as in glass-reinforced plastic or carbon fibre. Technical textiles are engineered fabrics for performance rather than appearance, such as Kevlar for cut resistance, Gore-Tex for waterproof breathability and fire-resistant Nomex. Composites are strong and light but hard to recycle because the materials are bonded together; technical textiles are flexible and durable but may shed microplastics when washed.',
      examples: [
        'A robot bumper is laminated from glass fibre and resin because the composite is stiff, light and can be moulded around the curved scoop.',
        'A protective cover for a robot battery uses flame-resistant technical textile to reduce fire risk if a cell vents during charging.'
      ],
      terms: [
        ['composite', 'a material made by combining two or more materials to gain improved properties'],
        ['matrix', 'the resin or binder in a composite that holds the reinforcement fibres and spreads load'],
        ['reinforcement', 'the fibres or other material in a composite that carry the main load'],
        ['technical textile', 'an engineered fabric designed for a specific performance property rather than appearance alone']
      ],
      recap: 'Composites pair strong fibres with a matrix for high performance; technical textiles are engineered fabrics for protection and function.'
    },
    {
      id: 'systems-input-process-output', sec: 'core', sp: '3.1.4', diff: 'foundation', rich: true,
      title: 'Systems Approach: Input, Process, Output',
      summary: 'Breaking a product into input, process and output blocks to understand and design control.',
      teach: 'A systems approach describes a product as blocks that work together: inputs are signals or energy entering the system from sensors, switches or users; the process block is the control logic or physical transformation that decides what to do; outputs are the results, such as movement, heat, light or sound. Feedback is information about the output returning to the input side so the system can adjust. Drawing a system diagram helps a designer see which parts are needed and where faults may occur. For an autonomous ball-collecting robot, an ultrasonic sensor is an input, the microcontroller program is the process, and the drive and intake motors with a status LED are outputs. Feedback from a wheel encoder tells the controller how far the robot has moved so it can correct its speed.',
      examples: [
        'A robot ball collector system diagram: ultrasonic distance sensor (input) -> microcontroller compares the reading with 15 cm (process) -> intake motor and LED (output). Feedback arrow: wheel encoder measures actual distance moved and returns that reading to the microcontroller, which adjusts motor speed.',
        'A automatic hand sanitiser diagram: infrared sensor (input) -> controller times the pump (process) -> pump motor (output), with a sensor repeat check as feedback.'
      ],
      analogy: 'A system is like a person catching a ball: eyes are the input, the brain decides, and hands are the output, with watching the hands as feedback.',
      formal: 'A system diagram shows input blocks feeding a process block that drives output blocks; feedback returns a measured output signal to the process so the controller can reduce error.',
      faded: { prompt: 'Complete the system diagram for a robot that stops at a wall.', steps: ['Input: ultrasonic distance sensor reading.', 'Process: microcontroller compares distance with 200 mm.', 'Output: motor driver stops the wheels.'], answer: 'motor driver stops the wheels', accept: ['motor driver stops the wheels', 'wheels stop', 'stop the motors', 'motors stop'], hint: 'What physical action should happen when the wall is close?', why: 'The output block carries out the controller decision to stop.' },
      misconception: 'dt-systems',
      teachBack: ['Inputs sense or receive energy, the process decides or transforms, outputs act.', 'Feedback returns output information to the process for correction.', 'Always label a system diagram with arrows from input to output.'],
      keywords: ['input', 'process', 'output', 'feedback', 'system diagram'],
      terms: [
        ['input', 'a sensor, switch or user action that supplies information or energy to a system'],
        ['process', 'the control or transformation stage that decides what the system should do'],
        ['output', 'the actuator, display or other result produced by a system'],
        ['feedback', 'information about the output returned to the controller so it can correct its action']
      ],
      recap: 'System diagrams link inputs, process and outputs; feedback lets a controller compare the actual output with the target.'
    },
    {
      id: 'open-and-closed-loop-systems', sec: 'core', sp: '3.1.4', diff: 'core',
      title: 'Open and Closed Loop Systems',
      summary: 'The difference between systems with and without feedback, and when each is suitable.',
      teach: 'In an open loop system the output does not affect the control decision. A simple timer that runs a robot motor for exactly two seconds is open loop: it does not check whether the robot actually moved. In a closed loop system a sensor measures the output and feeds it back so the controller can correct errors. A line-following robot uses infrared sensors to check its position continuously and adjust motor speeds, which is closed loop. Closed loop systems are more accurate and cope with disturbances but need sensors and more complex programming. Open loop is cheaper and simpler where conditions are predictable.',
      examples: [
        'A robot fan runs for 30 seconds after a button press with no speed sensor: this is open loop because nothing checks the actual airflow.',
        'A robot keeps a set distance from a ball using an ultrasonic sensor and adjusts motor speed: this is closed loop because feedback corrects the error.'
      ],
      terms: [
        ['open loop system', 'a control system where the output has no effect on the control decision'],
        ['closed loop system', 'a control system that uses feedback from a sensor to adjust its output'],
        ['feedback', 'a signal taken from the output and returned to the controller to reduce error'],
        ['set point', 'the target value a control system tries to maintain, such as a distance or temperature']
      ],
      recap: 'Open loop runs on a fixed instruction with no feedback; closed loop measures the output and corrects it against a set point.'
    },
    {
      id: 'sensors-and-actuators', sec: 'core', sp: '3.1.4', diff: 'core',
      title: 'Sensors and Actuators',
      summary: 'Common input sensors and output actuators used in control systems and robots.',
      teach: 'A sensor converts a physical condition into an electrical signal that a controller can read. Common sensors include light-dependent resistors for light, thermistors for temperature, switches and push buttons, ultrasonic distance sensors, infrared reflective sensors, moisture probes and accelerometers. An actuator converts a control signal into physical action, such as a DC motor for rotation, a servo for set angles, a solenoid for a short push or pull, a buzzer for sound and an LED for light. The controller must match signal levels, for example using a transistor or motor driver because a microcontroller pin cannot supply enough current for a motor. Sensors also need calibration and a sensible position so they measure what matters.',
      examples: [
        'A ball-collecting robot uses an infrared sensor to detect a ball at the intake and a servo to raise the collection gate when the sensor triggers.',
        'A greenhouse ventilator uses a thermistor input and a motor output, with a transistor driver so the motor current does not damage the microcontroller.'
      ],
      terms: [
        ['sensor', 'an input device that converts a physical condition into an electrical signal'],
        ['actuator', 'an output device that converts an electrical signal into movement, light, sound or heat'],
        ['servo motor', 'a motor with position feedback that can turn to a specified angle'],
        ['calibration', 'adjusting or checking a sensor so its readings match a known standard']
      ],
      recap: 'Sensors are inputs and actuators are outputs; match voltage and current with drivers, then calibrate sensors in the real environment.'
    },
    {
      id: 'microcontrollers-and-feedback', sec: 'core', sp: '3.1.4', diff: 'core',
      title: 'Microcontrollers and Feedback Control',
      summary: 'How a microcontroller loop uses feedback to hold a robot on target.',
      teach: 'A microcontroller runs a repeating loop: read the inputs, compare the readings with target values, calculate an error, then change the outputs. Feedback is the measured output returned to the loop. In a robot that follows a ball, the ultrasonic sensor gives distance; if distance is greater than the set point, the controller increases motor speed, and if it is too close it slows down. Simple on-off control switches fully at the threshold and can oscillate; proportional control adjusts the output in proportion to the error for smoother movement. Designers must add limits, debounce and safe stop behaviour so noise or a missing sensor does not cause dangerous action.',
      examples: [
        'A robot keeps 20 cm from a moving ball: distance 35 cm gives a fast forward speed, 22 cm gives a slow speed and under 8 cm stops and reverses.',
        'A line follower reads left and right sensors every 20 ms and speeds up the inner wheel when one sensor loses the black line.'
      ],
      terms: [
        ['control loop', 'the repeated cycle of reading inputs, processing decisions and updating outputs'],
        ['error', 'the difference between the measured value and the desired set point'],
        ['proportional control', 'a control method where the output changes in proportion to the size of the error'],
        ['debounce', 'filtering brief false changes in a switch or sensor signal so it is read once']
      ],
      recap: 'Controllers loop input-process-output; feedback error drives correction, with proportional control giving smoother adjustment than simple on-off.'
    },
    {
      id: 'levers-and-moments', sec: 'core', sp: '3.1.5', diff: 'core',
      title: 'Levers and Moments',
      summary: 'How levers give mechanical advantage and how moments balance around a pivot.',
      teach: 'A lever is a rigid bar that turns about a pivot or fulcrum. The effort is the force applied, the load is the resistance moved, and the distances from the pivot are the effort arm and load arm. Moment = force x perpendicular distance from the pivot, measured in newton-metres. A lever gives mechanical advantage when the effort arm is longer than the load arm, so a small effort balances a larger load, but the effort moves further. First class levers have the pivot between effort and load (scissors, seesaw); second class has the load between pivot and effort (wheelbarrow); third class has the effort between pivot and load (tongs, robot arm) and gives speed or movement range rather than force advantage.',
      examples: [
        'A robot scoop is a first class lever: the servo effort 4 cm from the pivot balances a 6 N load 2 cm from the pivot. Moment of the load = 6 N x 2 cm = 12 N cm. For balance, effort x 4 cm = 12 N cm, so effort = 12 ÷ 4 = 3 N.',
        'A pair of tweezers holding a small robot screw is a third class lever, giving fine control at the tip but requiring more effort force.'
      ],
      terms: [
        ['lever', 'a rigid bar that turns about a pivot to move a load with an effort force'],
        ['pivot', 'the fixed point about which a lever or mechanism turns'],
        ['moment', 'the turning effect of a force, calculated as force multiplied by perpendicular distance from the pivot'],
        ['mechanical advantage', 'the ratio of load force to effort force in a mechanism']
      ],
      recap: 'Moment = force x distance from pivot; a longer effort arm gives greater mechanical advantage but requires more movement.'
    },
    {
      id: 'linkages-and-cams', sec: 'core', sp: '3.1.5', diff: 'core',
      title: 'Linkages and Cams',
      summary: 'How linkages transfer motion and cams convert rotation into repeated linear or rocking motion.',
      teach: 'A linkage is a set of rigid bars joined by pivots that transfers motion and force from one place to another. A push-pull linkage moves in a straight line, a bell crank changes direction, and a four-bar linkage can create parallel or curved motion. A cam is a shaped wheel that turns against a follower; the follower rises and falls as the cam radius changes, giving repeated linear or oscillating motion. The rise and dwell sections of the cam profile set the timing and stroke. Linkages and cams are widely used in mechanisms and toys because they are simple and reliable, but pivots wear and need clearance, which can cause play or rattle.',
      examples: [
        'A robot ball-lift uses a four-bar linkage so the collection tray stays level as it rises from the floor to the storage bin.',
        'A cam on the robot drive axle pushes a follower that taps a bell every wheel rotation, giving a repeated audible tick.'
      ],
      terms: [
        ['linkage', 'a system of rigid bars joined by pivots that transfers motion or force'],
        ['cam', 'a rotating shaped wheel that pushes a follower to create repeated motion'],
        ['follower', 'the part that rests on a cam and moves as the cam rotates'],
        ['dwell', 'the part of a cam cycle where the follower stays still at its highest or lowest position']
      ],
      recap: 'Linkages transfer and redirect motion through pivoted bars; cams turn rotation into repeated follower motion set by their profile.'
    },
    {
      id: 'gears-and-pulleys', sec: 'core', sp: '3.1.5', diff: 'core', rich: true,
      title: 'Gears, Gear Trains and Pulleys',
      summary: 'How gears and pulleys change speed, torque and direction of rotation.',
      teach: 'Gears are toothed wheels that mesh to transfer rotation. A driver gear turns a driven gear; if the driven gear has more teeth, it turns more slowly but with more torque, giving a speed reduction and mechanical advantage. Gear ratio = teeth on driven gear / teeth on driver gear. Two meshed external gears turn in opposite directions, while an idler gear can make the output turn the same way without changing the overall ratio. Pulleys work with a belt to transfer rotation between shafts: equal pulleys keep speed the same, a larger driven pulley reduces speed and increases torque, and a crossed belt reverses direction. In an autonomous ball-collecting robot, a gear train reduces a fast motor to a slower wheel speed with enough torque to climb a ramp and push collected balls, so designers choose the ratio for the load rather than just for top speed.',
      examples: [
        'A robot has a 12-tooth driver gear and a 36-tooth driven gear. The ratio is 36 / 12 = 3, so the driven gear turns three times slower with about three times the torque.',
        'A 20-tooth motor pulley drives a 40-tooth wheel pulley with a belt. The wheel turns at half motor speed with twice the torque, helping the robot climb a ramp.'
      ],
      analogy: 'Gears are like bicycle gears: a small front cog and large rear cog make pedalling easier by trading speed for turning force.',
      formal: 'Gear ratio = driven teeth / driver teeth; speed ratio is the inverse and torque increases by the same ratio, ignoring friction, while meshed external gears reverse direction.',
      faded: { prompt: 'Complete the gear ratio calculation for a robot drive.', steps: ['Gear ratio = driven teeth / driver teeth.', 'Driver has 10 teeth and driven has 40 teeth.', 'Gear ratio = 40 / 10.'], answer: '4', accept: ['4', '4:1', '4 to 1', 'four'], hint: 'Divide the driven teeth by the driver teeth.', why: '40 / 10 = 4, so the driven gear turns four times slower with about four times the torque.' },
      misconception: 'dt-gears',
      teachBack: ['Gear ratio = driven teeth / driver teeth.', 'A larger driven gear turns slower and gives more torque.', 'Meshed external gears reverse direction; an idler keeps the same direction.'],
      keywords: ['gear', 'gear ratio', 'pulley', 'torque', 'idler'],
      terms: [
        ['gear ratio', 'driven gear teeth divided by driver gear teeth, showing the speed change'],
        ['driver gear', 'the input gear that is turned by a motor or handle and drives the next gear'],
        ['driven gear', 'the output gear turned by the driver gear'],
        ['pulley', 'a grooved wheel used with a belt to transfer rotation between shafts']
      ],
      recap: 'Gears and pulleys trade speed for torque; calculate ratio from teeth or pulley diameters and remember direction reversal.'
    },
    {
      id: 'rack-pinion-worm-bevel', sec: 'core', sp: '3.1.5', diff: 'core',
      title: 'Rack and Pinion, Worm and Bevel Gears',
      summary: 'Special gear arrangements that change motion direction or give large reductions.',
      teach: 'A rack and pinion converts rotation into linear motion: the pinion gear turns along a toothed rack, as in steering or a robot lifting column. A worm drive has a screw-shaped worm turning a worm wheel; one full turn of the worm advances the wheel by one tooth, giving a very high reduction and a self-locking feature that prevents back driving. Bevel gears have angled teeth that transfer rotation through 90 degrees, as in a hand drill or a robot with motors mounted sideways. Designers choose these arrangements when motion must change direction or when a compact, high reduction is needed, but worm drives are less efficient because of sliding friction.',
      examples: [
        'A robot ball lift uses a rack and pinion so the rotating motor raises the tray straight up a vertical guide rail.',
        'A worm drive on a robot winch lets a small motor lift a heavy battery pack and holds it in place when power is removed.'
      ],
      terms: [
        ['rack and pinion', 'a gear arrangement that converts rotation into linear motion using a toothed rack and small pinion'],
        ['worm drive', 'a screw-shaped worm turning a worm wheel to give a large speed reduction and prevent back driving'],
        ['bevel gear', 'a gear with angled teeth that transfers rotation through an angle, usually 90 degrees'],
        ['self-locking', 'a mechanism that cannot be driven backwards from the output side, such as a worm drive']
      ],
      recap: 'Rack and pinion converts rotation to straight-line motion; worm drives give high reduction and self-locking; bevel gears turn motion through 90 degrees.'
    },
    {
      id: 'types-of-motion', sec: 'core', sp: '3.1.5', diff: 'foundation',
      title: 'Types of Motion',
      summary: 'The four main types of motion and mechanisms that create or convert them.',
      teach: 'Mechanisms are chosen to create or change motion. Linear motion is movement in a straight line, such as a robot lifting column. Reciprocating motion is back-and-forth movement in a straight line, such as a saw or piston. Rotary motion is circular movement, such as a wheel or motor shaft. Oscillating motion is swinging back and forth along an arc, such as a pendulum or windscreen wiper. Many mechanisms convert between these types: a crank and slider turns rotation into reciprocation, a cam and follower turns rotation into reciprocating or oscillating motion, and a rack and pinion turns rotation into linear motion.',
      examples: [
        'A robot collection brush uses rotary motion from a motor to sweep balls sideways into the intake scoop.',
        'A crank and slider converts the rotation of the robot motor into the reciprocating motion of a pusher that feeds balls into the storage tube.'
      ],
      terms: [
        ['linear motion', 'motion in a straight line in one direction'],
        ['reciprocating motion', 'repeated back-and-forth motion along a straight line'],
        ['rotary motion', 'motion that moves in a circle around a fixed centre'],
        ['oscillating motion', 'repeated swinging motion back and forth along a curved arc']
      ],
      recap: 'Linear is straight, reciprocating is back-and-forth straight, rotary is circular and oscillating is a back-and-forth arc; mechanisms convert between them.'
    },
    {
      id: 'material-families-overview', sec: 'core', sp: '3.1.6', diff: 'foundation',
      title: 'Material Families Overview',
      summary: 'The main material families and how their structure affects their use.',
      teach: 'Materials are grouped into families with shared structure and behaviour. Natural timber comes from trees and is divided into hardwoods and softwoods; manufactured boards are made from wood fibres or veneers. Metals are ferrous (contain iron, such as mild steel) or non-ferrous (such as aluminium and copper) and can be pure metals or alloys. Polymers are natural or synthetic and include thermoplastics that soften when reheated and thermosetting plastics that set permanently. Ceramics and glasses are hard, brittle and heat resistant. Textiles are made from natural or synthetic fibres, and smart and modern materials have engineered properties. The family guides stock forms, joining methods, finishes and recycling options.',
      examples: [
        'A robot chassis can be made from plywood (a manufactured board) for a school prototype, aluminium for a light competition frame or acrylic for a laser-cut base.',
        'A robot gripper pad uses silicone rubber because its polymer structure is flexible and gives grip without scratching the balls.'
      ],
      terms: [
        ['hardwood', 'timber from broad-leaved deciduous trees, such as oak or beech'],
        ['softwood', 'timber from coniferous trees, such as pine or spruce, usually faster growing'],
        ['ferrous metal', 'a metal that contains iron and is usually magnetic and can rust'],
        ['thermoplastic', 'a polymer that softens when heated and can be reshaped or recycled']
      ],
      recap: 'Materials are grouped as timber, metal, polymer, ceramic, glass, textile, smart, modern and composite; family predicts working properties.'
    },
    {
      id: 'material-properties', sec: 'core', sp: '3.1.6', diff: 'core',
      title: 'Materials and Their Working Properties',
      summary: 'Core physical and mechanical properties used to compare materials for a design.',
      teach: 'Designers compare materials by their properties. Mechanical properties include strength (resisting force without breaking), stiffness (resisting bending), hardness (resisting scratching), toughness (absorbing impact without cracking), elasticity (returning to shape) and malleability (being shaped by hammering or rolling). Physical properties include density, electrical conductivity, thermal conductivity, resistance to corrosion and melting point. Working properties describe how a material behaves when cut, drilled, folded, glued, moulded or finished. No material is best at everything: a strong material may be heavy, and a cheap material may be hard to finish. The designer matches properties to the product requirements and manufacturing process.',
      examples: [
        'A robot bumper needs toughness so it absorbs collisions; high-impact polystyrene or polypropylene is better than brittle acrylic.',
        'A heat sink above a motor driver needs high thermal conductivity, so aluminium is chosen instead of low-conductivity plastic.'
      ],
      terms: [
        ['strength', 'the ability of a material to resist a force without breaking or permanently deforming'],
        ['toughness', 'the ability of a material to absorb impact energy without cracking or shattering'],
        ['malleability', 'the ability of a material to be shaped or reshaped by hammering or rolling without cracking'],
        ['thermal conductivity', 'how easily heat travels through a material']
      ],
      recap: 'Compare materials by strength, stiffness, hardness, toughness, elasticity, conductivity and density, then check how easy each is to work.'
    },
    {
      id: 'stock-forms-and-sustainability', sec: 'core', sp: '3.1.6', diff: 'foundation',
      title: 'Stock Forms and Material Sustainability',
      summary: 'Why materials are supplied in standard forms and how choice affects waste and recycling.',
      teach: 'Materials are supplied in standard stock forms so manufacturers can buy predictably and cut efficiently: timber comes as planks, mouldings, dowel and sheets; metal as sheet, plate, bar, rod, tube and wire; polymers as sheet, rod, tube, film and granules. Choosing a stock form close to the final size reduces waste, machining time and cost. Sustainability matters over the whole life cycle: where the material came from, how much energy it uses, whether it can be recycled and how long it lasts. Designers should use fewer materials, avoid mixed composites where recycling is hard, and design parts that can be repaired or separated.',
      examples: [
        'A robot chassis cut from a 600 x 400 mm plywood sheet can be nested with side panels to fit five parts into one sheet with little waste.',
        'A designer chooses a standard aluminium tube for the robot arm instead of machining a solid bar, saving material, weight and machining time.'
      ],
      terms: [
        ['stock form', 'a standard shape and size in which a material is supplied, such as sheet, rod, tube or plank'],
        ['nesting', 'arranging parts closely on a sheet of material to reduce waste'],
        ['sustainability', 'meeting present needs without harming the ability of future generations to meet their own needs'],
        ['recycling', 'processing waste material into new material or products']
      ],
      recap: 'Choose stock forms close to final size, nest parts to cut waste and judge materials over their full life cycle.'
    }
  ];
});
