/* AQA GCSE Computer Science 8525 course data: Cyber security (3.6). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'security', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('cyber-security-fundamentals', '3.6.1', 'foundation',
      'Cyber security fundamentals: threats, vulnerabilities and impact',
      'Define cyber security, threat and vulnerability, and explain the impact of a security breach on data and organisations.',
      'Cyber security is the protection of computer systems, networks and data from attack, damage or unauthorised access. A threat is anything that could cause harm, such as malware, a hacker or a flood; a vulnerability is a weakness that a threat could exploit, such as an unpatched program, a weak password or an unlocked server room. Security aims to protect confidentiality (only authorised people can read data), integrity (data is accurate and not tampered with) and availability (systems and data are accessible when needed). A breach can cause financial loss, fines under data protection law, loss of customer trust, theft of money or identity, disrupted services and embarrassment. Risk can be reduced by identifying vulnerabilities and applying appropriate controls, but security is never absolute.',
      [
        'An unpatched web server (vulnerability) can be attacked by a hacker (threat), leading to stolen customer data.',
        'A leaked password harms confidentiality; altered exam marks harm integrity; a ransomware attack that locks files harms availability.',
        'A company that loses customer records may face regulatory fines, compensation claims and reputational damage.'
      ],
      [
        ['cyber security', 'The protection of computer systems, networks and data from attack, damage or unauthorised access.'],
        ['threat', 'Something that could cause harm to a system or data, such as malware, a hacker or a natural disaster.'],
        ['vulnerability', 'A weakness in a system that a threat could exploit, such as unpatched software or a weak password.'],
        ['confidentiality', 'Keeping data private so only authorised people can access it.']
      ],
      [
        ['What is a threat?', 'something that could cause harm;anything that can cause harm;potential danger', 'A threat is anything that could cause harm to a system or data.', 'Potential harm.'],
        ['What is a vulnerability?', 'a weakness that can be exploited;a weakness;weak point', 'A vulnerability is a weakness that a threat could exploit.', 'A weakness.'],
        ['What does confidentiality mean?', 'only authorised people can read data;keeping data private;data is private', 'Confidentiality means data is only accessible to authorised people.', 'Private data.'],
        ['Give one impact of a security breach.', 'financial loss;fines;loss of trust;stolen data;service disruption;reputational damage', 'Breaches can cause financial loss, fines, lost trust and stolen data.', 'Think money, trust or data.']
      ],
      [
        ['How many parts of the CIA triad are there: confidentiality, integrity and availability?', 3, 'The CIA triad has 3 parts.', 0, '3', 'C, I and A.'],
        ['A company has 5 vulnerabilities and fixes 3. How many remain?', 2, '5 - 3 = 2 vulnerabilities remain.', 0, '2', 'Subtract fixed vulnerabilities.']
      ],
      ['Which of these is a vulnerability rather than a threat?', ['Unpatched software with a known flaw', 'A hacker trying to break in', 'A phishing email', 'A ransomware program'], 0, 'Unpatched software is a weakness that can be exploited; the others are threats that could exploit it.', 'Weakness versus attacker or attack tool.'],
      {
        p: 'Explain the difference between a threat and a vulnerability, and describe one impact of a cyber security breach.',
        kp: [
          ['threat is something that could cause harm', ['something that could cause harm', 'potential harm', 'attacker', 'malware', 'danger']],
          ['vulnerability is a weakness that can be exploited', ['weakness', 'weak point', 'flaw', 'can be exploited']],
          ['impact: financial loss or fines', ['financial loss', 'money', 'fine', 'fines', 'cost']],
          ['impact: data theft/loss of trust/reputational damage/disrupted service', ['stolen data', 'data loss', 'trust', 'reputation', 'service', 'privacy', 'embarrass']]
        ], min: 3,
        model: 'A threat is anything that could cause harm, such as a hacker or malware. A vulnerability is a weakness that a threat could exploit, such as an unpatched program or weak password. A breach can cause financial loss, regulatory fines, stolen data, loss of customer trust and disruption to services.',
        w: 'Define both terms and link one clear impact to a breached organisation.',
        h: 'Threat = potential harm; vulnerability = weakness; impact = money, data or trust.'
      })
    ,
    L('social-engineering-phishing', '3.6.2.1', 'foundation',
      'Social engineering and phishing',
      'Explain social engineering and describe phishing, smishing and vishing with their warning signs.',
      'Social engineering is attacking the human rather than the computer: tricking people into giving away information, passwords or money, or into opening malicious files. Phishing sends fraudulent emails that pretend to be from a trusted organisation such as a bank, school or delivery company. They often create urgency, use a link to a fake website, or ask the victim to confirm password or card details. Smishing is phishing by SMS text message, and vishing is phishing by phone call, where the caller pressures the victim to reveal details or install software. Warning signs include unexpected messages, poor spelling and grammar, unusual sender addresses, urgent threats, generic greetings and links that do not match the real website. Protection includes checking the sender and links, never revealing passwords, using multi-factor authentication and reporting suspicious messages.',
      [
        'An email claiming to be from a bank says the account will be closed in 24 hours unless the user clicks a link and enters card details.',
        'A text message says a parcel is held and asks the user to pay a small fee through a link, which is smishing.',
        'A caller claims to be from IT support and asks the user to read out their one-time security code, which is vishing.'
      ],
      [
        ['social engineering', 'Manipulating people into revealing confidential information or performing actions that help an attacker.'],
        ['phishing', 'A fraudulent email or message that tricks the recipient into revealing information or clicking a malicious link.'],
        ['smishing', 'Phishing carried out through SMS text messages.'],
        ['vishing', 'Phishing carried out through voice phone calls.']
      ],
      [
        ['What is social engineering?', 'tricking people into giving information or access;manipulating people;attacking people', 'Social engineering tricks people into revealing information or giving access.', 'It targets people, not machines.'],
        ['What is phishing?', 'fraudulent emails to trick people;fake emails;trick emails', 'Phishing uses fake emails or messages to steal information or install malware.', 'Fake email.'],
        ['What is smishing?', 'phishing by text message;phishing via SMS;SMS phishing', 'Smishing is phishing through SMS text messages.', 'Text messages.'],
        ['What is vishing?', 'phishing by phone call;voice phishing;phone phishing', 'Vishing is phishing by voice phone call.', 'Voice call.']
      ],
      [
        ['How many phishing types are named: phishing, smishing and vishing?', 3, 'There are 3 types named.', 0, '3', 'Email, SMS, voice.'],
        ['A phishing email is sent to 500 addresses and 2 people click the link. What percentage is 2 out of 500?', 0.4, '2 / 500 × 100 = 0.4%.', 0, '0.4', 'Divide 2 by 500 and multiply by 100.']
      ],
      ['Which is a typical warning sign of a phishing email?', ['Urgent language and a link to an unexpected website', 'It comes from a known contact about a topic you expected', 'It has no links or attachments', 'It uses your full name from your school account'], 0, 'Phishing often uses urgency, threats and suspicious links to make victims act without checking.', 'Think urgency and suspicious links.'],
      {
        p: 'Explain what phishing is and describe two signs that an email might be a phishing attempt.',
        kp: [
          ['phishing is a fake email/message pretending to be trusted to steal info or install malware', ['fake email', 'fraudulent', 'pretends', 'trusted', 'steal', 'malicious link']],
          ['sign: unexpected or urgent message', ['unexpected', 'urgent', 'threat', 'account closed', 'immediately']],
          ['sign: suspicious link or sender address', ['link', 'sender', 'address', 'spelling', 'grammar', 'generic greeting']],
          ['prevention: check/verify, do not click, report', ['do not click', 'verify', 'report', 'check the sender', 'mfa']]
        ], min: 3,
        model: 'Phishing is a social engineering attack using fake emails or messages that pretend to come from a trusted organisation to trick the recipient into revealing details or clicking a malicious link. Signs include unexpected urgent messages threatening account closure, poor spelling, generic greetings, a suspicious sender address and links that do not match the real website. Users should verify the message and never click suspicious links.',
        w: 'Define phishing and give two concrete warning signs.',
        h: 'Fake trusted message; signs: urgency, bad grammar, suspicious link/sender.'
      })
    ,
    L('blagging-shouldering', '3.6.2.1', 'foundation',
      'Blagging and shouldering',
      'Explain blagging and shouldering and describe how organisations can reduce the risk of these social engineering attacks.',
      'Blagging (also called pretexting) is when an attacker invents a believable story or false identity to persuade someone to hand over information or access. For example, a caller claims to be from IT support and asks a staff member for their password to fix a problem, or pretends to be a delivery driver to get into a building. Shouldering (shoulder surfing) is physically looking over someone\'s shoulder to see their PIN, password or screen. It often happens on public transport, in cafes or at cash machines. Prevention includes never sharing passwords, verifying the identity of callers using a known number, using privacy screens, shielding the keypad when entering a PIN, locking screens when away and using biometrics or multi-factor authentication.',
      [
        'A caller tells the receptionist they are a technician and need the admin password urgently to fix the server; this is blagging.',
        'A stranger at a cash machine stands close behind a customer to watch them type their PIN; this is shouldering.',
        'A staff member locks their screen whenever they leave their desk and shields the keypad when typing a PIN to prevent shouldering.'
      ],
      [
        ['blagging', 'A social engineering attack using a made-up story or false identity to persuade someone to give information or access.'],
        ['pretexting', 'Another name for blagging: creating a false pretext or scenario to obtain information.'],
        ['shouldering', 'Physically watching someone enter a password or PIN, or reading their screen over their shoulder.'],
        ['verify identity', 'Checking that a person is who they claim to be using an independent, trusted method.']
      ],
      [
        ['What is blagging?', 'using a fake story or identity to get information;made-up story;pretending', 'Blagging is using a false story or identity to persuade someone to give information or access.', 'A believable story.'],
        ['What is shouldering?', 'looking over someones shoulder;watching someones screen or PIN;shoulder surfing', 'Shouldering is physically watching someone type a PIN or reading their screen.', 'Watching over the shoulder.'],
        ['Give one way to prevent shouldering.', 'privacy screen;shield the keypad;lock the screen;stand close', 'Privacy screens, shielding the keypad and locking screens reduce shouldering.', 'Block the view.'],
        ['How can staff verify a caller who claims to be from IT?', 'call back on a known number;verify identity;check with manager', 'Verify identity using an independent known number, not the number the caller gives.', 'Do not trust the caller-supplied number.']
      ],
      [
        ['How many social engineering techniques are named: blagging and shouldering?', 2, 'There are 2 techniques named.', 0, '2', 'Blagging and shouldering.'],
        ['A shoulder surfer watches 6 people enter PINs and succeeds in 1. What percentage did they succeed in?', 16.7, '1/6 × 100 ≈ 16.7%.', 0.1, '16.7', 'Divide 1 by 6 and multiply by 100.']
      ],
      ['A person dressed as a delivery driver asks to enter a secure office without ID; which attack is this?', ['Blagging', 'Shouldering', 'Phishing', 'A DDoS attack'], 0, 'The attacker uses a false identity and story to gain physical access, which is blagging.', 'False identity and story.'],
      {
        p: 'Explain what blagging and shouldering are, and give one protection against each.',
        kp: [
          ['blagging uses a false story or identity to get information or access', ['false story', 'made-up story', 'pretend', 'false identity', 'fake identity', 'convince']],
          ['protection against blagging: verify caller identity or never give passwords', ['verify', 'call back', 'known number', 'never give password', 'challenge', 'identity']],
          ['shouldering is watching a PIN/password/screen over the shoulder', ['over the shoulder', 'watch', 'looking at screen', 'pin', 'password']],
          ['protection against shouldering: privacy screen/shield keypad/lock screen', ['privacy screen', 'shield', 'cover the keypad', 'lock screen', 'stand close']]
        ], min: 3,
        model: 'Blagging is using a false story or identity to persuade someone to give information or access. Protection is to verify the caller using a known, independent number and never reveal passwords. Shouldering is watching someone enter a PIN or read their screen over their shoulder. Protection includes privacy screens, shielding the keypad and locking screens when away.',
        w: 'Define both attacks and give a practical defence for each.',
        h: 'Blagging = fake story (verify identity); shouldering = watching (shield/private screen).'
      })
    ,
    L('malware-virus-trojan-spyware', '3.6.2.2', 'core',
      'Malware types: virus, trojan, spyware and more',
      'Describe common types of malware, how they spread and the damage they cause.',
      'Malware (malicious software) is any software designed to cause harm or gain unauthorised access. A virus attaches itself to a legitimate file or program and spreads when that file is executed, often needing human action. A worm is self-replicating malware that spreads across networks without user action, consuming bandwidth. A trojan disguises itself as useful software but performs malicious actions in the background, such as opening a backdoor. Ransomware encrypts files and demands payment for the key. Spyware secretly monitors activity; a keylogger records keystrokes to steal passwords and card details. Adware displays unwanted adverts, while a rootkit hides malware deep in the system and a botnet uses infected devices to launch attacks such as DDoS. Malware can arrive through email attachments, downloads, infected USB drives, malicious links or unpatched software.',
      [
        'A virus spreads when a user opens an infected email attachment and runs the attached program.',
        'A worm scans the network for unpatched computers and copies itself to them without anyone clicking anything.',
        'A trojan poses as a free game but secretly installs a keylogger that steals banking passwords.',
        'A keylogger records every keystroke on an infected computer, capturing usernames and passwords for the attacker.'
      ],
      [
        ['malware', 'Malicious software designed to damage a system, steal data or gain unauthorised access.'],
        ['virus', 'Malware attached to a file or program that spreads when the infected file is executed.'],
        ['trojan', 'Malware that pretends to be legitimate software while performing hidden malicious actions.'],
        ['spyware', 'Malware that secretly monitors user activity and collects information, including keyloggers.']
      ],
      [
        ['Which malware disguises itself as legitimate software?', 'trojan;Trojan horse', 'A trojan appears useful but hides malicious actions.', 'Think of the wooden horse.'],
        ['Which malware encrypts files and demands money?', 'ransomware', 'Ransomware encrypts files and demands payment for the decryption key.', 'Think ransom.'],
        ['Which malware records keystrokes?', 'keylogger;spyware;key logger', 'A keylogger records keystrokes to capture passwords and other data.', 'Records typing.'],
        ['Which malware copies itself across networks without user action?', 'worm', 'A worm self-replicates across networks without human action.', 'It crawls the network.']
      ],
      [
        ['How many malware types are described in the lesson: virus, worm, trojan, ransomware, spyware, keylogger, adware?', 7, 'The lesson names 7 types.', 0, '7', 'Count them.'],
        ['Ransomware encrypts 80 files on a drive and the user restores 30 from backup. How many files are still encrypted?', 50, '80 - 30 = 50 files still encrypted.', 0, '50', 'Subtract restored files.']
      ],
      ['Which type of malware spreads without the user opening a file or clicking a link?', ['Worm', 'Virus', 'Trojan', 'Adware'], 0, 'A worm self-replicates across networks without user action, while a virus normally needs an infected file to be run.', 'Self-replicating across networks.'],
      {
        p: 'Describe the difference between a virus, a trojan and ransomware.',
        kp: [
          ['virus attaches to a file and spreads when executed/needs user action', ['attaches', 'file', 'executed', 'user action', 'spreads when opened']],
          ['trojan disguises as legitimate/useful software', ['disguise', 'pretend', 'fake', 'useful', 'legitimate']],
          ['trojan performs hidden malicious actions such as backdoor', ['hidden', 'background', 'backdoor', 'malicious action']],
          ['ransomware encrypts files and demands payment', ['encrypt', 'lock', 'demand', 'payment', 'ransom', 'money']]
        ], min: 3,
        model: 'A virus attaches to a legitimate file and spreads when that infected file is executed. A trojan disguises itself as useful software but carries out hidden malicious actions such as creating a backdoor. Ransomware encrypts files and demands payment for the key to decrypt them.',
        w: 'Distinguish attachment/execution, disguise and encryption/demand for each type.',
        h: 'Virus = spreads with file; trojan = fake useful; ransomware = encrypts for money.',
        r: 'Virus spreads with infected files; trojan hides inside fake useful software; ransomware encrypts files and demands payment. Worms spread by themselves, spyware/keyloggers steal data.'
      }, { rich: true,
        analogy: 'Malware is like different kinds of burglars. A virus is a burglar hidden inside a parcel you bring into the house. A worm is a thief who copies keys and visits every house on the street by themselves. A trojan is a burglar dressed as a delivery driver you invite in. Ransomware is a thief who changes all the locks and demands money for the new keys. Spyware is someone quietly reading your diary.',
        formal: 'Step 1: identify how the malware spreads: needs a host file and user action (virus), self-replicates over a network (worm), disguised as useful software (trojan), or delivered by email/download/USB. Step 2: identify its action: encrypts files for ransom (ransomware), secretly monitors/records (spyware/keylogger), shows ads (adware), hides access (rootkit), or recruits the device into a botnet. Step 3: match the description to the correct malware type and explain the harm.',
        faded: {
          prompt: 'Complete the identification: malware arrives as a free antivirus tool but secretly installs a backdoor for attackers. Which malware type is it?',
          steps: ['The program pretends to be useful software the user wants.', 'Once installed, it performs hidden malicious actions in the background.', 'Malware disguised as legitimate software is called a...', 'Which type?'],
          answer: 'trojan', accept: ['trojan', 'trojan horse', 'a trojan'],
          hint: 'It comes from the story of the wooden horse.',
          why: 'A trojan disguises itself as legitimate, useful software while performing hidden malicious actions.'
        },
        misconception: 'cs-security-threat',
        reteach: 'Virus = attaches to files, spreads when executed. Worm = self-replicates across networks. Trojan = disguises as useful software. Ransomware = encrypts files for payment. Spyware/keylogger = secretly monitors and records.',
        teachBack: [
          'Malware is malicious software that harms systems or steals data.',
          'A virus spreads with an infected file, while a worm self-replicates across networks.',
          'A trojan pretends to be useful software but hides malicious actions.',
          'Ransomware encrypts files for payment, and spyware or keyloggers secretly collect data.'
        ]
      })
    ,
    L('malware-protection', '3.6.2.2', 'foundation',
      'Protecting against malware',
      'Describe measures that reduce the risk of malware: anti-malware, updates, safe behaviour, firewalls and backups.',
      'Protection against malware uses several measures together. Anti-malware (antivirus) software scans files, downloads and memory for known malware signatures and suspicious behaviour, quarantining or deleting threats; it must be kept updated to recognise new malware. Operating system and application updates patch security vulnerabilities that malware exploits. A firewall blocks suspicious network connections. Users should avoid opening unexpected attachments or clicking links, download software only from official sources and avoid pirated software. Devices should run with standard user accounts rather than administrator rights where possible, and USB drives should be scanned. Regular offline backups mean ransomware victims can restore files without paying. Network monitoring and employee training add further layers.',
      [
        'Anti-malware software quarantines a suspicious email attachment before the user can open it.',
        'Installing the latest Windows security patch closes a vulnerability that ransomware was using to spread.',
        'Keeping a backup on a disconnected external drive lets a company restore encrypted files after a ransomware attack.'
      ],
      [
        ['anti-malware', 'Software that detects, blocks and removes malicious software using signatures and behaviour analysis.'],
        ['security patch', 'An update that fixes a known vulnerability in software.'],
        ['quarantine', 'Isolating a suspicious file so it cannot run while keeping it for inspection or deletion.'],
        ['offline backup', 'A backup kept disconnected from the network so malware such as ransomware cannot encrypt it.']
      ],
      [
        ['What software detects and removes malware?', 'anti-malware;antivirus;anti virus', 'Anti-malware/antivirus software scans for and removes malicious software.', 'Anti-virus.'],
        ['Why must anti-malware be updated?', 'to recognise new malware;new threats;new signatures', 'Updates add signatures and rules for newly discovered malware.', 'New malware appears constantly.'],
        ['Why should software be updated?', 'to patch vulnerabilities;fix security holes;security patches', 'Updates fix vulnerabilities that attackers could exploit.', 'Patches fix weaknesses.'],
        ['Why is an offline backup useful against ransomware?', 'files can be restored without paying;ransomware cannot encrypt a disconnected backup;restore files', 'A disconnected backup cannot be encrypted by ransomware, so files can be restored.', 'Attackers cannot reach it.']
      ],
      [
        ['How many protections are named: anti-malware, updates and backups?', 3, 'There are 3 measures named.', 0, '3', 'Count them.'],
        ['A backup runs once a week. How many backups are made in 4 weeks?', 4, '4 × 1 = 4 backups.', 0, '4', 'One per week.']
      ],
      ['Which action best reduces the risk of malware from email?', ['Do not open unexpected attachments and scan them with anti-malware', 'Forward the attachment to friends', 'Disable all software updates', 'Turn off the firewall'], 0, 'Unexpected attachments are a common malware route; users should not open them and should scan files with up-to-date anti-malware.', 'Think email attachments.'],
      {
        p: 'Describe two measures that can protect a computer from malware.',
        kp: [
          ['anti-malware/antivirus scans and removes malware and is kept updated', ['anti-malware', 'antivirus', 'anti virus', 'scans', 'removes', 'updated']],
          ['updates/patches fix vulnerabilities', ['update', 'patch', 'fix vulnerabilities', 'security update']],
          ['user behaviour: avoid suspicious links/attachments, official downloads', ['suspicious', 'attachment', 'link', 'official', 'piracy', 'pirated']],
          ['firewall or backups or standard user account', ['firewall', 'backup', 'standard user', 'least privilege', 'usb']]
        ], min: 2,
        model: 'Anti-malware software scans files and memory for malware and removes or quarantines threats, and it should be updated regularly. Installing software updates patches vulnerabilities that malware could exploit. Users should also avoid opening unexpected attachments or downloading software from unofficial sites.',
        w: 'Name two measures and say how each reduces malware risk.',
        h: 'Choose anti-malware, updates, safe user behaviour, firewall or backups.'
      })
    ,
    L('other-cyber-threats', '3.6.1', 'core',
      'Other cyber threats: hacking, DDoS, interception and SQL injection',
      'Describe hacking, DDoS attacks, data interception, SQL injection and brute-force attacks and their effects.',
      'Beyond malware and social engineering, other common threats include hacking, DDoS, data interception, SQL injection and brute-force attacks. Hacking is gaining unauthorised access to a system, often by exploiting weak passwords or unpatched software; motives include theft, disruption or challenge. A distributed denial-of-service (DDoS) attack floods a server or network with traffic from many infected devices, making it unavailable to legitimate users. Data interception means capturing data as it travels, for example packet sniffing on an unsecured Wi-Fi network, which encryption defeats. SQL injection inserts malicious SQL through unchecked input fields to view, change or delete database data; validation and parameterised queries prevent it. A brute-force attack tries many passwords or keys until one works, so strong passwords, lockouts and rate limiting help.',
      [
        'A botnet of thousands of infected cameras sends huge numbers of requests to an online shop, making it slow or unavailable (DDoS).',
        'An attacker enters \' OR 1=1 -- into a login field and accesses all records because the input was not validated (SQL injection).',
        'Packet-sniffing software on an open Wi-Fi network captures usernames and passwords sent without HTTPS encryption (data interception).'
      ],
      [
        ['hacking', 'Gaining unauthorised access to a computer system or network.'],
        ['DDoS attack', 'Distributed denial-of-service: flooding a service with traffic from many devices so legitimate users cannot access it.'],
        ['data interception', 'Capturing data while it is transmitted over a network, such as using a packet sniffer on unsecured Wi-Fi.'],
        ['SQL injection', 'Inserting malicious SQL code through unvalidated input fields to access or damage a database.']
      ],
      [
        ['What does DDoS stand for?', 'distributed denial of service;distributed denial-of-service', 'DDoS means distributed denial of service.', 'Flooding a service from many devices.'],
        ['What is the aim of a DDoS attack?', 'make a service unavailable;flood with traffic;overload a server', 'A DDoS attack floods a service so legitimate users cannot use it.', 'Denial of service.'],
        ['Which threat captures data while it is transmitted?', 'data interception;packet sniffing;eavesdropping', 'Data interception captures data in transit, such as packet sniffing.', 'Intercepting traffic.'],
        ['Which threat inserts malicious SQL through an input field?', 'SQL injection;SQLi', 'SQL injection sends malicious SQL through unvalidated input fields.', 'Database query through a form.']
      ],
      [
        ['How many devices in a 2,000-device botnet are not attacking? If 1,600 attack, how many do not?', 400, '2,000 - 1,600 = 400 devices do not attack.', 0, '400', 'Subtract attacking devices.'],
        ['A brute-force tool tries 100 passwords per second. How many does it try in 30 seconds?', 3000, '100 × 30 = 3,000 attempts.', 0, '3000', 'Multiply rate by time.']
      ],
      ['Which measure best prevents SQL injection?', ['Validating input and using parameterised queries', 'Installing a faster CPU', 'Using a shorter password', 'Turning off backups'], 0, 'Validating input and using parameterised queries stops malicious SQL being treated as commands.', 'Stop input being treated as SQL code.'],
      {
        p: 'Explain what a DDoS attack is and describe its effect on a website.',
        kp: [
          ['many infected devices/botnet send traffic simultaneously', ['many devices', 'botnet', 'multiple devices', 'several devices', 'flood']],
          ['large amount of traffic/requests overwhelms the server or network', ['overwhelm', 'flood', 'huge amount', 'too many requests', 'overload']],
          ['legitimate users cannot access the service', ['cannot access', 'unavailable', 'denied', 'slow', 'legitimate users']],
          ['effect: lost sales or reputation or downtime', ['lost sales', 'downtime', 'reputation', 'loss of business', 'unavailable']]
        ], min: 3,
        model: 'A DDoS attack uses a botnet of many infected devices to send a huge amount of traffic to a server at the same time, overwhelming it. Legitimate users then cannot access the website or find it very slow, causing downtime, lost sales and reputational damage.',
        w: 'Mention many devices flooding a server so real users cannot access it.',
        h: 'Botnet floods the server; legitimate users are denied service.'
      })
    ,
    L('pharming-removable-media', '3.6.2.1', 'core',
      'Pharming and removable media threats',
      'Explain pharming and how removable media such as USB drives can spread malware.',
      'Pharming is a social engineering attack that redirects users to a fake website without them noticing. It can be done by malware changing the hosts file or DNS settings on the victim\'s computer, or by poisoning DNS servers, so typing the correct web address still sends the user to the attacker\'s site. Unlike phishing, the user may not click a suspicious link; the redirection happens automatically. Signs include certificate warnings, missing padlock icons and unusual website layouts. Removable media such as USB flash drives, external hard drives and memory cards can carry malware. An attacker may leave an infected USB drive in a car park hoping someone plugs it in, or malware can spread when files are copied between machines. Protection includes HTTPS and checking the URL and certificate, updating software, disabling autorun, scanning removable drives and following clear-desk policies.',
      [
        'After a DNS poisoning attack, typing the bank\'s correct address leads to a lookalike site that steals login details (pharming).',
        'An attacker leaves USB drives labelled "Exam answers" outside a school; a curious student plugs one in and infects the network.',
        'A browser shows a certificate warning on a supposedly secure site, which may indicate pharming or an intercepted connection.'
      ],
      [
        ['pharming', 'Redirecting a user to a fake website by altering DNS or hosts settings, without needing a suspicious link click.'],
        ['DNS poisoning', 'Changing DNS records so a domain name resolves to the attacker\'s IP address.'],
        ['removable media', 'Portable storage such as USB flash drives, external hard drives and memory cards.'],
        ['autorun', 'A feature that automatically runs programs from inserted media; disabling it reduces USB malware risk.']
      ],
      [
        ['What is pharming?', 'redirecting to a fake website;fake website redirection;redirects users to fake site', 'Pharming redirects users to a fake website by changing DNS or hosts settings.', 'Automatic redirection.'],
        ['How does pharming differ from phishing?', 'no suspicious link click needed;automatic redirection;user types correct address', 'With pharming the user can type the correct address and still be redirected automatically.', 'No link is clicked.'],
        ['How can malware spread via USB?', 'infected USB plugged in;copying infected files;autorun', 'An infected USB drive can transfer malware when plugged into a computer.', 'Physical drive.'],
        ['Which browser indicator helps detect a fake site?', 'padlock;HTTPS;certificate;certificate warning', 'A valid HTTPS certificate and padlock help confirm the site is genuine; warnings are a red flag.', 'Look for the padlock.']
      ],
      [
        ['How many attack types are named: pharming and removable media?', 2, 'There are 2 attack routes named.', 0, '2', 'Pharming and USB media.'],
        ['A company finds 3 infected USB drives out of 20 left in a car park. What percentage is that?', 15, '3 / 20 × 100 = 15%.', 0, '15', '3 out of 20 is 15 out of 100.']
      ],
      ['Why is pharming harder for a user to spot than a phishing email?', ['The user types the correct address but is redirected automatically to a fake site', 'It only happens on computers without screens', 'It always sends an obvious email first', 'It changes the user\'s keyboard language'], 0, 'Pharming changes DNS or hosts settings so the correct address opens a fake site automatically, without a suspicious link.', 'Correct address, fake destination.'],
      {
        p: 'Explain what pharming is and describe one way to reduce the risk of malware from removable media.',
        kp: [
          ['pharming redirects users to a fake website', ['redirect', 'fake website', 'fake site', 'lookalike']],
          ['caused by changing DNS/hosts settings or DNS poisoning', ['dns', 'hosts file', 'hosts', 'domain name']],
          ['removable media protection: scan USB drives with anti-malware', ['scan', 'anti-malware', 'antivirus', 'check usb']],
          ['disable autorun or block/only allow approved removable media or clear desk policy', ['autorun', 'auto-run', 'disable', 'block', 'policy', 'approved', 'clear desk']]
        ], min: 3,
        model: 'Pharming redirects a user to a fake website by changing DNS or hosts settings, so even typing the correct address can open the attacker\'s site. To reduce malware risk from removable media, scan USB drives with up-to-date anti-malware before opening files, disable autorun and block or restrict unauthorised removable devices.',
        w: 'Define pharming via DNS/hosts redirection and give a USB protection measure.',
        h: 'Pharming = DNS/hosts redirect to fake site; USB = scan, disable autorun, restrict devices.'
      })
    ,
    L('penetration-testing', '3.6.3', 'core',
      'Penetration testing and network forensics',
      'Explain the purpose of penetration testing and network forensics in finding and investigating security weaknesses.',
      'Penetration testing (pen testing) is authorised testing of a system to find security weaknesses before attackers do. Testers may act as a black-box tester with no internal knowledge, a white-box tester with full knowledge of the system, or a grey-box tester with partial knowledge. They probe for weak passwords, unpatched software, misconfigured firewalls and insecure web forms, then report findings so they can be fixed. Pen testing is legal only with written permission from the system owner. Network forensics is the capture and analysis of network traffic and logs to investigate security incidents, find how an attacker got in, determine what data was affected and gather evidence. Tools include packet analyzers, log analysis and monitoring systems. Both help organisations improve defences and meet legal duties after a breach.',
      [
        'A bank hires a pen tester who tries to guess passwords and exploit an old web server; the report lists fixes before criminals find the flaws.',
        'A white-box tester is given network diagrams, source code and admin access to find deeper logic flaws.',
        'After a breach, network forensics examines firewall and server logs to trace the attacker\'s IP address and the files accessed.'
      ],
      [
        ['penetration testing', 'Authorised simulated attacks on a system to find vulnerabilities before real attackers exploit them.'],
        ['white-box testing', 'Penetration testing where the tester has full knowledge of the system, including code and network details.'],
        ['black-box testing', 'Penetration testing where the tester has no prior knowledge of the internal system.'],
        ['network forensics', 'Capturing and analysing network traffic and logs to investigate security incidents and gather evidence.']
      ],
      [
        ['What is penetration testing?', 'authorised testing to find weaknesses;simulated attack;testing security with permission', 'Penetration testing is authorised simulated attacking to find vulnerabilities.', 'Authorised hacking.'],
        ['Why must pen testing have written permission?', 'otherwise it is illegal;to avoid breaking the law;it is unauthorised access', 'Testing without permission is illegal unauthorised access under computer misuse law.', 'Legal authorisation.'],
        ['What is black-box pen testing?', 'tester has no internal knowledge;no prior knowledge;no information', 'A black-box tester is given no internal information about the system.', 'No inside knowledge.'],
        ['What is network forensics used for?', 'investigating security incidents;analysing traffic and logs;finding how an attack happened', 'Network forensics analyses traffic and logs to investigate incidents and gather evidence.', 'Investigate after an incident.']
      ],
      [
        ['How many pen testing types are named: black-box, white-box and grey-box?', 3, 'There are 3 pen testing types named.', 0, '3', 'Black, white and grey.'],
        ['A pen test finds 12 vulnerabilities and 9 are fixed. How many remain?', 3, '12 - 9 = 3 vulnerabilities remain.', 0, '3', 'Subtract fixed from found.']
      ],
      ['Which is the main benefit of penetration testing?', ['Weaknesses are found and fixed before real attackers exploit them', 'It makes the computer faster', 'It removes the need for passwords', 'It guarantees a system can never be hacked'], 0, 'Pen testing finds vulnerabilities early so the organisation can fix them before attackers use them.', 'Find weaknesses first.'],
      {
        p: 'Explain the purpose of penetration testing and why written permission is required.',
        kp: [
          ['pen testing simulates attacks to find vulnerabilities', ['simulate', 'find vulnerabilities', 'find weaknesses', 'test security']],
          ['findings reported so weaknesses can be fixed before attackers exploit them', ['fix', 'report', 'before attackers', 'before criminals', 'improve']],
          ['without permission it is unauthorised access / illegal', ['illegal', 'unauthorised', 'unauthorized', 'computer misuse', 'break the law']],
          ['written permission defines scope and protects tester and organisation', ['written permission', 'authorisation', 'authorization', 'consent', 'scope']]
        ], min: 3,
        model: 'Penetration testing simulates attacks on a system to find vulnerabilities before real attackers do, and the findings are reported so the organisation can fix them. Written permission is required because testing without authorisation is illegal unauthorised access, and it defines the scope of what testers may do.',
        w: 'Mention finding weaknesses early and legal authorisation.',
        h: 'Authorised simulated attack to find flaws early; without permission it is illegal.'
      })
    ,
    L('security-biometrics-passwords', '3.6.3', 'foundation',
      'Passwords, biometrics and multi-factor authentication',
      'Compare passwords and biometric methods and explain how strong authentication protects accounts.',
      'Authentication proves a user is who they claim to be. Passwords are the most common method; strong passwords are long, use a mix of characters, avoid dictionary words and personal details, and are unique to each site. A password manager helps store many strong passwords. Passwords can be stolen by phishing, keyloggers, brute force or guessing, so systems limit login attempts and salt and hash stored passwords. Biometrics use physical characteristics such as fingerprints, facial recognition, iris scans, voice or vein patterns. They are convenient because users cannot forget them and they are hard to copy, but they cannot be changed once compromised, may fail for some users or injuries, cost more to implement and raise privacy concerns about storing biometric data. Multi-factor authentication combines something you know (password) with something you have (phone code or token) or something you are (biometric).',
      [
        'A fingerprint scanner on a phone lets the owner unlock it quickly without typing a password.',
        'A system locks an account for 15 minutes after five wrong password attempts to slow down brute-force guessing.',
        'A bank asks for a password plus a one-time code sent to the customer\'s phone, which is multi-factor authentication.'
      ],
      [
        ['authentication', 'The process of proving that a user is who they claim to be.'],
        ['biometrics', 'Authentication using unique physical characteristics such as fingerprints, face, iris or voice.'],
        ['strong password', 'A long, unique password using mixed characters that is difficult to guess or brute-force.'],
        ['multi-factor authentication', 'Using two or more different authentication factors, such as a password plus a phone code.']
      ],
      [
        ['Name one biometric method.', 'fingerprint;facial recognition;face;iris;voice;vein', 'Biometrics include fingerprints, facial recognition, iris scans and voice.', 'Body characteristics.'],
        ['Give one advantage of biometrics.', 'cannot forget it;hard to copy;convenient;hard to steal', 'Biometrics are convenient and difficult to copy or forget.', 'Think convenience or copying.'],
        ['Give one disadvantage of biometrics.', 'cannot be changed;privacy concerns;cost;can fail;injury', 'Biometric data cannot be changed if compromised and raises privacy concerns.', 'Think what happens if leaked.'],
        ['What is multi-factor authentication?', 'two or more factors;password plus code;more than one type of evidence', 'MFA requires two or more different factors, such as a password and a phone code.', 'More than one proof.']
      ],
      [
        ['How many factors are required for multi-factor authentication at minimum?', 2, 'Multi-factor needs at least 2 different factors.', 0, '2', 'Multi means more than one.'],
        ['A system locks an account after 5 attempts. How many more attempts are allowed after 2 failed attempts?', 3, '5 - 2 = 3 attempts remain.', 0, '3', 'Subtract used attempts.']
      ],
      ['Which is a disadvantage of using fingerprints for authentication?', ['A fingerprint cannot be changed if it is copied', 'Users often forget their fingerprints', 'Fingerprints are easy to guess', 'Fingerprint scanners need no hardware'], 0, 'If biometric data is compromised it cannot be reset like a password, which is a key disadvantage.', 'Cannot be reset.'],
      {
        p: 'Give one advantage and one disadvantage of biometric authentication compared with passwords.',
        kp: [
          ['advantage: cannot be forgotten or lost', ['forget', 'lost', 'remember']],
          ['advantage: hard to copy/guess or convenient or faster', ['hard to copy', 'difficult to copy', 'hard to guess', 'convenient', 'faster', 'unique']],
          ['disadvantage: cannot be changed if compromised', ['cannot be changed', 'can not be changed', 'compromised', 'reset']],
          ['disadvantage: cost, failure, injury or privacy concerns', ['cost', 'expensive', 'fail', 'injur', 'privacy', 'false accept', 'false reject', 'hardware']]
        ], min: 3,
        model: 'An advantage of biometrics is that users cannot forget or lose their fingerprint and it is hard to copy, so it is convenient and secure. A disadvantage is that biometric data cannot be changed if compromised, and scanners can be expensive, fail for some users or raise privacy concerns.',
        w: 'Contrast convenience/uniqueness with inability to reset and practical drawbacks.',
        h: 'Cannot forget -> advantage; cannot change if stolen -> disadvantage.'
      })
    ,
    L('security-captcha-email-updates', '3.6.3', 'foundation',
      'CAPTCHA, email confirmation and automatic updates',
      'Describe how CAPTCHA, email confirmation, automatic updates and other controls help protect accounts and systems.',
      'Several simple controls reduce common attacks. CAPTCHA and reCAPTCHA present tasks that humans find easy but automated bots find hard, such as selecting traffic lights or typing distorted text; they reduce automated form submissions, fake account creation and brute-force attacks. Email confirmation sends a link or code to the user\'s registered email to verify that the account belongs to them and to confirm sensitive actions such as password resets or purchases. Automatic updates install security patches as soon as they are available, closing vulnerabilities before attackers exploit them. Other controls include account lockout after failed logins, access levels so users only reach the data they need, encryption of stored and transmitted data, firewalls, anti-malware and regular backups. Together these make an attack much harder and limit the damage if one control fails.',
      [
        'A signup form asks the user to tick "I am not a robot" and select images containing buses before allowing account creation.',
        'A website emails a verification link to a new user; the account is only activated after the link is clicked.',
        'Automatic updates download and install operating-system patches overnight without the user needing to remember.'
      ],
      [
        ['CAPTCHA', 'A challenge designed to distinguish humans from automated bots and reduce spam or automated attacks.'],
        ['email confirmation', 'Sending a link or code to a registered email address to verify identity or approve an action.'],
        ['automatic update', 'Software that downloads and installs security patches automatically.'],
        ['account lockout', 'Temporarily blocking login after a set number of failed password attempts to stop brute-force attacks.']
      ],
      [
        ['What does CAPTCHA help prevent?', 'automated bots;spam;fake accounts;brute force', 'CAPTCHA challenges stop automated programs from submitting forms or creating accounts.', 'Bots.'],
        ['What is the purpose of email confirmation?', 'verify the account belongs to the user;prove email ownership;confirm identity', 'Email confirmation verifies that the user controls the email address.', 'Prove they own the inbox.'],
        ['Why are automatic updates useful?', 'install security patches quickly;fix vulnerabilities automatically;keep systems patched', 'Automatic updates patch vulnerabilities promptly without relying on the user.', 'Patches applied quickly.'],
        ['What happens during account lockout?', 'login is temporarily blocked after failed attempts;account locked;blocked after wrong passwords', 'Account lockout blocks further login attempts for a time after repeated failures.', 'It stops brute force.']
      ],
      [
        ['How many controls are named: CAPTCHA, email confirmation and automatic updates?', 3, 'There are 3 controls named.', 0, '3', 'Count them.'],
        ['An account locks after 3 failed attempts. A user fails twice, then enters the correct password. How many failures remain before lockout?', 1, '3 - 2 = 1 more failed attempt would trigger lockout.', 0, '1', 'Subtract 2 from 3.']
      ],
      ['Why does CAPTCHA help stop brute-force password attacks?', ['It makes automated repeated attempts difficult because the program cannot easily solve the human challenge', 'It makes passwords shorter', 'It disables encryption', 'It increases network speed'], 0, 'CAPTCHA forces a human-style challenge that bots struggle to solve, slowing or blocking automated repeated login attempts.', 'Bots cannot easily solve the challenge.'],
      {
        p: 'Explain how CAPTCHA and email confirmation each help protect an online account.',
        kp: [
          ['CAPTCHA is a challenge that distinguishes humans from bots', ['human', 'bot', 'robot', 'automated', 'challenge']],
          ['CAPTCHA stops automated form submissions/brute force/fake accounts', ['automated', 'brute force', 'fake account', 'spam', 'repeated attempts']],
          ['email confirmation sends link/code to registered email', ['link', 'code', 'registered email', 'email address']],
          ['email confirmation proves the user owns the email/verifies identity or approves action', ['proves', 'verify', 'confirms', 'belongs to', 'owns']]
        ], min: 3,
        model: 'CAPTCHA presents a challenge that humans can solve but bots find difficult, which stops automated form submissions, fake account creation and brute-force attempts. Email confirmation sends a link or code to the registered email address, proving the user owns that inbox before the account is activated or a sensitive action is allowed.',
        w: 'Link CAPTCHA to blocking bots and email confirmation to proving ownership of the inbox.',
        h: 'CAPTCHA = human challenge blocks bots; email link/code = proves account owner.'
      })
    ,
    L('layered-security-exam-practice', '3.6.3', 'stretch',
      'Layered security and exam practice',
      'Apply several security controls to a scenario and justify how each one reduces a specific risk.',
      'Effective security is layered: several independent controls protect the same system so that if one fails, others still reduce the risk. For any scenario, identify the assets, the likely threats and the vulnerabilities, then choose controls that match. For example, a school network might use a firewall to block unauthorised incoming connections, encryption (HTTPS/WPA3) to protect data in transit, strong passwords with multi-factor authentication and account lockout to protect accounts, access levels so students cannot change exam data, automatic updates to patch vulnerabilities, anti-malware on devices, regular offline backups against ransomware, and user training to reduce phishing and blagging success. In exam answers, name the control, say what it does and link it to the specific threat in the scenario; vague answers such as "make it secure" gain no marks.',
      [
        'For a school against phishing: train staff to recognise phishing, use email filtering and enable MFA on accounts.',
        'For a hospital against ransomware: keep offline backups, apply automatic updates and restrict access levels so staff only reach needed records.',
        'For a public Wi-Fi user: connect through a VPN or HTTPS and avoid online banking on unsecured Wi-Fi to prevent data interception.',
        'For a bank defending against brute force: enforce strong passwords, limit failed login attempts and enable multi-factor authentication.'
      ],
      [
        ['layered security', 'Using several independent security controls together so that no single failure compromises the system.'],
        ['least privilege', 'Giving users only the minimum access rights they need to do their job.'],
        ['user training', 'Educating users about threats such as phishing, blagging and weak passwords so they avoid risky actions.'],
        ['risk assessment', 'Identifying assets, threats and vulnerabilities and choosing controls that reduce the risk to an acceptable level.']
      ],
      [
        ['What does layered security mean?', 'using several controls together;multiple defences;more than one protection', 'Layered security uses several independent controls so one failure does not expose everything.', 'Defence in depth.'],
        ['What is least privilege?', 'giving only the access needed;minimum access rights;only needed permissions', 'Least privilege means users get only the access they need for their job.', 'Minimum necessary access.'],
        ['Why is user training part of security?', 'reduces phishing and blagging;users avoid risky actions;people are a weakness', 'Training helps users recognise and avoid social engineering and risky behaviour.', 'People can be tricked.'],
        ['What should an exam answer link a control to?', 'the specific threat in the scenario;the scenario;the risk', 'Link each control to the specific threat and scenario in the question.', 'Use the scenario details.']
      ],
      [
        ['A school chooses 4 controls: firewall, MFA, offline backup and staff training. How many layers is that?', 4, 'Each control is one layer, so 4 layers.', 0, '4', 'Count the controls.'],
        ['A risk assessment lists 6 risks and 2 are accepted without action. How many need controls?', 4, '6 - 2 = 4 risks need controls.', 0, '4', 'Subtract accepted risks.']
      ],
      ['Which set of controls best protects a school network against both phishing and ransomware?', ['MFA and staff training plus offline backups and anti-malware', 'A faster internet connection and larger monitors', 'Sharing one administrator password with all staff', 'Turning off all software updates'], 0, 'MFA and training reduce phishing success, while offline backups and anti-malware reduce ransomware damage.', 'Match each threat to its control.'],
      {
        p: 'A company stores customer data online. Describe two security controls it should use and explain how each reduces a specific risk.',
        kp: [
          ['control 1 named with mechanism (firewall, encryption, MFA, access levels, updates, anti-malware, backups)', ['firewall', 'encryption', 'https', 'mfa', 'multi-factor', 'access level', 'least privilege', 'update', 'patch', 'anti-malware', 'backup']],
          ['linked risk 1 (hacking, interception, phishing, malware, ransomware)', ['hacking', 'intercept', 'phishing', 'malware', 'ransomware', 'unauthorised', 'unauthorized']],
          ['control 2 named with mechanism', ['firewall', 'encryption', 'https', 'mfa', 'multi-factor', 'access level', 'least privilege', 'update', 'patch', 'anti-malware', 'backup']],
          ['linked risk 2 and clear explanation', ['hacking', 'intercept', 'phishing', 'malware', 'ransomware', 'insider', 'unauthorised', 'unauthorized']]
        ], min: 3,
        model: 'The company should use encryption such as HTTPS to protect customer data in transit, so data interception or packet sniffing cannot reveal it. It should also use multi-factor authentication and access levels, so even if a password is phished an attacker cannot easily log in or reach data beyond that user\'s permissions. Offline backups and anti-malware reduce the impact of ransomware.',
        w: 'Name two controls, state the mechanism and link each to a specific risk.',
        h: 'Pick two: encryption against interception, MFA against phishing, access levels against insider/compromised accounts, backups against ransomware.',
        r: 'For each control, state what it does and which threat it stops: firewall = traffic filtering; encryption = unreadable intercepted data; MFA = stolen password alone is not enough; access levels = limits damage; updates = closes vulnerabilities; backups = restores after ransomware.'
      }, { rich: true,
        analogy: 'Layered security is like protecting a castle. A moat (firewall) stops attackers reaching the walls. A locked gate with a guard checking ID (authentication and access levels) controls who enters. Important documents are kept in a cipher (encryption). Guards are trained to spot disguised intruders (user training). Copies of records are stored in a separate safe town (offline backups) so a fire or raid does not destroy everything.',
        formal: 'Step 1: identify the asset (customer data, exam records, website). Step 2: identify likely threats and vulnerabilities from the scenario (phishing, malware, weak passwords, unpatched software, unsecured Wi-Fi). Step 3: choose a specific control for each threat: firewall, encryption, MFA, account lockout, access levels/least privilege, automatic updates, anti-malware, offline backups, user training. Step 4: explain the mechanism ("X does Y"). Step 5: link back to the scenario ("so an attacker cannot..."). Step 6: state that layers reduce risk because one failure does not expose everything.',
        faded: {
          prompt: 'Complete the answer: a company fears ransomware encrypting customer data. Which control ensures it can restore data without paying: automatic updates or offline backups?',
          steps: ['Ransomware encrypts files and demands payment.', 'Updates reduce the chance of infection but cannot recover encrypted files.', 'A backup copy that is disconnected cannot be encrypted by the ransomware.', 'So which control restores the data?'],
          answer: 'offline backups', accept: ['offline backups', 'backups', 'backup', 'offline backup'],
          hint: 'It is a copy kept separate from the network.',
          why: 'Offline backups are disconnected, so ransomware cannot encrypt them and the company can restore its files.'
        },
        misconception: 'cs-security-threat',
        reteach: 'Match each threat to a control: firewall for unwanted traffic, encryption for interception, MFA/passwords/lockout for account attacks, access levels for limiting damage, updates for vulnerabilities, anti-malware for malware, offline backups for ransomware, training for social engineering.',
        teachBack: [
          'Layered security uses several independent controls so one failure does not expose the system.',
          'Each control should be linked to a specific threat and scenario.',
          'Encryption, MFA, access levels, updates, anti-malware and backups cover different threats.',
          'User training reduces social engineering such as phishing and blagging.'
        ]
      })
  ];
});
