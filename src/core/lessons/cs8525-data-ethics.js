/* AQA GCSE Computer Science 8525 course data: Ethical, legal and environmental impacts (3.8). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'ethics', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('ethical-impacts-digital-technology', '3.8', 'foundation',
      'Ethical impacts of digital technology',
      'Explain what ethics means and discuss ethical impacts such as bias, the digital divide, job changes and responsible use.',
      'Ethics are moral principles about what is right and wrong. Something can be legal but still unethical, such as a company collecting more personal data than users realise. Digital technology creates ethical questions about fairness, privacy, access and responsibility. For example, AI systems can be biased if they learn from biased data, affecting decisions about jobs or loans. The digital divide means some people lack access to devices or fast internet and are disadvantaged in education and work. Automation changes jobs, creating new roles but also requiring retraining and causing unemployment for some. Companies also face ethical choices about addictive app design, targeted advertising, environmental impact and how they treat workers in their supply chains. Good answers balance benefits against harms and consider different groups.',
      [
        'A recruitment AI trained mostly on one group\'s CVs may unfairly reject other applicants, which is a bias issue.',
        'A student without a laptop or home internet may struggle to complete homework, showing the digital divide.',
        'A company tracking users\' location for advertising without clear consent may be legal in some cases but still unethical.'
      ],
      [
        ['ethics', 'Moral principles about what is right and wrong, which may go beyond what the law requires.'],
        ['bias', 'Unfair treatment caused by data or algorithms favouring some groups over others.'],
        ['digital divide', 'The gap between people who have access to digital technology and internet and those who do not.'],
        ['automation', 'Using technology to perform tasks previously done by people, which can change or replace jobs.']
      ],
      [
        ['What are ethics?', 'moral principles;what is right and wrong;principles of right and wrong', 'Ethics are moral principles about right and wrong.', 'Right and wrong.'],
        ['Can something be legal but unethical?', 'yes', 'Yes; the law sets a minimum standard but an action can still be unfair or harmful.', 'Law and ethics differ.'],
        ['What is the digital divide?', 'gap in access to technology;some people lack access;unequal access', 'The digital divide is the gap between those with and without access to technology and internet.', 'Unequal access.'],
        ['What is algorithmic bias?', 'unfair AI decisions;bias in algorithms;unfair outcomes from data', 'Bias occurs when data or algorithms unfairly disadvantage a group.', 'Unfair patterns.']
      ],
      [
        ['How many examples of ethical issues are named: bias, digital divide and job loss?', 3, 'There are 3 examples named.', 0, '3', 'Count them.'],
        ['A school has 200 students and 150 have home internet. How many lack home internet?', 50, '200 - 150 = 50 students.', 0, '50', 'Subtract connected from total.']
      ],
      ['Which is an ethical issue rather than a purely technical one?', ['An AI recruitment tool unfairly rejecting candidates from one group', 'A monitor has a dead pixel', 'A laptop battery needs charging', 'A printer is out of paper'], 0, 'Unfair treatment by an AI system is an ethical question of fairness and bias, not just a technical fault.', 'Think fairness and harm.'],
      {
        p: 'Explain one ethical impact of digital technology on people or society.',
        kp: [
          ['names a clear impact: bias, digital divide, privacy, jobs, addiction, environment', ['bias', 'digital divide', 'privacy', 'jobs', 'unemployment', 'automation', 'addiction', 'environment']],
          ['explains how it happens', ['because', 'if', 'when', 'leads to', 'means that', 'for example']],
          ['explains who is affected or the harm', ['people', 'users', 'students', 'workers', 'groups', 'disadvantaged', 'unfair']],
          ['mentions a possible response or balance', ['training', 'regulation', 'consent', 'access', 'retrain', 'balance', 'should']]
        ], min: 3,
        model: 'One ethical impact is algorithmic bias. If an AI system is trained on data that reflects past unfairness, it may make unfair decisions about people, for example rejecting job applicants from a particular group. This harms fairness and can be addressed by checking training data, testing for bias and keeping human oversight.',
        w: 'Name the impact, explain how it occurs and say who is harmed.',
        h: 'Pick bias or the digital divide and explain the cause and effect on people.'
      })
    ,
    L('legal-framework-data-protection', '3.8', 'foundation',
      'Legal framework: Data Protection Act and GDPR',
      'Explain the purpose of the Data Protection Act 2018 and UK GDPR and the rights they give people over personal data.',
      'The Data Protection Act 2018, which works with UK GDPR, controls how organisations collect, store and use personal data. Personal data is any information that can identify a living person, such as name, address, email, health or exam results. The law requires data to be used fairly, lawfully and transparently; collected for specified, legitimate purposes; limited to what is needed (data minimisation); accurate; kept no longer than necessary; and kept secure. Organisations must have a lawful basis for processing, usually consent for marketing, and must report serious data breaches. Individuals have rights including access to their data (subject access request), correction of inaccurate data, erasure in some cases, and objection to some processing. The Information Commissioner\'s Office (ICO) enforces the law and can issue fines.',
      [
        'A school stores student names, addresses and medical needs only as long as needed and only for staff who require them.',
        'A shop must not sell customer email addresses to other companies unless it has a lawful basis such as consent.',
        'A person can make a subject access request to get a copy of the personal data a company holds about them.'
      ],
      [
        ['personal data', 'Data that can identify a living individual, such as a name, address, photo or email.'],
        ['UK GDPR', 'Data protection regulation setting principles for lawful, fair and secure processing of personal data.'],
        ['data minimisation', 'The principle that organisations should collect and keep only the personal data they actually need.'],
        ['subject access request', 'A request by an individual to see the personal data an organisation holds about them.']
      ],
      [
        ['What law protects personal data in the UK?', 'Data Protection Act 2018;DPA 2018;UK GDPR;GDPR', 'The Data Protection Act 2018 and UK GDPR control use of personal data.', 'Data protection law.'],
        ['What is personal data?', 'data that identifies a living person;information about an identifiable person;data identifying a person', 'Personal data is any data that can identify a living individual.', 'It identifies someone.'],
        ['What does data minimisation mean?', 'only collect data you need;collect only necessary data;minimum data needed', 'Organisations should collect and keep only the personal data needed for the purpose.', 'No extra data.'],
        ['Which body enforces data protection law?', 'ICO;Information Commissioner;Information Commissioners Office', 'The Information Commissioner\'s Office enforces data protection law and can fine organisations.', 'Three letters.']
      ],
      [
        ['How many data protection principles are summarised in the lesson: lawful/fair, purpose, minimisation, accuracy, storage limit, security?', 6, 'The lesson summarises 6 principles.', 0, '6', 'Count them.'],
        ['A company holds 500 records and must delete 120 after they are no longer needed. How many remain?', 380, '500 - 120 = 380 records.', 0, '380', 'Subtract deleted records.']
      ],
      ['Which is a right given by data protection law?', ['The right to access personal data held about you', 'The right to use any company\'s data for free', 'The right to hack a company that holds your data', 'The right to ignore copyright'], 0, 'Individuals have the right to request a copy of the personal data an organisation holds about them.', 'Subject access.'],
      {
        p: 'Explain two requirements that the Data Protection Act places on organisations that store personal data.',
        kp: [
          ['data must be kept secure', ['secure', 'security', 'protected', 'encryption', 'safe']],
          ['data must be accurate and kept no longer than necessary', ['accurate', 'no longer than necessary', 'not kept longer', 'delete when not needed']],
          ['only collected for a specified/lawful purpose or minimised', ['lawful', 'specific purpose', 'specified purpose', 'only what is needed', 'minimised', 'minimised']],
          ['must give people access or respect their rights or report breaches', ['access', 'rights', 'subject access', 'consent', 'report breach']]
        ], min: 3,
        model: 'Organisations must keep personal data secure, for example using encryption and access controls, and must keep it accurate and no longer than necessary. They must also collect data only for specified, lawful purposes and use only what they need, and must respect individuals\' rights such as access to their data.',
        w: 'Give two distinct legal requirements with a short explanation of each.',
        h: 'Choose two from security, accuracy, storage limit, minimisation, lawful purpose or individual rights.'
      })
    ,
    L('computer-misuse-copyright', '3.8', 'core',
      'Computer Misuse Act, copyright and software licences',
      'Describe the offences in the Computer Misuse Act 1990, copyright law and common software licence types.',
      'The Computer Misuse Act 1990 makes three main computer offences: unauthorised access to computer material (for example guessing someone\'s password and reading their files), unauthorised access with intent to commit or facilitate a further offence (such as accessing a bank system to steal money), and unauthorised acts with intent to impair the operation of a computer (for example spreading malware or a DDoS attack). Copyright law, including the Copyright, Designs and Patents Act 1988, protects original creative works such as software, music, films, books and images. Copying, sharing or installing software or media without permission infringes copyright, and plagiarism is presenting someone else\'s work as your own. Software licences set the rules: proprietary/commercial software requires a paid licence and restricts copying; open-source software allows use, modification and redistribution under its licence; freeware is free to use but may restrict copying or source; shareware is tried before paying.',
      [
        'Logging into a school system using a teacher\'s password without permission is unauthorised access under the Computer Misuse Act.',
        'Distributing a cracked copy of paid software or copying a whole music album to share online infringes copyright.',
        'Open-source software can be modified and shared because its licence explicitly allows it, provided licence conditions are followed.'
      ],
      [
        ['Computer Misuse Act 1990', 'UK law making unauthorised access, access to commit further offences and unauthorised impairment of computers criminal offences.'],
        ['copyright', 'Legal protection for original works that controls copying, sharing and adapting them without permission.'],
        ['open-source licence', 'A software licence allowing users to view, modify and redistribute the source code under stated conditions.'],
        ['shareware', 'Software distributed free for a trial period, after which a payment is usually required to continue using it.']
      ],
      [
        ['Which law covers hacking and unauthorised access?', 'Computer Misuse Act;Computer Misuse Act 1990', 'The Computer Misuse Act 1990 makes unauthorised access a criminal offence.', 'Computer misuse.'],
        ['Which law protects software and creative works from copying?', 'Copyright Designs and Patents Act;Copyright, Designs and Patents Act 1988;copyright law;copyright', 'Copyright law, including the Copyright, Designs and Patents Act 1988, protects original works.', 'Copyright.'],
        ['What is open-source software?', 'software whose source code can be viewed/modified/redistributed;source code available;free to modify', 'Open-source software lets users view, modify and share the source code under its licence.', 'Source code is open.'],
        ['What is freeware?', 'free to use but may restrict copying/source;free software;free of charge', 'Freeware is free to use, but the licence may restrict copying, modification or source access.', 'Free but not always open.']
      ],
      [
        ['How many main offences does the Computer Misuse Act cover in the lesson: unauthorised access, access to commit further offences, unauthorised impairment?', 3, 'There are 3 main offences.', 0, '3', 'Count them.'],
        ['A proprietary licence costs 60 per computer. What does it cost for 5 computers?', 300, '60 × 5 = 300.', 0, '300', 'Multiply by 5.']
      ],
      ['Which action is an offence under the Computer Misuse Act?', ['Accessing a company database using someone else\'s password without permission', 'Buying a legal copy of software for your own computer', 'Using open-source software according to its licence', 'Backing up your own files'], 0, 'Accessing computer material without authorisation is an offence under the Computer Misuse Act.', 'No permission = unauthorised access.'],
      {
        p: 'Describe one offence under the Computer Misuse Act 1990 and explain what copyright law protects.',
        kp: [
          ['offence: unauthorised access to computer material', ['unauthorised access', 'unauthorized access', 'access without permission', 'hacking']],
          ['offence: access to commit further offence or impair operation', ['further offence', 'impair', 'damage', 'malware', 'ddos']],
          ['copyright protects original creative works such as software/music/images', ['original works', 'software', 'music', 'films', 'images', 'creative']],
          ['copying/sharing without permission infringes copyright', ['copy', 'sharing', 'without permission', 'infringe', 'plagiarism']]
        ], min: 3,
        model: 'One offence under the Computer Misuse Act is unauthorised access to computer material, such as logging into someone\'s account without permission. Copyright law protects original works such as software, music, films and images, making it illegal to copy or share them without permission.',
        w: 'Name an offence and explain what copyright protects.',
        h: 'CMA = unauthorised access; copyright = original works like software and music.'
      })
    ,
    L('privacy-vs-security', '3.8', 'core',
      'Privacy and security: the trade-off',
      'Discuss the balance between privacy and security when governments and companies collect and monitor data.',
      'Privacy is a person\'s right to control who sees their personal information. Security is protection from harm such as crime, terrorism or fraud. These goals often conflict. Security cameras and facial recognition can deter and solve crime, but widespread surveillance can reduce privacy and be misused. Encryption protects private messages and banking, but governments argue that end-to-end encryption can prevent them investigating serious crime, raising debates about lawful access and backdoors. Companies collect data to personalise services and target adverts, which can feel convenient but may involve tracking users across sites without clear consent. A good ethical judgement weighs the benefit to society against the intrusion on individuals, considers how long data is retained, who can access it and how misuse is prevented, and favours proportionate, transparent and accountable measures.',
      [
        'Facial recognition in a city centre may help police find a suspect, but it also scans the faces of thousands of innocent people.',
        'Encryption keeps online banking safe, but investigators argue it can hide criminal communications.',
        'A social media app tracking location and browsing habits to target adverts raises questions about consent and data retention.',
        'A company keeping browsing histories for years to improve adverts raises questions about consent and retention.'
      ],
      [
        ['privacy', 'A person\'s right to keep their personal data and activities to themselves.'],
        ['surveillance', 'Monitoring people\'s activities, for example with CCTV, tracking or monitoring online behaviour.'],
        ['proportionate', 'A security measure that is no more intrusive than necessary for the benefit it provides.'],
        ['end-to-end encryption', 'Encryption where only the sender and receiver can read the message, not the service provider.']
      ],
      [
        ['What is privacy?', 'right to keep personal data private;control over personal information;personal data kept private', 'Privacy is the right to control who can see your personal information.', 'Keeping personal data private.'],
        ['Give one security benefit of surveillance.', 'deter crime;catch criminals;find suspects;prevent terrorism', 'Surveillance can deter crime and help identify suspects.', 'Crime prevention.'],
        ['Give one privacy concern about surveillance.', 'mass monitoring;innocent people watched;misuse;tracking;no consent', 'Surveillance can monitor innocent people and be misused, reducing privacy.', 'Innocent people monitored.'],
        ['What does proportionate mean?', 'no more intrusive than necessary;balanced;only as much as needed', 'A proportionate measure uses no more intrusion than needed for the security benefit.', 'Not excessive.']
      ],
      [
        ['How many examples are given: facial recognition, encryption and advertising tracking?', 3, 'There are 3 examples named.', 0, '3', 'Count them.'],
        ['A survey of 200 people finds 120 support surveillance and 80 oppose it. What percentage support it?', 60, '120 / 200 × 100 = 60%.', 0, '60', '120 out of 200 is 60 out of 100.']
      ],
      ['Which statement best describes the privacy versus security trade-off?', ['Security measures can reduce privacy, so the intrusion must be balanced against the benefit', 'Privacy and security never conflict', 'More surveillance always means more privacy', 'Encryption guarantees security with no trade-offs'], 0, 'Security measures such as surveillance or access to encrypted data can reduce privacy, so society must balance the benefit against the intrusion.', 'Balance benefit and intrusion.'],
      {
        p: 'Discuss the trade-off between privacy and security using one example.',
        kp: [
          ['definition of privacy and security or their conflict', ['privacy', 'security', 'conflict', 'trade-off', 'trade off']],
          ['example such as CCTV, facial recognition, encryption or data tracking', ['cctv', 'facial recognition', 'surveillance', 'encryption', 'tracking', 'location', 'camera', 'monitoring']],
          ['security benefit of the example', ['deter', 'prevent crime', 'solve crime', 'find suspect', 'catch criminal', 'protect', 'fraud']],
          ['privacy cost and balance: consent/retention/oversight/proportionate', ['innocent', 'privacy', 'consent', 'retain', 'misuse', 'oversight', 'proportionate', 'balance', 'rights']]
        ], min: 3,
        model: 'Privacy is the right to keep personal information private, while security is protection from harm. For example, facial recognition cameras can help police deter and solve crime, which improves security. However, they scan innocent people and can be misused, reducing privacy. A reasonable approach is to use such measures only when proportionate, with clear rules, retention limits and oversight.',
        w: 'Give the benefit, the privacy cost and a balanced judgement.',
        h: 'Use surveillance or encryption; say what security it gives, what privacy it costs and how to balance it.',
        r: 'Privacy = control over personal data; security = protection from harm. Surveillance or encryption can improve security but reduce privacy, so weigh the benefit against intrusion, consent, retention and oversight.'
      }, { rich: true,
        analogy: 'Privacy and security are like curtains and a security guard in a house. Curtains keep private life private, but a guard needs to see who enters the building. Some monitoring of the entrance improves safety, but putting cameras in every bedroom destroys privacy. Society must decide how much visibility is justified and make sure the guard cannot spy on anyone without good reason.',
        formal: 'Step 1: define both values: privacy (control over personal data) and security (protection from crime/harm). Step 2: name a concrete measure and its security benefit. Step 3: state the privacy cost (who else is monitored, what data is kept, consent, risk of misuse). Step 4: judge whether the measure is proportionate: is the intrusion the minimum needed? Is it transparent? Is access controlled and accountable? Step 5: conclude with a balanced recommendation, such as regulation, time limits or independent oversight.',
        faded: {
          prompt: 'Complete the judgement: a police force wants to keep facial recognition data on all scanned faces for 5 years. Is this proportionate? Answer yes or no.',
          steps: ['Facial recognition scans thousands of innocent people.', 'Keeping all data for 5 years creates a large database of innocent people\'s faces.', 'Retention should be no longer than necessary and related to a specific investigation.', 'Is keeping all faces for 5 years proportionate?'],
          answer: 'no', accept: ['no'],
          hint: 'Think about keeping innocent people\'s biometric data for years.',
          why: 'No. Keeping all scanned faces for 5 years is excessive and not the minimum necessary; data should be deleted unless needed for a specific investigation.'
        },
        misconception: 'cs-security-threat',
        reteach: 'State the privacy benefit and security benefit, identify who is affected, then decide whether the measure is proportionate, transparent and limited in retention.',
        teachBack: [
          'Privacy is control over personal data; security is protection from harm.',
          'Surveillance and encryption can improve security while reducing privacy.',
          'A good judgement weighs the benefit against the intrusion on innocent people.',
          'Proportionate, transparent measures with retention limits and oversight are more acceptable.'
        ]
      })
    ,
    L('mobile-wearable-implantable', '3.8', 'core',
      'Mobile, wearable and implantable devices',
      'Discuss the benefits and risks of mobile, wearable and implantable digital devices for individuals and society.',
      'Mobile devices such as smartphones and tablets are portable general-purpose computers. Wearable devices such as smartwatches, fitness bands and smart glasses are worn on the body and often collect health and location data. Implantable devices are placed inside the body, for example pacemakers, insulin pumps and RFID/NFC chips for access or medical records. Benefits include convenience, health monitoring, immediate alerts, independence for people with medical conditions and faster treatment. Risks include privacy loss from constant data collection, security weaknesses if devices are hacked (for example a hijacked insulin pump), dependence on battery power or connectivity, e-waste, and inequality for people who cannot afford devices. Consent and control over data are important, and manufacturers must design secure devices and provide updates.',
      [
        'A smartwatch detects an irregular heartbeat and alerts the wearer to seek medical help.',
        'A fitness band continuously collects step count, heart rate and sleep data, raising questions about who can see and sell that data.',
        'An insulin pump automatically adjusts insulin, improving health but creating a serious risk if its software is hacked.'
      ],
      [
        ['mobile device', 'A portable computer such as a smartphone or tablet that can be used anywhere.'],
        ['wearable device', 'A device worn on the body, such as a smartwatch or fitness tracker, often with sensors collecting data.'],
        ['implantable device', 'A device placed inside the body, such as a pacemaker or insulin pump, that uses computing to monitor or treat a condition.'],
        ['data collection', 'Continuous gathering of information by sensors, which can improve services but raises privacy concerns.']
      ],
      [
        ['Give one benefit of a wearable health device.', 'monitors health;alerts user;tracks fitness;early warning;independence', 'Wearables can monitor health and alert users to problems early.', 'Health monitoring.'],
        ['Give one risk of an implantable device.', 'hacking;security;battery failure;infection;privacy', 'Implantable devices can be hacked, fail, or raise privacy concerns.', 'Security or safety.'],
        ['What data do wearables often collect?', 'health data;heart rate;steps;location;sleep', 'Wearables collect health, fitness and location data.', 'Body and location data.'],
        ['Why is consent important for wearable data?', 'users should know how data is used;control over personal data;privacy', 'Users should know what is collected and how it is shared or sold.', 'Control over data.']
      ],
      [
        ['How many device types are named: mobile, wearable and implantable?', 3, 'There are 3 types named.', 0, '3', 'Count them.'],
        ['A smartwatch logs heart rate every 5 minutes. How many readings are taken in 2 hours?', 24, '2 hours = 120 minutes; 120 / 5 = 24 readings.', 0, '24', '120 divided by 5.']
      ],
      ['Which is a serious security risk specific to implantable medical devices?', ['A hacked insulin pump could deliver a dangerous dose', 'The device might have a small screen', 'The device uses a battery', 'The device can connect to an app'], 0, 'A hacked implantable medical device can directly endanger the user\'s health, such as delivering an incorrect insulin dose.', 'Health-critical device under attack.'],
      {
        p: 'Discuss one benefit and one risk of wearable health devices.',
        kp: [
          ['benefit: monitors health/fitness continuously or alerts user early', ['monitor', 'tracks', 'heart rate', 'steps', 'alert', 'early warning', 'fitness']],
          ['benefit: supports independence or encourages healthier behaviour', ['independen', 'motivat', 'encourage', 'easy to use', 'convenient']],
          ['risk: privacy/data collection or who sees/sells data', ['privacy', 'data collection', 'personal data', 'sold', 'consent', 'tracked']],
          ['risk: security/hacking or accuracy/battery/dependence', ['hack', 'security', 'inaccurate', 'accuracy', 'battery', 'dependen', 'false']]
        ], min: 3,
        model: 'A benefit of wearable health devices is continuous monitoring: a smartwatch can track heart rate and alert the user to an irregular rhythm for early treatment. A risk is privacy, because the device collects personal health and location data that may be shared or sold without clear consent, and weak security could let attackers access it.',
        w: 'Give one clear benefit and one clear risk, with a short explanation of each.',
        h: 'Benefit: health monitoring/alerts; risk: privacy of data or hacking.'
      })
    ,
    L('autonomous-vehicles', '3.8', 'core',
      'Autonomous vehicles: benefits, risks and ethics',
      'Discuss the benefits, risks and ethical questions raised by self-driving and autonomous vehicles.',
      'Autonomous vehicles use sensors such as cameras, radar, lidar and GPS, plus AI software, to sense their surroundings and control steering, acceleration and braking with little or no human input. Benefits include fewer crashes caused by human error, mobility for people who cannot drive, reduced congestion and fuel use through smoother driving, and possible changes to insurance and delivery. Risks and ethical questions include how the AI should choose in an unavoidable crash (the trolley problem), who is legally responsible for a crash, whether the system can be hacked or fail in bad weather, bias or errors in training data, loss of driving jobs, and the large amount of location and camera data collected. Regulation, testing, clear liability rules, human oversight and secure software updates are needed for safe adoption.',
      [
        'A self-driving car uses lidar and cameras to detect a pedestrian and brake faster than a human might react.',
        'A morally difficult scenario asks whether a car should swerve to avoid several pedestrians at the risk of its own passenger.',
        'An autonomous vehicle continuously records location and camera data, raising questions about who owns and can access it.'
      ],
      [
        ['autonomous vehicle', 'A vehicle that uses sensors and AI to drive with little or no human control.'],
        ['lidar', 'A sensor that uses laser light to measure distances and build a 3D picture of the surroundings.'],
        ['trolley problem', 'A thought experiment about whether an autonomous vehicle should sacrifice some people to save others in an unavoidable crash.'],
        ['liability', 'Legal responsibility for harm or damage, such as who is at fault when an autonomous vehicle crashes.']
      ],
      [
        ['Name one sensor used by autonomous vehicles.', 'camera;radar;lidar;GPS;ultrasonic', 'Autonomous vehicles use cameras, radar, lidar, GPS and ultrasonic sensors.', 'How does it see?'],
        ['Give one benefit of autonomous vehicles.', 'fewer crashes;less human error;mobility;less congestion;fuel savings', 'Benefits include fewer human-error crashes and mobility for non-drivers.', 'Safety or mobility.'],
        ['Give one ethical question raised by autonomous vehicles.', 'who is responsible in a crash;crash dilemma;job losses;hacking;data privacy', 'Ethical questions include crash decisions, liability, jobs and privacy.', 'Think responsibility or harm.'],
        ['What is liability in this context?', 'who is legally responsible;legal responsibility for a crash;who is at fault', 'Liability means who is legally responsible when something goes wrong.', 'Who is at fault.']
      ],
      [
        ['How many sensor types are named: cameras, radar, lidar and GPS?', 4, 'There are 4 sensor types named.', 0, '4', 'Count them.'],
        ['A fleet has 50 autonomous taxis and 8 are off the road for maintenance. How many are available?', 42, '50 - 8 = 42 taxis.', 0, '42', 'Subtract unavailable taxis.']
      ],
      ['Why might the public trust a human driver more than an autonomous vehicle in an ethical dilemma?', ['People may feel uneasy about how an AI program should choose who to protect in an unavoidable crash', 'Autonomous vehicles do not have sensors', 'Human drivers never make mistakes', 'Autonomous vehicles cannot use roads at night'], 0, 'Crash dilemmas involve difficult moral decisions about whom an AI should protect, which raises trust and accountability questions.', 'Think crash decisions and responsibility.'],
      {
        p: 'Discuss one benefit and one ethical concern of autonomous vehicles.',
        kp: [
          ['benefit: fewer accidents/human error', ['fewer crashes', 'fewer accidents', 'human error', 'safer', 'reaction time']],
          ['benefit: mobility or congestion or environment', ['mobility', 'cannot drive', 'elderly', 'disabled', 'congestion', 'fuel', 'parking']],
          ['concern: responsibility/liability in a crash or crash dilemma', ['responsib', 'liable', 'liability', 'who is at fault', 'crash dilemma', 'trolley', 'sacrifice']],
          ['concern: hacking/failure/job losses/privacy', ['hack', 'fail', 'weather', 'job', 'unemployment', 'privacy', 'data', 'camera']]
        ], min: 3,
        model: 'A benefit is that autonomous vehicles should reduce crashes caused by human error and can provide mobility for people unable to drive. An ethical concern is responsibility: if an autonomous vehicle crashes, it is unclear whether the manufacturer, programmer or owner is legally liable, and programming decisions about who to protect in an unavoidable crash is morally difficult.',
        w: 'Give a benefit and an ethical concern with a clear explanation.',
        h: 'Benefit: fewer human-error crashes; concern: liability or crash dilemmas.'
      })
    ,
    L('cloud-wireless-ethics-environment', '3.8', 'foundation',
      'Cloud computing, wireless networks and the environment',
      'Discuss ethical, legal and environmental issues raised by cloud computing and wireless communications.',
      'Cloud computing stores data and runs services on remote servers accessed over the internet. It gives convenient access, easy backup and scalability, but raises issues: data may be held in other countries with different laws, users depend on internet connectivity and providers, and large data centres consume significant electricity and water for power and cooling. Wireless networks such as Wi-Fi and mobile broadband give mobility and easy access, but require many base stations and devices, increase radio-frequency exposure concerns and generate e-waste from frequently replaced phones and routers. The digital divide widens when rural areas have poor coverage or people cannot afford devices and data. Responsible use includes choosing energy-efficient providers, extending devices\' lives, recycling e-waste properly, using strong security on wireless networks and being aware of where cloud data is stored.',
      [
        'A school uses cloud servers in another country, which may store student data under different laws from the UK.',
        'Streaming video in a data centre uses large amounts of electricity for servers and cooling, contributing to carbon emissions.',
        'Rural areas with weak mobile signal are disadvantaged for online learning and work, widening the digital divide.'
      ],
      [
        ['cloud computing', 'Using remote servers accessed over the internet to store data and run software or services.'],
        ['data centre', 'A building full of servers that stores and processes cloud data; it uses large amounts of electricity and water for cooling.'],
        ['e-waste', 'Discarded electronic equipment such as old phones, computers and routers.'],
        ['digital divide', 'The gap between people with good access to digital technology, internet and skills and those without.']
      ],
      [
        ['Where are cloud servers located?', 'data centres;remote data centres;server buildings', 'Cloud servers are housed in data centres that use a lot of power and cooling.', 'Buildings full of servers.'],
        ['Give one environmental impact of cloud computing.', 'high electricity use;energy for cooling;carbon emissions;water use', 'Data centres need large amounts of energy and water for power and cooling, producing emissions.', 'Think power and cooling.'],
        ['What is e-waste?', 'discarded electronic equipment;old devices thrown away;electronic waste', 'E-waste is discarded electronic equipment such as old phones and computers.', 'Thrown-away electronics.'],
        ['How can wireless networks widen the digital divide?', 'rural areas have poor coverage;some cannot afford devices/data;unequal access', 'Poor coverage and cost can exclude people from wireless services, widening inequality.', 'Some areas or people are left out.']
      ],
      [
        ['A data centre uses 1,000 kWh per hour and 4 hours pass. How many kWh are used?', 4000, '1,000 × 4 = 4,000 kWh.', 0, '4000', 'Multiply power by time.'],
        ['A household replaces phones every 2 years. How many phones are replaced in 10 years for 1 phone at a time?', 5, '10 / 2 = 5 phones replaced.', 0, '5', 'Divide 10 by 2.']
      ],
      ['Which is a legal or ethical concern of cloud storage?', ['Data may be stored in a country with different data protection laws', 'Cloud storage uses no electricity', 'Cloud data can never be lost', 'Cloud providers never charge money'], 0, 'Cloud data can cross borders, so it may be subject to different laws and data protection standards.', 'Think where the servers are.'],
      {
        p: 'Explain one environmental impact of cloud computing and one issue caused by wireless networks.',
        kp: [
          ['cloud data centres use large amounts of electricity/energy', ['electricity', 'energy', 'power', 'kwh', 'electric']],
          ['cooling servers uses energy or water and causes emissions', ['cooling', 'water', 'carbon', 'emission', 'heat']],
          ['wireless issue: digital divide or poor coverage in rural areas', ['digital divide', 'rural', 'coverage', 'signal', 'cannot afford', 'unequal access']],
          ['wireless issue: e-waste or health concerns or interference/security', ['e-waste', 'electronic waste', 'health', 'radio', 'interference', 'security']]
        ], min: 3,
        model: 'Cloud computing relies on data centres that use large amounts of electricity to power servers and cooling systems, contributing to carbon emissions and water use. Wireless networks can widen the digital divide because rural areas may have poor coverage and some people cannot afford devices or mobile data.',
        w: 'State a clear environmental cost of cloud and a social/ethical issue of wireless.',
        h: 'Cloud = data centre energy/cooling; wireless = coverage/digital divide or e-waste.'
      })
    ,
    L('environmental-impacts-e-waste', '3.8', 'core',
      'Environmental impacts and e-waste',
      'Evaluate the environmental impacts of manufacturing, using and disposing of digital devices, and describe ways to reduce them.',
      'Digital technology has environmental costs across its life cycle. Manufacturing devices requires mining rare metals and minerals, water and energy, and creates carbon emissions. Using devices consumes electricity, and cloud data centres need huge amounts of power and water for cooling. Disposal creates e-waste: millions of tonnes of discarded electronics each year, much of which is dumped or informally recycled, releasing toxic substances such as lead and mercury into soil and water and wasting valuable materials. Reducing impact includes designing energy-efficient devices and data centres, using renewable energy, extending device life through repair and upgrades, choosing cloud services wisely, recycling electronic equipment through certified schemes, reducing unnecessary printing and turning off unused devices. Regulation such as producer responsibility and right-to-repair rules aims to help.',
      [
        'A smartphone contains gold, copper and rare-earth elements that are energy-intensive to mine and are lost if the phone is thrown away.',
        'Recycling an old laptop recovers metals and prevents toxic chemicals from entering landfill.',
        'A data centre using renewable electricity and efficient cooling reduces the carbon footprint of cloud services.',
        'Turning off unused servers and using efficient cooling can cut the electricity bill and emissions of a data centre.'
      ],
      [
        ['life cycle', 'The stages of a product from raw material extraction through manufacture, use and disposal.'],
        ['rare-earth metals', 'Elements used in electronics whose mining is costly and environmentally damaging.'],
        ['e-waste', 'Electronic waste from discarded devices; improper disposal can release toxic substances.'],
        ['recycling', 'Processing old equipment to recover materials and reduce environmental harm.']
      ],
      [
        ['Name one environmental impact of manufacturing devices.', 'mining rare metals;carbon emissions;energy use;water use', 'Manufacturing uses mined materials, energy and water and creates emissions.', 'Think how devices are made.'],
        ['What toxic substances can e-waste release?', 'lead;mercury;cadmium;toxic chemicals', 'Improper e-waste disposal can release toxic substances such as lead and mercury.', 'Heavy metals.'],
        ['Give one way to reduce e-waste.', 'repair devices;recycle;extend device life;buy fewer devices;refurbish', 'Repairing, reusing and recycling devices reduces e-waste.', 'Keep devices longer or recycle.'],
        ['How can a data centre reduce its environmental impact?', 'renewable energy;efficient cooling;energy-efficient servers', 'Renewable energy and efficient cooling cut a data centre\'s emissions.', 'Green power and cooling.']
      ],
      [
        ['A device is kept for 3 years instead of 2. How many extra years of use is that?', 1, '3 - 2 = 1 extra year.', 0, '1', 'Subtract the years.'],
        ['A data centre cuts power from 500 kW to 400 kW. How many kW are saved?', 100, '500 - 400 = 100 kW saved.', 0, '100', 'Subtract the new power from the old.']
      ],
      ['Which action best reduces the environmental impact of digital devices?', ['Repairing and recycling devices to extend their life and recover materials', 'Replacing devices every year', 'Throwing old devices in general rubbish', 'Leaving all computers switched on 24 hours a day'], 0, 'Repairing, recycling and extending device life reduce mining demand, energy use and e-waste.', 'Think reduce, reuse, recycle.'],
      {
        p: 'Explain two environmental impacts of digital technology and describe one way to reduce them.',
        kp: [
          ['manufacturing uses energy/water or mines rare materials', ['mining', 'rare metals', 'manufacturing', 'energy', 'water', 'emissions', 'carbon']],
          ['use/data centres consume electricity or water for cooling', ['electricity', 'power', 'cooling', 'data centre', 'energy']],
          ['e-waste/landfill releases toxic substances or wastes materials', ['e-waste', 'landfill', 'toxic', 'lead', 'mercury', 'waste']],
          ['reduction: recycling, repair/reuse, energy-efficient/renewable energy', ['recycl', 'repair', 'reuse', 'extend life', 'renewable', 'energy-efficient', 'energy efficient', 'turn off']]
        ], min: 3,
        model: 'Manufacturing devices uses energy and mines rare metals, creating carbon emissions. Discarding devices creates e-waste that can release toxic substances such as lead into soil and water. One way to reduce this is to repair and recycle devices to extend their life and recover materials, and to use energy-efficient devices and renewable-powered data centres.',
        w: 'Give two impacts and one practical reduction measure.',
        h: 'Impacts: manufacturing/mining, energy use, e-waste/toxic pollution; reduction: recycle, repair, renewable energy.',
        r: 'Environmental impacts include mining and energy for manufacturing, electricity for use and data centres, and toxic e-waste. Reduce them by recycling, repairing, extending device life and using renewable or efficient energy.'
      }, { rich: true,
        analogy: 'A digital device is like a disposable cup with a hidden cost. Making it requires materials dug from the ground and lots of energy. Using it is like filling it repeatedly, and throwing it away creates rubbish that can leak poison. A refillable cup that is repaired and eventually recycled uses far fewer resources than throwing away a new cup every year.',
        formal: 'Step 1: break the life cycle into manufacture, use and disposal. Step 2: for each stage, identify an environmental impact: manufacture = mining rare metals, water and energy, carbon emissions; use = electricity for devices and data centres, water for cooling; disposal = e-waste, landfill, toxic lead/mercury, lost materials. Step 3: match a reduction to each stage: design for energy efficiency and longevity, repair/reuse, renewable power and efficient cooling, certified recycling and responsible disposal. Step 4: evaluate trade-offs, such as cost of repair versus buying new.',
        faded: {
          prompt: 'Complete the answer: a school replaces working laptops every 2 years. Is repairing and using them for 4 years better for the environment? Answer yes or no.',
          steps: ['Manufacturing new laptops requires mining, energy and water.', 'Extending the use of existing laptops delays that new manufacturing.', 'It also reduces the amount of e-waste produced.', 'So is repairing and using them longer better for the environment?'],
          answer: 'yes', accept: ['yes'],
          hint: 'Fewer new devices means less manufacturing and less e-waste.',
          why: 'Yes. Extending device life reduces mining, manufacturing energy and e-waste.'
        },
        misconception: 'cs-test-data',
        reteach: 'Think of the whole life cycle: manufacture (mining, energy), use (electricity/cooling) and disposal (e-waste, toxins). Reduce impact with repair/reuse, recycling, energy-efficient devices and renewable power.',
        teachBack: [
          'Manufacturing devices mines rare metals and uses energy and water.',
          'Using devices and data centres consumes electricity and water for cooling.',
          'Discarded devices create e-waste that can release toxic substances.',
          'Repairing, recycling, extending device life and using efficient energy reduce the impact.'
        ]
      })
  ];
});
