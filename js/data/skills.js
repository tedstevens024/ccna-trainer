/* CLI Labs — step-by-step Cisco IOS / IOS XE configuration tasks the learner practices in a lab (Cisco Packet Tracer
 * or Cisco Modeling Labs) and ticks off. Commands follow the official Cisco IOS XE configuration guides listed in
 * sources.js (research/cisco-cli-sources.md). Interface names and addresses are examples; addresses use the
 * documentation ranges from RFC 5737 and RFC 3849.
 * Skill: { id, title, topic, minutes, why, equipment:[], steps:[], precautions:[], mistakes:[], regionRef?, regionNote? }
 * opening / closing: steps shared by every lab. critical: none for this subject. */
(function (root) {
  'use strict';
  const opening = ['enable — enter privileged EXEC mode', 'configure terminal — enter global configuration mode'];
  const closing = ['end — leave configuration mode', 'Check your work with the show command listed in the lab', 'copy running-config startup-config — save the configuration'];

  const LAB = ['A lab: Cisco Packet Tracer or Cisco Modeling Labs (or real Cisco switches and routers)'];
  const skills = [
    { id: 'vlan-access', title: 'Create a VLAN and an access port (with voice VLAN)', topic: 'switch', minutes: 10,
      regionRef: 'Cisco IOS XE VLAN Configuration Guide — Configuring VLANs',
      why: 'Putting each port in the right VLAN is the most common switch task (v2.0 2.2).',
      equipment: LAB.concat(['One switch, one PC (and an IP phone if your lab has one)']),
      steps: ['vlan 10', 'name SALES', 'vlan 20', 'name VOICE', 'exit', 'interface gigabitethernet1/0/5', 'switchport mode access', 'switchport access vlan 10', 'switchport voice vlan 20', 'Check (type end first, or put do in front of show): show vlan brief and show interfaces gigabitethernet1/0/5 switchport'],
      precautions: ['A port with switchport mode access never becomes a trunk.'],
      mistakes: ['Forgetting to create the VLAN first', 'Putting the PC in the voice VLAN instead of the data VLAN'] },
    { id: 'trunk', title: 'Configure an 802.1Q trunk', topic: 'switch', minutes: 10,
      regionRef: 'Cisco IOS XE VLAN Configuration Guide — Configuring VLAN Trunks',
      why: 'Trunks carry many VLANs between switches (v2.0 2.1.b).',
      equipment: LAB.concat(['Two switches connected by one link']),
      steps: ['On BOTH switches, create the VLANs first: vlan 10, vlan 20, vlan 99 (name 99 NATIVE)', 'exit', 'interface gigabitethernet1/0/24', 'switchport mode trunk', 'switchport trunk native vlan 99', 'switchport trunk allowed vlan 10,20,99', 'Repeat the same settings on the other switch', 'Check (type end first, or put do in front of show): show interfaces trunk'],
      precautions: ['Both ends must have the same native VLAN.', 'Older switches that also support ISL need switchport trunk encapsulation dot1q before switchport mode trunk.'],
      mistakes: ['Native VLAN mismatch between the two ends', 'Leaving a needed VLAN off the allowed list'] },
    { id: 'etherchannel', title: 'Bundle two links with LACP EtherChannel', topic: 'switch', minutes: 12,
      regionRef: 'Cisco IOS XE Layer 2 Configuration Guide — Configuring EtherChannels',
      why: 'EtherChannel gives more bandwidth and redundancy without spanning tree blocking links (v2.0 2.1.c).',
      equipment: LAB.concat(['Two switches connected by two links']),
      steps: ['interface range gigabitethernet1/0/1 - 2', 'switchport mode trunk', 'channel-group 1 mode active', 'exit', 'interface port-channel 1', 'switchport mode trunk', 'Configure the other switch the same way (active or passive)', 'Check (type end first, or put do in front of show): show etherchannel summary (look for the P flag on both ports)'],
      precautions: ['Member ports must match in speed, duplex and VLAN/trunk settings.'],
      mistakes: ['Both ends set to passive — the channel never forms', 'Mixing LACP (active/passive) on one end with PAgP (desirable/auto) on the other'] },
    { id: 'stp-protect', title: 'Rapid PVST+: set the root bridge and protect edge ports', topic: 'switch', minutes: 12,
      regionRef: 'Cisco IOS XE Layer 2 Configuration Guide — Spanning Tree Protocol and Optional Spanning-Tree Features',
      why: 'Choosing the root bridge and protecting access ports keeps the Layer 2 network stable (v2.0 2.5).',
      equipment: LAB.concat(['Three switches in a triangle, one PC']),
      steps: ['spanning-tree mode rapid-pvst (on every switch)', 'On the core switch: spanning-tree vlan 10 root primary', 'On the backup core switch: spanning-tree vlan 10 root secondary', 'On the PC port: interface gigabitethernet1/0/5', 'switchport mode access', 'spanning-tree portfast', 'spanning-tree bpduguard enable', 'Check (type end first, or put do in front of show): show spanning-tree vlan 10 (root ID, port roles and states)'],
      precautions: ['Use PortFast only on ports to end devices, never between switches.'],
      mistakes: ['Leaving every switch at the default priority, so the switch with the lowest MAC becomes root by chance'] },
    { id: 'static-routes', title: 'IPv4 and IPv6 static routes with a floating backup', topic: 'route', minutes: 12,
      regionRef: 'Cisco IOS XE IP Routing Configuration Guide — static routes (IPv4 and IPv6)',
      why: 'Static, default and floating routes are a core routing skill (v2.0 3.2).',
      equipment: LAB.concat(['Two or three routers']),
      steps: ['ip route 192.168.50.0 255.255.255.0 10.0.0.2', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'Floating backup default route: ip route 0.0.0.0 0.0.0.0 198.51.100.1 130', 'ipv6 unicast-routing', 'ipv6 route 2001:db8:50::/64 2001:db8:12::2', 'ipv6 route ::/0 2001:db8:12::2', 'Check (type end first, or put do in front of show): show ip route static and show ipv6 route static'],
      precautions: ['The floating route\'s administrative distance must be higher than the main route\'s.', 'While the main route is up, the floating route is correctly NOT shown in show ip route: it appears only when the main route is lost.'],
      mistakes: ['Wrong mask', 'Using your own interface address as the next hop', 'Forgetting the return route on the other router'] },
    { id: 'ospf', title: 'Single-area OSPFv2', topic: 'route', minutes: 15,
      regionRef: 'Cisco IOS XE IP Routing Configuration Guide — Configuring OSPF',
      why: 'OSPF is the routing protocol on the CCNA (v2.0 3.3).',
      equipment: LAB.concat(['Two or three routers with a LAN each']),
      steps: ['router ospf 1', 'router-id 1.1.1.1', 'network 10.0.12.0 0.0.0.255 area 0', 'network 192.168.1.0 0.0.0.255 area 0', 'passive-interface gigabitethernet0/2 (the LAN port)', 'exit', 'Optional on a two-router Ethernet link — do this on BOTH routers (the network type must match at both ends): interface gigabitethernet0/0, then ip ospf network point-to-point', 'Check (type end first, or put do in front of show): show ip ospf neighbor (state Full), show ip route ospf'],
      precautions: ['Neighbors must match area, hello/dead timers, subnet and mask, authentication and area type; a different MTU stops the adjacency from reaching Full.', 'Each router needs a unique router ID.'],
      mistakes: ['Wrong wildcard mask in the network command', 'Making the link to the other router passive'] },
    { id: 'ssh', title: 'Secure remote access with SSH', topic: 'sec', minutes: 10,
      regionRef: 'Cisco IOS XE Security Configuration Guide — Configuring Secure Shell',
      why: 'Devices must be managed over SSH, not Telnet (v1.1 4.8, v2.0 4.1).',
      equipment: LAB.concat(['One router or switch with an IP address you can reach']),
      steps: ['hostname R1', 'ip domain name ccna.lab', 'crypto key generate rsa modulus 2048', 'ip ssh version 2', 'username admin secret <a long password>', 'line vty 0 4', 'login local', 'transport input ssh', 'exit', 'Check (type end first, or put do in front of show): show ip ssh, then connect from a PC with an SSH client'],
      precautions: ['Use a long, unique password; never reuse a real one in a lab you share.'],
      mistakes: ['No domain name, so the RSA key cannot be generated', 'Forgetting login local, so the local user is not used'] },
    { id: 'pat', title: 'NAT overload (PAT) to the internet', topic: 'svc', minutes: 12,
      regionRef: 'Cisco IOS XE IP Addressing Services Configuration Guide — Configuring NAT',
      why: 'PAT lets a whole LAN share one public address (v2.0 4.3).',
      equipment: LAB.concat(['One router with a LAN interface and an internet-facing interface']),
      steps: ['interface gigabitethernet0/0 (LAN)', 'ip nat inside', 'interface gigabitethernet0/1 (internet)', 'ip nat outside', 'exit', 'access-list 1 permit 192.168.1.0 0.0.0.255', 'ip nat inside source list 1 interface gigabitethernet0/1 overload',
                'ip route 0.0.0.0 0.0.0.0 203.0.113.1 (a default route toward the internet, so inside traffic actually leaves through the outside interface)', 'Check: generate traffic from a PC, then (after end, or with do in front) show ip nat translations'],
      precautions: ['The ACL must match the inside subnet exactly.'],
      mistakes: ['Inside and outside swapped', 'Forgetting the overload keyword'] },
    { id: 'acl', title: 'Named extended ACL', topic: 'sec', minutes: 12,
      regionRef: 'Cisco IOS XE Security Configuration Guide — Configuring IPv4 ACLs',
      why: 'ACLs filter traffic and are configured on the CCNA (v2.0 4.6).',
      equipment: LAB.concat(['One router between two LANs']),
      steps: ['ip access-list extended BLOCK-TELNET', 'deny tcp any any eq 23', 'permit ip any any', 'exit', 'interface gigabitethernet0/0', 'ip access-group BLOCK-TELNET in', 'Check (type end first, or put do in front of show): show access-lists (hit counters) and show ip interface gigabitethernet0/0'],
      precautions: ['Every ACL ends with an implicit deny any — add the permit line.', 'Extended ACLs go close to the source.'],
      mistakes: ['Applying the ACL in the wrong direction', 'Forgetting permit ip any any, which blocks everything'] },
    { id: 'port-security', title: 'Port security with sticky MAC addresses', topic: 'sec', minutes: 10,
      regionRef: 'Cisco IOS XE Security Configuration Guide — Port Security',
      why: 'Port security limits which devices can use an access port (v2.0 4.7.e).',
      equipment: LAB.concat(['One switch, two PCs']),
      steps: ['interface gigabitethernet1/0/5', 'switchport mode access', 'switchport port-security', 'switchport port-security maximum 2', 'switchport port-security mac-address sticky', 'switchport port-security violation restrict', 'Check (type end first, or put do in front of show): show port-security interface gigabitethernet1/0/5'],
      precautions: ['The port must be set to access (or trunk) mode first, not dynamic.'],
      mistakes: ['Expecting shutdown behavior after choosing restrict (restrict drops and logs but keeps the port up)'] },
    { id: 'dhcp-relay', title: 'DHCP relay with ip helper-address', topic: 'infra', minutes: 8,
      regionRef: 'Cisco IOS XE IP Addressing Services Configuration Guide — Configuring DHCP',
      why: 'Clients on one subnet often get addresses from a server on another (v2.0 1.7).',
      equipment: LAB.concat(['One router, a DHCP server on one LAN, a PC on another LAN']),
      steps: ['interface gigabitethernet0/1 (the clients\' LAN)', 'ip helper-address 10.1.1.5', 'exit', 'On the PC: ipconfig /release then ipconfig /renew', 'Check: the PC has an address in its LAN subnet; on an IOS DHCP server, show ip dhcp binding'],
      precautions: ['The DHCP server needs a pool for the clients\' subnet and a route back to it.'],
      mistakes: ['Putting ip helper-address on the server-facing interface instead of the client-facing one'] },
  ];

  const critical = null;
  const coverageNote = 'Practice these labs in Cisco Packet Tracer or Cisco Modeling Labs: Cisco\'s own CCNA page says you cannot pass the CCNA by just reading a book.';

  const api = { skills, opening, closing, critical, coverageNote };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.skills = api; }
})(typeof self !== 'undefined' ? self : this);
