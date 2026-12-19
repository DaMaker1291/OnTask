/* AQA GCSE Design and Technology 8552/8555 - Section 3.2 Specialist technical principles, part B (20 lessons). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552SpecB = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'timber-sources', sec: 'specialist', sp: '3.2.5', diff: 'foundation',
      title: 'Sources and Origins of Timber',
      summary: 'Where timber comes from, how it is converted and why forest management matters.',
      teach: 'Timber comes from trees. Hardwoods come from slow-growing broad-leaved deciduous trees such as oak, beech and ash, and softwoods come from faster-growing conifers such as pine, spruce and larch. Trees are felled, transported to a sawmill, cut into planks and seasoned by drying to reduce moisture and prevent warping. Manufactured boards use smaller pieces, veneers or fibres bonded with adhesive, making use of more of the log. Forests should be managed sustainably so more trees are planted than removed, and FSC or PEFC certification helps buyers check this. Designers consider the species, its grain, cost, workability and the energy used in conversion and transport.',
      examples: [
        'A school robot chassis uses 6 mm birch plywood because it is stable and easy to laser cut, even though softwood is cheaper for rough frames.',
        'Oak is chosen for a display plinth because its attractive grain and hardness suit visible furniture, while pine is used for a hidden jig.'
      ],
      terms: [
        ['hardwood', 'timber from slow-growing broad-leaved trees such as oak, beech and ash'],
        ['softwood', 'timber from coniferous trees such as pine, spruce and larch, usually faster growing'],
        ['seasoning', 'controlled drying of timber to remove moisture and reduce warping or splitting'],
        ['manufactured board', 'a sheet material made by bonding timber pieces, veneers or fibres together, such as plywood or MDF']
      ],
      recap: 'Hardwoods come from deciduous trees, softwoods from conifers; timber is seasoned and forests should be sustainably certified.'
    },
    {
      id: 'metal-sources', sec: 'specialist', sp: '3.2.5', diff: 'core',
      title: 'Sources and Origins of Metals',
      summary: 'How ores are mined and processed into pure metals and alloys.',
      teach: 'Metals are extracted from ores in the Earth crust. Iron ore, bauxite for aluminium and copper ores are mined, then processed by crushing, smelting or electrolysis to release the metal. This uses large amounts of energy and can damage landscapes, so recycling scrap metal saves significant energy, especially for aluminium. Pure metals are often too soft, so they are alloyed with other elements: mild steel is iron with a small amount of carbon, brass is copper and zinc, and solder is tin and lead or tin and copper. Ferrous metals contain iron and are magnetic and can rust; non-ferrous metals do not contain iron and resist rust better. Designers choose metals by strength, weight, conductivity, corrosion resistance and cost.',
      examples: [
        'A robot frame uses aluminium tube because it is light and resists rust, despite needing more energy to extract than steel from ore.',
        'Recycled brass screws are used in the robot scoop hinge because brass is corrosion resistant and easy to machine.'
      ],
      terms: [
        ['ore', 'a naturally occurring rock or mineral from which a metal can be extracted economically'],
        ['ferrous metal', 'a metal containing iron, usually magnetic and able to rust'],
        ['non-ferrous metal', 'a metal that does not contain iron, such as aluminium, copper or brass'],
        ['alloy', 'a mixture of a metal with one or more other elements to improve its properties']
      ],
      recap: 'Metals are extracted from ores using heat or electrolysis; alloys improve properties and recycling saves large amounts of energy.'
    },
    {
      id: 'polymer-sources', sec: 'specialist', sp: '3.2.5', diff: 'core',
      title: 'Sources and Origins of Polymers',
      summary: 'How synthetic polymers are made from crude oil and how biopolymers differ.',
      teach: 'Most synthetic polymers are made from crude oil. Crude oil is separated by fractional distillation into fractions, and some fractions such as naphtha are cracked into monomers. These monomers are joined by polymerisation into long chains, giving thermoplastics such as polythene, polypropylene, polystyrene and acrylic, or thermosetting plastics such as epoxy resin and melamine. Polymers can be oil-based and non-biodegradable, which creates litter and microplastic problems, so recycling and reducing single-use plastic matter. Biopolymers such as PLA are made from plant starch and can be composted under industrial conditions, but they may compete with food crops and still need the right waste stream. Designers compare properties, recyclability, food crop impact and end-of-life options.',
      examples: [
        'A 3D-printed prototype uses PLA filament made from corn starch, but the designer notes it softens in a hot car and needs careful disposal.',
        'A robot battery cover uses recycled polypropylene because it is tough, food-crop free and can be recycled through kerbside collection.'
      ],
      terms: [
        ['monomer', 'a small molecule that joins with others to form a polymer chain'],
        ['polymerisation', 'the chemical joining of monomers into long polymer chains'],
        ['biopolymer', 'a polymer made from renewable biological sources such as plant starch'],
        ['crude oil', 'a finite fossil fuel mixture separated into fractions and used as the raw material for most synthetic polymers']
      ],
      recap: 'Synthetic polymers come from crude oil fractions; biopolymers come from plants; check recyclability, compostability and end of life.'
    },
    {
      id: 'textile-paper-sources', sec: 'specialist', sp: '3.2.5', diff: 'foundation',
      title: 'Sources and Origins of Textiles, Paper and Board',
      summary: 'Natural and synthetic fibres, wood pulp and recycled sources for paper and board.',
      teach: 'Textile fibres come from natural sources or are manufactured. Natural fibres include cotton from plants, wool from sheep, silk from silkworms and linen from flax; regenerated fibres such as viscose come from wood pulp, and synthetic fibres such as polyester and nylon are made from petrochemicals. Paper and board are made from wood pulp or recycled paper fibres pressed and dried into sheets. Corrugated board has a fluted middle layer that gives stiffness and cushioning with low mass. Designers consider fibre source, water and energy use, durability, recyclability and whether the material can be recycled in the local waste system.',
      examples: [
        'A robot protective cover is made from cotton canvas because it is strong, breathable and made from a renewable plant fibre.',
        'A prototype chassis is cut from corrugated cardboard offcuts to test wheel positions quickly before using plywood.'
      ],
      terms: [
        ['natural fibre', 'a textile fibre from plants or animals, such as cotton, linen, wool or silk'],
        ['synthetic fibre', 'a textile fibre made chemically, usually from petrochemicals, such as polyester or nylon'],
        ['wood pulp', 'processed wood fibres used as the raw material for paper and board'],
        ['corrugated board', 'a stiff board with a fluted middle layer sandwiched between flat liners']
      ],
      recap: 'Textiles come from natural, regenerated or synthetic fibres; paper and board come from wood pulp or recycled fibre.'
    },
    {
      id: 'cutting-and-shaping', sec: 'specialist', sp: '3.2.6', diff: 'core',
      title: 'Using and Working with Materials: Cutting and Shaping',
      summary: 'Common hand and machine processes for cutting and shaping timber, metal and polymer.',
      teach: 'Cutting and shaping depend on the material and the required accuracy. Timber is cut with a tenon saw or coping saw and shaped with a plane, file, rasp or abrasive paper. Metals are cut with a hacksaw or guillotine, drilled with high-speed steel drill bits, and shaped with files and abrasive cloth; thin sheet can be folded in a press brake. Polymers are cut with a fretsaw, junior hacksaw or laser cutter, and edges can be smoothed with a file or abrasive paper. Safety matters: clamp work, keep fingers clear, use the right blade and wear eye protection. Designers choose processes that suit the stock form and quantity, remembering that laser cutting gives accurate repeat parts while hand cutting suits one-off work.',
      examples: [
        'A 6 mm plywood robot side panel is laser cut from a CAD file, giving accurate bearing holes and clean edges without hand finishing.',
        'A 20 mm aluminium tube is cut to length with a hacksaw held in a vice, then the burred edge is filed and wrapped with tape for safety.'
      ],
      terms: [
        ['tenon saw', 'a hand saw with a stiff back used for accurate straight cuts in timber and plastic'],
        ['hacksaw', 'a fine-toothed saw used for cutting metal and plastic'],
        ['guillotine', 'a machine that shears sheet metal along a straight line using a lever blade'],
        ['burr', 'a rough raised edge left on metal after cutting or drilling that should be removed with a file']
      ],
      recap: 'Match the cutting and shaping tool to the material, clamp the work, wear eye protection and finish edges safely.'
    },
    {
      id: 'drilling-and-joining', sec: 'specialist', sp: '3.2.6', diff: 'core',
      title: 'Drilling, Fixing and Joining Materials',
      summary: 'Methods for making holes and joining parts permanently or detachably.',
      teach: 'Drilling makes accurate round holes for axles, bolts and wiring. Use a centre punch and pilot hole for metal, and a backing board for plywood to stop tear-out. Joining methods are temporary or permanent. Temporary joints such as screws, nuts and bolts, machine screws and clips let parts be removed or adjusted. Permanent joints include wood joints (dowel, mortise and tenon, finger), adhesives such as PVA for wood, epoxy for mixed materials, and solvent cement for some plastics, plus rivets, soldering and welding. Designers pick the joint by load, material, appearance, whether it must come apart for repair and the tools available. For a robot, bolted brackets allow access to motors while glued or riveted panels save weight.',
      examples: [
        'Robot motor brackets are fixed with M3 machine screws and nyloc nuts so motors can be removed for cleaning or replacement.',
        'A plywood chassis corner uses dowel joints glued with PVA because the joint is strong, light and needs no metal fasteners.'
      ],
      terms: [
        ['pilot hole', 'a small guide hole drilled before a larger drill bit to improve accuracy and prevent wandering'],
        ['temporary joint', 'a joint that can be taken apart without damaging the parts, such as a screw or bolt'],
        ['permanent joint', 'a joint that cannot easily be separated without damage, such as welding or many glued joints'],
        ['rivet', 'a permanent fastener deformed to clamp two or more sheets together']
      ],
      recap: 'Drill accurately with pilot holes; choose temporary joints for repair access and permanent joints for light, strong fixed connections.'
    },
    {
      id: 'heat-treatment', sec: 'specialist', sp: '3.2.6', diff: 'stretch',
      title: 'Heat Treatment and Thermal Forming',
      summary: 'How controlled heating changes metal properties and allows polymer forming.',
      teach: 'Heat treatment changes the structure and properties of a metal. Annealing softens work-hardened metal so it can be bent or shaped; it is done by heating and cooling slowly. Hardening heats steel to red heat and quenches it quickly in oil or water to make it hard and brittle, and tempering reheats it to reduce brittleness. Case hardening hardens only the surface. Thermoplastics can be softened by heat and formed by line bending, vacuum forming, press moulding or drape forming, then cooled to keep the shape; they can be reheated and reshaped, which also helps recycling. Designers use these processes when a part needs a property change or a curved shape that cannot be cut from flat stock. Careful temperature control and safety are essential.',
      examples: [
        'A robot bumper bracket made from aluminium is annealed before bending so it does not crack at the bend, then left to cool slowly.',
        'A 3 mm acrylic guard is line bent over a hot nichrome wire to make a curved shield around the robot battery pack.'
      ],
      terms: [
        ['annealing', 'heating a metal and cooling it slowly to soften it and relieve internal stress'],
        ['quenching', 'cooling heated metal rapidly in oil or water to harden it'],
        ['tempering', 'reheating hardened metal to a lower temperature to reduce brittleness while keeping strength'],
        ['line bending', 'heating a narrow strip of thermoplastic along a line so it can be folded to a set angle']
      ],
      recap: 'Annealing softens, quenching hardens and tempering toughens steel; thermoplastics can be reheated and formed by line bending, vacuum forming or press moulding.'
    },
    {
      id: 'moulding-and-forming', sec: 'specialist', sp: '3.2.6', diff: 'core',
      title: 'Moulding and Forming Materials',
      summary: 'Shaping materials with moulds, presses and hand forming methods.',
      teach: 'Moulding and forming shape material using pressure, heat or a former. Thermoplastics can be vacuum formed over a former, press moulded between heated tools, or drape formed over a shape. Injection moulding forces melted polymer into a closed tool at high volume; blow moulding makes hollow bottles; extrusion pushes molten polymer through a die to make continuous tube, sheet or rod profiles. Metals can be die cut and folded, pressed or spun; composites can be laid up over a mould or vacuum bagged. Timber can be laminated by bending thin strips around a former and gluing them. Moulds and formers cost money to make, so they suit batch or mass production, while simple formers and hand methods suit prototypes.',
      examples: [
        'A robot chassis tray is vacuum formed from 2 mm high-impact polystyrene over a wooden former, making a light curved shell in minutes.',
        'A curved robot bumper is made by laminating three thin plywood strips around a curved former with PVA glue.'
      ],
      terms: [
        ['vacuum forming', 'a process where heated thermoplastic sheet is sucked over a former by vacuum pressure'],
        ['injection moulding', 'forcing melted polymer into a closed mould cavity to make identical parts at high volume'],
        ['extrusion', 'pushing material through a shaped die to produce a continuous profile such as rod, tube or sheet'],
        ['lamination', 'bonding thin layers of material together, often around a former, to make a strong curved part']
      ],
      recap: 'Vacuum forming, injection moulding, extrusion and lamination shape materials with formers or moulds; tooling cost suits batch or mass volume.'
    },
    {
      id: 'timber-stock-forms', sec: 'specialist', sp: '3.2.7', diff: 'foundation',
      title: 'Timber Stock Forms, Types and Sizes',
      summary: 'Standard timber and manufactured board sizes and how to choose them.',
      teach: 'Timber is supplied in standard stock forms so it can be bought and used efficiently. Natural timber comes as rough-sawn or planed square-edge planks, prepared boards in standard lengths and widths, and mouldings such as dowel, beading and skirting. Manufactured boards come in large sheets, commonly 2440 x 1220 mm and 1220 x 610 mm, in thicknesses such as 3, 6, 9, 12 and 18 mm. Common boards include plywood (layers with alternating grain, strong and stable), MDF (fine fibres, smooth but dusty and weak in damp conditions), chipboard (cheap but coarse) and hardboard. Designers choose the stock form nearest the finished size and thickness to reduce cutting, waste and cost.',
      examples: [
        'A robot base plate is cut from a 600 x 400 mm sheet of 6 mm birch plywood because it is stiff, stable and smooth enough to paint.',
        'A test jig uses offcut 18 mm chipboard because it is cheap and stiff for workshop use, even though its edges are rough.'
      ],
      terms: [
        ['plank', 'a piece of timber supplied in a standard length, width and thickness'],
        ['plywood', 'a manufactured board made from thin layers of wood veneer glued with alternating grain direction'],
        ['MDF', 'medium-density fibreboard: a smooth manufactured board made from fine wood fibres and resin'],
        ['dowel', 'a cylindrical wooden rod supplied in standard diameters and used for joints, axles or handles']
      ],
      recap: 'Timber comes as planks, mouldings and sheet boards in standard sizes; plywood is strong and stable, MDF smooth but not damp-proof, chipboard cheap.'
    },
    {
      id: 'metal-polymer-stock', sec: 'specialist', sp: '3.2.7', diff: 'foundation',
      title: 'Metal and Polymer Stock Forms',
      summary: 'Standard forms of metal and polymer and their typical uses.',
      teach: 'Metals are supplied as sheet (thin, under about 3 mm), plate (thicker), bar (square or rectangular), rod (round solid), tube (hollow round or square) and wire. Each form suits different products: sheet for folded brackets, tube for light frames, rod for axles and bar for machined parts. Polymers come as sheet, rod, tube, film, filament for 3D printing and granules for moulding. Standard sheet sizes and thicknesses let designers nest parts and plan cuts. Choosing a hollow tube instead of solid rod saves weight and material where bending stiffness matters, while a solid rod may be better where threads or bearings must be fitted.',
      examples: [
        'The robot axle is made from 4 mm silver steel rod because it is straight, hard and available in a standard diameter to fit standard gears.',
        'The robot arm uses 10 mm square aluminium tube because it is light and stiff, while the wheel hubs use 3D-printed filament parts.'
      ],
      terms: [
        ['metal sheet', 'thin flat metal supplied in standard thicknesses and used for folded or cut parts'],
        ['metal tube', 'a hollow metal section supplied round, square or rectangular for light stiff frames'],
        ['polymer rod', 'a solid cylindrical polymer stock used for turned or machined parts such as spacers and rollers'],
        ['filament', 'a thin polymer strand wound on a spool and melted layer by layer in a 3D printer']
      ],
      recap: 'Metals come as sheet, plate, bar, rod, tube and wire; polymers as sheet, rod, tube, film, filament and granules; choose the form nearest the final shape.'
    },
    {
      id: 'textile-board-stock', sec: 'specialist', sp: '3.2.7', diff: 'foundation',
      title: 'Textile and Board Stock Forms',
      summary: 'Standard fabric widths, cardboard forms and how stock size affects cutting plans.',
      teach: 'Textiles are supplied on rolls in standard widths such as 112 cm, 150 cm or wider, and sold by the metre. Read the fabric width before planning pattern pieces: wider rolls allow more pieces side by side and less waste. Card and board are supplied in standard sheets, commonly A3, A2 and A1 sizes, in thicknesses from thin card to corrugated board. Solid white board is used for packaging and presentation models, while corrugated board gives stiffness and cushioning. Designers plan a cutting list and nesting layout so pattern pieces or panels fit the stock width with minimal waste, and they pick a stock thickness that gives enough strength without excess mass.',
      examples: [
        'A robot cover is cut from a 150 cm wide cotton roll so both side panels fit side by side with only a narrow strip of waste.',
        'A presentation model base is cut from A2 foam board because it is flat, stiff and easy to cut with a scalpel and steel rule.'
      ],
      terms: [
        ['stock width', 'the standard width of a fabric roll, measured across the roll from selvedge to selvedge'],
        ['cutting list', 'a table listing every part, its material, quantity and finished dimensions before making'],
        ['foam board', 'a stiff lightweight sheet with a foam core between paper or plastic facings'],
        ['selvedge', 'the tightly woven finished edge along the length of a fabric roll that does not fray']
      ],
      recap: 'Textiles come in standard roll widths and board in standard sheet sizes; plan a cutting list and nesting layout to minimise waste.'
    },
    {
      id: 'one-off-batch', sec: 'specialist', sp: '3.2.8', diff: 'core', rich: true,
      title: 'One-Off and Batch Production',
      summary: 'How one-off and batch production differ in cost, tooling, skill and consistency.',
      teach: 'One-off production makes a single unique product, such as a prototype robot or a custom piece of furniture. It relies on skilled workers and general-purpose tools, has high unit cost but no expensive special tooling, and allows changes during making. Batch production makes a set number of identical products, for example a class set of 20 robot kits or a run of 500 chairs. Jigs, templates and computer-controlled machines improve consistency and speed, and the cost of setting up tools is spread across the batch. Batch production can stop and restart for different products, which suits seasonal or varied demand. Designers choose the scale by looking at demand, the cost of tooling, the labour skills available, how often the design changes and the required consistency. Moving from one-off to batch means designing for repeatability: jigs, standard components and tolerances that still assemble reliably.',
      examples: [
        'A student makes one-off robot brackets with a fretsaw and drill, adjusting the design after each test fit',
        'A school orders 30 robot chassis kits as a batch: a laser cutter and drilling jig produce identical parts, reducing fitting time in lessons.'
      ],
      analogy: 'One-off production is cooking a single birthday cake from scratch; batch production is baking 24 identical cupcakes with one tray and one recipe.',
      formal: 'One-off production makes a single item using general tools and skilled labour; batch production makes a set quantity using jigs or programmed machines so set-up cost is shared and parts are consistent.',
      faded: { prompt: 'Complete the comparison: a class set of 24 identical robot bodies is best made by which production method?', steps: ['All 24 bodies must be the same size so parts fit.', 'A laser cutter file and jig can be set up once and reused.', 'The quantity is limited and finite, not continuous.'], answer: 'batch production', accept: ['batch production', 'batch', 'batch making'], hint: 'It is more than one but not a continuous mass run.', why: 'A finite set of identical items made with shared set-up is batch production.' },
      misconception: 'dt-scales',
      teachBack: ['One-off makes one unique item with general tools and high unit cost.', 'Batch makes a finite set with jigs or programmed machines and shared set-up cost.', 'Design for repeatability with jigs, standard components and sensible tolerances.'],
      keywords: ['one-off', 'batch', 'jig', 'tooling', 'prototype'],
      terms: [
        ['one-off production', 'making a single unique product using skilled labour and general tools'],
        ['batch production', 'making a finite set of identical products using shared tools or jigs'],
        ['jig', 'a template or guide that holds work in position for repeatable accurate making'],
        ['tooling cost', 'the cost of making dies, moulds or jigs before production begins']
      ],
      recap: 'One-off suits unique or prototype items; batch suits a finite repeat quantity and needs jigs, templates or CNC set-up to be consistent.'
    },
    {
      id: 'mass-continuous', sec: 'specialist', sp: '3.2.8', diff: 'core',
      title: 'Mass and Continuous Production',
      summary: 'High-volume production methods, automation and their design implications.',
      teach: 'Mass production makes large numbers of identical products, often on an assembly line with specialised machinery, division of labour and automated stations. Unit cost is low because set-up and tooling costs are spread over a very large quantity. Continuous production runs 24 hours a day making a continuous flow of the same product or material, such as paper, plastic film, steel sheet or bottled drinks. Both rely on standardised, tested designs and strict quality control because stopping the line is expensive. Designers must avoid frequent changes, design parts for quick assembly and design for automation, for example adding tapers, chamfers and snap fits that guide parts together. High initial tooling cost means sales volume must be high enough to justify the investment.',
      examples: [
        'A robot toy sold in thousands uses injection-moulded plastic gears and snap-fit covers so assembly on a line takes seconds per unit.',
        'A factory line makes 600 identical motor brackets per hour using a progressive die press, with every bracket checked by a gauge.'
      ],
      terms: [
        ['mass production', 'making large quantities of identical products using specialised machinery and an assembly line'],
        ['continuous production', 'running a production process non-stop to make a continuous stream of the same product or material'],
        ['division of labour', 'splitting production into separate tasks so each worker or machine repeats one stage'],
        ['tooling cost', 'the cost of making dies, moulds, jigs or fixtures needed before production starts']
      ],
      recap: 'Mass production makes many identical items on a line with low unit cost but high tooling cost; continuous production runs non-stop for a constant flow.'
    },
    {
      id: 'just-in-time', sec: 'specialist', sp: '3.2.8', diff: 'core',
      title: 'Just-in-Time and Lean Production',
      summary: 'How lean methods reduce stock and waste while keeping quality high.',
      teach: 'Just-in-time (JIT) production orders materials and components to arrive just as they are needed on the line, rather than storing large stocks. This reduces warehouse space, tied-up money, handling and waste from damaged or outdated stock. Lean production aims to remove waste in all forms, including waiting time, overproduction, unnecessary transport, defects and excess motion. JIT depends on reliable suppliers, accurate forecasts and good communication; a late delivery or transport problem can stop the whole line. Lean also uses continuous improvement (kaizen), standard work and quality checks at each stage so defects are found early rather than at the end.',
      examples: [
        'A robot kit manufacturer receives motors and wheels from a local supplier each morning for that day of assembly, avoiding a large store room of parts.',
        'A production cell reorganises tools into the order they are used so a worker does not walk across the workshop, cutting assembly time and mistakes.'
      ],
      terms: [
        ['just-in-time', 'a production method where materials arrive just as they are needed, minimising stock held'],
        ['lean production', 'an approach that reduces waste and adds value at every production stage'],
        ['kaizen', 'continuous small improvements made by the people doing the work'],
        ['buffer stock', 'a small reserve of parts kept to cover variation in supply or demand']
      ],
      recap: 'JIT cuts stock and tied-up cost but relies on reliable suppliers; lean production removes waste and improves quality continuously.'
    },
    {
      id: 'wastage-and-addition', sec: 'specialist', sp: '3.2.9', diff: 'core',
      title: 'Wastage and Addition Processes',
      summary: 'How subtractive and additive processes shape materials in the workshop and industry.',
      teach: 'Wastage processes remove material to create the final shape. Examples include sawing, drilling, turning on a lathe, milling on a CNC router, routing, die cutting and laser cutting. They can achieve accurate dimensions but often produce chips, dust or offcuts that must be managed. Addition processes build a shape by adding material, such as 3D printing (fused deposition modelling), stereolithography, selective laser sintering and hand lay-up of composites. Addition can make complex internal shapes and reduce wasted material in some designs, but it can be slow for large parts and printed layers may be weaker across layers. Designers choose a process by accuracy, material, shape complexity, surface finish, strength and production volume.',
      examples: [
        'A robot mounting plate is cut on a CNC router from 3 mm aluminium sheet, giving accurate holes and slots but leaving swarf that is collected for recycling.',
        'A custom robot scoop with a curved mesh-like form is 3D printed because no flat sheet could form that shape easily without several glued parts.'
      ],
      terms: [
        ['wastage process', 'a making process that removes material to leave the required shape, such as milling or sawing'],
        ['addition process', 'a making process that builds a shape by adding material, such as 3D printing'],
        ['CNC router', 'a computer-controlled machine that cuts and shapes material with a rotating cutter along programmed paths'],
        ['swarf', 'chips, shavings and dust removed from metal or plastic during cutting or machining']
      ],
      recap: 'Wastage removes material and often makes waste; addition builds material up and suits complex shapes; choose by accuracy, strength, finish and volume.'
    },
    {
      id: 'forming-and-moulding', sec: 'specialist', sp: '3.2.9', diff: 'core',
      title: 'Specialist Forming and Moulding Techniques',
      summary: 'Industrial and workshop forming methods and their tooling requirements.',
      teach: 'Specialist forming changes material into shape using pressure or heat. Die cutting stamps out flat shapes with a shaped blade; press forming bends and draws sheet metal; vacuum forming pulls heated thermoplastic over a former; blow moulding inflates a hot tube inside a mould; injection moulding fills a closed mould with melted polymer; and extrusion creates continuous lengths through a die. In metalwork, forging shapes hot metal with hammer blows to align its grain, and casting pours molten metal into a sand or die mould. These processes give high consistency and speed once tooling is made, but tooling is expensive and each process has design rules, such as draft angles for mould release and avoiding sharp corners that weaken pressed metal.',
      examples: [
        'A robot bumper pad is die cut from 5 mm foam sheet with a steel rule die so 500 pads are identical and quick to produce.',
        'A cast aluminium gearbox housing is made by pouring molten aluminium into a sand mould, then drilling the bearing holes accurately.'
      ],
      terms: [
        ['die cutting', 'pressing a shaped blade through sheet material to cut out identical flat parts'],
        ['press forming', 'shaping sheet metal by pressing it between shaped male and female tools'],
        ['blow moulding', 'forming a hollow plastic part by inflating a heated plastic tube inside a mould'],
        ['casting', 'pouring molten material into a mould and letting it solidify into the required shape']
      ],
      recap: 'Die cutting, press forming, vacuum forming, injection and blow moulding, extrusion, forging and casting give repeatable shapes but need suitable tooling and design rules.'
    },
    {
      id: 'joining-techniques', sec: 'specialist', sp: '3.2.9', diff: 'core',
      title: 'Specialist Joining Techniques',
      summary: 'Permanent and semi-permanent joining methods across materials.',
      teach: 'Specialist joining methods include wood joints such as dovetail, mortise and tenon, finger and biscuit joints; metal joining by riveting, soldering, brazing and welding; polymer joining by solvent cement, heat welding and ultrasonic welding; and composite joining by adhesive bonding and mechanical fasteners. Adhesives are chosen to suit the materials and loads: PVA for wood, epoxy for mixed materials and high strength, cyanoacrylate for quick small joints and contact adhesive for large flexible surfaces. Surface preparation matters because dust, oil and oxides weaken bonds. Joint design should put the joint in compression or shear where possible, avoid peeling loads and allow for different thermal expansion. Soldered electrical joints must be shiny and mechanically secure before soldering, not used as a mechanical support alone.',
      examples: [
        'A robot motor wire is soldered to a terminal and heat-shrink sleeved so the joint is electrically reliable and cannot short against the chassis.',
        'A plywood robot frame uses finger joints glued with PVA because the interlocking fingers increase glue area and resist racking.'
      ],
      terms: [
        ['dovetail joint', 'an interlocking wood joint with wedge-shaped tails that resists pulling apart'],
        ['brazing', 'joining metals with a filler metal melted above 450 degrees Celsius but below the melting point of the parts'],
        ['solvent cement', 'a solvent that softens and fuses the surfaces of some thermoplastics such as acrylic to form a strong joint'],
        ['heat-shrink sleeve', 'a plastic tube that shrinks when heated to insulate and protect a wire joint']
      ],
      recap: 'Choose joints by material, load and repair needs; prepare surfaces, make joints secure and insulate electrical connections.'
    },
    {
      id: 'textiles-and-electronics-processes', sec: 'specialist', sp: '3.2.9', diff: 'core',
      title: 'Textile and Electronics Making Processes',
      summary: 'Specialist textile techniques and electronics assembly methods for products and prototypes.',
      teach: 'Textile processes include cutting with shears or a rotary cutter, marking and pinning pattern pieces, sewing with a lockstitch machine, overlocking edges to stop fraying, appliqué, embroidery, quilting and heat-pressing seams. Electronics for a robot prototype are often built using through-hole components soldered to a stripboard or a custom printed circuit board (PCB). PCB production uses photo-etching or chemical etching to remove unwanted copper, then drilling and soldering components. Wire joints should be soldered and insulated, and cables strain-relieved so they do not pull on terminals. Designers lay out components logically, keep high-current motor wires away from signal wires and test continuity before applying power.',
      examples: [
        'A robot battery cover is sewn from reinforced canvas with a bound edge and a hook-and-loop flap so it opens quickly for charging.',
        'A robot control board is built on stripboard with a socketed microcontroller so the chip can be swapped if damaged during testing.'
      ],
      terms: [
        ['overlocking', 'stitching the edge of a fabric to enclose raw fibres and prevent fraying'],
        ['stripboard', 'a prototyping board with parallel copper tracks for soldering through-hole electronic components'],
        ['printed circuit board', 'a board with copper tracks etched or printed to connect electronic components permanently'],
        ['strain relief', 'a fixing that stops a cable being pulled at its electrical connection, such as a cable tie or clamp']
      ],
      recap: 'Textile making uses cutting, seams, overlocking and pressing; electronics prototyping uses stripboard or PCB, careful soldering and strain relief.'
    },
    {
      id: 'surface-preparation', sec: 'specialist', sp: '3.2.10', diff: 'foundation',
      title: 'Surface Preparation',
      summary: 'Why preparing a surface correctly is essential before applying any finish.',
      teach: 'A finish only bonds well if the surface is properly prepared. Timber is sanded with progressively finer abrasive paper along the grain, and dust is removed before applying stain, paint or varnish. Metals are cleaned of oil, grease and oxide using abrasive cloth, a wire brush or a degreaser, and steel should be primed before painting to stop rust. Polymers are wiped clean of mould release agents and lightly abraded to give paint a key; some plastics need a plastic primer. Filling small defects with wood filler or body filler should happen before final sanding. Poor preparation causes flaking, patches, runs and poor adhesion, so designers include prep steps in the making plan and allow drying time.',
      examples: [
        'A plywood robot chassis is sanded to 240 grit, dusted off and given two thin coats of acrylic lacquer to seal it against damp floors.',
        'An aluminium scoop is rubbed with abrasive cloth to remove oxide, degreased and primed before a coloured topcoat is applied.'
      ],
      terms: [
        ['key', 'a slightly roughened surface created to help paint or adhesive grip'],
        ['degreaser', 'a solvent or detergent used to remove oil and grease from a surface before finishing'],
        ['abrasive paper', 'paper coated with abrasive grit used to smooth or key a surface, graded by grit number'],
        ['primer', 'a first coating that prepares a surface and improves adhesion or corrosion protection for later coats']
      ],
      recap: 'Smooth or key the surface, remove dust, oil and oxide, fill defects and prime where needed before applying the finish.'
    },
    {
      id: 'finishes-and-coatings', sec: 'specialist', sp: '3.2.10', diff: 'core',
      title: 'Surface Finishes and Coatings',
      summary: 'Common finishes for timber, metal, polymer and textiles, their purpose and application.',
      teach: 'Finishes protect a product, improve appearance and sometimes add grip or reduce friction. Timber finishes include wood stain, varnish, lacquer, oil, wax and paint; exterior timber needs more protective treatment. Metals use paint, powder coating, electroplating, galvanising (zinc coating), anodising for aluminium and clear lacquer for brass and copper. Polymers need little protection but can be polished, textured, painted with plastic primer or laser engraved. Textiles may be water-repellent, flame-retardant or printed. Powder coating is durable and hard-wearing, electroplating uses electricity to deposit a metal layer, and galvanising dips steel in molten zinc. Designers choose a finish for protection, appearance, cost, durability, food safety, electrical insulation and environmental impact, and plan the application method and drying or curing time.',
      examples: [
        'A steel robot scoop is powder coated because the hard finish resists scratches and corrosion while giving a bright, easily cleaned colour.',
        'A wooden robot storage box is finished with oil and wax rather than thick varnish because it is easy to repair when scratched.'
      ],
      terms: [
        ['powder coating', 'spraying dry powder paint onto a grounded metal part and baking it to form a tough finish'],
        ['electroplating', 'using an electric current to deposit a thin layer of metal such as chrome or nickel onto a surface'],
        ['galvanising', 'dipping steel in molten zinc to form a corrosion-resistant zinc coating'],
        ['varnish', 'a clear protective finish that forms a hard film on timber to protect it while showing the grain']
      ],
      recap: 'Choose a finish for protection, appearance, durability and cost; match the coating and application method to the material and use.'
    }
  ];
});
