/* AQA GCSE Computer Science 8525 course data: Fundamentals of computer networks (3.5). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'networks', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('network-definition-advantages', '3.5', 'foundation',
      'What a network is: advantages and disadvantages',
      'Define a computer network and explain the advantages and disadvantages of connecting computers together.',
      'A computer network is two or more devices connected together so they can share data, resources and services. A standalone computer works alone; a networked computer can communicate with others. Advantages include sharing hardware such as printers and scanners, sharing software and files, sharing an internet connection, fast communication through email and messaging, central backup of files and easier collaboration. Disadvantages include the cost of network hardware and setup, the need for specialist staff to manage the network, a greater risk from malware and hacking because many devices are connected, and the risk of losing work if the network or server fails. Performance can also slow down when many users access the network at once.',
      [
        'Ten computers sharing one laser printer is cheaper than buying ten printers, showing hardware sharing.',
        'Files stored on a central server can be backed up in one place, protecting all users on the network.',
        'If a school network goes down, teachers and students may not be able to access shared files or the internet.'
      ],
      [
        ['computer network', 'Two or more devices connected together to share data, hardware and services.'],
        ['standalone computer', 'A computer that is not connected to a network and works independently.'],
        ['resource sharing', 'Sharing hardware such as printers or an internet connection between networked devices.'],
        ['central backup', 'Storing and backing up files in one central location, such as a server, for all network users.']
      ],
      [
        ['What is a computer network?', 'two or more connected devices;devices connected together;connected computers', 'A network is two or more devices connected to share data and resources.', 'Connected devices.'],
        ['Name one advantage of a network.', 'sharing hardware;sharing files;sharing software;communication;central backup;sharing internet', 'Networks let users share hardware, files, software, internet and communicate.', 'Think sharing.'],
        ['Name one disadvantage of a network.', 'cost;viruses;hacking;needs specialist staff;server failure;slower', 'Disadvantages include setup cost, malware risk, security risk and dependence on the network.', 'Think cost or security.'],
        ['What is a standalone computer?', 'a computer not connected to a network;not connected;independent computer', 'A standalone computer is not connected to a network.', 'It works alone.']
      ],
      [
        ['A network connects 8 computers and 1 shared printer. How many devices are connected in total?', 9, '8 computers + 1 printer = 9 devices.', 0, '9', 'Add the printer.'],
        ['One shared printer costs 300 instead of 5 printers at 200 each. How much is saved?', 700, '5 × 200 = 1,000; 1,000 - 300 = 700 saved.', 0, '700', 'Compare 1,000 with 300.']
      ],
      ['Which of these is an advantage of networking computers?', ['Users can share one printer and an internet connection', 'No computer can ever get a virus', 'There is no setup cost', 'Data can never be lost if a server fails'], 0, 'Sharing hardware such as a printer and an internet connection reduces cost and is a key advantage.', 'Think sharing resources.'],
      {
        p: 'Explain one advantage and one disadvantage of connecting school computers into a network.',
        kp: [
          ['advantage: sharing hardware/files/software/internet', ['share hardware', 'share files', 'share a printer', 'share software', 'internet', 'central backup']],
          ['advantage: communication or collaboration or central management', ['communicate', 'collaborate', 'central backup', 'managed centrally', 'email']],
          ['disadvantage: malware/virus/hacking risk', ['virus', 'malware', 'hacking', 'hacker', 'security risk']],
          ['disadvantage: cost/specialist staff/dependence on server', ['cost', 'expensive', 'specialist', 'technician', 'server fails', 'network fails', 'dependence']]
        ], min: 3,
        model: 'An advantage is that users can share resources such as a printer, files and an internet connection, saving money and enabling collaboration. A disadvantage is that malware and hacking can spread more easily across connected computers, and the network may be expensive to set up and requires specialist staff to maintain.',
        w: 'Give one clear benefit and one clear drawback for a school network.',
        h: 'Benefit: sharing or communication. Drawback: cost, security or network failure.'
      })
    ,
    L('pan-lan-wan', '3.5', 'foundation',
      'PAN, LAN and WAN',
      'Define and compare personal area networks, local area networks and wide area networks with examples.',
      'Networks are classified by their size and coverage. A personal area network (PAN) connects devices close to one person, usually within about 10 metres, for example a phone linked to wireless earbuds or a smartwatch by Bluetooth. A local area network (LAN) connects devices in one geographic area such as a home, school or office, using hardware owned by the organisation, often through a switch and Wi-Fi access points. A wide area network (WAN) connects devices or LANs over a large geographic area such as a city, country or the world. The internet is the largest WAN, and a company with offices in different cities uses a WAN. WANs often use infrastructure leased from telecommunications companies, such as fibre-optic cables and satellites.',
      [
        'A student\'s phone connected to wireless earbuds forms a PAN.',
        'A school where every classroom computer connects to the same switch and server forms a LAN.',
        'A bank linking branches in London, New York and Tokyo uses a WAN, and the internet is the largest WAN.'
      ],
      [
        ['PAN', 'Personal area network: a small network around one person, often Bluetooth, covering a few metres.'],
        ['LAN', 'Local area network: a network covering one site such as a home, office or school.'],
        ['WAN', 'Wide area network: a network covering a large geographical area, often connecting LANs; the internet is a WAN.'],
        ['geographic coverage', 'The area over which a network extends, which determines whether it is a PAN, LAN or WAN.']
      ],
      [
        ['Which network type covers one person and a few metres?', 'PAN;personal area network', 'A PAN covers devices around one person, such as earbuds and a phone.', 'Personal.'],
        ['Which network type covers a school site?', 'LAN;local area network', 'A LAN covers one site such as a school, home or office.', 'Local.'],
        ['Which network type covers a country or the world?', 'WAN;wide area network', 'A WAN covers a wide geographic area; the internet is the largest WAN.', 'Wide.'],
        ['Give an example of a PAN connection.', 'phone to earbuds;Bluetooth earbuds;smartwatch;phone to smartwatch', 'A phone connected to wireless earbuds or a smartwatch by Bluetooth is a PAN.', 'Devices on one person.']
      ],
      [
        ['A company has 3 offices connected by one WAN. How many LANs does that WAN connect?', 3, 'The WAN connects the 3 office LANs.', 0, '3', 'One LAN per office.'],
        ['How many network types are compared here: PAN, LAN and WAN?', 3, 'There are 3 types: PAN, LAN and WAN.', 0, '3', 'Count them.']
      ],
      ['Which network type is the internet an example of?', ['WAN', 'PAN', 'LAN', 'None of these'], 0, 'The internet is the largest wide area network, covering the world.', 'The largest network type.'],
      {
        p: 'Compare PAN, LAN and WAN, giving an example of each.',
        kp: [
          ['PAN is around one person/within a few metres, e.g. Bluetooth earbuds', ['personal area', 'one person', 'few metres', 'bluetooth', 'earbuds', 'smartwatch']],
          ['LAN covers one site/building, e.g. school or home', ['local area', 'one site', 'school', 'office', 'home', 'building']],
          ['WAN covers large geographic area, e.g. internet or company branches', ['wide area', 'large geographic', 'country', 'world', 'internet', 'branches']],
          ['increasing size or hardware ownership differences', ['larger', 'size', 'coverage', 'organisation owns', 'leased']]
        ], min: 3,
        model: 'A PAN covers devices around one person within a few metres, such as a phone connected to Bluetooth earbuds. A LAN covers one site such as a school or home, using hardware owned by the organisation. A WAN covers a large geographic area such as a country or the world; the internet is the largest WAN and links LANs.',
        w: 'Give the coverage and one example for each type.',
        h: 'PAN = one person/Bluetooth; LAN = one site/school; WAN = country/world/internet.'
      })
    ,
    L('wired-wireless-cables', '3.5', 'core',
      'Wired and wireless networks and connections',
      'Compare wired and wireless connections, name common cables and explain factors that affect network performance.',
      'Networks can use wired or wireless connections. Wired connections use cables: Ethernet copper cable (such as Cat 5e/6 with RJ45 connectors) for LANs, coaxial cable for some broadband and TV networks, and fibre-optic cable for fast long-distance and backbone links. Fibre carries data as pulses of light, giving very high bandwidth over long distances. Wireless connections use radio waves or infrared, such as Wi-Fi for LANs, Bluetooth for PANs and mobile data (4G/5G) for WAN access. Wired connections are usually faster, more reliable and harder to intercept, but need cables and limited mobility. Wireless connections give mobility and are easier to install, but can suffer from interference, obstacles, distance and more users sharing the channel. Network performance is affected by bandwidth, number of users, distance, interference and the quality of the hardware.',
      [
        'A desktop connected by Ethernet cable gets a more stable connection than one using Wi-Fi through two walls.',
        'Fibre-optic broadband can deliver much higher bandwidth than copper telephone lines over long distances.',
        'Wi-Fi slows down when many students stream video at the same time because they share the available bandwidth.'
      ],
      [
        ['fibre-optic cable', 'A cable that carries data as pulses of light, giving high bandwidth over long distances.'],
        ['Ethernet', 'A common wired LAN technology using copper twisted-pair cables and RJ45 connectors.'],
        ['bandwidth', 'The amount of data a connection can transfer per second, affecting network speed.'],
        ['interference', 'Unwanted signals, such as other radio devices or walls, that disrupt wireless communication.']
      ],
      [
        ['Which cable carries data as pulses of light?', 'fibre-optic;fibre optic;fiber optic;optical fibre', 'Fibre-optic cable uses light pulses and gives high bandwidth.', 'Light, not electricity.'],
        ['Which connection type gives mobility?', 'wireless;Wi-Fi;mobile', 'Wireless connections let devices move without cables.', 'No cables.'],
        ['Name one factor that affects wireless signal quality.', 'interference;distance;walls;obstacles;number of users', 'Distance, walls, interference and many users all weaken or slow wireless signals.', 'Think radio waves and obstacles.'],
        ['Which is usually faster and more reliable: wired or wireless?', 'wired;wired connection;Ethernet', 'Wired connections are usually faster and more stable than wireless.', 'Cable versus radio.']
      ],
      [
        ['A 1 Gbps connection transfers how many megabits per second?', 1000, '1 Gbps = 1,000 Mbps.', 0, '1000', 'Giga means 1,000 times mega.'],
        ['A 60 MB file downloads at 10 MB per second. How many seconds does it take?', 6, '60 / 10 = 6 seconds.', 0, '6', 'Divide size by speed.']
      ],
      ['Which statement best explains why Wi-Fi can be slower than Ethernet?', ['Wi-Fi uses radio waves that suffer interference and are shared by many users', 'Wi-Fi cables are longer than Ethernet cables', 'Wi-Fi carries data as pulses of light', 'Wi-Fi cannot connect to the internet'], 0, 'Wireless signals suffer interference, walls and distance, and many users share the same radio channel, so speeds vary.', 'Radio waves are shared and affected by obstacles.'],
      {
        p: 'Compare wired and wireless network connections, giving one advantage of each.',
        kp: [
          ['wired uses cables such as Ethernet or fibre', ['ethernet', 'cable', 'fibre', 'fiber', 'copper']],
          ['wired advantage: faster/more reliable/less interference/secure', ['faster', 'more reliable', 'stable', 'less interference', 'more secure', 'harder to intercept']],
          ['wireless uses radio waves such as Wi-Fi or Bluetooth', ['wi-fi', 'wifi', 'radio', 'bluetooth', 'wireless']],
          ['wireless advantage: mobility/convenience/easier installation', ['mobility', 'move around', 'portable', 'convenient', 'easier to install', 'no cables']]
        ], min: 3,
        model: 'Wired connections use cables such as Ethernet or fibre-optic and are usually faster, more reliable and less affected by interference, but restrict movement. Wireless connections use radio waves such as Wi-Fi or Bluetooth and give mobility and easier installation, but can suffer interference and slower speeds.',
        w: 'Contrast cable speed and reliability with wireless mobility and convenience.',
        h: 'Wired = fast, stable, cables; wireless = mobile, convenient, interference.'
      })
    ,
    L('network-protocols-intro', '3.5', 'foundation',
      'Network protocols and standards',
      'Explain what a network protocol is and why protocols and standards are needed for communication.',
      'A protocol is a set of rules that defines how devices format, send, receive and interpret data over a network. Without agreed protocols, devices made by different companies could not understand each other. Protocols specify the format of messages, the order of communication, how errors are handled and how addresses are used. Common protocols include HTTP and HTTPS for web pages, TCP/IP for sending packets across the internet, IMAP for retrieving email, Ethernet for wired LANs and Wi-Fi for wireless LANs. A standard is an agreed specification that manufacturers follow so their hardware and software are compatible. Protocols can be described in layers, where each layer handles one part of communication and passes data to the next layer.',
      [
        'HTTP defines how a web browser requests a web page from a web server and how the server replies.',
        'TCP/IP breaks data into packets, addresses them with IP addresses, routes them and reassembles them at the destination.',
        'Two devices from different manufacturers can use Wi-Fi together because both follow the same wireless standard (IEEE 802.11).'
      ],
      [
        ['protocol', 'A set of rules defining how data is formatted, transmitted and received over a network.'],
        ['standard', 'An agreed specification that manufacturers follow so hardware and software can work together.'],
        ['HTTP', 'The protocol used to transfer web pages between web servers and browsers.'],
        ['TCP/IP', 'The core protocol suite used on the internet to address, route and deliver packets reliably.']
      ],
      [
        ['What is a protocol?', 'a set of rules;rules for communication;rules that define how data is sent', 'A protocol is a set of rules for how data is formatted and transmitted over a network.', 'Think rules.'],
        ['Why are protocols needed?', 'so different devices can communicate;compatibility;devices understand each other', 'Agreed protocols let devices from different manufacturers understand each other.', 'Without rules devices cannot understand each other.'],
        ['Which protocol is used for web pages?', 'HTTP;HTTPS', 'HTTP (and secure HTTPS) transfers web pages.', 'Browser and web server.'],
        ['Which protocol suite runs the internet?', 'TCP/IP;TCP/IP suite', 'TCP/IP addresses, routes and delivers packets across the internet.', 'Two protocols joined by a slash.']
      ],
      [
        ['How many named protocols are: HTTP, TCP/IP and IMAP?', 3, 'There are 3 protocols named.', 0, '3', 'Count them.'],
        ['A protocol has 4 layers. How many layers does it have?', 4, 'Given directly: 4 layers.', 0, '4', 'Read the question.']
      ],
      ['Why can devices from different manufacturers communicate on a Wi-Fi network?', ['They all follow the same Wi-Fi standard and protocols', 'They all use the same serial number', 'Wi-Fi does not need protocols', 'They all run the same operating system'], 0, 'Manufacturers follow the same agreed Wi-Fi standard, so their devices format and transmit data in compatible ways.', 'Agreed standards.'],
      {
        p: 'Explain what a network protocol is and why protocols are needed for communication between devices.',
        kp: [
          ['protocol is a set of rules', ['set of rules', 'rules', 'agreed rules']],
          ['defines how data is formatted/sent/received/interpreted', ['format', 'sent', 'received', 'interpreted', 'ordered', 'addressed']],
          ['lets devices from different manufacturers understand each other', ['different manufacturers', 'different devices', 'understand each other', 'compatible', 'interoperable']],
          ['example: HTTP/HTTPS/TCP/IP/IMAP', ['http', 'https', 'tcp/ip', 'tcp', 'ip', 'imap']]
        ], min: 3,
        model: 'A network protocol is a set of rules that defines how data is formatted, sent, received and interpreted over a network. Protocols are needed so devices from different manufacturers can understand each other and communicate reliably, for example HTTP for web pages and TCP/IP for internet packets.',
        w: 'Define protocol as rules, say how data is handled and why that gives compatibility.',
        h: 'Rules for formatting and sending data so different devices understand each other.'
      })
    ,
    L('http-https-tcp-ip-imap', '3.5', 'core',
      'Protocols in action: HTTP, HTTPS, TCP/IP and IMAP',
      'Describe the purpose of HTTP, HTTPS, TCP, IP and IMAP in everyday network communication.',
      'Each protocol has a specific job. HTTP (HyperText Transfer Protocol) defines how web browsers request web pages and resources from web servers and how responses are formatted; it is not encrypted. HTTPS (HTTP Secure) is HTTP carried over an encrypted connection (TLS), protecting passwords, card details and page content from interception. TCP (Transmission Control Protocol) breaks data into packets, numbers them, checks they arrive, requests retransmission of missing packets and reassembles them in order. IP (Internet Protocol) handles addressing and routing, adding source and destination IP addresses so routers can forward packets across networks. IMAP (Internet Message Access Protocol) lets an email client read and manage messages stored on a mail server, keeping them synchronised across devices. Email sending uses SMTP, and file transfer uses FTP, though the key exam protocols are HTTP, HTTPS, TCP/IP and IMAP.',
      [
        'When you buy something online, HTTPS encrypts your card details between browser and server so attackers cannot read them.',
        'TCP retransmits a lost packet so a downloaded file is complete, while IP routes each packet towards the destination IP address.',
        'IMAP shows the same inbox and folders on a phone and a laptop because the messages stay on the mail server and are synchronised.'
      ],
      [
        ['HTTPS', 'The secure version of HTTP that encrypts web traffic between browser and server.'],
        ['TCP', 'Transmission Control Protocol: splits data into packets, checks delivery, retransmits lost packets and reassembles them in order.'],
        ['IP', 'Internet Protocol: provides addressing and routing of packets between networks using IP addresses.'],
        ['IMAP', 'Internet Message Access Protocol: accesses and manages email stored on a server so it stays synchronised across devices.']
      ],
      [
        ['Which protocol securely transfers web pages?', 'HTTPS;HTTPS protocol', 'HTTPS encrypts HTTP traffic between browser and web server.', 'The secure version of HTTP.'],
        ['Which protocol handles IP addressing and routing?', 'IP;Internet Protocol', 'IP adds source and destination addresses and routes packets.', 'It has addresses named after it.'],
        ['Which protocol ensures packets arrive in order and retransmits lost ones?', 'TCP;Transmission Control Protocol', 'TCP numbers packets, acknowledges receipt and retransmits missing packets.', 'Reliable delivery.'],
        ['Which protocol retrieves email while keeping it on the server?', 'IMAP;Internet Message Access Protocol', 'IMAP lets clients access mail stored on the server and syncs across devices.', 'Email access protocol.']
      ],
      [
        ['How many protocols are named: HTTP, HTTPS, TCP, IP and IMAP?', 5, 'There are 5 protocols named.', 0, '5', 'Count them.'],
        ['If a web page is 2 MB and downloads at 4 MB per second, how many seconds does it take?', 0.5, '2 / 4 = 0.5 seconds.', 0, '0.5', 'Divide size by speed.']
      ],
      ['Which protocol combination correctly matches the job to the protocol?', ['HTTPS encrypts web traffic; TCP checks packet delivery; IP routes packets', 'TCP encrypts web pages; IP retrieves email; HTTPS routes packets', 'IMAP routes packets; HTTPS checks delivery; IP encrypts web traffic', 'IP retrieves email; TCP encrypts pages; IMAP assigns addresses'], 0, 'HTTPS encrypts web traffic, TCP provides reliable delivery and retransmission, and IP addresses and routes packets.', 'Match secure web, reliable delivery and addressing.'],
      {
        p: 'Describe the purpose of HTTPS and TCP when a user buys a product from an online shop.',
        kp: [
          ['HTTPS encrypts data between browser and server', ['encrypt', 'secure', 'https', 'padlock']],
          ['protects card/personal details from interception', ['card', 'payment', 'personal', 'password', 'intercept', 'eavesdrop']],
          ['TCP splits data into packets and delivers reliably', ['packets', 'split', 'reliable', 'numbered', 'reassemble']],
          ['TCP retransmits lost packets or checks order', ['retransmit', 'lost', 'missing', 'order', 'acknowledge']]
        ], min: 3,
        model: 'HTTPS encrypts the data sent between the browser and the online shop, so card and personal details cannot be read if intercepted. TCP breaks the order and page data into numbered packets, checks they arrive, retransmits any missing packets and reassembles them in the correct order.',
        w: 'Link HTTPS to encryption/security and TCP to reliable packet delivery.',
        h: 'HTTPS = encryption of web data; TCP = packets, order, retransmission.'
      })
    ,
    L('network-security-methods', '3.5', 'core',
      'Securing a network: firewalls, encryption and access control',
      'Explain how firewalls, encryption, strong authentication and access controls help protect a network.',
      'Network security uses several layers of protection. A firewall sits between a network and the internet and filters traffic using rules: it can block unauthorised incoming connections, block specific IP addresses or ports and control which outgoing traffic is allowed. Encryption scrambles data so it cannot be read without the key; HTTPS and WPA2/WPA3 encrypt wireless traffic, and VPNs encrypt data sent over the internet. Strong authentication uses complex passwords, multi-factor authentication and account lockout after repeated failed logins. Access levels (permissions) ensure users can only see and change files they need, following least privilege. MAC address filtering allows only approved devices on a wireless network. Other good practice includes keeping software patched, disabling unused services and training users against phishing. No single measure is enough, so layered security is used.',
      [
        'A school firewall blocks incoming connections to student laptops but allows web browsing through the school proxy.',
        'WPA3 encryption on a Wi-Fi network means nearby attackers who capture radio signals cannot read the data without the key.',
        'A user with a student account cannot open the finance folder because file permissions only allow the finance team access.',
        'Access levels ensure a student account cannot change exam results stored on the school server.'
      ],
      [
        ['firewall', 'Hardware or software that filters network traffic using rules to block unauthorised access.'],
        ['encryption', 'Scrambling data so only someone with the correct key can read it.'],
        ['multi-factor authentication', 'Requiring two or more different types of evidence to log in, such as a password plus a code from a phone.'],
        ['access levels', 'Permissions that control which files, folders and actions a user account is allowed to use.']
      ],
      [
        ['What does a firewall do?', 'filters network traffic;blocks unauthorised traffic;monitors and filters traffic', 'A firewall filters traffic entering and leaving a network using rules.', 'It filters traffic.'],
        ['What does encryption do to data?', 'scrambles it so only key holders can read it;makes it unreadable;encodes it with a key', 'Encryption scrambles data so it cannot be understood without the key.', 'Only key holders can read it.'],
        ['What is multi-factor authentication?', 'two or more types of evidence;password plus a code;more than one factor', 'MFA requires two or more different forms of evidence to log in.', 'More than one type of proof.'],
        ['What is MAC address filtering?', 'allowing only approved devices;blocks devices not on a list;only listed MAC addresses can connect', 'A wireless access point only accepts devices whose MAC addresses are on its approved list.', 'List of allowed devices.']
      ],
      [
        ['How many security measures are named: firewall, encryption and MFA?', 3, 'There are 3 security measures named.', 0, '3', 'Count them.'],
        ['A firewall has 20 rules and blocks 4 of them for a user. How many rules allow traffic?', 16, '20 - 4 = 16 allow traffic.', 0, '16', 'Subtract blocked rules.']
      ],
      ['Which security measure stops someone reading data captured from a Wi-Fi network?', ['Encryption', 'A longer cable', 'MAC address filtering alone', 'A faster router'], 0, 'Encryption scrambles the radio data so an attacker who captures it cannot read the contents without the key.', 'Scramble the data.'],
      {
        p: 'Explain how a firewall and encryption each help protect a network.',
        kp: [
          ['firewall filters incoming/outgoing network traffic using rules', ['filters traffic', 'blocks traffic', 'rules', 'monitors traffic']],
          ['firewall blocks unauthorised access to the network', ['unauthorised', 'unauthorized', 'blocks attackers', 'prevents access', 'blocks connections']],
          ['encryption scrambles data using a key', ['scrambles', 'encrypts', 'unreadable', 'key']],
          ['encryption prevents intercepted data being understood', ['intercepted', 'eavesdrop', 'cannot read', 'only key holders', 'protected if captured']]
        ], min: 3,
        model: 'A firewall filters incoming and outgoing network traffic using rules and blocks unauthorised connections, reducing the chance of attackers reaching the network. Encryption scrambles data using a key so that if data is intercepted, for example on Wi-Fi, an attacker cannot read it without the key.',
        w: 'State what each does and the threat it prevents.',
        h: 'Firewall = filter/block traffic; encryption = scramble data so intercepted data is unreadable.',
        r: 'A firewall filters traffic using rules to block unauthorised access. Encryption scrambles data with a key so intercepted data cannot be read. Use both with strong passwords and access levels for layered security.'
      }, { rich: true,
        analogy: 'Network security is like protecting a house. The firewall is the locked external door and security guard checking who enters. Encryption is writing private letters in a secret code so anyone who steals them cannot read them. Strong passwords are unique keys, access levels are locked rooms that only some people can enter, and MAC filtering is a guest list for the door.',
        formal: 'Step 1: identify the asset or threat, such as data being intercepted on Wi-Fi or attackers accessing the network. Step 2: choose a control that directly addresses it: firewall filters traffic; encryption protects confidentiality of data in transit; strong passwords/MFA block account guessing; access levels limit damage from a compromised account; MAC filtering restricts devices. Step 3: explain the mechanism and the threat prevented. Step 4: combine controls in layers, because no single measure prevents all attacks.',
        faded: {
          prompt: 'Complete the answer: an attacker captures Wi-Fi traffic in a cafe. Which control makes the captured data unreadable: a firewall or encryption?',
          steps: ['The attacker already has the radio signals.', 'A firewall filters connections but cannot read scrambled payloads.', 'Encryption scrambles the data with a key so captured traffic is meaningless without the key.', 'So which control protects against this threat?'],
          answer: 'encryption', accept: ['encryption', 'encrypting'],
          hint: 'It scrambles data using a key.',
          why: 'Encryption scrambles the data so intercepted Wi-Fi traffic cannot be read without the key.'
        },
        misconception: 'cs-security-threat',
        reteach: 'Firewall: filters network traffic to block unauthorised access. Encryption: scrambles data with a key so intercepted data is unreadable. Combine with passwords, MFA, access levels and patching.',
        teachBack: [
          'A firewall filters incoming and outgoing traffic using rules to block unauthorised access.',
          'Encryption scrambles data with a key so intercepted data cannot be read.',
          'Strong passwords, MFA and access levels protect accounts and files.',
          'Layered security combines several controls because no single measure is enough.'
        ]
      })
    ,
    L('tcp-ip-model', '3.5', 'core',
      'The TCP/IP layer model',
      'Describe the four TCP/IP layers and place common protocols and hardware in the correct layer.',
      'The TCP/IP model divides network communication into four layers, each with a specific job. The application layer provides services to user programs and contains protocols such as HTTP, HTTPS, IMAP, SMTP and DNS. The transport layer handles end-to-end delivery between devices, using TCP for reliable, ordered delivery with retransmission or UDP for faster connectionless delivery. The internet (network) layer handles addressing and routing of packets across different networks using IP. The link (network access) layer covers the physical connection and local delivery on the same network using technologies such as Ethernet, Wi-Fi and MAC addresses. Data is encapsulated as it moves down the layers at the sender, and each layer on the receiver removes and processes its own information as data moves up. Using layers makes protocols easier to design, replace and test independently.',
      [
        'HTTP sits in the application layer because it is used directly by web browser software.',
        'TCP sits in the transport layer because it splits data into segments, confirms delivery and retransmits lost data.',
        'IP sits in the internet layer, while Ethernet or Wi-Fi and MAC addresses sit in the link layer.',
        'IMAP sits in the application layer because it provides an email service to mail applications.'
      ],
      [
        ['TCP/IP model', 'A four-layer model for network communication: application, transport, internet and link.'],
        ['encapsulation', 'Adding each layer control information (headers) as data passes down the layers at the sender.'],
        ['transport layer', 'The layer that provides end-to-end delivery; TCP is reliable, UDP is connectionless.'],
        ['link layer', 'The lowest layer, handling the physical connection and local delivery using Ethernet, Wi-Fi and MAC addresses.']
      ],
      [
        ['How many layers are in the TCP/IP model?', '4;four', 'The TCP/IP model has 4 layers: application, transport, internet and link.', 'Application, transport, internet, link.'],
        ['Which layer contains HTTP and HTTPS?', 'application layer;application', 'HTTP and HTTPS are application-layer protocols.', 'Closest to the user program.'],
        ['Which layer contains IP?', 'internet layer;internet;network layer', 'IP is in the internet layer.', 'The layer named after IP.'],
        ['Which layer handles Ethernet, Wi-Fi and MAC addresses?', 'link layer;link;network access', 'The link layer handles physical connection and local delivery, including MAC addresses.', 'Lowest layer.']
      ],
      [
        ['How many layers are there between and including the application and link layers?', 4, 'Application, transport, internet and link are 4 layers.', 0, '4', 'Count them.'],
        ['A protocol sits at layer 3 counting from the top (application=1). Which layer is it?', 3, 'Layer 1 application, layer 2 transport, layer 3 internet.', 0, '3', 'Application, transport, then the third.']
      ],
      ['Which protocol belongs to the transport layer?', ['TCP', 'HTTP', 'IP', 'Ethernet'], 0, 'TCP belongs to the transport layer; HTTP is application, IP is internet and Ethernet is link.', 'Reliable end-to-end delivery.'],
      {
        p: 'Describe what happens at each of the four TCP/IP layers and name one protocol or technology in each.',
        kp: [
          ['application layer: user services, HTTP/HTTPS/IMAP/DNS', ['application', 'http', 'https', 'imap', 'dns', 'web']],
          ['transport layer: end-to-end delivery, TCP/UDP', ['transport', 'tcp', 'udp', 'end-to-end', 'end to end']],
          ['internet layer: IP addressing and routing', ['internet layer', 'ip', 'addressing', 'routing']],
          ['link layer: physical connection, Ethernet/Wi-Fi/MAC', ['link layer', 'link', 'ethernet', 'wi-fi', 'wifi', 'mac']]
        ], min: 3,
        model: 'The application layer provides network services to programs, for example HTTP. The transport layer provides end-to-end delivery, for example TCP. The internet layer uses IP to address and route packets. The link layer handles the physical connection and local delivery using Ethernet, Wi-Fi and MAC addresses.',
        w: 'Give the function and one example for each of the four layers.',
        h: 'Application = HTTP; transport = TCP; internet = IP; link = Ethernet/Wi-Fi/MAC.',
        r: 'Top to bottom: application (HTTP/HTTPS), transport (TCP), internet (IP), link (Ethernet/Wi-Fi). Each layer removes its own header when data moves up.'
      }, { rich: true,
        analogy: 'The TCP/IP layers are like sending a parcel through a delivery company. The application layer writes the letter. The transport layer puts pages in numbered envelopes and checks all arrive. The internet layer writes the full postal address and decides the route. The link layer loads each parcel onto the local van and drives it to the next depot.',
        formal: 'Step 1: identify what each layer does. Application = services for user applications and protocols such as HTTP, HTTPS, IMAP, DNS. Transport = end-to-end communication: TCP reliable/ordered or UDP connectionless. Internet = logical addressing (IP) and routing between networks. Link = physical transmission and local delivery using Ethernet, Wi-Fi and MAC addresses. Step 2: place a protocol by its job: web/email protocols at application; TCP/UDP at transport; IP at internet; Ethernet/Wi-Fi/MAC at link.',
        faded: {
          prompt: 'Complete the placement: a question asks which TCP/IP layer handles logical addressing and routing using IP addresses. Which layer is it?',
          steps: ['The job is logical addressing and routing between networks.', 'The protocol that does this is IP.', 'IP gives its name to the internet layer.', 'Which layer is it?'],
          answer: 'internet', accept: ['internet', 'internet layer', 'internet (network) layer', 'network layer'],
          hint: 'It is the layer between transport and link.',
          why: 'IP addressing and routing happen at the internet layer.'
        },
        misconception: 'cs-network-layer',
        reteach: 'TCP/IP layers from top: application (HTTP/HTTPS/IMAP), transport (TCP/UDP), internet (IP), link (Ethernet/Wi-Fi/MAC). Match each protocol to its job.',
        teachBack: [
          'The TCP/IP model has four layers: application, transport, internet and link.',
          'The application layer provides services such as HTTP and IMAP.',
          'The transport layer uses TCP for reliable end-to-end delivery.',
          'The internet layer uses IP for addressing and routing, and the link layer handles Ethernet, Wi-Fi and MAC addresses.'
        ]
      })
    ,
    L('packets-network-exam-practice', '3.5', 'core',
      'Packets, packet switching and exam practice',
      'Explain how data is broken into packets with headers and trailers and how packet switching delivers them across a network.',
      'When data is sent over a network it is divided into small chunks called packets. Each packet has a header containing the source IP address, destination IP address, protocol, packet sequence number and maybe port numbers; a payload containing part of the actual data; and a trailer containing error-checking data such as a checksum. Packet switching means each packet can take a different route through routers depending on traffic, and packets may arrive out of order. The destination uses the sequence numbers to reassemble the data in the correct order and uses the checksum to detect corruption, requesting retransmission if needed. This is efficient because routers can share links between many communications, and a failed link only affects the packets on that route, but it can cause latency or jitter when packets are delayed.',
      [
        'A 5 MB photo is split into many packets, each with the same source and destination IP addresses but a different sequence number.',
        'Packet P2 might travel via router A while packet P3 travels via router B; the receiver uses sequence numbers to put them back in order.',
        'If the checksum in a trailer does not match the received data, the packet is assumed corrupted and is discarded and retransmitted.'
      ],
      [
        ['packet', 'A small unit of data sent across a network, containing a header, payload and trailer.'],
        ['packet header', 'The part of a packet containing control information such as source/destination IP addresses and sequence number.'],
        ['packet switching', 'Sending packets independently across routers, where different packets can take different routes.'],
        ['checksum', 'A value calculated from the data and stored in the trailer to detect transmission errors.']
      ],
      [
        ['What are the three parts of a packet?', 'header payload trailer;header, payload and trailer', 'A packet has a header, payload and trailer.', 'Before, middle, after.'],
        ['Which part of a packet contains the source and destination IP addresses?', 'header;packet header', 'The header contains addressing and control information.', 'Control information at the front.'],
        ['What is packet switching?', 'packets take different routes;packets routed independently;routers forward packets', 'In packet switching, each packet can take a different route through routers.', 'Different routes.'],
        ['What is a checksum used for?', 'detecting errors;error checking;detect corruption', 'A checksum detects whether data was corrupted during transmission.', 'Error detection.']
      ],
      [
        ['A 60 KB file is split into packets of 5 KB. How many packets are needed?', 12, '60 / 5 = 12 packets.', 0, '12', 'Divide file size by packet size.'],
        ['A file has 10 packets and 2 are lost. How many arrive?', 8, '10 - 2 = 8 packets arrive.', 0, '8', 'Subtract lost packets.']
      ],
      ['Why does the destination need packet sequence numbers?', ['To reassemble packets that may arrive out of order', 'To encrypt the packet contents', 'To increase the packet size', 'To choose the colour of the router'], 0, 'Packets may take different routes and arrive out of order, so sequence numbers let the receiver put them back in the right order.', 'Packets can arrive out of order.'],
      {
        p: 'Explain how packet switching sends a file across a network and how the destination reassembles the packets.',
        kp: [
          ['data is split into packets', ['split into packets', 'divided into packets', 'broken into packets', 'chunks']],
          ['each packet has header with source/destination IP and sequence number', ['header', 'source ip', 'destination ip', 'sequence number', 'address']],
          ['packets may take different routes and arrive out of order', ['different routes', 'different path', 'out of order', 'routers']],
          ['destination uses sequence numbers to reorder and checksum to check errors', ['sequence number', 'reassemble', 'correct order', 'reorder', 'checksum', 'retransmit']]
        ], min: 3,
        model: 'The file is split into packets. Each packet has a header with the source and destination IP addresses and a sequence number, a payload of data and a trailer with a checksum. Routers forward packets independently, so packets may take different routes and arrive out of order. The destination uses the sequence numbers to reassemble the file in order and the checksum to detect errors and request retransmission.',
        w: 'Mention splitting, header addresses/sequence number, different routes and reassembly by sequence number.',
        h: 'Split into packets with headers; different routes; sequence numbers reorder; checksum checks errors.'
      })
  ];
});
