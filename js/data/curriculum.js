/* CCNA 200-301 lessons. Order and scope follow the official Cisco "Implementing and Administering Cisco Solutions
 * (200-301 CCNA) v2.0" exam topics (first test date February 3, 2027). Topics that are only on v1.1 (last test date
 * February 2, 2027) are marked "(v1.1)". Every lesson and key point has its own official sources in sources.js.
 *
 * Unit:   { id, topic, title, icon }
 * Lesson: { id, unit, topic, title, minutes, summary, sections:[{h, text?, list?}], keyPoints:[] }
 * RULE: write only what official sources say (Cisco, IETF RFCs, IEEE, NIST). CLI and exam-style examples use the
 * documentation ranges reserved by RFC 5737 (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) and RFC 3849 (2001:db8::/32) where
 * practical; subnetting and private-addressing examples use RFC 1918 private ranges on purpose. */
(function (root) {
  'use strict';

  const units = [
    { id: 'u0', topic: 'exam', title: 'Start Here: What the CCNA Is, and the Exam', icon: '🎯' },
    { id: 'u1', topic: 'infra', title: 'Network Infrastructure and Connectivity (25%)', icon: '🧱' },
    { id: 'u2', topic: 'switch', title: 'Switching and Network Access (25%)', icon: '🔀' },
    { id: 'u3', topic: 'route', title: 'IP Routing (20%)', icon: '🧭' },
    { id: 'u4', topic: 'svc', title: 'Network Services (part of the 20% services and security area)', icon: '🛠️' },
    { id: 'u5', topic: 'sec', title: 'Security (part of the 20% services and security area)', icon: '🔒' },
    { id: 'u6', topic: 'ops', title: 'AI, Network Operations and Management (10%)', icon: '🤖' },
  ];

  const lessons = [
    // ------------------------------------------------------------------ u0 exam
    { id: 'exam-0', unit: 'u0', topic: 'exam', title: 'What is the CCNA, and what does a network professional do?', minutes: 8,
      summary: 'Start here, before any other lesson: what the CCNA certification is, who it is for, and what the networking jobs it prepares you for involve day to day.',
      sections: [
        { h: 'What the CCNA is', list: [
          'CCNA stands for Cisco Certified Network Associate. It is a certification from Cisco, the company that makes many of the routers, switches and wireless products used in business networks.',
          'Cisco says the CCNA "validates a broad range of fundamentals for all IT careers - from networking technologies, to security, to software development".',
          'The skills it builds, in Cisco\'s words: network fundamentals, network access, IP connectivity, IP services, security fundamentals, and automation and programmability. (These are the v1.1 exam area names; the next lesson shows the new v2.0 names.)',
          'You earn it by passing one exam (the next lesson explains the exam).',
        ] },
        { h: 'Who it is for', list: [
          'Cisco designed it for entry-to-mid-level IT professionals who want to specialize in networking, security or automation.',
          'Cisco also calls it a starting point that assumes you have little to no networking knowledge — this app starts from zero for the same reason.',
          'Cisco says it fits people aiming to become a network engineer, administrator or technician who want to validate their skills in installing, configuring and troubleshooting Cisco-based, enterprise-level networks.',
          'It covers working with Cisco products such as routers, switches, wireless LAN controllers and network management platforms (Cisco names Cisco DNA Center — now Cisco Catalyst Center — and Cisco SD-WAN).',
        ] },
        { h: 'What network administrators do (U.S. Bureau of Labor Statistics)', text: 'The BLS says network and computer systems administrators install, configure, and maintain organizations\' computer networks and systems. Typical duties it lists:', list: [
          'Determine an organization\'s network and system needs and install hardware and software',
          'Make needed upgrades and repairs to networks and ensure that systems are operating correctly',
          'Maintain network and computer system security',
          'Evaluate and optimize network and system performance',
          'Add users to a network and assign security permissions, and train users',
          'Diagnose and resolve problems when alerted by a user or an automated monitoring system',
        ] },
        { h: 'What network architects (network engineers who design networks) do (BLS)', list: [
          'Design and implement data communication networks, including local area networks (LANs), wide area networks (WANs) and intranets.',
          'Create plans and layouts for networks, present designs, deploy and test them, and document processes.',
          'Upgrade hardware such as routers, and software, as needed, and research new technologies for network performance.',
        ] },
        { h: 'Where the CCNA fits', list: [
          'The BLS says employers may require network administrators and network architects to be certified in the products they use, and that certification programs are offered directly by vendors (like Cisco) or by vendor-neutral providers.',
          'Cisco says its certifications are globally recognized and respected by employers.',
          'Cisco also says the CCNA is a professional credential, not an academic degree — it does not replace a degree program\'s requirements.',
        ] },
        { h: 'How this app gets you there', text: 'Read the lessons in order (each unit builds on the one before), practice every CLI Lab in Cisco Packet Tracer or Cisco Modeling Labs, use the quizzes and the timed practice exam, and check the CCNA Exam & Certification screen before you book. Cisco\'s own CCNA page says you cannot pass the CCNA by just reading a book — hands-on practice matters.' },
      ],
      keyPoints: [
        'CCNA means Cisco Certified Network Associate: a Cisco certification that, in Cisco\'s words, validates a broad range of IT fundamentals, earned by passing one exam.',
        'Cisco designed the CCNA for entry-to-mid-level IT professionals, as a starting point that assumes little to no networking knowledge.',
        'Network administrators install, configure and maintain an organization\'s networks and systems; network architects design and implement LANs, WANs and intranets.',
        'Employers may require network administrators and architects to be certified in the products they use; the CCNA is a professional credential, not an academic degree.',
      ] },

    { id: 'exam-1', unit: 'u0', topic: 'exam', title: 'About the CCNA 200-301 exam', minutes: 8,
      summary: "One exam earns the CCNA: Implementing and Administering Cisco Solutions (200-301 CCNA). Version 1.1 can be taken until February 2, 2027; version 2.0 starts February 3, 2027.",
      sections: [
        { h: 'One exam, two versions', text: "To earn the CCNA you pass one exam, 200-301 CCNA. Cisco lists the last date to test on v1.1 as February 2, 2027, and the first date to test on v2.0 as February 3, 2027. Which one you take depends on your test date: on or before February 2, 2027 you take v1.1; from February 3, 2027 you take v2.0. This app follows the v2.0 exam topics and marks topics that appear only on v1.1." },
        { h: 'The exam at a glance', list: [
          'Length: 120 minutes.',
          'Price: US$300, or Cisco Learning Credits.',
          'Prerequisites: none.',
          'Question formats: performance-based, multiple choice and drag-and-drop.',
          'Grading: pass/fail; results are typically online within 48 hours.',
          'Languages listed by Cisco for v2.0: English and Japanese.',
        ] },
        { h: 'v2.0 exam areas and weights', list: [
          '1.0 Network Infrastructure and Connectivity: 25%',
          '2.0 Switching and Network Access: 25%',
          '3.0 IP Routing: 20%',
          '4.0 Network Services and Security: 20%',
          '5.0 AI, and Network Operations and Management: 10%',
        ] },
        { h: 'v1.1 exam areas and weights', list: [
          '1.0 Network Fundamentals: 20%', '2.0 Network Access: 20%', '3.0 IP Connectivity: 25%',
          '4.0 IP Services: 10%', '5.0 Security Fundamentals: 15%', '6.0 Automation and Programmability: 10%',
        ] },
        { h: 'After you pass', text: "The CCNA is valid for 3 years. To recertify, pass the current CCNA exam or a higher-level Cisco exam, or earn 30 Continuing Education (CE) credits, within the three-year period. If you need to retake the exam, Cisco says you must wait five calendar days after your previous attempt." },
        { h: 'How Cisco says to study', text: "Cisco's own CCNA page recommends focusing on the official exam topics and their weights, and practicing on routers and switches in labs such as Cisco Packet Tracer or Cisco Modeling Labs. It notes that subnetting and the command line are often the hardest parts for people new to IT." },
        { h: 'Suggested study order (this app\'s units)', list: [
          '1. Start with Unit 1 (Network Infrastructure, cables, Cisco IOS CLI basics, TCP/UDP, IPv4 subnetting, IPv6, wireless RF, virtualization and DHCP).',
          '2. Move to Unit 2 (Switching, VLANs, 802.1Q trunks, CDP/LLDP, EtherChannel, Rapid PVST+, troubleshooting and wireless architectures) and practice the matching CLI Labs.',
          '3. Move to Unit 3 (Routing tables, route selection, IPv4/IPv6 static routes, OSPF and HSRP/VRRP) with the routing CLI Labs.',
          '4. Complete Units 4–5 (NAT/PAT, DNS, NTP, SNMP, syslog, secure file transfer, security concepts, passwords/MFA, SSH/AAA, ACLs, Layer 2 security, IPsec VPNs and WPA2/WPA3).',
          '5. Finish Unit 6 (SDN controllers, REST APIs, JSON, Ansible and AI in network operations).',
          '6. Pass full timed practice exams, then schedule 200-301 CCNA via the Cisco Certification Tracker / Pearson VUE (Cisco says its Associate exams are offered both in person and online).',
        ] },
        { h: 'Free official Cisco courses: the three NetAcad CCNA courses', list: [
          'Cisco Networking Academy (netacad.com) offers the official CCNA course series free: 1) CCNA: Introduction to Networks (ITN), 2) CCNA: Switching, Routing, and Wireless Essentials (SRWE), 3) CCNA: Enterprise Networking, Security, and Automation (ENSA). Each is listed at about 70 hours; ENSA ends with a CCNA (200-301) certification practice exam.',
          'Take them alongside this app. ITN → this app\'s Unit 1 (components, cables, IPv4/IPv6, subnetting, VLSM, TCP/UDP, ICMP, ARP and IPv6 Neighbor Discovery) and the CLI basics lesson.',
          'SRWE → Unit 2 (switching, VLANs, trunks and DTP, inter-VLAN routing, STP, EtherChannel, wireless), DHCPv4, SLAAC/DHCPv6, HSRP, Layer 2 security, and Unit 3 static routing.',
          'ENSA → Unit 3 OSPF, Units 4–5 (security concepts, ACLs, NAT, VPN/IPsec, QoS, network management) and Unit 6 (virtualization, controllers, automation and AI).',
          'NetAcad\'s course content is Cisco\'s own material behind a free sign-in, so this app links to it instead of copying it. Use both: NetAcad for the full course and labs (Packet Tracer), this app for daily study, practice tests and review.',
        ] },
      ],
      keyPoints: [
        'The CCNA is earned by passing one exam: 200-301 CCNA (120 minutes, US$300, no prerequisites).',
        'v1.1 can be taken until February 2, 2027; v2.0 starts February 3, 2027.',
        'v2.0 weights: Infrastructure 25%, Switching 25%, Routing 20%, Services and Security 20%, AI and Operations 10%.',
        'The certification is valid for 3 years; recertify by exam or 30 CE credits.',
      ] },

    // ------------------------------------------------------------------ u1 infra
    { id: 'infra-1', unit: 'u1', topic: 'infra', title: 'Network components and topologies', minutes: 12,
      summary: 'Start from zero: how network layers (TCP/IP and OSI) organize communication, what routers, switches, firewalls, APs and controllers do, and common network layouts.',
      sections: [
        { h: 'What is a network?', list: [
          'A network is a group of connected devices that can exchange data with each other. RFC 4949 defines a computer network as "a collection of host computers together with the subnetwork or internetwork through which they can exchange data".',
          'Hosts (end devices) are the computers, phones, servers and printers that send and receive the data.',
          'The network itself is built from interconnected components such as routers, hubs and cabling (NIST\'s examples); today switches have replaced hubs, and wireless access points connect devices without cables.',
          'Networks come in every size: a small home or office LAN, a company campus, and the internet — a system of interconnected networks, "a network of networks" (RFC 4949), joined by routers (RFC 1122).',
        ] },
        { h: 'How a network is layered (TCP/IP and OSI models)', list: [
          'If you are brand new to networking, think of network layers like mailing a letter: each layer adds its own envelope (encapsulation) on the way out and removes it on the way in.',
          'Layer 1 — Physical (cables, fiber, Wi-Fi radio): moves raw bits (1s and 0s) across copper, fiber or air.',
          'Layer 2 — Data Link (switches, Ethernet, Wi-Fi): delivers frames inside one local network (LAN) using hardware MAC addresses.',
          'Layer 3 — Network / Internet (routers, IPv4, IPv6): delivers packets across different networks using IP addresses.',
          'Layer 4 — Transport (TCP and UDP): delivers segments between specific applications using port numbers, with TCP adding reliability.',
          'Layers 5–7 — Session (5), Presentation (6) and Application (7) in the OSI model; application protocols include HTTP, DNS, DHCP, SSH and SNMP. In the 4-layer TCP/IP model (RFC 1122), Layers 1–2 are the Link layer, Layer 3 is Internet, Layer 4 is Transport, and Layers 5–7 together are the Application layer.',
        ] },
        { h: 'What is a router?', text: 'A router is a network device that forwards packets between different IP networks, using its routing table to choose where each packet goes (Layer 3).' },
        { h: 'What is a switch?', text: 'A switch is a network device that forwards Ethernet frames inside one local network (LAN), using the MAC addresses it has learned (Layer 2). A Layer 3 switch can also route between VLANs. Switch vs hub: a switch sends a frame only out of the port where the destination MAC address was learned (it floods only when the destination is unknown), while an old hub repeats every frame out of all its ports, so all devices share the link, use half duplex, and collisions are normal.' },
        { h: 'What is a firewall?', text: 'A firewall is a device or program that controls which network traffic may pass between networks (or hosts) with different security levels, for example between the internet and an inside network. It allows or blocks traffic based on rules (its security policy). A next-generation firewall (NGFW) adds deeper checks, such as an intrusion prevention system (IPS) that inspects traffic and can block attacks.' },
        { h: 'The main components (v1.1 topic; background for v2.0)', list: [
          'Router: forwards packets between different IP networks using its routing table (Layer 3).',
          'Layer 2 switch: forwards Ethernet frames inside a LAN using MAC addresses. A Layer 3 switch can also route between VLANs.',
          'Next-generation firewall (NGFW) and IPS: a firewall controls which traffic may pass between networks; an intrusion prevention system inspects traffic and can block attacks.',
          'Access point (AP): connects wireless clients to the wired network.',
          'Controller: centrally manages devices, e.g. a wireless LAN controller (WLC) manages lightweight APs; Cisco Catalyst Center (formerly DNA Center) manages a campus network.',
          'Endpoints: user devices such as PCs, phones, printers and IoT devices. Servers: provide services such as DNS, DHCP, web or file storage.',
          'PoE (Power over Ethernet): a switch port supplies power over the Ethernet cable to devices such as APs, IP phones and cameras.',
        ] },
        { h: 'Topology architectures (v1.1 topic; background for v2.0)', list: [
          'Three-tier campus: access layer (end devices connect), distribution layer (aggregates access switches, applies policy) and core layer (fast transport between distribution blocks).',
          'Two-tier (collapsed core): the distribution and core layers are combined into one layer.',
          'Spine-leaf (data centers): every leaf switch connects to every spine switch, so any two leaves are the same number of hops apart.',
          'WAN: connects sites over long distances. SOHO (small office/home office): often one device combines router, switch, firewall and AP.',
          'On-premises vs cloud: services run in your own building or in a provider\'s data center.',
        ] },
      ],
      keyPoints: [
        'Routers forward packets between IP networks (Layer 3); Layer 2 switches forward frames within a LAN by MAC address.',
        'A three-tier campus has access, distribution and core layers; a two-tier (collapsed core) design merges distribution and core.',
        'In spine-leaf, every leaf connects to every spine.',
      ] },

    { id: 'infra-10', unit: 'u1', topic: 'infra', title: 'Cisco IOS CLI basics and saving configurations', minutes: 10,
      summary: 'Before configuring features, learn the Cisco IOS command modes, context-sensitive help, and how to save your configuration so it survives a reboot.',
      sections: [
        { h: 'Cisco IOS command modes', list: [
          'User EXEC mode (Device>): initial login mode with a limited set of status commands; cannot change configuration.',
          'Privileged EXEC mode (Device#): entered with enable; allows all show and debug commands, saving configurations, and entering configuration mode.',
          'Global configuration mode (Device(config)#): entered from privileged EXEC with configure terminal; changes apply to the whole device.',
          'Sub-configuration modes such as interface configuration (Device(config-if)#) and line configuration (Device(config-line)#) are entered from global configuration mode.',
          'Type exit to go back one level, or end (Ctrl-Z) to return straight to privileged EXEC mode.',
        ] },
        { h: 'CLI help and shortcuts', list: [
          'Type ? at any prompt to list available commands or arguments for that mode.',
          'Commands can be abbreviated to the shortest unique prefix, and Tab finishes a typed keyword.',
          'Put no in front of a configuration command to remove or disable it (for example, no shutdown turns an interface on).',
        ] },
        { h: 'Running vs startup configuration', list: [
          'running-config is the active configuration in RAM; changes take effect immediately but are lost if the device reboots.',
          'startup-config is stored in NVRAM and loads when the device starts.',
          'Save your work from privileged EXEC mode with copy running-config startup-config.',
          'View the active configuration with show running-config.',
        ] },
      ],
      keyPoints: [
        'Cisco IOS modes progress from User EXEC (>) to Privileged EXEC (# via enable) to Global Configuration ((config)# via configure terminal).',
        'Type ? at any Cisco IOS prompt to see available commands and arguments.',
        'copy running-config startup-config saves the active configuration in RAM to NVRAM so it survives a reboot.',
      ] },

    { id: 'infra-2', unit: 'u1', topic: 'infra', title: 'Cables, interfaces and interface problems', minutes: 10,
      summary: 'Copper versus single-mode and multimode fiber, and how to spot collisions, errors, duplex and speed mismatches.',
      sections: [
        { h: 'What is an Ethernet cable, and what does it do?', list: [
          'An Ethernet cable is the wired connection of a local network (LAN). It carries Ethernet frames (the data) as electrical signals between two devices — for example a PC and a switch, or a switch and a router.',
          'Most Ethernet cables are copper unshielded twisted-pair (UTP) patch cables, such as CAT5 or CAT6, with RJ-45 plugs on each end.',
          'Cisco: use a straight-through UTP patch cable to connect a PC, server, printer or router to a switch.',
          'A copper Ethernet link (10/100/1000BASE-T) can be up to 100 meters (328 feet) long. Longer distances use fiber.',
          'Ethernet itself is defined by the IEEE 802.3 standards, made by the IEEE 802.3 Ethernet Working Group.',
        ] },
        { h: 'Cable types', list: [
          'Copper twisted pair (UTP): common for desktop and AP connections; standard Ethernet twisted-pair links reach up to 100 meters.',
          'Multimode fiber: larger core, used for shorter distances such as inside a building.',
          'Single-mode fiber: very small core and laser light, used for long distances.',
          'Ethernet is point-to-point and full duplex on switched links; older shared media (hubs) used half duplex, where collisions are normal.',
        ] },
        { h: 'Straight-through, crossover and Auto-MDIX', list: [
          'Straight-through cable: pin 1 on one end connects to pin 1 on the other end, pin 2 to pin 2, and so on. Cisco: use it to connect a PC, server, printer or router to a switch.',
          'Crossover cable: the transmit and receive pins are crossed. Cisco: use it to connect two ports in the same OSI layer, such as switch to switch (Layer 2) or router to router (Layer 3).',
          'Cisco\'s rule of thumb: same layer = crossover; different layers (PC or router to a switch) = straight-through.',
          'Auto-MDIX (automatic medium-dependent interface crossover) lets the switch port detect the cable type and correct it, so either cable works. On Catalyst switches it is enabled by default.',
          'Auto-MDIX needs the interface speed set to auto (negotiated) to work. Commands: mdix auto turns it on; no mdix auto turns it off.',
          'If BOTH ends have Auto-MDIX off and the wrong cable type is used, the link stays down (Cisco link-condition table).',
          'A rollover (console) cable is different again: it connects a PC to the device\'s console port for out-of-band management.',
        ] },
        { h: 'Reading interface counters', text: "Use show interfaces to see an interface's speed, duplex and error counters. Rising input errors and CRC errors usually point to a bad cable, a bad connector or interference. Runts are frames smaller than the minimum size and giants are larger than the maximum." },
        { h: 'Duplex and speed mismatches', text: "Both ends of a link must agree on speed and duplex. If one end is set to full duplex and the other to half duplex, the link comes up but performs badly: collisions (including late collisions) appear on the half-duplex side; Cisco's troubleshooting guide adds that a duplex mismatch shows as a rapid increase of FCS and alignment errors on the half-duplex side and runts on the full-duplex port. The safest setting is auto-negotiation on both ends, or the same fixed speed and duplex on both ends." },
        { h: 'v2.0 adds', text: 'The v2.0 topics also list distance, signal levels, pin-outs and cable types as things to diagnose: a cable that is too long, a fiber with low received light, or a wrongly wired cable can all cause errors or a down link.' },
      ],
      keyPoints: [
        'Single-mode fiber is for long distances; multimode fiber is for shorter distances; twisted-pair Ethernet reaches up to 100 meters.',
        'A duplex mismatch shows as collisions and rising FCS/alignment errors on the half-duplex side, and runts on the full-duplex side.',
        'Rising CRC and input errors usually mean a physical problem (cable, connector, interference).',
      ] },

    { id: 'infra-3', unit: 'u1', topic: 'infra', title: 'TCP, UDP and well-known ports (v1.1 topic; background for v2.0)', minutes: 10,
      summary: 'TCP is connection-oriented and reliable; UDP is connectionless and lightweight. Know the common port numbers.',
      sections: [
        { h: 'What is a port? (two meanings in networking)', list: [
          'Physical port: a connector on a device, such as a switch port or router interface, where a cable plugs in (for example GigabitEthernet0/1). Cisco: use a straight-through cable to connect a PC, server or router to a switch port.',
          'TCP/UDP port number: a number from 0 to 65535 that tells a device which application or service a packet is for, so one IP address can run many services at once (RFC 768 / RFC 9293). Example: a web server listens on TCP 443 (HTTPS), SSH on TCP 22.',
          'Port number ranges (RFC 6335, IANA): well-known or System Ports 0-1023, registered or User Ports 1024-49151, and dynamic or ephemeral ports 49152-65535 (used by clients for their side of a connection).',
          'IP address + port number together identify one conversation end (a socket): for example 192.168.1.10 port 51000 talking to 203.0.113.5 port 443.',
        ] },
        { h: 'TCP', list: [
          'Connection-oriented: opens a connection with a three-way handshake (SYN, SYN-ACK, ACK).',
          'Reliable: sequence numbers and acknowledgments; lost data is retransmitted.',
          'Flow control with a window, and data is delivered in order.',
          'Used by web (HTTP/HTTPS), SSH, Telnet, FTP, SMTP.',
        ] },
        { h: 'UDP', list: [
          'Connectionless: no handshake, no acknowledgments, no retransmission.',
          'Small 8-byte header, low overhead; good for real-time traffic such as voice and video, and for simple queries.',
          'Used by DHCP, TFTP, SNMP, syslog and NTP; DNS uses UDP for most queries.',
        ] },
        { h: 'Well-known ports (IANA registry)', list: [
          'FTP 20/21 (TCP) · SSH 22 (TCP) · Telnet 23 (TCP) · SMTP 25 (TCP)',
          'DNS 53 (UDP and TCP) · DHCP 67 server / 68 client (UDP) · TFTP 69 (UDP)',
          'HTTP 80 (TCP) · NTP 123 (UDP) · SNMP 161, traps 162 (UDP) · HTTPS 443 (TCP)',
          'Syslog 514 (UDP) · TACACS+ 49 (TCP) · RADIUS 1812/1813 (UDP)',
        ] },
      ],
      keyPoints: [
        'TCP uses a three-way handshake (SYN, SYN-ACK, ACK), acknowledgments and retransmission.',
        'UDP is connectionless with an 8-byte header and no retransmission.',
        'Key ports: SSH 22, Telnet 23, DNS 53, DHCP 67/68, TFTP 69, HTTP 80, NTP 123, SNMP 161/162, HTTPS 443, syslog 514.',
      ] },

    { id: 'infra-4', unit: 'u1', topic: 'infra', title: 'IPv4 addresses and private addressing', minutes: 10,
      summary: 'An IPv4 address is 32 bits. The prefix length says how many bits are the network part. Some ranges are private and never routed on the internet.',
      sections: [
        { h: 'What is a subnet mask? (the address and the mask)', text: 'An IPv4 address is 32 bits written as four decimal octets, for example 192.0.2.10. The subnet mask (or prefix length, such as /24 = 255.255.255.0) marks which bits are the network part; the rest is the host part. CIDR (classless inter-domain routing) means any prefix length can be used, not just the old class A, B and C boundaries.' },
        { h: 'Special addresses in each subnet', list: [
          'Network address: all host bits 0. It names the subnet and is not given to a host.',
          'Broadcast address: all host bits 1. It reaches every host in the subnet and is not given to a host.',
          'Usable hosts in a subnet = 2^(host bits) − 2. (A /32 is a single host address, used for example in host routes.)',
        ] },
        { h: 'Private IPv4 ranges (RFC 1918)', list: [
          '10.0.0.0/8 (10.0.0.0 – 10.255.255.255)',
          '172.16.0.0/12 (172.16.0.0 – 172.31.255.255)',
          '192.168.0.0/16 (192.168.0.0 – 192.168.255.255)',
          'Private addresses can be reused by any organization; to reach the internet they are translated with NAT.',
        ] },
        { h: 'Other ranges to recognize', list: [
          '127.0.0.0/8: loopback (the device itself).',
          '169.254.0.0/16: link-local; a host may give itself one of these (APIPA) when it gets no answer from DHCP.',
        ] },
      ],
      keyPoints: [
        'Private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 (RFC 1918).',
        'The network address (host bits all 0) and broadcast address (host bits all 1) cannot be assigned to hosts.',
        'Usable hosts per subnet = 2^(host bits) − 2.',
      ] },

    { id: 'infra-5', unit: 'u1', topic: 'infra', title: 'Subnetting step by step', minutes: 15,
      summary: 'A fast, repeatable method to find the network, broadcast and host range for any IPv4 address and prefix.',
      sections: [
        { h: 'Why do we need subnets?', list: [
          'Subnetting splits one block of addresses into several smaller logical networks. Without it you could use only one network from the whole block (Cisco).',
          'Each link or VLAN gets its own subnet (its own network ID), and a router or Layer 3 switch connects the subnets.',
          'Each subnet is its own broadcast domain, so broadcasts stay inside it. One very large flat network causes problems: RFC 3927 suggests dividing a link with more than about 1300 hosts into two or more subnets.',
          'Right-sized subnets (with VLSM) waste fewer addresses than one big block — the old fixed class sizes were often far too large for an organization (RFC 4632).',
        ] },
        { h: 'Binary basics for subnetting (8-bit octets)', list: [
          'Every IPv4 address and subnet mask is 32 bits split into four 8-bit octets (RFC 791). Each bit in an octet has a fixed place value from left to right: 128, 64, 32, 16, 8, 4, 2, 1.',
          'Add the place values where the bit is 1: for example, 11000000 in binary = 128 + 64 = 192 (so /26 has 26 ones: 255.255.255.192).',
          'All eight bits set to 1 (11111111) = 255; all eight bits set to 0 (00000000) = 0.',
          'The /prefix length (CIDR notation, RFC 4632) simply counts how many consecutive 1-bits are in the mask from the left: /24 has 24 network bits and 32 − 24 = 8 host bits.',
        ] },
        { h: 'Finding the network address, broadcast address and host range (block-size method)', list: [
          '1. Find the "interesting" octet: the octet where the mask is not 255 or 0.',
          '2. Block size = 256 − the mask value in that octet.',
          '3. The network address is the multiple of the block size at or below the address in that octet.',
          '4. The broadcast address is the next network address minus 1.',
          '5. Usable hosts are everything between the network and broadcast addresses.',
        ] },
        { h: 'Worked example: 192.168.10.77/27', list: [
          '/27 = 255.255.255.224; the interesting octet is the 4th.',
          'Block size = 256 − 224 = 32. Multiples: 0, 32, 64, 96 …',
          '77 falls between 64 and 96, so the network is 192.168.10.64.',
          'Broadcast = 96 − 1 → 192.168.10.95.',
          'Usable hosts: 192.168.10.65 – 192.168.10.94 (2^5 − 2 = 30 hosts).',
        ] },
        { h: 'Masks to know', list: [
          '/24 = 255.255.255.0 (254 hosts) · /25 = .128 (126) · /26 = .192 (62)',
          '/27 = .224 (30) · /28 = .240 (14) · /29 = .248 (6) · /30 = .252 (2)',
        ] },
        { h: 'Choosing a mask', text: 'To fit N hosts, find the smallest number of host bits h where 2^h − 2 ≥ N. For 50 hosts, h = 6 (62 hosts), so use /26. Point-to-point links between two routers commonly use /30 (2 hosts).' },
        { h: 'VLSM: a different mask for each subnet', list: [
          'VLSM (Variable Length Subnet Masks), in Cisco\'s words, "allow you to use different masks for each subnet", so address space is used efficiently instead of giving every subnet the same size.',
          'Step 1: for each subnet, pick the smallest mask that fits its hosts (2^h − 2 ≥ hosts).',
          'Step 2: assign the LARGEST subnets first, then the smaller ones, so the blocks line up without overlapping.',
          'Cisco\'s example (192.168.5.0/24): netB 28 hosts → 192.168.5.0/27 (hosts .1–.30); netE 28 hosts → .32/27 (.33–.62); netA 14 hosts → .64/28 (.65–.78); netD 7 hosts → .80/28 (.81–.94); netC 2 hosts → .96/30 (.97–.98).',
          'Why netD needs /28 and not /29: a /29 gives only 6 usable hosts, and netD needs 7.',
          'VLSM depends on classless addressing (CIDR, RFC 4632): routing protocols and routers carry the prefix length with each route.',
        ] },
      ],
      keyPoints: [
        'Block size = 256 − the mask value in the interesting octet.',
        '192.168.10.77/27 is in network 192.168.10.64 with broadcast 192.168.10.95.',
        'To fit N hosts, choose host bits h so that 2^h − 2 ≥ N.',
      ] },

    { id: 'infra-6', unit: 'u1', topic: 'infra', title: 'IPv6 addresses and prefixes', minutes: 14,
      summary: 'IPv6 addresses are 128 bits written in hexadecimal. Know the address types, how to shorten an address, and modified EUI-64.',
      sections: [
        { h: 'Writing IPv6 addresses', list: [
          '128 bits written as eight groups of four hexadecimal digits, separated by colons.',
          'Leading zeros in a group can be left out (0db8 → db8).',
          'One run of consecutive all-zero groups can be replaced by :: — only once per address.',
          'Example: 2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1.',
          'A LAN subnet normally uses a /64 prefix: 64 bits of prefix and a 64-bit interface ID.',
        ] },
        { h: 'IPv6 address types and prefixes (RFC 4291 and RFC 4193)', list: [
          'Global unicast: routable on the internet; currently assigned from 2000::/3.',
          'Unique local: private use, fc00::/7 (in practice fd00::/8).',
          'Link-local: fe80::/10; every IPv6 interface has one; never routed off the link.',
          'Multicast: ff00::/8. IPv6 has no broadcast addresses; multicast is used instead.',
          'Anycast: a unicast address assigned to several interfaces; packets go to the nearest one.',
          'Loopback: ::1.',
        ] },
        { h: 'Modified EUI-64', list: [
          'Builds a 64-bit interface ID from a 48-bit MAC address.',
          'Split the MAC in half and insert FFFE in the middle.',
          'Flip the 7th bit of the first byte (the universal/local bit).',
          'Example: MAC 00:1A:2B:3C:4D:5E → interface ID 021A:2BFF:FE3C:4D5E.',
        ] },
        { h: 'Getting an address', text: 'A host can get an IPv6 address by manual configuration, by SLAAC (stateless address autoconfiguration, RFC 4862, using the prefix in router advertisements), or by DHCPv6. On a Cisco router: ipv6 address 2001:db8:1:1::1/64, or ipv6 address 2001:db8:1:1::/64 eui-64.' },
        { h: 'IPv6 Neighbor Discovery (replaces ARP in IPv6)', list: [
          'IPv6 uses Neighbor Discovery (RFC 4861, ICMPv6 messages) instead of ARP to find neighbors\' link-layer (MAC) addresses and routers.',
          'Router Solicitation (RS): a host asks routers to send a Router Advertisement now instead of waiting.',
          'Router Advertisement (RA): routers announce themselves with link information such as the prefix — this is what SLAAC (RFC 4862) uses to build an address.',
          'Neighbor Solicitation (NS): asks for a neighbor\'s link-layer address, or checks that it is still reachable. NS is also used for Duplicate Address Detection (DAD) before a host uses a new address.',
          'Neighbor Advertisement (NA): the answer to an NS (a node can also send one unasked to announce a change).',
          'Redirect: a router tells a host about a better first hop for a destination.',
        ] },
      ],
      keyPoints: [
        'The :: shortcut can replace one run of all-zero groups and may be used only once in an address.',
        'Link-local is fe80::/10, unique local is fc00::/7, multicast is ff00::/8, and IPv6 has no broadcast.',
        'Modified EUI-64 inserts FFFE in the middle of the MAC and flips the 7th bit.',
      ] },

    { id: 'infra-7', unit: 'u1', topic: 'infra', title: 'Wireless principles', minutes: 12,
      summary: 'Bands and channels, SSIDs, RF behavior and the causes of interference.',
      sections: [
        { h: 'Bands and channels', list: [
          '2.4 GHz: longer reach but few channels; channels 1, 6 and 11 are the commonly used non-overlapping channels.',
          '5 GHz: many more non-overlapping channels and less crowding, but shorter reach.',
          '6 GHz: added with Wi-Fi 6E; many wide channels.',
          'Neighboring APs should use non-overlapping channels so they do not interfere with each other.',
        ] },
        { h: 'SSID and RF', list: [
          'SSID (service set identifier): the name of a wireless network. One AP can offer several SSIDs.',
          'RF signals weaken with distance and when passing through walls, floors and people; metal and water absorb or reflect them.',
          'Higher frequencies generally reach less far through obstacles than lower ones.',
        ] },
        { h: 'Measuring RF: dBm, RSSI and SNR', list: [
          'dBm: a power level compared with 1 milliwatt (0 dBm = 1 mW). Cisco\'s rules: +3 dB doubles the power, −3 dB halves it, +10 dB is 10 times the power.',
          'Received signals are weak, so they are negative dBm numbers. Closer to zero is stronger: −60 dBm is stronger than −75 dBm.',
          'Cisco uses −66 dBm as a common target when surveying for client coverage (earlier, −67 dBm was used).',
          'RSSI (Received Signal Strength Indicator) measures the power of a received wireless signal and is used to judge connection quality.',
          'SNR (signal-to-noise ratio): how far the signal is above the background noise, in dB. Cisco: data rates depend on the received signal strength and the SNR — the stronger the signal and the better the SNR, the faster the data rate.',
          'Co-channel and adjacent-channel interference from nearby devices raise the noise and lower the SNR.',
        ] },
        { h: 'Causes of interference', list: [
          'Co-channel interference: nearby APs on the same channel share the airtime.',
          'Adjacent-channel interference: overlapping channels, e.g. channels 1 and 3 in 2.4 GHz.',
          'Non-Wi-Fi sources in 2.4 GHz such as microwave ovens and Bluetooth devices.',
        ] },
        { h: 'Encryption', text: 'Wireless traffic travels through the air, so it must be encrypted. WPA2 and WPA3 are covered in the Security unit.' },
      ],
      keyPoints: [
        'In 2.4 GHz the non-overlapping channels are 1, 6 and 11.',
        'An SSID is the name of a wireless network.',
        'Nearby APs on the same channel cause co-channel interference.',
      ] },

    { id: 'infra-8', unit: 'u1', topic: 'infra', title: 'Virtualization: hypervisors, VMs, containers and VRFs', minutes: 10,
      summary: 'A hypervisor runs virtual machines; containers share the host operating system kernel; VRFs give one router several separate routing tables.',
      sections: [
        { h: 'Hypervisors and virtual machines', list: [
          'A virtual machine (VM) is a full computer in software with its own operating system.',
          'A hypervisor creates and runs VMs and shares the physical hardware among them.',
          'Type 1 (bare-metal) hypervisors run directly on the hardware; Type 2 (hosted) hypervisors run on top of an ordinary operating system.',
        ] },
        { h: 'Containers', text: 'A container packages an application with what it needs to run, but shares the host operating system kernel instead of carrying a full operating system. Containers are smaller and start faster than VMs.' },
        { h: 'VRF (virtual routing and forwarding)', text: 'A VRF splits one physical router into several virtual routers, each with its own routing table. Because the tables are separate, different VRFs can even use the same (overlapping) IP addresses. (VRFs are listed on v1.1.)' },
        { h: 'Networking the VMs', text: 'Virtual machines connect to a virtual switch inside the host. When a host carries several VLANs, the physical switch port facing it is usually an 802.1Q trunk (v2.0 topic 2.2.d, virtualized hosts).' },
      ],
      keyPoints: [
        'A Type 1 hypervisor runs on the hardware; a Type 2 hypervisor runs on a host operating system.',
        'Containers share the host operating system kernel; VMs each run their own operating system.',
        'A VRF gives one router several separate routing tables, so addresses can overlap between VRFs.',
      ] },

    { id: 'infra-9', unit: 'u1', topic: 'infra', title: 'DHCPv4 and client IP settings', minutes: 12,
      summary: 'How a client gets an address with DHCP, why a relay is needed across routers, and how to check the result on the client.',
      sections: [
        { h: 'What is DHCP, and what is it for?', text: 'DHCP (Dynamic Host Configuration Protocol, RFC 2131) passes configuration information to hosts on a network, so each device gets its IP address, mask, default gateway and DNS servers automatically instead of someone typing them in by hand.' },
        { h: 'What happens if two devices have the same IP address?', list: [
          'An IP address must belong to only one device on a network. Two devices with the same address is an address conflict (a duplicate address), and traffic for that address cannot reliably reach the right device.',
          'DHCP tries to prevent it: before offering an address, the server may check that it is not already in use, for example by sending a ping (ICMP Echo Request) to it (RFC 2131).',
          'On a Cisco DHCP server, an address found in conflict is removed from the pool and not handed out again until an administrator clears it (show ip dhcp conflict, clear ip dhcp conflict).',
          'IPv6 hosts check first with Duplicate Address Detection: a Neighbor Solicitation for the address they want to use (RFC 4861, RFC 4862).',
          'Common causes: a static address typed inside the DHCP pool range, or the same static address given to two devices. Fix: give the device a unique address, and keep static addresses outside the DHCP pool (or exclude them with ip dhcp excluded-address).',
        ] },
        { h: 'The DHCP exchange (RFC 2131)', list: [
          'DHCPDISCOVER: the client broadcasts to find a server.',
          'DHCPOFFER: a server offers an address and settings.',
          'DHCPREQUEST: the client asks for the offered address.',
          'DHCPACK: the server confirms; the client uses the address for the lease time.',
          'DHCP uses UDP: server port 67, client port 68.',
        ] },
        { h: 'What DHCP hands out', text: 'IP address and mask, default gateway, DNS server addresses, domain name and lease time.' },
        { h: 'DHCP relay', text: 'Routers do not forward broadcasts, so a client cannot reach a DHCP server on another subnet by itself. A relay agent on the router interface facing the clients forwards the requests to the server as unicast. On Cisco IOS: interface g0/1, then ip helper-address 10.1.1.5.' },
        { h: 'Cisco IOS as client or server', list: [
          'DHCP client on a router interface: ip address dhcp.',
          'DHCP server: ip dhcp excluded-address …, then ip dhcp pool NAME with network, default-router and dns-server.',
          'Check: show ip dhcp binding (leases handed out), show ip dhcp pool.',
        ] },
        { h: 'Checking a client', list: [
          'Windows: ipconfig /all shows the address, mask, default gateway, DNS servers and DHCP lease; ipconfig /release and ipconfig /renew get a new lease.',
          'A 169.254.x.x address on a client means it did not get an answer from a DHCP server.',
          'macOS and Linux show the same information in their network settings and terminal tools.',
        ] },
      ],
      keyPoints: [
        'DHCP steps: Discover, Offer, Request, Acknowledge (DORA).',
        'DHCP uses UDP ports 67 (server) and 68 (client).',
        'ip helper-address on the client-facing interface relays DHCP broadcasts to a server on another subnet.',
        'On Windows, ipconfig /all shows the address, gateway, DNS and lease.',
      ] },

    // ------------------------------------------------------------------ u2 switch
    { id: 'switch-1', unit: 'u2', topic: 'switch', title: 'How a switch forwards frames (v1.1 topic; background for v2.0)', minutes: 10,
      summary: 'A switch learns source MAC addresses, forwards known destinations out one port, and floods unknown ones.',
      sections: [
        { h: 'MAC learning and aging', text: 'When a frame arrives, the switch records the source MAC address and the port it came in on in its MAC address table. Entries that are not refreshed are removed after the aging time (300 seconds by default on Cisco Catalyst switches).' },
        { h: 'Forwarding decisions', list: [
          'Known unicast destination: forwarded only out the port listed in the MAC address table.',
          'Unknown unicast, broadcast (ff:ff:ff:ff:ff:ff) and unknown multicast: flooded out every port in the same VLAN except the port it arrived on.',
          'If the destination is on the same port the frame came in on, the frame is filtered (not forwarded).',
        ] },
        { h: 'Commands', list: [
          'show mac address-table: list learned MAC addresses with VLAN and port.',
          'show mac address-table dynamic interface g0/1: entries for one port.',
          'clear mac address-table dynamic: remove learned entries.',
        ] },
        { h: 'ARP connects the layers', text: 'Before a host sends to an IPv4 address on its own local network, it uses ARP (RFC 826) to learn the MAC that belongs to that IP. The ARP request goes to everyone on the LAN; the reply comes back unicast. For a destination on another network, the host ARPs for its default gateway instead.' },
      ],
      keyPoints: [
        'A switch learns the source MAC address of each frame and the port it arrived on.',
        'Unknown unicast and broadcast frames are flooded out all ports in the VLAN except the incoming port.',
        'show mac address-table lists the learned addresses.',
      ] },

    { id: 'switch-2', unit: 'u2', topic: 'switch', title: 'VLANs and access ports', minutes: 12,
      summary: 'A VLAN is a separate broadcast domain on a switch. Access ports carry one data VLAN and can add a voice VLAN for an IP phone.',
      sections: [
        { h: 'What a VLAN does', text: 'Each VLAN is its own broadcast domain and normally its own IP subnet. Devices in different VLANs cannot talk to each other unless traffic is routed between the VLANs.' },
        { h: 'VLAN numbers', list: [
          'Normal-range VLANs: 1–1005 (Cisco: "Normal-range VLANs are VLANs with IDs from 1 to 1005"). Of these you can create and use 1–1001; 1002–1005 are reserved for legacy Token Ring and FDDI and cannot be deleted.',
          'Extended-range VLANs: 1006–4094.',
          'VLAN 1 is the default VLAN: it is created when the switch starts, every switch port starts in VLAN 1, and it cannot be deleted.',
        ] },
        { h: 'Configuring an access port', list: [
          'vlan 10, then name SALES (create the VLAN).',
          'interface g0/5, switchport mode access, switchport access vlan 10.',
          'For an IP phone with a PC behind it: switchport voice vlan 20 — the phone tags voice traffic for VLAN 20 while the PC\'s traffic stays in the data VLAN.',
          'Check: show vlan brief, show interfaces g0/5 switchport.',
        ] },
        { h: 'Inter-VLAN connectivity', text: 'Traffic between VLANs needs a Layer 3 device. Options: a router with one subinterface per VLAN on a trunk ("router on a stick", using encapsulation dot1q <vlan>), or a Layer 3 switch with one switch virtual interface (SVI) per VLAN — interface vlan 10 with an IP address — and ip routing turned on.' },
      ],
      keyPoints: [
        'Each VLAN is a separate broadcast domain; traffic between VLANs must be routed.',
        'Normal-range VLANs are 1–1005 (1002–1005 are reserved, so 1–1001 are usable); extended-range VLANs are 1006–4094; every port starts in VLAN 1.',
        'switchport voice vlan lets an IP phone use a separate voice VLAN on an access port.',
      ] },

    { id: 'switch-3', unit: 'u2', topic: 'switch', title: 'Trunks, 802.1Q, native VLAN and SVIs', minutes: 12,
      summary: 'A trunk carries many VLANs between switches by adding an 802.1Q tag. The native VLAN is sent untagged and must match on both ends.',
      sections: [
        { h: '802.1Q tagging', text: 'On a trunk, the switch inserts a 4-byte 802.1Q tag into each frame. The tag holds a 12-bit VLAN ID, so the far switch knows which VLAN the frame belongs to.' },
        { h: 'What the native VLAN is on an 802.1Q trunk', list: [
          'Frames in the native VLAN are sent without a tag. The default native VLAN is VLAN 1.',
          'Both ends of a trunk must use the same native VLAN; Cisco warns that a native VLAN mismatch can cause spanning-tree loops.',
                  ] },
        { h: 'Configuring a trunk', list: [
          'interface g0/24, switchport mode trunk.',
          'On switches that also support the older ISL method, first: switchport trunk encapsulation dot1q.',
          'switchport trunk native vlan 99 · switchport trunk allowed vlan 10,20,99.',
          'switchport nonegotiate turns off DTP (Dynamic Trunking Protocol) negotiation messages.',
          'Check: show interfaces trunk.',
        ] },
        { h: 'Layer 3 interfaces and SVIs (v2.0 2.1)', list: [
          'SVI: interface vlan 10 with ip address 10.10.10.1 255.255.255.0 — the default gateway for VLAN 10 on a Layer 3 switch (needs ip routing).',
          'Routed port: no switchport on a Layer 3 switch interface makes it behave like a router port that takes an IP address.',
          'Router on a stick: interface g0/0.10, encapsulation dot1q 10, ip address … for each VLAN.',
        ] },
      ],
      keyPoints: [
        'An 802.1Q tag is 4 bytes and carries a 12-bit VLAN ID.',
        'The native VLAN is untagged, is VLAN 1 by default, and must match on both ends of the trunk.',
        'show interfaces trunk shows trunking ports, the native VLAN and allowed VLANs.',
      ] },

    { id: 'switch-4', unit: 'u2', topic: 'switch', title: 'CDP and LLDP', minutes: 8,
      summary: 'Discovery protocols tell you which device, port and address sit at the other end of each link — useful for checking documentation.',
      sections: [
        { h: 'CDP (Cisco Discovery Protocol)', list: [
          'Cisco proprietary; enabled by default on Cisco devices.',
          'show cdp neighbors: device ID, local interface, holdtime, capability, platform and remote port.',
          'show cdp neighbors detail: also the neighbor\'s IP address and software version.',
          'Turn off everywhere with no cdp run, or on one interface with no cdp enable.',
        ] },
        { h: 'LLDP (Link Layer Discovery Protocol)', list: [
          'Open standard (IEEE 802.1AB), works between different vendors.',
          'On many Cisco IOS devices it is off by default: turn it on with lldp run.',
          'Per interface: lldp transmit and lldp receive.',
          'show lldp neighbors [detail].',
        ] },
        { h: 'Validating documentation (v2.0 2.3)', text: 'Compare the neighbor tables with the network diagram: if a diagram says Switch A g0/1 connects to Router B g0/0, show cdp neighbors on Switch A should list Router B with port g0/0 on interface g0/1.' },
        { h: 'Security note', text: 'Discovery messages reveal device names, models, software versions and addresses. Turning them off on ports that face untrusted users or the internet is a common hardening step.' },
      ],
      keyPoints: [
        'CDP is Cisco proprietary and on by default; LLDP (IEEE 802.1AB) is an open standard.',
        'LLDP is started on Cisco IOS with lldp run.',
        'show cdp neighbors detail shows the neighbor\'s IP address and software version.',
      ] },

    { id: 'switch-5', unit: 'u2', topic: 'switch', title: 'EtherChannel with LACP', minutes: 10,
      summary: 'EtherChannel bundles several physical links into one logical link for more bandwidth and redundancy. LACP negotiates the bundle.',
      sections: [
        { h: 'Why bundle links', text: 'Spanning tree would block all but one of several parallel links between two switches. An EtherChannel makes them one logical port-channel interface, so all links forward traffic and the bundle survives a single link failure.' },
        { h: 'Negotiation modes', list: [
          'LACP (IEEE standard): active (sends LACP) and passive (only answers). Active–active or active–passive forms a channel; passive–passive does not.',
          'PAgP (Cisco proprietary): desirable and auto. Desirable–desirable or desirable–auto forms a channel; auto–auto does not.',
          'on: forces the channel with no negotiation; both ends must be on.',
        ] },
        { h: 'Configuration', list: [
          'interface range g0/1 - 2, then channel-group 1 mode active.',
          'Settings go on interface port-channel 1 (for example switchport mode trunk).',
          'Member ports must match: speed, duplex, access VLAN or trunk settings.',
          'Layer 3 EtherChannel: no switchport on the members and the port-channel, then put the IP address on interface port-channel 1.',
          'Check: show etherchannel summary (look for SU = Layer 2 in use, RU = Layer 3 in use, P = bundled port).',
        ] },
      ],
      keyPoints: [
        'LACP modes are active and passive; at least one side must be active.',
        'Member ports must have matching speed, duplex and VLAN/trunk settings.',
        'show etherchannel summary shows the bundle and its member ports.',
      ] },

    { id: 'switch-6', unit: 'u2', topic: 'switch', title: 'Rapid PVST+ spanning tree', minutes: 15,
      summary: 'Spanning tree blocks redundant Layer 2 paths to stop loops. Rapid PVST+ runs one rapid spanning tree (802.1w) per VLAN.',
      sections: [
        { h: 'Why spanning tree is needed', text: 'Redundant links between switches create Layer 2 loops, which Cisco says can cause broadcast storms and address-learning problems. Spanning tree blocks the extra paths. Switches exchange spanning-tree frames called bridge protocol data units (BPDUs) to build a loop-free tree.' },
        { h: 'Electing the root bridge', list: [
          'The switch with the lowest bridge ID becomes the root bridge.',
          'Bridge ID = priority + extended system ID (the VLAN number) + MAC address. The lowest priority wins; on a tie, the lowest MAC wins.',
          'Default priority is 32768; priority is set in multiples of 4096. With the extended system ID the VLAN number is added, so show spanning-tree shows 32778 for a default switch in VLAN 10.',
          'spanning-tree vlan 10 root primary / root secondary make a switch the root or the backup root for VLAN 10.',
        ] },
        { h: 'Port roles (RSTP)', list: [
          'Root port: each non-root switch\'s best (lowest-cost) port toward the root bridge.',
          'Designated port: the port that sends the best BPDU on a segment; all ports on the root bridge are designated.',
          'Alternate port: a blocked backup path toward the root, via another switch.',
          'Backup port: a blocked backup to a segment the same switch already connects to.',
        ] },
        { h: 'Port states (RSTP)', text: 'RSTP has three states: discarding, learning and forwarding. The old 802.1D disabled, blocking and listening states are merged into discarding.' },
        { h: 'Protecting the tree', list: [
          'PortFast: an edge port (to a PC or server) goes straight to forwarding. Use it only on ports to end devices: spanning-tree portfast.',
          'BPDU guard: shuts down (err-disables) a PortFast port if a BPDU arrives — someone plugged in a switch: spanning-tree bpduguard enable.',
          'Root guard: stops a port from becoming a root port; a superior BPDU puts it in root-inconsistent state.',
          'Loop guard: stops a root or alternate port from becoming designated when its BPDUs stop arriving.',
          'BPDU filter (v1.1 only): stops sending and receiving BPDUs on a port.',
        ] },
        { h: 'Commands', list: [
          'spanning-tree mode rapid-pvst',
          'show spanning-tree vlan 10: root ID, this bridge ID, each port\'s role, state and cost.',
        ] },
      ],
      keyPoints: [
        'The root bridge is the switch with the lowest bridge ID (priority, then MAC); default priority is 32768.',
        'RSTP port states are discarding, learning and forwarding.',
        'RSTP port roles are root, designated, alternate and backup.',
        'BPDU guard err-disables a PortFast port that receives a BPDU.',
      ] },

    { id: 'switch-7', unit: 'u2', topic: 'switch', title: 'Troubleshooting with show, ping and traceroute', minutes: 12,
      summary: 'A short toolkit for finding Layer 2 and Layer 3 problems on Cisco IOS devices.',
      sections: [
        { h: 'Show commands to start with', list: [
          'show ip interface brief: every interface with its IP address, status (up/down/administratively down) and protocol.',
          'show interfaces: speed, duplex, errors and counters for each interface.',
          'show running-config: the active configuration.',
          'show logging: recent log messages (for example interfaces going up and down).',
          'show ip route, show mac address-table, show vlan brief, show interfaces trunk.',
        ] },
        { h: 'Interface status', list: [
          'administratively down: the interface has the shutdown command — use no shutdown.',
          'down/down: Layer 1 problem — cable, the other end is off, wrong cable.',
          'up/down: Layer 1 is fine but Layer 2 is not (for example an encapsulation mismatch on a serial link).',
          'err-disabled (on switches): shut down by a protection feature such as port security or BPDU guard.',
        ] },
        { h: 'ping and extended ping', list: [
          'ping sends ICMP echo requests. In Cisco output, ! = reply received, . = timed out, U = destination unreachable.',
          'Extended ping: type ping on its own in privileged EXEC mode to set the source interface or address, repeat count and size. Testing from a LAN interface as source proves the return route to that LAN works.',
        ] },
        { h: 'traceroute', text: 'traceroute sends probes with an increasing TTL (1, 2, 3 …). Each router that drops a probe at TTL 0 replies, so you see the path hop by hop and where it stops.' },
        { h: 'Packet captures (v2.0 2.4)', text: 'A capture shows the actual frames: for example DHCP Discover messages with no Offer back, or ARP requests with no reply, point to where traffic is lost.' },
      ],
      keyPoints: [
        'show ip interface brief shows every interface\'s IP address, status and protocol.',
        'In Cisco ping output, ! means a reply, . means a timeout and U means unreachable.',
        'traceroute increases the TTL by one for each hop to reveal the path.',
      ] },

    { id: 'switch-8', unit: 'u2', topic: 'switch', title: 'Wireless architectures and AP connections', minutes: 12,
      summary: 'Autonomous, controller-based and cloud-managed wireless, AP modes, and how APs and WLCs connect to switches.',
      sections: [
        { h: 'Architectures (v1.1 topic; background for v2.0)', list: [
          'Autonomous AP: each AP is configured and managed on its own.',
          'Controller-based (lightweight APs): a wireless LAN controller (WLC) manages the APs. APs and the WLC talk over CAPWAP tunnels (RFC 5415): UDP 5246 for control and 5247 for data.',
          'Cloud-managed: APs are managed from a cloud dashboard (for example Cisco Meraki).',
        ] },
        { h: 'Common AP modes (v1.1 topic; background for v2.0)', list: [
          'Local: the default for lightweight APs; serves clients and tunnels their traffic to the WLC.',
          'FlexConnect: can switch client traffic locally at a branch. If it loses its connection to the controller it goes into standalone mode, where locally switched WLANs keep working (centrally switched WLANs go down).',
          'Monitor: does not serve clients; monitors the radio channels (for example for rogue detection).',
          'Sniffer: captures wireless frames and sends them to a packet analyzer.',
          'Bridge/mesh: connects APs to each other wirelessly.',
        ] },
        { h: 'Physical connections', list: [
          'Lightweight AP in local mode: usually connects to a switch access port, because its client traffic is carried to the WLC inside the CAPWAP tunnel.',
          'FlexConnect or autonomous AP with several SSIDs mapped to VLANs: connects to an 802.1Q trunk port.',
          'WLC: connects to the switch with trunk ports, often several bundled in a LAG (link aggregation group) for bandwidth and redundancy.',
          'APs are often powered by PoE from the switch port.',
        ] },
      ],
      keyPoints: [
        'Lightweight APs are managed by a WLC over CAPWAP (UDP 5246 control, 5247 data).',
        'Local mode is the default lightweight AP mode; FlexConnect can switch traffic locally at a branch.',
        'A WLC usually connects to the switch with trunk ports, often bundled in a LAG.',
      ] },

    // ------------------------------------------------------------------ u3 route
    { id: 'route-1', unit: 'u3', topic: 'route', title: 'Reading a routing table', minutes: 12,
      summary: 'Every line of show ip route tells you where the route came from, the destination prefix, its administrative distance and metric, and the next hop.',
      sections: [
        { h: 'Parts of a route', list: [
          'Code: where the route came from — C connected, L local (the router\'s own address, /32), S static, O OSPF, D EIGRP, R RIP, B BGP. An asterisk (S*) marks a candidate default route.',
          'Prefix and mask: the destination network, for example 10.1.2.0/24.',
          '[AD/metric]: for example [110/20] = administrative distance 110 (OSPF), metric (cost) 20.',
          'Next hop: "via 10.0.0.2" — the neighbor router the packet is sent to — and the outgoing interface.',
          'Gateway of last resort: the default route (0.0.0.0/0) used when nothing more specific matches.',
        ] },
        { h: 'Example', text: 'O 10.1.2.0/24 [110/20] via 10.0.0.2, 00:05:12, GigabitEthernet0/1 — learned by OSPF, AD 110, cost 20, sent to 10.0.0.2 out g0/1.' },
        { h: 'Default administrative distances (Cisco)', list: [
          'Connected 0 · Static 1 · eBGP 20 · Internal EIGRP 90 · OSPF 110',
          'IS-IS 115 · RIP 120 · External EIGRP 170 · iBGP 200 · Unknown 255 (never used)',
          'Lower administrative distance = more trusted source.',
        ] },
      ],
      keyPoints: [
        'In [110/20], 110 is the administrative distance and 20 is the metric.',
        'Default AD: connected 0, static 1, eBGP 20, internal EIGRP 90, OSPF 110, RIP 120, external EIGRP 170, iBGP 200.',
        'The gateway of last resort is the default route used when no more specific route matches.',
      ] },

    { id: 'route-2', unit: 'u3', topic: 'route', title: 'How a router chooses a route', minutes: 10,
      summary: 'Longest prefix match first, then administrative distance between sources, then metric within one routing protocol.',
      sections: [
        { h: '1. Longest prefix match', text: 'For each packet the router uses the matching route with the longest prefix (the most specific route). A packet to 10.1.1.5 matches 10.0.0.0/8, 10.1.0.0/16 and 10.1.1.0/24; the /24 wins, whatever its AD or metric.' },
        { h: '2. Administrative distance', text: 'When two different sources offer the same prefix and length, the router puts only the one with the lowest administrative distance into the routing table. A static route (AD 1) beats an OSPF route (AD 110) for the same prefix.' },
        { h: '3. Metric', text: 'When one routing protocol knows several paths to the same prefix, it installs the lowest metric (for OSPF, the lowest total cost). Equal metrics can be installed together for equal-cost load balancing.' },
      ],
      keyPoints: [
        'The router first chooses the longest (most specific) matching prefix.',
        'For the same prefix from different sources, the lowest administrative distance wins.',
        'Within one routing protocol, the lowest metric wins.',
      ] },

    { id: 'route-3', unit: 'u3', topic: 'route', title: 'IPv4 and IPv6 static routes', minutes: 14,
      summary: 'Default, network, host and floating static routes, and how to troubleshoot them.',
      sections: [
        { h: 'Static or dynamic routing: when to use which', list: [
          'Static routes are typed in by hand on each router. They never change by themselves: if a link fails, someone has to fix the route (unless a backup floating static route is configured).',
          'Static routes suit small networks with only one path to an outside network (for example a default route to the internet), and are used to control exactly how some traffic is sent.',
          'A dynamic routing protocol such as OSPF lets routers learn routes from each other and pick a new path by themselves when a link goes down. In networks with many sites or many paths it is much easier to manage and scale than typing static routes on every router.',
          'Static routes have an administrative distance of 1, so they are preferred over OSPF (110) for the same prefix and length. Many networks use both: OSPF inside, plus a static default route toward the internet.',
        ] },
        { h: 'IPv4 syntax', list: [
          'ip route <prefix> <mask> <next-hop-IP | exit-interface> [administrative-distance]',
          'Network route: ip route 192.168.50.0 255.255.255.0 10.0.0.2',
          'Default route: ip route 0.0.0.0 0.0.0.0 203.0.113.1',
          'Host route: ip route 192.168.50.10 255.255.255.255 10.0.0.2 (a /32)',
        ] },
        { h: 'IPv6 syntax', list: [
          'Turn on IPv6 routing first: ipv6 unicast-routing',
          'Network route: ipv6 route 2001:db8:50::/64 2001:db8:12::2',
          'Default route: ipv6 route ::/0 2001:db8:12::2 · Host route: a /128 prefix.',
          'If the next hop is a link-local address, the exit interface must be given too: ipv6 route ::/0 g0/0 fe80::2',
        ] },
        { h: 'Floating static route', text: 'A floating static route has an administrative distance set higher than the main route, so it stays out of the routing table until the main route disappears. Example: if the main default route is learned by OSPF (AD 110), ip route 0.0.0.0 0.0.0.0 198.51.100.1 130 is used only when the OSPF route is lost.' },
        { h: 'Troubleshooting (v2.0 3.2)', list: [
          'Is the route in show ip route / show ipv6 route? A static route to a next hop that is not reachable is not installed.',
          'Is the mask right, and is the next hop the neighbor\'s address (not your own)?',
          'Does the far router have a route back? Pings need a path in both directions.',
          'Is the floating route\'s AD higher than the main route\'s AD?',
        ] },
      ],
      keyPoints: [
        'IPv4 default route: ip route 0.0.0.0 0.0.0.0 <next-hop>; IPv6 default route: ipv6 route ::/0 <next-hop>.',
        'A host route uses a /32 mask (IPv4) or /128 prefix (IPv6).',
        'A floating static route has a higher administrative distance than the main route, so it is used only as a backup.',
      ] },

    { id: 'route-4', unit: 'u3', topic: 'route', title: 'Single-area OSPFv2 and OSPFv3', minutes: 18,
      summary: 'OSPF is a link-state routing protocol. Learn neighbor adjacencies, router ID, DR/BDR election and point-to-point networks.',
      sections: [
        { h: 'Basics', list: [
          'Link-state: routers share link-state advertisements (LSAs) and each runs the SPF (Dijkstra) algorithm.',
          'Single area: all routers in area 0, the backbone area.',
          'Metric is cost; Cisco computes cost = reference bandwidth (100 Mbps by default) ÷ interface bandwidth, so every link of 100 Mbps or faster gets cost 1. Change it with auto-cost reference-bandwidth (same value on every router) or set a cost with ip ospf cost on an interface.',
          'Administrative distance 110. OSPF uses IP protocol 89 and multicast 224.0.0.5 (all OSPF routers) and 224.0.0.6 (DR and BDR).',
        ] },
        { h: 'Neighbor adjacencies', list: [
          'Hellos are sent every 10 seconds on broadcast and point-to-point networks; the dead interval is 40 seconds.',
          'To become neighbors, routers must match: area ID, hello and dead timers, subnet and mask, authentication and area type. A different MTU stops the adjacency from reaching Full.',
          'Neighbor states: Down → Init → 2-Way → ExStart → Exchange → Loading → Full.',
          'Each router must have a unique router ID.',
        ] },
        { h: 'What is a loopback interface?', text: 'A loopback interface is a virtual (software) interface on a router or switch, for example interface loopback 0. It is internal: it does not connect to another device, so it never goes down while the device is running, and it can use a /32 mask (one address). Uses: a stable address for managing the device (SSH, ping) and for routing protocols — OSPF prefers the highest loopback address as its router ID when no router-id command is set, which gives a stable router ID.' },
        { h: 'Router ID', text: 'Chosen in this order: the router-id command; otherwise the highest IPv4 address on a loopback interface; otherwise the highest IPv4 address on an active interface. A new router ID takes effect after clear ip ospf process.' },
        { h: 'DR/BDR on broadcast networks (Ethernet)', list: [
          'On a multi-access segment, a designated router (DR) and backup (BDR) are elected to cut down the number of full adjacencies.',
          'Highest interface priority wins (default 1; 0 = never DR); on a tie, highest router ID.',
          'The election is not pre-emptive: a better router added later does not take over until the DR fails or OSPF is restarted.',
          'Other routers (DROTHER) are Full with the DR and BDR and stay 2-Way with each other.',
        ] },
        { h: 'Point-to-point', text: 'On a point-to-point network type there is no DR/BDR election. Two routers on an Ethernet link can be set to it with ip ospf network point-to-point, which also speeds up the adjacency.' },
        { h: 'Configuration (OSPFv2)', list: [
          'router ospf 1 · router-id 1.1.1.1',
          'network 10.0.0.0 0.0.0.255 area 0 (wildcard mask), or on the interface: ip ospf 1 area 0',
          'passive-interface g0/2: advertise the LAN but send no hellos on it.',
          'Check: show ip ospf neighbor, show ip ospf interface brief, show ip protocols, show ip route ospf.',
        ] },
        { h: 'OSPFv3 for IPv6 (v2.0 3.3)', list: [
          'Defined in RFC 5340; turn on ipv6 unicast-routing first.',
          'ipv6 router ospf 1 · router-id 1.1.1.1 (a 32-bit router ID is still needed; set it by hand if the router has no IPv4 address).',
          'On each interface: ipv6 ospf 1 area 0.',
          'Neighbors use link-local addresses. Check: show ipv6 ospf neighbor.',
        ] },
      ],
      keyPoints: [
        'OSPF neighbors must match area, hello/dead timers, subnet/mask and authentication; default timers are 10 and 40 seconds on Ethernet.',
        'Router ID order: router-id command, then highest loopback IPv4 address, then highest active interface IPv4 address.',
        'The DR is the highest priority (default 1), then the highest router ID; priority 0 never becomes DR.',
        'Point-to-point networks have no DR/BDR election.',
      ] },

    { id: 'route-5', unit: 'u3', topic: 'route', title: 'First hop redundancy: HSRP and VRRP', minutes: 12,
      summary: 'An FHRP lets two or more routers share a virtual default-gateway address, so hosts keep working if one router fails.',
      sections: [
        { h: 'The idea', text: 'Hosts have one default gateway address. With a first hop redundancy protocol, two routers share a virtual IP address (and a virtual MAC address). One router answers for it; if that router fails, another takes over and the hosts do not need any change.' },
        { h: 'HSRP (Hot Standby Router Protocol, Cisco)', list: [
          'Roles: active and standby router.',
          'Priority: default 100; the higher priority becomes active.',
          'Pre-emption is off by default: a router with higher priority takes over only with standby <group> preempt.',
          'HSRP version 1 virtual MAC: 0000.0c07.acXX (XX = group number in hex); HSRP version 2 uses 0000.0c9f.fXXX.',
          'Configure on the interface: standby 1 ip 192.168.1.254, standby 1 priority 110, standby 1 preempt.',
          'Check: show standby brief.',
        ] },
        { h: 'VRRP (Virtual Router Redundancy Protocol, open standard RFC 5798)', list: [
          'Roles: master and backup.',
          'Priority: default 100; the router that owns the virtual IP as its real address has priority 255.',
          'Pre-emption is on by default.',
          'VRRP virtual MAC: 0000.5e00.01XX (XX = group number in hex). RFC 5798 defines VRRP version 3.',
          'Check: show vrrp brief.',
        ] },
        { h: 'Interpreting status (v2.0 3.4)', text: 'In show standby brief, look at the State column (Active or Standby), the priority and the virtual IP. If both routers show Active, they cannot hear each other\'s hellos (for example, a VLAN or cabling problem between them).' },
      ],
      keyPoints: [
        'An FHRP gives hosts a virtual default gateway shared by two or more routers.',
        'HSRP (Cisco) uses active/standby roles, default priority 100, and pre-emption off by default.',
        'VRRP (RFC 5798, open standard) uses master/backup roles and pre-emption on by default.',
      ] },

    // ------------------------------------------------------------------ u4 svc
    { id: 'svc-1', unit: 'u4', topic: 'svc', title: 'NAT and PAT', minutes: 14,
      summary: 'Network address translation lets hosts with private addresses reach the internet. PAT lets many hosts share one public address.',
      sections: [
        { h: 'Cisco NAT terms', list: [
          'Inside local: the inside host\'s real (often private) address.',
          'Inside global: the public address the inside host appears as.',
          'Outside global: the outside host\'s real address. Outside local: how the outside host appears to inside hosts (usually the same).',
          'ip nat inside goes on the LAN interface; ip nat outside goes on the internet-facing interface.',
        ] },
        { h: 'Three kinds', list: [
          'Static NAT (one-to-one, permanent): ip nat inside source static 192.168.1.10 203.0.113.10 — used so outside users can reach an inside server.',
          'Dynamic NAT with a pool: ip nat pool PUB 203.0.113.20 203.0.113.30 netmask 255.255.255.0, then ip nat inside source list 1 pool PUB.',
          'PAT (NAT overload): many inside hosts share one address, told apart by port numbers: ip nat inside source list 1 interface g0/1 overload.',
          'The ACL (access-list 1 permit 192.168.1.0 0.0.0.255) selects which inside addresses are translated.',
        ] },
        { h: 'Checking and troubleshooting', list: [
          'show ip nat translations: the current translation table.',
          'show ip nat statistics: hits, misses and which interfaces are inside and outside.',
          'clear ip nat translation *: remove dynamic translations.',
          'Common mistakes: inside and outside swapped on the interfaces, or the ACL does not match the inside subnet.',
        ] },
      ],
      keyPoints: [
        'Inside local is the host\'s real address; inside global is the public address it is translated to.',
        'PAT (overload) lets many inside hosts share one public address by using different port numbers.',
        'ip nat inside goes on the LAN interface and ip nat outside on the internet-facing interface.',
      ] },

    { id: 'svc-2', unit: 'u4', topic: 'svc', title: 'DNS and its record types', minutes: 10,
      summary: 'DNS turns names into addresses. Know the common record types and how name problems show up.',
      sections: [
        { h: 'How DNS works', text: 'A client asks its configured DNS server to resolve a name. The server answers from its cache or asks other servers until it reaches the authoritative server for that domain. DNS uses port 53: UDP for most queries, TCP for larger responses and zone transfers.' },
        { h: 'Record types (v2.0 4.4)', list: [
          'A: name → IPv4 address.',
          'AAAA: name → IPv6 address.',
          'CNAME: an alias that points one name to another (canonical) name.',
          'MX: the mail server for a domain, with a preference number (lower is preferred).',
          'NS: the authoritative name servers for a domain.',
          'PTR: reverse lookup, address → name (in the in-addr.arpa and ip6.arpa domains).',
        ] },
        { h: 'Diagnosing name problems', list: [
          'If ping 203.0.113.80 works but ping www.<name> fails, the problem is name resolution, not routing.',
          'Check the client\'s DNS server address (ipconfig /all) and test with nslookup.',
          'Mail not arriving: check the MX record. Web site by name fails only over IPv6: check the AAAA record.',
        ] },
        { h: 'Cisco IOS', list: [
          'ip name-server <address>: the DNS server the router uses.',
          'ip domain-lookup is on by default; no ip domain-lookup turns it off, so a mistyped command is not treated as a host name to look up.',
          'ip host R2 10.0.0.2: a local name-to-address entry.',
        ] },
      ],
      keyPoints: [
        'A maps a name to IPv4, AAAA to IPv6, CNAME is an alias, MX is the mail server, NS the name server, PTR the reverse lookup.',
        'DNS uses port 53 (UDP for most queries, TCP for large responses and zone transfers).',
        'If pinging by address works but pinging by name fails, the problem is DNS.',
      ] },

    { id: 'svc-3', unit: 'u4', topic: 'svc', title: 'NTP, SNMP and syslog', minutes: 15,
      summary: 'Accurate time, device monitoring and log messages — and how to read a syslog message.',
      sections: [
        { h: 'NTP (RFC 5905) (v1.1 topic; background for v2.0)', list: [
          'Keeps device clocks in sync so log timestamps and certificates are correct. UDP port 123.',
          'Stratum = how many NTP hops a device is from an authoritative time source; stratum 1 is connected directly to a reference clock, so a lower number is closer to it.',
          'Client: ntp server 192.0.2.123. ntp master [stratum] makes the router an authoritative NTP server from its own clock, even when it is not synchronized to an outside time source, so use it with care.',
          'Check: show ntp status, show ntp associations.',
        ] },
        { h: 'SNMP', list: [
          'An SNMP manager (monitoring system) talks to the agent on each device; the data is organized in the MIB, each item named by an OID.',
          'Get reads a value, Set changes one, and Trap/Inform is a message the agent sends on its own when something happens (an Inform is acknowledged).',
          'Agents listen on UDP 161; traps go to UDP 162.',
          'SNMPv1/v2c use community strings sent in clear text; SNMPv3 adds authentication and encryption.',
        ] },
        { h: 'Syslog severity levels (RFC 5424)', list: [
          '0 Emergency · 1 Alert · 2 Critical · 3 Error',
          '4 Warning · 5 Notice · 6 Informational · 7 Debug',
          'Lower number = more serious. Setting a level includes it and every more serious level: logging trap 4 sends levels 0–4.',
        ] },
        { h: 'Reading a Cisco log message', text: 'Example: *Mar 1 00:05:12: %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down. The parts are timestamp, facility (LINK), severity (3 = Error), mnemonic (UPDOWN) and the description.' },
        { h: 'Syslog configuration', list: [
          'logging host 192.0.2.50 (send to a syslog server, UDP 514) · logging trap warnings',
          'logging buffered (keep in memory) · show logging · terminal monitor (see messages in an SSH session)',
          'service timestamps log datetime msec adds precise timestamps.',
        ] },
      ],
      keyPoints: [
        'NTP uses UDP 123; a lower stratum is closer to the reference clock.',
        'SNMP agents listen on UDP 161 and send traps to UDP 162; SNMPv3 adds authentication and encryption.',
        'Syslog levels: 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug.',
        'In %LINK-3-UPDOWN, LINK is the facility, 3 the severity and UPDOWN the mnemonic.',
      ] },

    { id: 'svc-4', unit: 'u4', topic: 'svc', title: 'File transfer: TFTP, FTP, SFTP and SCP', minutes: 10,
      summary: 'How configuration and software files are copied to and from devices, and which methods are secure.',
      sections: [
        { h: 'The protocols', list: [
          'TFTP: UDP port 69, very simple, no login and no encryption.',
          'FTP: TCP ports 20 (data) and 21 (control); has a login, but user name, password and data are sent in clear text.',
          'SFTP and SCP: run over SSH (TCP 22), so the login and the file are encrypted. v2.0 topic 4.2 asks for secure transfer with SFTP/SCP.',
        ] },
        { h: 'Cisco IOS file commands', list: [
          'Files live in file systems such as flash: and nvram:. dir flash: lists them.',
          'copy running-config startup-config: save the active configuration.',
          'copy running-config tftp: / copy flash:<image> scp: — back up to a server.',
          'copy scp: flash: — copy a new software image onto the device.',
          'To let others copy to the device with SCP: ip scp server enable (with SSH and AAA set up).',
        ] },
        { h: 'Good practice', text: 'Prefer SCP or SFTP for configuration backups and software images, because configurations contain passwords and keys. After copying an image, check it (for example verify /md5 flash:<file>) before using it.' },
      ],
      keyPoints: [
        'TFTP uses UDP 69 with no login or encryption; FTP uses TCP 20/21 and sends passwords in clear text.',
        'SFTP and SCP run over SSH (TCP 22), so the transfer is encrypted.',
        'copy running-config startup-config saves the active configuration.',
      ] },

    { id: 'svc-5', unit: 'u4', topic: 'svc', title: 'QoS per-hop behavior (v1.1)', minutes: 12,
      summary: 'Quality of service gives important traffic such as voice better treatment when links are busy. (On v1.1; not listed on v2.0.)',
      sections: [
        { h: 'The QoS tools', list: [
          'Classification: identify the traffic (for example voice).',
          'Marking: write a value into the packet so later devices can act on it. DSCP is a 6-bit field in the IP header (RFC 2474); CoS is a 3-bit field in the 802.1Q tag.',
          'Queuing: when an interface is busy, packets wait in queues; low-latency queuing (LLQ) gives voice a strict-priority queue.',
          'Congestion avoidance: for example WRED drops some lower-priority packets early, before the queue is full.',
          'Policing: drops or re-marks traffic above a rate. Shaping: buffers (delays) traffic above a rate instead of dropping it.',
        ] },
        { h: 'Common DSCP values', list: [
          'EF (Expedited Forwarding) = DSCP 46, used for voice (RFC 3246).',
          'AF classes (Assured Forwarding, RFC 2597) such as AF41, which Cisco\'s QoS designs use for multimedia conferencing.',
          'Default (best effort) = DSCP 0.',
        ] },
        { h: 'Per-hop behavior', text: 'Each router or switch handles packets according to their marking on its own — this is called per-hop behavior (PHB). The DiffServ architecture is described in RFC 2475.' },
      ],
      keyPoints: [
        'DSCP is a 6-bit marking in the IP header; EF (DSCP 46) is used for voice.',
        'Policing drops or re-marks excess traffic; shaping buffers it.',
        'Low-latency queuing gives voice a strict-priority queue.',
      ] },

    // ------------------------------------------------------------------ u5 sec
    { id: 'sec-1', unit: 'u5', topic: 'sec', title: 'Security concepts and security programs', minutes: 10,
      summary: 'Threats, vulnerabilities, exploits and mitigation — and the people and physical parts of a security program.',
      sections: [
        { h: 'Key terms', list: [
          'Vulnerability: a weakness in a system, procedure or control that could be exploited.',
          'Threat: any circumstance or event that could harm the organization through a system (someone or something that could use a vulnerability).',
          'Exploit: the actual method or code that takes advantage of a vulnerability.',
          'Mitigation: actions that reduce the risk, for example patching, access control lists, strong authentication, encryption.',
          'Risk: how likely a threat is to exploit a vulnerability, combined with how bad the impact would be.',
        ] },
        { h: 'Common attacks', list: [
          'Phishing and social engineering: tricking people into giving away passwords or running malware.',
          'Denial of service (DoS/DDoS): flooding a service so real users cannot use it.',
          'Spoofing and man-in-the-middle: faking an IP or MAC address, or sending forged ARP or DHCP messages, to intercept traffic.',
          'Malware: viruses, worms, trojans and ransomware.',
          'Password attacks: guessing, brute force and reuse of leaked passwords.',
        ] },
        { h: 'Security program elements (v1.1 5.2)', list: [
          'User awareness: everyone knows the basic risks (phishing, tailgating) and how to report them.',
          'Training: role-based, more detailed skills for staff with security duties.',
          'Physical access control: locked equipment rooms, badges, cameras — anyone with physical access to a device can often reset it.',
        ] },
      ],
      keyPoints: [
        'A vulnerability is a weakness; a threat could use it to cause harm; an exploit is the method that takes advantage of it.',
        'Mitigation means steps that reduce risk, such as patching, ACLs and strong authentication.',
        'Security programs include user awareness, training and physical access control.',
      ] },

    { id: 'sec-2', unit: 'u5', topic: 'sec', title: 'Passwords, password policy and MFA', minutes: 12,
      summary: 'Protecting device access with local passwords, and modern password policy from NIST, including multifactor authentication.',
      sections: [
        { h: 'Local passwords on Cisco IOS', list: [
          'enable secret <password>: protects privileged EXEC mode and is stored as a hash. Use it instead of enable password, which is weaker.',
          'username admin secret <password>: a local user account with a hashed password.',
          'line console 0 / line vty 0 4 with login local: require a user name and password on the console or remote lines.',
          'service password-encryption: hides plain-text passwords in the configuration with a weak, reversible (type 7) method — better than nothing, but not real protection.',
          'security passwords min-length 10: refuse passwords shorter than 10 characters.',
        ] },
        { h: 'Password policy (NIST SP 800-63B-4) (v1.1 topic 5.4)', list: [
          'Length matters most: NIST requires at least 15 characters for a password used on its own, and at least 8 when it is used as part of multifactor authentication.',
          'Allow long passwords (at least 64 characters) and all printing characters, including spaces.',
          'Do not force composition rules (such as "one symbol and one number") or periodic changes; do force a change if there is evidence the password was compromised.',
          'Check new passwords against lists of commonly used, expected or compromised passwords.',
        ] },
        { h: 'Alternatives and additions (v1.1 topic 5.4)', list: [
          'Multifactor authentication (MFA): combines factors — something you know (password), something you have (a token or phone app), something you are (biometrics).',
          'Certificates: a device or user proves its identity with a digital certificate and private key instead of a password.',
          'Biometrics: fingerprint or face, used together with a device the user has.',
        ] },
      ],
      keyPoints: [
        'enable secret stores a hashed password and should be used instead of enable password.',
        'service password-encryption uses weak, reversible type 7 encryption.',
        'NIST SP 800-63B-4: at least 15 characters for a password used alone, no forced composition rules or periodic changes, and screening against compromised-password lists.',
        'MFA combines at least two of: something you know, something you have, something you are.',
      ] },

    { id: 'sec-3', unit: 'u5', topic: 'sec', title: 'Device management access: SSH, AAA, TACACS+ and RADIUS', minutes: 15,
      summary: 'Ways to manage a device, why SSH replaces Telnet, and how AAA servers centralize logins.',
      sections: [
        { h: 'Management access methods (v1.1 topic 2.8)', list: [
          'Console: a direct cable to the console port; works without any IP configuration.',
          'Telnet (TCP 23): remote CLI, but everything, including passwords, is sent in clear text.',
          'SSH (TCP 22): remote CLI with encryption. Use SSH version 2.',
          'HTTP/HTTPS: web GUI; only HTTPS is encrypted.',
          'Cloud-managed: the device is configured from a cloud dashboard.',
        ] },
        { h: 'Configuring SSH on a Cisco IOS router or switch', list: [
          'hostname R1 and ip domain name ccna.lab (older IOS: ip domain-name) — both are needed to make the RSA key.',
          'crypto key generate rsa modulus 2048',
          'ip ssh version 2',
          'username admin secret <password>',
          'line vty 0 4 → login local → transport input ssh (blocks Telnet). Many switches have more lines (line vty 0 15): configure all of them the same way.',
          'Check: show ip ssh, show ssh.',
        ] },
        { h: 'AAA', list: [
          'Authentication: who are you? (log in)',
          'Authorization: what may you do? (which commands or networks)',
          'Accounting: what did you do? (records of logins and commands)',
        ] },
        { h: 'TACACS+ vs RADIUS', list: [
          'TACACS+ (RFC 8907, Cisco-developed): TCP port 49; encrypts the whole message body; separates authentication, authorization and accounting — well suited to device administration and per-command authorization.',
          'RADIUS (RFC 2865/2866, open standard): UDP 1812 (authentication) and 1813 (accounting); encrypts only the password; combines authentication and authorization — widely used for network access such as 802.1X and VPNs.',
        ] },
        { h: 'Device as AAA client (v2.0 4.1)', list: [
          'aaa new-model',
          'tacacs server TAC1 → address ipv4 192.0.2.49 → key <shared-secret> (RADIUS: radius server RAD1 → address ipv4 … → key …)',
          'aaa authentication login default group tacacs+ local — use the server, and fall back to local accounts if the server cannot be reached.',
        ] },
      ],
      keyPoints: [
        'Telnet (TCP 23) sends everything in clear text; SSH (TCP 22) encrypts the session.',
        'SSH on IOS needs a hostname, a domain name and an RSA key; with login local on the vty lines it uses local user accounts, and transport input ssh limits the vty lines to SSH only.',
        'TACACS+ uses TCP 49 and encrypts the whole body; RADIUS uses UDP 1812/1813 and encrypts only the password.',
        'AAA = authentication (who), authorization (what you may do), accounting (what you did).',
      ] },

    { id: 'sec-4', unit: 'u5', topic: 'sec', title: 'Access control lists (ACLs)', minutes: 16,
      summary: 'Standard and extended, numbered and named IPv4 ACLs: how they are read, where to place them, and how to apply them.',
      sections: [
        { h: 'How an ACL is processed', list: [
          'Statements are checked from top to bottom; the first match decides (permit or deny) and checking stops.',
          'Every ACL ends with an invisible implicit deny any: traffic that matches nothing is dropped.',
          'An ACL filters no traffic until it is applied to an interface (ip access-group <acl> in|out) or to vty lines (access-class). (Other features, such as NAT, also use ACLs to select traffic.)',
          'One ACL per interface, per direction, per protocol.',
        ] },
        { h: 'Types', list: [
          'Standard (numbers 1–99 and 1300–1999): match the source address only — so a standard ACL placed next to the source would block that source from every destination, not just the one you meant.',
          'Extended (numbers 100–199 and 2000–2699): match protocol, source, destination and ports. Cisco\'s ACL guide calls it good practice to apply the ACL on the interface closest to the source of the traffic.',
          'Named ACLs (ip access-list standard|extended NAME) can be edited by sequence number: add or remove single lines.',
        ] },
        { h: 'Wildcard masks', text: 'A 0 bit means "must match"; a 1 bit means "ignore". 0.0.0.255 matches a /24; 0.0.0.0 (or the keyword host) matches one address; 255.255.255.255 (or any) matches everything. Quick rule for a subnet: wildcard = 255.255.255.255 − subnet mask.' },
        { h: 'Examples', list: [
          'access-list 10 permit 192.168.1.0 0.0.0.255 (standard, numbered)',
          'ip access-list extended BLOCK-TELNET → deny tcp any any eq 23 → permit ip any any',
          'interface g0/0 → ip access-group BLOCK-TELNET in',
          'Limit SSH logins: access-list 5 permit 192.168.99.0 0.0.0.255, then line vty 0 4 → access-class 5 in',
          'Check: show access-lists (with hit counters), show ip interface g0/0.',
        ] },
      ],
      keyPoints: [
        'ACLs are read top-down, the first match wins, and every ACL ends with an implicit deny any.',
        'Standard ACLs (1–99, 1300–1999) match only the source address; extended ACLs (100–199, 2000–2699) also match protocol, destination and ports.',
        'In a wildcard mask, 0 means must match and 1 means ignore; 0.0.0.255 matches a /24.',
      ] },

    { id: 'sec-5', unit: 'u5', topic: 'sec', title: 'Layer 2 security features', minutes: 15,
      summary: 'Port security, DHCP snooping, dynamic ARP inspection, storm control and IPv6 RA guard.',
      sections: [
        { h: 'Port security', list: [
          'Limits which and how many MAC addresses may use an access port: switchport port-security (the port must be in access or trunk mode, not dynamic).',
          'Default: 1 MAC address, violation mode shutdown.',
          'switchport port-security maximum 2 · switchport port-security mac-address sticky (learn and save the addresses).',
          'Violation modes: protect (drop, no log), restrict (drop, log, count) and shutdown (err-disable the port; the default).',
          'Check: show port-security interface g0/5. Recover an err-disabled port with shutdown then no shutdown (after fixing the cause).',
        ] },
        { h: 'DHCP snooping', list: [
          'Stops rogue DHCP servers: DHCP server messages (Offer, Ack) are dropped on untrusted ports.',
          'Mark only the ports toward the real DHCP server (uplinks) as trusted; all others are untrusted by default.',
          'Builds a binding table of MAC address, IP address, VLAN and port from real leases.',
          'ip dhcp snooping · ip dhcp snooping vlan 10 · on the uplink: ip dhcp snooping trust.',
        ] },
        { h: 'Dynamic ARP inspection (DAI)', list: [
          'Stops ARP spoofing (a man-in-the-middle attack): ARP messages on untrusted ports are checked against the DHCP snooping binding table.',
          'ip arp inspection vlan 10 · on trusted uplinks: ip arp inspection trust.',
        ] },
        { h: 'Storm control and RA guard (v2.0 4.7)', list: [
          'Storm control limits broadcast, multicast or unknown-unicast traffic on a port to a level, for example storm-control broadcast level 20 (20% of the bandwidth).',
          'RA guard (RFC 6105) blocks IPv6 router advertisements that arrive on ports where no router should be, stopping rogue IPv6 gateways.',
        ] },
        { h: 'Which Layer 2 attack each feature stops', list: [
          'ARP spoofing / ARP cache poisoning: an attacker sends fake ARP replies so other devices send their traffic through the attacker\'s computer (man-in-the-middle). Dynamic ARP Inspection (DAI) stops it by checking ARP packets against the DHCP snooping binding table.',
          'Rogue DHCP server: a fake server hands out wrong gateway or DNS addresses. DHCP snooping drops DHCP server messages that arrive on untrusted ports.',
          'Too many MAC addresses on one port: port security limits how many MAC addresses a port can learn and takes an action on a violation (protect, restrict or shutdown).',
          'Unwanted switches on access ports: BPDU guard err-disables an edge port that receives a BPDU; root guard stops a port from becoming the path to a new root bridge.',
        ] },
        { h: 'VLAN hopping attacks (switch spoofing and double tagging)', list: [
          'VLAN hopping means an attacker sends traffic from their own VLAN into another VLAN without going through a router.',
          'Switch spoofing: the attacker\'s computer pretends to be a switch and uses DTP (Dynamic Trunking Protocol) to turn its port into a trunk. It is then a member of all VLANs. It works when the port is in a dynamic mode (dynamic auto or dynamic desirable).',
          'Double tagging: the attacker sends a frame with two 802.1Q tags. The outer tag is the trunk\'s native VLAN, the inner tag is the target VLAN. The first switch removes only the outer tag and forwards the frame across the trunk, and the next switch sends it into the target VLAN. Traffic goes one way only, and it works only when the attacker\'s access VLAN is the trunk\'s native VLAN.',
          'Stop switch spoofing: make user ports access ports (switchport mode access) and turn off DTP where it is not needed (switchport nonegotiate stops a port from sending DTP frames).',
          'Stop double tagging: use a dedicated native VLAN on trunks that no user port uses (not VLAN 1), or tag the native VLAN too (vlan dot1q tag native).',
          'Cisco best practice: put unused ports in an unused VLAN and shut them down, and do not use VLAN 1 for anything.',
        ] },
      ],
      keyPoints: [
        'Port security defaults to one MAC address and shutdown violation mode; protect and restrict drop the traffic without shutting the port.',
        'DHCP snooping drops DHCP server messages on untrusted ports and builds a binding table.',
        'Dynamic ARP inspection checks ARP messages against the DHCP snooping binding table.',
        'RA guard blocks rogue IPv6 router advertisements.',
        'VLAN hopping (switch spoofing or double tagging) is stopped with access-mode user ports, DTP turned off, and an unused, dedicated native VLAN on trunks.',
      ] },

    { id: 'sec-6', unit: 'u5', topic: 'sec', title: 'IPsec site-to-site and remote access VPNs', minutes: 13,
      summary: 'IPsec protects traffic across untrusted networks. Site-to-site VPNs join networks; remote access VPNs connect single users.',
      sections: [
        { h: 'Two kinds of VPN', list: [
          'Site-to-site: two gateways (routers or firewalls) build a permanent tunnel; hosts at each site send normal traffic and do not need VPN software.',
          'Remote access: a single user\'s device runs VPN client software and builds a tunnel to the organization\'s VPN gateway when needed. Remote access VPNs often use TLS instead of IPsec.',
        ] },
        { h: 'IPsec protocols', list: [
          'ESP (Encapsulating Security Payload, RFC 4303, IP protocol 50): confidentiality (encryption), integrity and authentication.',
          'AH (Authentication Header, RFC 4302, IP protocol 51): integrity and authentication only, no encryption.',
          'IKE (Internet Key Exchange, IKEv2 RFC 7296): the peers authenticate and agree on keys and security associations (SAs). UDP 500, and UDP 4500 when NAT is in the path.',
        ] },
        { h: 'Transport mode vs tunnel mode (v2.0 4.5)', list: [
          'Tunnel mode: the whole original IP packet is protected and a new IP header is added. Used between gateways (site-to-site).',
          'Transport mode: only the payload is protected; the original IP header is kept. Used between two hosts.',
        ] },
      ],
      keyPoints: [
        'Site-to-site VPNs connect networks through gateways; remote access VPNs connect one user\'s device with client software.',
        'ESP (protocol 50) encrypts; AH (protocol 51) gives integrity and authentication without encryption.',
        'Tunnel mode protects the whole original packet and adds a new IP header; transport mode protects only the payload.',
      ] },

    { id: 'sec-7', unit: 'u5', topic: 'sec', title: 'Wireless security: WPA, WPA2, WPA3 and WLAN setup', minutes: 13,
      summary: 'How Wi-Fi security developed, Personal versus Enterprise, and creating a WPA2-PSK WLAN in the controller GUI.',
      sections: [
        { h: 'The protocols', list: [
          'WEP: original method, broken; do not use.',
          'WPA: an interim fix that used TKIP.',
          'WPA2: based on IEEE 802.11i; uses AES-based CCMP encryption.',
          'WPA3: the newest. WPA3-Personal replaces the pre-shared key handshake with SAE (Simultaneous Authentication of Equals), which resists offline password guessing; WPA3 requires Protected Management Frames; WPA3-Enterprise offers a 192-bit security mode.',
        ] },
        { h: 'Personal vs Enterprise', list: [
          'Personal: everyone uses a shared passphrase (PSK in WPA2, SAE in WPA3). Simple; suits homes and small offices.',
          'Enterprise: each user logs in with their own credentials using 802.1X/EAP, checked by a RADIUS server.',
        ] },
        { h: 'Creating a WLAN on a Cisco WLC (GUI) (v1.1 topics 2.9 and 5.10)', list: [
          'WLANs → Create New: profile name and SSID; choose the interface (VLAN) for client traffic.',
          'Security → Layer 2: WPA2 with AES; Authentication Key Management: PSK; enter the passphrase.',
          'QoS: choose a profile — Platinum (voice), Gold (video), Silver (best effort, the default), Bronze (background).',
          'Advanced: options such as client session timeout and FlexConnect local switching.',
          'Enable the WLAN and apply.',
        ] },
      ],
      keyPoints: [
        'WPA2 uses AES-based CCMP; WPA3-Personal uses SAE instead of a pre-shared key handshake.',
        'Personal mode uses a shared passphrase; Enterprise mode uses 802.1X with a RADIUS server.',
        'On the WLC, the default QoS profile is Silver (best effort); Platinum is for voice.',
      ] },

    // ------------------------------------------------------------------ u6 ops
    { id: 'ops-1', unit: 'u6', topic: 'ops', title: 'Network management approaches and controllers', minutes: 14,
      summary: 'From device-by-device CLI to controllers, cloud dashboards, automation and infrastructure as code — and the planes and APIs behind them.',
      sections: [
        { h: 'Management approaches (v2.0 5.3)', list: [
          'Device-based: each device configured one at a time (CLI over SSH). Slow and error-prone at scale.',
          'Controller-based: a controller (for example Cisco Catalyst Center) holds the policy and pushes configuration to many devices.',
          'Cloud-based: devices are managed from a cloud dashboard (for example Cisco Meraki).',
          'Automation-based: scripts and tools (for example Ansible) apply the same change to many devices.',
          'Infrastructure as code (IaC): the wanted configuration is written in files kept under version control and applied by tools, so changes are reviewed, repeatable and can be rolled back.',
        ] },
        { h: 'Planes (v1.1 topic 6.3)', list: [
          'Data plane: forwards packets and frames (forwarding tables, ACLs, NAT on the path).',
          'Control plane: decides how to forward (routing protocols, spanning tree, ARP).',
          'Management plane: how people and tools manage the device (SSH, SNMP, APIs).',
          'Software-defined networking separates the control plane from the data plane and centralizes it in a controller.',
        ] },
        { h: 'APIs and fabric (v1.1 topic 6.3)', list: [
          'Northbound API: between the controller and applications/scripts above it, usually REST.',
          'Southbound API: between the controller and the network devices (for example NETCONF, RESTCONF, SSH/CLI, SNMP).',
          'Underlay: the physical network that carries traffic. Overlay: virtual tunnels built on top of it (for example VXLAN). Fabric: the whole combination.',
        ] },
        { h: 'Why automation helps (v1.1 6.1)', text: 'Automation reduces manual errors, makes configurations consistent, and lets changes and checks run quickly on many devices.' },
      ],
      keyPoints: [
        'The control plane decides how to forward; the data plane forwards; the management plane is used to manage the device.',
        'Northbound APIs face applications (often REST); southbound APIs face network devices (for example NETCONF, RESTCONF).',
        'The underlay is the physical network; the overlay is virtual tunnels on top of it.',
      ] },

    { id: 'ops-2', unit: 'u6', topic: 'ops', title: 'REST APIs and JSON (v1.1)', minutes: 13,
      summary: 'How REST APIs use HTTP methods for create, read, update and delete, and how to read JSON data.',
      sections: [
        { h: 'REST and CRUD', list: [
          'Create → POST · Read → GET · Update → PUT (replace the whole resource) or PATCH (change part) · Delete → DELETE.',
          'REST APIs are stateless: each request carries everything the server needs, including authentication.',
          'Common status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error.',
          'Authentication types: basic (user name and password), API keys, bearer tokens (for example OAuth).',
          'Data encoding: usually JSON; also XML and YAML.',
        ] },
        { h: 'JSON (RFC 8259)', list: [
          'Object: curly braces { } holding "name": value pairs separated by commas. Names are strings in double quotes.',
          'Array: square brackets [ ] holding an ordered list of values.',
          'Values: string ("text"), number, true, false, null, an object or an array.',
          'Example: {"interface": "GigabitEthernet0/1", "enabled": true, "vlans": [10, 20]}',
        ] },
      ],
      keyPoints: [
        'CRUD to HTTP: Create = POST, Read = GET, Update = PUT/PATCH, Delete = DELETE.',
        'JSON objects use { } with "name": value pairs; arrays use [ ].',
        'JSON values can be a string, number, true, false, null, an object or an array.',
      ] },

    { id: 'ops-3', unit: 'u6', topic: 'ops', title: 'Configuration management with Ansible', minutes: 10,
      summary: 'Ansible runs the same commands or configuration on many network devices from one control node, without installing agents on them.',
      sections: [
        { h: 'How Ansible works', list: [
          'Agentless: nothing is installed on the network devices; Ansible connects to them, for network devices usually over SSH (connection type network_cli).',
          'Control node: the computer where Ansible runs. Managed nodes: the devices it configures.',
          'Inventory: the list of devices (hosts) and groups.',
          'Playbook: a YAML file with plays and tasks; each task calls a module.',
          'Modules for Cisco IOS: for example cisco.ios.ios_command (run show commands) and cisco.ios.ios_config (send configuration lines).',
        ] },
        { h: 'Using Ansible to run commands (v2.0 5.5)', list: [
          'Run a playbook: ansible-playbook -i inventory.yml show_version.yml',
          'A task with cisco.ios.ios_command and commands: [show version] collects the output from every device in the inventory.',
          'Ansible pushes changes from the control node to the devices.',
        ] },
        { h: 'Terraform (v1.1)', text: 'The v1.1 topics also name Terraform, a declarative infrastructure-as-code tool: you describe the end state in files and the tool works out the changes. v2.0 names only Ansible.' },
      ],
      keyPoints: [
        'Ansible is agentless and connects to network devices over SSH.',
        'An Ansible playbook is written in YAML; the inventory lists the devices.',
        'cisco.ios.ios_command runs commands on IOS devices; cisco.ios.ios_config sends configuration.',
      ] },

    { id: 'ops-4', unit: 'u6', topic: 'ops', title: 'AI in network operations', minutes: 12,
      summary: 'Predictive, generative and agentic AI, what they can do for network operations, and why their output must be checked.',
      sections: [
        { h: 'Kinds of AI', list: [
          'Machine learning: systems that learn patterns from data instead of following only hand-written rules.',
          'Predictive AI: uses past data to forecast or flag something, for example spotting unusual traffic or predicting a link that will fail.',
          'Generative AI: creates new content such as text, summaries, scripts or configuration snippets from a prompt.',
          'Agentic AI: AI agents that plan and carry out multi-step tasks, using tools (for example running show commands, opening tickets) toward a goal, with people overseeing them.',
        ] },
        { h: 'Uses in network operations', list: [
          'Summarizing logs and alerts, suggesting the likely cause of a fault.',
          'Drafting configurations or scripts for a person to review.',
          'Assistants that answer questions about the network\'s state.',
          'The v2.0 exam description says you may be asked to evaluate output and recommendations from agentic AI and digital network assistants.',
        ] },
        { h: 'Risks and checks (NIST AI Risk Management Framework)', list: [
          'Generative AI can produce confident but false output (NIST calls it confabulation): always verify commands and facts before using them.',
          'Keep a human in control of changes, test in a lab first, and keep a way to roll back.',
          'Protect data: do not give an AI tool passwords, keys or confidential configurations unless it is approved for that data.',
          'The NIST AI RMF organizes AI risk management into four functions: Govern, Map, Measure and Manage.',
        ] },
      ],
      keyPoints: [
        'Predictive AI forecasts or detects from past data; generative AI creates new content; agentic AI plans and carries out multi-step tasks with tools.',
        'AI output such as suggested commands must be checked by a person before it is used.',
        'The NIST AI RMF functions are Govern, Map, Measure and Manage.',
      ] },

    { id: 'ops-5', unit: 'u6', topic: 'ops', title: 'Writing prompts for network operations', minutes: 10,
      summary: 'v2.0 topic 5.2: choosing a good prompt for a generative AI system, with persona, instructions, output format and data classification.',
      sections: [
        { h: 'Parts of a good prompt', list: [
          'Persona: the role the AI should take, for example "You are a network engineer reviewing Cisco IOS configurations."',
          'Instructions: the exact task, for example "Find why OSPF neighbors are not forming between R1 and R2."',
          'Context or input: the relevant output (for example show ip ospf interface from both routers), with secrets removed.',
          'Output format: how the answer should look, for example "a numbered list of causes, then the commands to check each one".',
          'Data classification: only include data the tool is allowed to receive; remove passwords, keys, SNMP community strings and customer data.',
        ] },
        { h: 'Comparing two prompts', text: 'A vague prompt ("fix my network") gives a vague answer. A better prompt names the role, the devices, the symptom, includes sanitized output and asks for a clear format. When choosing between prompts on the exam, prefer the one that is specific, gives context, asks for a format and does not leak sensitive data.' },
        { h: 'Using the answer', text: 'Treat the reply as a suggestion: check it against the device, the documentation and a lab before changing a production network.' },
      ],
      keyPoints: [
        'Cisco v2.0 topic 5.2 lists the prompt components to consider: data classification, output format, persona, and instructions.',
        'Remove passwords, keys and other sensitive data from anything you send to an AI tool.',
        'Check AI suggestions before using them on a production network.',
      ] },
  ];

  const api = { units, lessons };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.curriculum = api; }
})(typeof self !== 'undefined' ? self : this);
