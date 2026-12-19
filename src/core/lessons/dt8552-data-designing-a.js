/* AQA GCSE Design and Technology 8552/8555 - Section 3.3 Designing and making principles, part A (18 lessons). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552DesignA = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'primary-secondary-data', sec: 'designing', sp: '3.3.1', diff: 'core', rich: true,
      title: 'Primary and Secondary Research Data',
      summary: 'How designers gather and judge first-hand and existing information for a design brief.',
      teach: 'Designers investigate the problem before generating ideas. Primary data is collected first-hand for the specific project, through interviews, questionnaires, observation, user testing, photographs, measurements or experiments. It is current and directly relevant, but takes time and can be biased if the sample is small. Secondary data already exists, such as market reports, books, standards, competitor products, online reviews, government statistics and scientific data. It is quick and often broad, but may be out of date, collected for another purpose or unreliable if the source is poor. Good research combines both, checks the source and sample, records findings clearly and turns them into design criteria. For the ball-collecting robot, primary research could observe how players collect balls and interview the PE teacher, while secondary research could check ball sizes, motor torque curves and safety guidance. The designer then states what the data means for the specification rather than just listing facts.',
      examples: [
        'Primary: a student films 20 pupils collecting tennis balls and counts how often they bend down, showing a scoop must reach floor level without the user bending.',
        'Secondary: manufacturer data sheets give a 6 V motor stall torque of 0.8 kg cm; this is used with wheel radius to check the robot can climb a 10 degree ramp.'
      ],
      analogy: 'Primary data is tasting a new recipe yourself; secondary data is reading a cookbook review written by someone else.',
      formal: 'Primary data is gathered first-hand for the current brief; secondary data is existing information gathered by others; evaluate each source for relevance, accuracy, currency, bias and sample size before turning findings into criteria.',
      faded: { prompt: 'A designer reads a 2010 report on tennis ball sizes. Is this primary or secondary data, and what should be checked?', steps: ['The data was not collected by the designer for this project.', 'It is therefore secondary data.', 'The data is old, so it should be checked against a current source or measured directly.'], answer: 'secondary data, check it is current', accept: ['secondary data check it is current', 'secondary and check currency', 'secondary data, check it is current', 'secondary'], hint: 'Decide who collected it and when.', why: 'Existing data is secondary and must be checked for currency and accuracy.' },
      misconception: 'dt-design-data',
      teachBack: ['Primary data is first-hand and specific; secondary data already exists.', 'Check source, sample, bias and date before trusting data.', 'Turn findings into numbered design criteria.'],
      keywords: ['primary data', 'secondary data', 'questionnaire', 'observation', 'research'],
      terms: [
        ['primary data', 'information collected first-hand for the current design project'],
        ['secondary data', 'existing information gathered by someone else for another purpose'],
        ['sample size', 'the number of people or items included in a research study'],
        ['bias', 'a distortion in research that makes results unrepresentative or unfair']
      ],
      recap: 'Use primary and secondary research together, judge reliability and convert findings into measurable design criteria.'
    },
    {
      id: 'user-research-methods', sec: 'designing', sp: '3.3.1', diff: 'core',
      title: 'User Research Methods',
      summary: 'Questionnaires, interviews, observation and user testing for gathering design evidence.',
      teach: 'User research finds out what people need, do and prefer. Questionnaires reach many people quickly and give numerical data, but questions must be clear, unbiased and offer sensible options. Interviews give rich reasons and follow-up questions but take time and can be influenced by the interviewer. Observation shows what users actually do rather than what they say, for example filming how pupils collect balls on a court. User testing asks people to try a prototype and complete a task while the designer records time, errors and comments. Each method has strengths and limits, so designers use more than one and record sample size, date and key findings. They also follow consent and safety rules when involving people.',
      examples: [
        'A 12-person questionnaire asks pupils to rank the most annoying part of ball collection; 9 rank bending down first, giving a clear priority for the scoop height.',
        'Observation of a PE lesson shows pupils kick stray balls into a corner, so the robot design adds a corner sweep rather than only a straight scoop.'
      ],
      terms: [
        ['questionnaire', 'a set of written questions used to collect opinions or data from a sample of people'],
        ['interview', 'a structured conversation where a designer asks a person questions to gather detailed feedback'],
        ['observation', 'watching and recording how users behave or carry out a task in real conditions'],
        ['user testing', 'asking representative users to try a product or prototype while recording performance and feedback']
      ],
      recap: 'Questionnaires give breadth, interviews give depth, observation shows real behaviour and user testing checks prototypes; record sample and limits.'
    },
    {
      id: 'anthropometrics-ergonomics', sec: 'designing', sp: '3.3.1', diff: 'core',
      title: 'Anthropometrics and Ergonomics',
      summary: 'Using human body measurements and ergonomics to size products safely and comfortably.',
      teach: 'Anthropometrics is the study of human body measurements such as reach, height, hand size and grip strength. Ergonomics is designing products to fit human bodies and tasks safely and comfortably. Designers use anthropometric data such as percentiles: for a handle used by most people, the grip diameter should suit the 5th to 95th percentile range, and controls should be within comfortable reach. Adjustability extends the range. Ergonomics also covers posture, force needed, repetition, visibility and clear feedback. For the ball-collecting robot, the handle height, bin removal force, switch position and sound level must suit the user. Data must be appropriate for the age group and updated for changes in population size.',
      examples: [
        'A robot bin handle is set at 900 mm height and a 30 mm grip diameter so most Year 11 users can lift it without stooping.',
        'A stop button is placed on the top rear of the robot so the user can reach it easily without putting a hand near the moving scoop.'
      ],
      terms: [
        ['anthropometrics', 'the measurement and study of human body dimensions and ranges'],
        ['ergonomics', 'designing products to fit the human body and tasks safely, comfortably and efficiently'],
        ['percentile', 'a value showing the percentage of a population below a particular measurement in a data set'],
        ['reach', 'the distance a user can comfortably extend an arm or body part to operate a product']
      ],
      recap: 'Anthropometric data gives body dimensions and percentiles; ergonomics applies them to reach, grip, posture, force and clear controls.'
    },
    {
      id: 'market-research', sec: 'designing', sp: '3.3.1', diff: 'foundation',
      title: 'Market Research and Competitor Analysis',
      summary: 'Understanding customers, competing products and price to find a gap in the market.',
      teach: 'Market research investigates who will buy a product, what they want and how much they will pay. It includes size of market, customer needs, competitor products, price points, trends and channels such as shops or online. Competitor analysis compares existing products feature by feature to find strengths to match and weaknesses to improve. A product might stand out through lower cost, better usability, sustainability or a new feature. Research should not copy a competitor blindly: designers check patents, safety standards and customer reviews for common failures. The findings help write a specification that is both desirable and realistic for the target price.',
      examples: [
        'A competitor table compares three ball-collecting robots on price, battery life and scoop capacity, showing a gap for a low-cost school kit with a removable bin.',
        'Reviews of a rival robot repeatedly mention weak wheels slipping on wooden floors, so the new design specifies rubber tyres with a deeper tread.'
      ],
      terms: [
        ['market research', 'collecting information about customers, competitors and the market to guide design decisions'],
        ['competitor analysis', 'comparing rival products feature by feature to identify strengths, weaknesses and opportunities'],
        ['target market', 'the specific group of customers a product is designed for'],
        ['market segment', 'a subgroup of buyers with shared needs or characteristics, such as schools or sports clubs']
      ],
      recap: 'Market research identifies customers and competitors; use feature comparisons and reviews to find a real gap and a realistic price.'
    },
    {
      id: 'design-for-sustainability', sec: 'designing', sp: '3.3.2', diff: 'core',
      title: 'Designing for Environmental Sustainability',
      summary: 'How designers reduce environmental impact through material choice, energy use and product life.',
      teach: 'Environmental sustainability means designing products that meet present needs without damaging the planet for future generations. Designers reduce impact by using less material, choosing renewable or recycled materials, designing for repair and upgrade, making products energy efficient and avoiding harmful substances. They also consider packaging, transport, expected life and end-of-life. Designing for disassembly means fixing parts with screws or clips rather than glue so materials can be separated for recycling. A longer-lasting, repairable product often beats a lightweight disposable one because the emissions from making and replacing it are avoided. Designers should measure and justify environmental choices rather than adding vague green claims.',
      examples: [
        'A robot battery box is fixed with screws and labelled by material so the lithium cell can be removed safely before the plastic frame is recycled.',
        'A school robot kit uses a rechargeable battery pack instead of disposable AA cells, cutting waste over 100 practice sessions.'
      ],
      terms: [
        ['environmental sustainability', 'designing products to minimise harm to the environment throughout their life cycle'],
        ['design for disassembly', 'designing a product so parts and materials can be separated easily for repair or recycling'],
        ['renewable material', 'a material that can be replenished naturally in a short time, such as timber from managed forests or cotton'],
        ['energy efficiency', 'using less energy to provide the same useful output or performance']
      ],
      recap: 'Reduce material and energy, choose renewable or recycled sources, design for repair and disassembly and avoid greenwashing.'
    },
    {
      id: 'circular-economy', sec: 'designing', sp: '3.3.2', diff: 'core',
      title: 'The Circular Economy and Product Life',
      summary: 'Moving from make-use-dispose linear products to circular systems of reuse and recovery.',
      teach: 'A linear economy takes materials, makes a product, uses it and throws it away. A circular economy keeps materials in use for as long as possible through reuse, repair, remanufacture and recycling. Design choices that support circularity include durable materials, modular parts, standard fasteners, clear material labels, take-back schemes and avoiding mixed materials that cannot be separated. Product life can be extended by maintenance, upgrading software or fitting replacement wear parts such as tyres and brushes. Designers also plan what happens to the product after use: can the robot frame be reused as a kit, can the motors be salvaged, and can the battery be recycled safely? Circular design often lowers long-term cost and waste even if the first purchase price is slightly higher.',
      examples: [
        'A robot kit is designed with plug-in motor connectors so a burnt-out motor can be unplugged and replaced without replacing the board.',
        'Worn robot tyres are sold as cheap spares while the rims and chassis continue in use, extending the product life and reducing landfill.'
      ],
      terms: [
        ['circular economy', 'an economic system that designs out waste and keeps materials in use through reuse, repair and recycling'],
        ['linear economy', 'a take-make-use-dispose system where materials are used once and then discarded'],
        ['modular design', 'a design approach using separate standard parts that can be replaced, repaired or upgraded individually'],
        ['take-back scheme', 'a system where a company collects a product back at the end of its life for reuse or recycling']
      ],
      recap: 'Circular design keeps materials in use through durable, modular, repairable products and clear recovery routes; linear design wastes resources.'
    },
    {
      id: 'cost-and-ethical-trade', sec: 'designing', sp: '3.3.2', diff: 'core',
      title: 'Economic, Social and Ethical Trade-offs',
      summary: 'Balancing cost, profit, ethics, safety and environmental impact in design decisions.',
      teach: 'Every design decision has economic, social and ethical consequences. A cheaper material may increase profit or make a product affordable, but it may wear out faster or be made in poor working conditions. A recyclable material may cost more or be harder to work. Sustainable packaging may increase unit cost while reducing waste. Designers consider the whole life cost, including manufacture, use, repair and disposal, not just the purchase price. They also consider who benefits and who is harmed, and whether the product is safe for vulnerable users. Good practice is to document trade-offs transparently, choose the option with the best overall balance for the brief and avoid hiding negative impacts behind a low price.',
      examples: [
        'A robot kit uses recycled acrylic at slightly higher cost because the client values sustainability and the extra cost is only 8 percent per kit.',
        'A designer rejects a very cheap motor that has a short life and unsafe exposed wires, choosing a slightly dearer enclosed motor to protect users.'
      ],
      terms: [
        ['trade-off', 'accepting a disadvantage in one area to gain an advantage in another'],
        ['unit price', 'the amount a customer pays or a maker spends for one item'],
        ['whole life cost', 'the total cost of a product including purchase, use, maintenance, repair and disposal'],
        ['ethical design', 'design that considers fairness, safety, honesty and the wellbeing of people and the environment']
      ],
      recap: 'Weigh economic, social and ethical effects over the whole life, document trade-offs and never trade safety for lower cost.'
    },
    {
      id: 'design-influences', sec: 'designing', sp: '3.3.3', diff: 'foundation',
      title: 'Influence of Designers and Design Movements',
      summary: 'How past and present designers, companies and movements shape design thinking.',
      teach: 'Designers learn from the work of others. Studying designers, companies and movements shows how style, materials, manufacturing and user needs interact. Movements include Arts and Crafts (hand craft and natural forms), Art Deco (bold geometric shapes and luxury), Bauhaus (form follows function and simple geometry), Modernism (minimalism and new materials), Memphis (playful colour and pattern), Postmodernism (irony and decoration) and Contemporary design (sustainability, digital tools and user-centred products). Individual designers and companies have signature approaches: Dieter Rams for functional Braun products, James Dyson for iterative problem solving, Alessi for playful household objects and Apple for integrated user experience. Designers analyse these influences critically, adapting useful principles rather than copying appearance.',
      examples: [
        'A robot scoop uses Bauhaus principle of form follows function: its curve is shaped by how balls roll, with no decorative parts added.',
        'A student studies Dieter Rams ten principles and removes unnecessary LEDs from the robot control panel to make it simpler and clearer.'
      ],
      terms: [
        ['design movement', 'a group of designers sharing a style, philosophy or set of principles in a period'],
        ['Bauhaus', 'a design school and movement known for simple functional forms, geometry and combining craft with industry'],
        ['form follows function', 'the principle that a product shape should be decided by what it does rather than decoration'],
        ['designer influence', 'the effect a designer or company has on the style, methods and values of other designers']
      ],
      recap: 'Design movements and designers show different approaches to form and function; analyse principles and adapt them critically.'
    },
    {
      id: 'dieter-rams', sec: 'designing', sp: '3.3.3', diff: 'core',
      title: 'Dieter Rams and Good Design Principles',
      summary: 'Rams ten principles of good design and how they apply to product design.',
      teach: 'Dieter Rams is a German designer known for his work at Braun and his ten principles of good design. He argued good design is innovative, useful, aesthetic, understandable, unobtrusive, honest, long-lasting, thorough down to the last detail, environmentally friendly and as little design as possible. His products use simple geometry, clear controls, restrained colour and honest materials. These principles remain highly relevant to modern products and the NEA: a robot should be understandable without a manual, honest about its function, durable, detailed and not covered in needless decoration. Designers also critique the principles as a useful guide rather than a rigid rule: playful colour or a visible brand may be valid for some users, but clarity and function remain core.',
      examples: [
        'A robot control panel follows Rams principles with labelled switches, clear battery indicator and no decorative stickers that confuse the controls.',
        'A ball bin uses an honest transparent side so pupils can see how many balls are collected without opening the lid.'
      ],
      terms: [
        ['good design principles', 'Dieter Rams ten criteria including useful, understandable, honest, long-lasting and environmentally friendly design'],
        ['unobtrusive design', 'design that supports the product function without distracting decoration or unnecessary features'],
        ['honest design', 'design that does not make a product appear more powerful, innovative or valuable than it really is'],
        ['less but better', 'Rams principle of reducing a product to the essential elements that serve its function']
      ],
      recap: 'Rams ten principles favour useful, understandable, honest, long-lasting and minimal design; apply them to clarity, detail and sustainability.'
    },
    {
      id: 'james-dyson', sec: 'designing', sp: '3.3.3', diff: 'core',
      title: 'James Dyson and Iterative Problem Solving',
      summary: 'How Dyson built prototypes, tested failures and improved products step by step.',
      teach: 'James Dyson is a British designer and engineer known for the cyclone vacuum cleaner and other products developed through many prototypes. His approach starts with a clear performance problem, builds simple test rigs, measures results and repeats: each failure gives information for the next version. The first bagless vacuum went through thousands of prototypes before it worked reliably. Dyson products often combine a distinctive visible mechanism, functional styling and a strong brand story. For students, the lesson is that design is iterative: make a quick model of the robot scoop, test it with real balls, record what fails and change one variable at a time. Keeping a test log of failures and changes is valuable NEA evidence and leads to a stronger final design than trying to get it right first time.',
      examples: [
        'A student builds five cardboard scoop shapes and tests each with 20 tennis balls, logging how many spill before choosing the final curve.',
        'A Dyson-style test rig runs a robot intake motor at different voltages and records balls collected per minute to choose the best roller speed.'
      ],
      terms: [
        ['iterative design', 'improving a design through repeated cycles of prototype, test, evaluate and modify'],
        ['prototype', 'an early working or scale model used to test a design idea'],
        ['test rig', 'a simple controlled setup used to measure how a part or prototype performs'],
        ['variable', 'a factor in an experiment that can be changed, measured or kept the same to make a fair test']
      ],
      recap: 'Iterative design prototypes, tests and improves repeatedly; change one variable at a time and record failures as evidence.'
    },
    {
      id: 'alessi-apple-and-movements', sec: 'designing', sp: '3.3.3', diff: 'core',
      title: 'Alessi, Apple and Emotional Design',
      summary: 'How brands use emotional appeal, story and integrated user experience in design.',
      teach: 'Alessi is an Italian design company known for playful, characterful household products that combine art with function; designers such as Philippe Starck created memorable forms that make everyday objects desirable. Apple is known for integrated hardware and software, simple interfaces, careful materials and packaging that create a premium user experience. Both show that products are bought for emotional as well as practical reasons: aesthetics, identity, surprise and ease of use. Designers use emotional design to build a positive first impression, clear interaction and a sense of ownership. However, styling must not harm function, safety or sustainability. For a school robot, a friendly form and satisfying ball-drop sound can make the product more engaging for younger pupils while keeping the mechanism clear and safe.',
      examples: [
        'A library robot uses a rounded shell and a soft chime when the bin is full so children see it as friendly rather than intimidating.',
        'A phone dock uses a single magnetic connector and no visible buttons, showing Apple-style simplification that reduces user errors.'
      ],
      terms: [
        ['emotional design', 'designing products to create positive feelings and a strong user connection through form, colour and interaction'],
        ['user experience', 'the overall impression and ease of using a product across every interaction, from unboxing to disposal'],
        ['brand identity', 'the recognisable values and visual style a company uses to distinguish its products'],
        ['form', 'the three-dimensional shape and appearance of a product, including its silhouette and proportions']
      ],
      recap: 'Alessi and Apple show the power of emotional design and integrated experience; use styling to support function, safety and sustainability.'
    },
    {
      id: 'design-strategies', sec: 'designing', sp: '3.3.4', diff: 'core', rich: true,
      title: 'Design Strategies',
      summary: 'Structured approaches designers use to generate and develop ideas, such as iteration and user-centred design.',
      teach: 'A design strategy is an organised approach to solving a design problem. Common strategies include iterative design (prototype, test, improve repeatedly), user-centred design (base decisions on evidence from users), collaborative design (work with clients, users and specialists), systems thinking (consider how parts interact and affect the wider system), biomimicry (take inspiration from nature) and design fixation avoidance (deliberately break a first idea to explore alternatives). Designers choose a strategy that fits the problem and the time available. For the autonomous ball-collecting robot, a strong strategy combines user-centred research, quick low-cost prototypes, controlled tests with real balls and a systems diagram of the control chain. Each cycle should record what was learned and what changed, so the NEA shows a clear, rational design journey rather than random changes. A strategy should also include how ideas will be evaluated against the specification.',
      examples: [
        'User-centred robot design: two users test the scoop height, feedback says the handle is too low, so the next version raises the bin release to 900 mm.',
        'Iterative robot build: version 1 uses a fixed scoop and spills balls on turns; version 2 adds side walls and raises collection from 60 to 96 percent.'
      ],
      analogy: 'A design strategy is like a football formation: it does not make the players better, but it organises their effort towards a clear goal.',
      formal: 'Choose and justify a design strategy such as iterative, user-centred, collaborative, systems thinking or biomimicry; record each cycle as test, evidence, decision and next change.',
      faded: { prompt: 'A designer makes 4 cardboard scoop prototypes and tests each with 20 balls, changing the curve each time. Name this strategy.', steps: ['The designer builds a model.', 'The model is tested and measured.', 'The result is used to change the design and repeat.'], answer: 'iterative design', accept: ['iterative design', 'iteration', 'iterative', 'iterative prototyping'], hint: 'The key idea is repeating prototype-test-improve cycles.', why: 'Repeated prototype, test and improvement cycles are iterative design.' },
      misconception: 'dt-nea',
      teachBack: ['Pick a strategy that fits the problem and time available.', 'Record test, evidence, decision and change for each cycle.', 'Avoid fixation by generating several distinct ideas before developing one.'],
      keywords: ['iterative design', 'user-centred design', 'collaborative design', 'systems thinking', 'biomimicry', 'design fixation'],
      terms: [
        ['design strategy', 'an organised approach to generating, testing and improving a design'],
        ['iterative design', 'developing a product through repeated cycles of prototype, test and improve'],
        ['user-centred design', 'basing design decisions on the needs, abilities and feedback of the intended user'],
        ['biomimicry', 'taking design inspiration from structures and strategies found in nature']
      ],
      recap: 'Use a structured strategy - iterative, user-centred, collaborative, systems thinking or biomimicry - and record evidence for each design decision.'
    },
    {
      id: 'iterative-user-centred', sec: 'designing', sp: '3.3.4', diff: 'core',
      title: 'Iterative and User-Centred Design',
      summary: 'How repeated testing with real users leads to better product decisions.',
      teach: 'Iterative design is a cycle: understand, ideate, prototype, test, evaluate and improve. Each cycle should be quick and cheap enough to learn something useful, then the next version fixes the most important weakness. User-centred design puts the target user at the centre: their needs, abilities, tasks and environment drive every decision. Designers use personas, user journeys, task analysis and user testing to check assumptions. For example, a robot that works for an adult may be too heavy or difficult for a Year 7 pupil to lift, so the user group must be defined early. Iteration should be evidence-based: test results or user feedback justify each change. A common weakness in school projects is changing ideas without recording why; a clear log of version, test data, feedback and change makes the process visible and evaluative.',
      examples: [
        'Version 1 of a robot ball bin is too small for 20 balls; user feedback sets a requirement of 20 balls minimum and version 2 enlarges the bin.',
        'A user journey for emptying the robot shows three awkward steps; the designer adds a quick-release clip and reduces emptying to one step.'
      ],
      terms: [
        ['iteration', 'one cycle of prototyping, testing and improving a design'],
        ['user-centred design', 'an approach that bases design decisions on the needs, abilities and feedback of the intended users'],
        ['user journey', 'a step-by-step map of what a user does when using a product, used to find problems'],
        ['persona', 'a fictional profile of a typical user created from research to guide design decisions']
      ],
      recap: 'Iterative design repeats prototype-test-improve; user-centred design checks needs, tasks and environments with real evidence.'
    },
    {
      id: 'biomimicry-systems-thinking', sec: 'designing', sp: '3.3.4', diff: 'core',
      title: 'Biomimicry and Systems Thinking',
      summary: 'Drawing design ideas from nature and considering products as part of wider systems.',
      teach: 'Biomimicry takes design inspiration from how living things solve problems. Examples include velcro inspired by burrs, fasteners like gecko feet, wind turbine blades shaped like whale fins and robot grippers based on bird beaks or insect legs. The designer identifies the function needed, looks for organisms that achieve it and abstracts the principle rather than copying appearance. Systems thinking looks at how a product interacts with its environment and other systems. A robot ball collector is part of a system including balls, court floor, charging point, user, storage bin and disposal routes. Changing one part can affect others: a faster scoop may need a stronger motor, more battery and better cooling. Systems thinking helps designers see feedback loops, unintended effects and life-cycle consequences.',
      examples: [
        'A robot scoop is shaped from a bird beak principle: a wide curved leading edge funnels balls inward without needing extra moving parts.',
        'Systems thinking shows that adding a larger battery increases mass, which needs more motor torque and may reduce runtime, so the team tests the whole robot.'
      ],
      terms: [
        ['biomimicry', 'taking design inspiration from structures, functions and strategies found in nature'],
        ['systems thinking', 'considering a product as a set of interacting parts within a wider system and examining the effects of changes'],
        ['feedback loop', 'a cycle where the output of a system affects its future input or behaviour'],
        ['unintended consequence', 'an unexpected negative or positive effect of a design change elsewhere in the system']
      ],
      recap: 'Biomimicry abstracts natural principles for design; systems thinking checks interactions, feedback and unintended effects across the whole system.'
    },
    {
      id: 'design-fixation', sec: 'designing', sp: '3.3.4', diff: 'foundation',
      title: 'Avoiding Design Fixation',
      summary: 'Why first ideas block creativity and how to generate genuinely different concepts.',
      teach: 'Design fixation is becoming stuck on one early idea or existing product and failing to explore alternatives. It leads to narrow solutions that may miss a much better approach. Designers avoid fixation by researching competitors critically, generating a wide range of ideas before judging, using techniques such as SCAMPER (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse), sketching many concepts quickly, working in a team and deliberately changing constraints. For example, the first robot idea may be a scoop pushed along the floor; alternative concepts include a rotating brush, a vacuum intake, a conveyor belt or a gripper arm. Each idea should be sketched and briefly evaluated against the specification before selecting one to develop. Later testing may reveal a new problem and require another divergent phase rather than forcing the original idea.',
      examples: [
        'Using SCAMPER, a designer reverses the idea of pushing balls into a bin and designs a robot that drives over balls so they roll into a low ramp.',
        'A team sketches six collection concepts before choosing; the rotating brush design is selected because it handles uneven courts better than a fixed scoop.'
      ],
      terms: [
        ['design fixation', 'a mental block where a designer stays stuck on one early idea and ignores better alternatives'],
        ['divergent thinking', 'generating many different possible ideas before evaluating or choosing one'],
        ['SCAMPER', 'an idea-generation checklist: Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse'],
        ['convergent thinking', 'narrowing down many ideas to the best few using criteria and evidence']
      ],
      recap: 'Avoid fixation with broad research, multiple sketches, SCAMPER and teamwork; diverge widely, then converge using criteria.'
    },
    {
      id: 'sketching-and-annotation', sec: 'designing', sp: '3.3.5', diff: 'foundation', rich: true,
      title: 'Sketching and Annotating Design Ideas',
      summary: 'How freehand sketching and clear annotation communicate ideas and design thinking.',
      teach: 'Sketching is a fast way to explore and share design ideas, even for non-specialists. Designers use simple construction lines, perspective or isometric views, exploded views, arrows and labels to explain how a product works. Annotation adds meaning: it names materials, dimensions, mechanisms, user features and design decisions, or notes what is being tested. Good sketches use line weight to separate outlines from construction and annotation, shading to show form and scale figures or dimensions to show size. They do not need to be perfect drawings, but they must communicate clearly. In the NEA, a page of annotated ideas shows design thinking far better than one pretty rendering: reviewers look for a range of concepts, evidence of iteration, and notes linking choices to the brief and specification. Photographs of models can also be annotated and compared.',
      examples: [
        'A robot scoop sketch uses arrows to show ball flow, labels to name plywood and rubber lip and a note saying the curve was tested against 20 balls.',
        'Three bin-access ideas are sketched side by side: a hinged lid, a sliding tray and a removable bin, each annotated with pros, cons and expected cost.'
      ],
      analogy: 'Annotated sketching is like a recipe card: the picture shows the result, while the notes explain ingredients, method and why it works.',
      formal: 'Use clear outlines, construction lines and shading to show form, then annotate each sketch with materials, dimensions, function and evaluation so the idea can be understood without explanation.',
      faded: { prompt: 'Complete the annotation for a sketch of a robot ball scoop: the arrow shows ball direction, the label says plywood, and the note should state what the curved lip does.', steps: ['The scoop pushes along the floor.', 'The curved lip meets the floor to guide balls upward.', 'The annotation should explain this function in a short phrase.'], answer: 'curved lip guides balls into the scoop', accept: ['curved lip guides balls into the scoop', 'guides balls into scoop', 'collects balls', 'guides balls'], hint: 'Say what the lip does for the balls.', why: 'Annotations should explain the function of key features, not just name them.' },
      misconception: 'dt-nea',
      teachBack: ['Sketch several distinct ideas and keep construction lines light.', 'Annotate with material, function, dimensions and evaluation notes.', 'Use arrows and line weight to make the sketch easy to read.'],
      keywords: ['sketching', 'annotation', 'design ideas', 'presentation', 'line weight'],
      terms: [
        ['sketching', 'drawing ideas quickly by hand to explore and communicate form and function'],
        ['annotation', 'notes and labels added to a drawing to explain materials, dimensions and decisions'],
        ['isometric view', 'a three-dimensional drawing using 30 degree axes and vertical lines'],
        ['line weight', 'the thickness of lines used to separate outlines, construction lines and notes in a drawing']
      ],
      recap: 'Sketching communicates ideas quickly; annotate materials, dimensions, function and evaluation so every idea explains itself.'
    },
    {
      id: 'isometric-orthographic', sec: 'designing', sp: '3.3.5', diff: 'core',
      title: 'Isometric and Orthographic Drawing',
      summary: 'Two standard drawing systems for showing three-dimensional products accurately.',
      teach: 'Isometric drawing shows a 3D object with three axes at 30 degrees to the horizontal and vertical lines staying vertical. It gives a clear pictorial view but distances along the angled axes are drawn at true scale. Orthographic projection shows a 3D object as separate flat views: usually front, side and plan (top) elevation. In third-angle projection, the plan sits above the front view and the side view sits to the right. Orthographic drawings are accurate, dimensioned and used for manufacture; hidden edges are shown with dashed lines, centre lines with chain lines and dimensions with arrowed lines. Designers choose isometric for explaining form and orthographic for precise making. Both require a sharp pencil, ruler and consistent scale so another person can read or make the part.',
      examples: [
        'An isometric sketch of the robot frame shows how the chassis, wheels and bin fit together for a presentation board.',
        'A third-angle orthographic drawing gives front, plan and side views of the scoop bracket with 4 mm holes and 60 mm width for laser cutting.'
      ],
      terms: [
        ['isometric drawing', 'a 3D drawing using 30 degree axes with vertical lines to show three faces of an object at true scale along the axes'],
        ['orthographic projection', 'a drawing method showing separate front, side and plan views of an object at true shape and scale'],
        ['third-angle projection', 'a standard layout with the plan above the front view and the side view to the right'],
        ['hidden detail', 'an edge that is behind a surface, shown on an orthographic drawing with dashed lines']
      ],
      recap: 'Isometric shows 3D form with 30 degree axes; third-angle orthographic uses front, plan above and side right with hidden detail dashed.'
    },
    {
      id: 'working-drawings-dimensions', sec: 'designing', sp: '3.3.5', diff: 'core',
      title: 'Working Drawings, Dimensions and Scales',
      summary: 'How to read and produce dimensioned drawings that can be manufactured accurately.',
      teach: 'A working drawing gives a maker all the information needed to produce a part: shape, dimensions, tolerances, material, scale, projection symbol and any surface finish. Dimensions should be placed outside the outline, with extension lines and arrowheads touching the features being measured, and not repeated unnecessarily. State units once and avoid dimension lines crossing. A scale shows the ratio of drawing size to real size: 1:1 is full size, 1:2 is half size and 2:1 is twice full size. Drawings for laser cutting or CNC are often 1:1 vector files with dimensions checked. Designers also include titles, drawing numbers, dates and material notes. Clear working drawings reduce costly mistakes because the maker does not have to guess sizes or intentions.',
      examples: [
        'A robot side panel working drawing states 120 x 80 mm, 6 mm plywood, four 4 mm holes at 10 mm from the edge, scale 1:1 and the projection symbol.',
        'A detailed sketch is drawn at 2:1 so the 3 mm gear tooth profile is large enough to read and check before CAD modelling.'
      ],
      terms: [
        ['working drawing', 'a dimensioned drawing giving enough information for a part to be manufactured'],
        ['scale', 'the ratio between a drawing size and the real object size, such as 1:1, 1:2 or 2:1'],
        ['dimension line', 'a thin line with arrowheads showing the measured distance between extension lines'],
        ['tolerance', 'the acceptable amount by which a dimension may vary from the stated size']
      ],
      recap: 'Working drawings need complete dimensions, units, material, scale, tolerances and title information so a maker can work without guessing.'
    }
  ];
});
