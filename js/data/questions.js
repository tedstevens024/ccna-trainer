/* CCNA practice questions — original questions written from this app's lessons (never copied from a test vendor or
 * from real exam items). Every answer is stated in the lesson it points to.
 * Row format: [lessonId, type, question, choices, answerIndex, explanation, extra?]
 *   type: mc = multiple choice, tf = true/false, sc = scenario ("what would you do?")
 * Ids are "<lesson>#<n>" by position: only ADD new rows after a lesson's existing rows (saved progress uses ids). */
(function (root) {
  'use strict';
  const TF = ['True', 'False'];

  const rows = [
    // exam-0
    ['exam-0', 'mc', 'What does CCNA stand for?', ['Cisco Certified Network Associate', 'Cisco Certified Network Architect', 'Certified Computer Network Administrator', 'Cisco Core Networking Assessment'], 0, 'CCNA is the Cisco Certified Network Associate certification.'],
    ['exam-0', 'mc', 'Who does Cisco say the CCNA is designed for?', ['Only senior network architects', 'Entry-to-mid-level IT professionals who want to specialize in networking, security or automation', 'Only software developers', 'Only people who already hold a degree in networking'], 1, 'Cisco says it is designed for entry-to-mid-level IT professionals and assumes little to no networking knowledge.'],
    ['exam-0', 'tf', 'According to the U.S. Bureau of Labor Statistics, network and computer systems administrators install, configure, and maintain organizations\' computer networks and systems.', TF, 0, 'True. That is how the BLS describes the job.'],
    ['exam-0', 'mc', 'Which task does the BLS list for computer network architects?', ['Create plans and layouts for data communication networks', 'Write the official CCNA exam', 'Set Cisco\'s exam prices', 'Repair power supplies only'], 0, 'Network architects create plans and layouts for data communication networks, then deploy and test them.'],
    ['exam-0', 'tf', 'Cisco says the CCNA is equivalent to an academic degree.', TF, 1, 'False. Cisco says it is a professional credential, not an academic degree.'],

    // exam-1
    ['exam-1', 'mc', 'How long is the 200-301 CCNA exam?', ['60 minutes', '90 minutes', '120 minutes', '180 minutes'], 2, 'Cisco lists the CCNA exam as 120 minutes for both v1.1 and v2.0.'],
    ['exam-1', 'tf', 'You must hold another Cisco certification before you can take the CCNA exam.', TF, 1, 'False. Cisco lists the prerequisites as "None".'],
    ['exam-1', 'mc', 'Which v2.0 exam area has the smallest weight?', ['IP Routing', 'Switching and Network Access', 'Network Services and Security', 'AI, and Network Operations and Management'], 3, 'AI, and Network Operations and Management is 10%; the others are 20–25%.'],
    ['exam-1', 'mc', 'How long is the CCNA certification valid?', ['1 year', '2 years', '3 years', 'For life'], 2, 'Cisco says the certification is valid for three years.'],
    ['exam-1', 'sc', 'You failed your first attempt today and want to retake the exam as soon as allowed. What does Cisco say?', ['You can retake it the same day', 'You must wait five calendar days', 'You must wait 90 days', 'You must take a course first'], 1, 'Cisco\'s FAQ says you must wait five calendar days after your previous attempt.'],
    ['exam-1', 'mc', 'Which is NOT a way Cisco lists to recertify the CCNA?', ['Pass the current CCNA exam', 'Pass a higher-level Cisco exam', 'Earn 30 Continuing Education credits', 'Pay a renewal fee with no exam or credits'], 3, 'Recertify by passing the current CCNA or a higher exam, or with 30 CE credits.'],

    // infra-1
    ['infra-1', 'mc', 'Which device forwards packets between different IP networks?', ['Layer 2 switch', 'Router', 'Access point', 'Hub'], 1, 'A router forwards packets between IP networks using its routing table (Layer 3).'],
    ['infra-1', 'mc', 'In a three-tier campus design, which layer do end devices connect to?', ['Core', 'Distribution', 'Access', 'Spine'], 2, 'End devices connect at the access layer.'],
    ['infra-1', 'tf', 'In a spine-leaf design, every leaf switch connects to every spine switch.', TF, 0, 'True. That is what keeps any two leaves the same number of hops apart.'],
    ['infra-1', 'mc', 'What does a two-tier (collapsed core) design combine?', ['Access and distribution', 'Distribution and core', 'Core and WAN', 'Access and core'], 1, 'A collapsed core merges the distribution and core layers.'],
    ['infra-1', 'mc', 'Which feature lets a switch port power an IP phone or access point?', ['PoE', 'CDP', 'STP', 'NAT'], 0, 'Power over Ethernet supplies power over the Ethernet cable.'],

    // infra-2
    ['infra-2', 'mc', 'Which cable type is best for a long-distance link between buildings far apart?', ['Multimode fiber', 'Single-mode fiber', 'UTP copper', 'Coaxial'], 1, 'Single-mode fiber has a very small core and is used for long distances.'],
    ['infra-2', 'mc', 'What is the maximum length of a standard twisted-pair Ethernet link?', ['10 m', '55 m', '100 m', '2 km'], 2, 'Standard twisted-pair Ethernet links reach up to 100 meters.'],
    ['infra-2', 'sc', 'One end of a link shows late collisions and fast-rising FCS errors; the other end shows runts. What is the most likely cause?', ['A speed mismatch', 'A duplex mismatch', 'A VLAN mismatch', 'An IP address conflict'], 1, 'A duplex mismatch shows as collisions and FCS/alignment errors on the half-duplex side, and runts on the full-duplex side.'],
    ['infra-2', 'tf', 'Rising CRC errors on an interface usually point to a physical problem such as a bad cable or interference.', TF, 0, 'True.'],
    ['infra-2', 'mc', 'Which command shows an interface\'s speed, duplex and error counters?', ['show vlan brief', 'show interfaces', 'show ip route', 'show cdp neighbors'], 1, 'show interfaces lists speed, duplex and counters such as CRC errors.'],

    // infra-3
    ['infra-3', 'mc', 'Which is the correct order of the TCP three-way handshake?', ['SYN, ACK, SYN-ACK', 'SYN, SYN-ACK, ACK', 'ACK, SYN, SYN-ACK', 'SYN-ACK, SYN, ACK'], 1, 'TCP opens with SYN, SYN-ACK, ACK.'],
    ['infra-3', 'tf', 'UDP retransmits lost data.', TF, 1, 'False. UDP has no acknowledgments and no retransmission.'],
    ['infra-3', 'mc', 'Which port does SSH use?', ['21', '22', '23', '443'], 1, 'SSH uses TCP port 22.'],
    ['infra-3', 'mc', 'Which protocol uses UDP port 69?', ['TFTP', 'FTP', 'NTP', 'SNMP'], 0, 'TFTP uses UDP port 69.'],
    ['infra-3', 'mc', 'Why is UDP a good fit for voice traffic?', ['It guarantees delivery', 'It has low overhead and no retransmission delay', 'It encrypts data', 'It uses a three-way handshake'], 1, 'UDP is lightweight; for real-time voice a late retransmission is no use.'],
    ['infra-3', 'mc', 'Which port is used by NTP?', ['123', '161', '514', '53'], 0, 'NTP uses UDP 123.'],

    // infra-4
    ['infra-4', 'mc', 'Which address is a private (RFC 1918) address?', ['172.32.1.1', '172.20.5.5', '192.169.1.1', '11.0.0.1'], 1, '172.16.0.0/12 covers 172.16.0.0–172.31.255.255, so 172.20.5.5 is private.'],
    ['infra-4', 'mc', 'How many usable host addresses does a /24 subnet have?', ['256', '255', '254', '252'], 2, '2^8 − 2 = 254.'],
    ['infra-4', 'tf', 'The broadcast address of a subnet can be assigned to a host.', TF, 1, 'False. The network and broadcast addresses cannot be assigned to hosts.'],
    ['infra-4', 'sc', 'A PC shows the address 169.254.33.7. What does this most likely mean?', ['It has a valid public address', 'It did not get an answer from a DHCP server', 'It is a loopback address', 'It is on VLAN 169'], 1, '169.254.0.0/16 is link-local; a host gives itself one when DHCP does not answer.'],
    ['infra-4', 'mc', 'How many bits are in an IPv4 address?', ['16', '32', '64', '128'], 1, 'IPv4 addresses are 32 bits.'],

    // infra-5
    ['infra-5', 'mc', 'What is the network address of 192.168.10.77/27?', ['192.168.10.0', '192.168.10.64', '192.168.10.72', '192.168.10.96'], 1, 'Block size 32; 77 is between 64 and 96, so the network is .64.'],
    ['infra-5', 'mc', 'What is the broadcast address of 192.168.10.77/27?', ['192.168.10.95', '192.168.10.96', '192.168.10.127', '192.168.10.79'], 0, 'The next network is .96, so the broadcast is .95.'],
    ['infra-5', 'mc', 'What subnet mask is /26?', ['255.255.255.128', '255.255.255.192', '255.255.255.224', '255.255.255.240'], 1, '/26 = 255.255.255.192.'],
    ['infra-5', 'sc', 'A LAN needs 50 hosts. What is the smallest prefix that fits?', ['/25', '/26', '/27', '/28'], 1, '/26 gives 2^6 − 2 = 62 hosts; /27 gives only 30.'],
    ['infra-5', 'mc', 'How many usable hosts does a /30 give?', ['1', '2', '4', '6'], 1, '2^2 − 2 = 2, which is why /30 is common on router-to-router links.'],
    ['infra-5', 'mc', 'What is the block size for a /28 mask?', ['8', '16', '32', '64'], 1, '/28 = 255.255.255.240; 256 − 240 = 16.'],
    ['infra-5', 'mc', 'Which is a usable host address in 10.1.1.32/29?', ['10.1.1.32', '10.1.1.38', '10.1.1.39', '10.1.1.40'], 1, 'Block size 8: network .32, broadcast .39, hosts .33–.38.'],

    // infra-6
    ['infra-6', 'mc', 'Which is a correct short form of 2001:0db8:0000:0000:0000:0000:0000:0001?', ['2001:db8::1', '2001:db8:0:1', '2001::db8::1', '21:db8::1'], 0, 'Leading zeros are removed and the run of zero groups becomes ::.'],
    ['infra-6', 'tf', 'The :: shortcut may be used twice in one IPv6 address.', TF, 1, 'False. :: may appear only once, otherwise the address is ambiguous.'],
    ['infra-6', 'mc', 'Which prefix identifies IPv6 link-local addresses?', ['2000::/3', 'fc00::/7', 'fe80::/10', 'ff00::/8'], 2, 'Link-local addresses are in fe80::/10.'],
    ['infra-6', 'mc', 'Which statement about IPv6 broadcast is correct?', ['It uses ff02::ffff', 'IPv6 has no broadcast addresses', 'Broadcast is the same as anycast', 'It uses the last address of the subnet'], 1, 'IPv6 has no broadcast; multicast is used instead.'],
    ['infra-6', 'mc', 'Using modified EUI-64, what is the interface ID for MAC 00:1A:2B:3C:4D:5E?', ['001A:2BFF:FE3C:4D5E', '021A:2BFF:FE3C:4D5E', '021A:2BFE:FF3C:4D5E', '001A:2BFE:FF3C:4D5E'], 1, 'Insert FFFE in the middle and flip the 7th bit: 00 becomes 02.'],
    ['infra-6', 'mc', 'Which address type is a unicast address assigned to several interfaces, with packets going to the nearest one?', ['Multicast', 'Anycast', 'Link-local', 'Unique local'], 1, 'That is anycast.'],
    ['infra-6', 'mc', 'Which range is unique local (private) IPv6?', ['fc00::/7', 'fe80::/10', '2000::/3', '::1/128'], 0, 'Unique local addresses are fc00::/7 (RFC 4193).'],

    // infra-7
    ['infra-7', 'mc', 'Which 2.4 GHz channels are the commonly used non-overlapping set?', ['1, 2, 3', '1, 6, 11', '2, 7, 12', '1, 5, 9, 13'], 1, 'Channels 1, 6 and 11 do not overlap.'],
    ['infra-7', 'mc', 'What is an SSID?', ['The AP\'s MAC address', 'The name of a wireless network', 'An encryption key', 'A radio channel'], 1, 'The SSID is the wireless network\'s name.'],
    ['infra-7', 'sc', 'Two neighboring APs are both on channel 6 and users complain of slow Wi-Fi. What is the likely cause?', ['Co-channel interference', 'Duplex mismatch', 'DHCP failure', 'Wrong SSID'], 0, 'Nearby APs on the same channel share airtime: co-channel interference.'],
    ['infra-7', 'tf', 'Compared with 2.4 GHz, the 5 GHz band offers more non-overlapping channels but shorter reach.', TF, 0, 'True.'],

    // infra-8
    ['infra-8', 'mc', 'Which hypervisor type runs directly on the hardware?', ['Type 1', 'Type 2', 'Container engine', 'VRF'], 0, 'Type 1 (bare-metal) hypervisors run directly on the hardware.'],
    ['infra-8', 'mc', 'What do containers share with each other?', ['Nothing', 'The host operating system kernel', 'Their own full operating systems', 'A VRF'], 1, 'Containers share the host OS kernel.'],
    ['infra-8', 'tf', 'Two VRFs on the same router can use overlapping IP addresses.', TF, 0, 'True. Each VRF has its own routing table.'],
    ['infra-8', 'sc', 'A server host runs VMs in VLANs 10, 20 and 30. How should the physical switch port be set?', ['Access port in VLAN 10', 'An 802.1Q trunk', 'Shut down', 'A routed port'], 1, 'A host carrying several VLANs needs an 802.1Q trunk.'],

    // infra-9
    ['infra-9', 'mc', 'What is the order of the DHCP exchange?', ['Request, Offer, Discover, Ack', 'Discover, Offer, Request, Ack', 'Offer, Discover, Ack, Request', 'Discover, Request, Offer, Ack'], 1, 'Discover, Offer, Request, Acknowledge (DORA).'],
    ['infra-9', 'mc', 'Which UDP port does a DHCP server listen on?', ['53', '67', '68', '69'], 1, 'Server 67, client 68.'],
    ['infra-9', 'sc', 'Clients in VLAN 20 cannot get addresses from a DHCP server in another subnet. What should you configure on the VLAN 20 gateway interface?', ['ip dhcp snooping trust', 'ip helper-address <server>', 'ip nat inside', 'switchport voice vlan'], 1, 'ip helper-address relays the DHCP broadcasts to the server as unicast.'],
    ['infra-9', 'mc', 'Which Windows command shows the IP address, gateway, DNS servers and DHCP lease?', ['ping -a', 'ipconfig /all', 'netstat', 'tracert'], 1, 'ipconfig /all shows the full IP configuration.'],
    ['infra-9', 'mc', 'Which IOS command makes a router interface get its address by DHCP?', ['ip address dhcp', 'ip dhcp pool', 'ip helper-address', 'dhcp client enable'], 0, 'ip address dhcp makes the interface a DHCP client.'],

    // switch-1
    ['switch-1', 'mc', 'Which address does a switch learn from each incoming frame?', ['Destination MAC', 'Source MAC', 'Source IP', 'Destination IP'], 1, 'It records the source MAC and the incoming port.'],
    ['switch-1', 'mc', 'What does a switch do with a frame for an unknown unicast MAC address?', ['Drops it', 'Floods it out all ports in the VLAN except the incoming port', 'Sends it to the router', 'Sends it back out the incoming port'], 1, 'Unknown unicast is flooded within the VLAN.'],
    ['switch-1', 'mc', 'Which command lists the learned MAC addresses?', ['show mac address-table', 'show arp', 'show ip route', 'show vlan'], 0, 'show mac address-table.'],
    ['switch-1', 'tf', 'A host uses ARP to find the MAC address of its default gateway before sending to another subnet.', TF, 0, 'True.'],
    ['switch-1', 'mc', 'What is the default MAC address aging time on Cisco Catalyst switches?', ['30 seconds', '60 seconds', '300 seconds', '3600 seconds'], 2, '300 seconds by default.'],

    // switch-2
    ['switch-2', 'mc', 'Which VLAN does every switch port start in?', ['VLAN 0', 'VLAN 1', 'VLAN 99', 'VLAN 1002'], 1, 'Every port starts in VLAN 1, the default VLAN.'],
    ['switch-2', 'mc', 'Which VLAN IDs are the extended range?', ['1–1001', '1002–1005', '1006–4094', '4095–8191'], 2, 'Extended-range VLANs are 1006–4094. Normal-range VLANs are 1–1005, of which 1002–1005 are reserved for legacy Token Ring and FDDI.'],
    ['switch-2', 'sc', 'An IP phone with a PC plugged into it connects to g0/5. Data must be in VLAN 10 and voice in VLAN 20. Which pair of commands is right?', ['switchport access vlan 20 and switchport voice vlan 10', 'switchport access vlan 10 and switchport voice vlan 20', 'switchport trunk native vlan 10 and 20', 'vlan 10 and vlan 20 only'], 1, 'The data VLAN is the access VLAN; the phone uses the voice VLAN.'],
    ['switch-2', 'tf', 'Hosts in different VLANs can communicate without any Layer 3 device.', TF, 1, 'False. Traffic between VLANs must be routed.'],
    ['switch-2', 'mc', 'On a Layer 3 switch, what provides the default gateway for VLAN 10?', ['An SVI: interface vlan 10', 'switchport access vlan 10', 'A trunk port', 'spanning-tree vlan 10'], 0, 'An SVI (interface vlan 10) with an IP address, plus ip routing.'],

    // switch-3
    ['switch-3', 'mc', 'How many bits is the VLAN ID in an 802.1Q tag?', ['8', '10', '12', '16'], 2, 'The 4-byte tag holds a 12-bit VLAN ID.'],
    ['switch-3', 'mc', 'How are frames in the native VLAN sent on an 802.1Q trunk?', ['With a double tag', 'Untagged', 'Encrypted', 'They are dropped'], 1, 'Native VLAN frames are sent untagged.'],
    ['switch-3', 'mc', 'Which command shows trunking ports, the native VLAN and allowed VLANs?', ['show interfaces trunk', 'show vlan brief', 'show spanning-tree', 'show ip interface brief'], 0, 'show interfaces trunk.'],
    ['switch-3', 'sc', 'You find that the two ends of a trunk use different native VLANs. What should you do?', ['Ignore it', 'Set the same native VLAN on both ends of the trunk', 'Change the trunk to an access port', 'Turn off CDP'], 1, 'Both ends must use the same native VLAN.'],
    ['switch-3', 'mc', 'What is the default native VLAN?', ['VLAN 0', 'VLAN 1', 'VLAN 99', 'There is none'], 1, 'VLAN 1 by default.'],
    ['switch-3', 'mc', 'For router-on-a-stick, which command goes on subinterface g0/0.10?', ['switchport access vlan 10', 'encapsulation dot1q 10', 'channel-group 10', 'ip helper-address 10'], 1, 'encapsulation dot1q 10 ties the subinterface to VLAN 10.'],

    // switch-4
    ['switch-4', 'mc', 'Which discovery protocol is an open standard?', ['CDP', 'LLDP', 'VTP', 'DTP'], 1, 'LLDP is IEEE 802.1AB.'],
    ['switch-4', 'mc', 'Which command turns on LLDP globally on a Cisco IOS device?', ['lldp enable', 'lldp run', 'cdp run', 'lldp start'], 1, 'lldp run.'],
    ['switch-4', 'mc', 'Which command also shows a neighbor\'s IP address and software version?', ['show cdp', 'show cdp neighbors', 'show cdp neighbors detail', 'show cdp interface'], 2, 'show cdp neighbors detail.'],
    ['switch-4', 'tf', 'CDP is enabled by default on Cisco devices.', TF, 0, 'True.'],
    ['switch-4', 'sc', 'The diagram says SW1 g0/1 connects to R2 g0/0, but show cdp neighbors on SW1 lists R3 on g0/1. What do you conclude?', ['The documentation is wrong or the cabling changed', 'CDP is broken', 'R2 is the root bridge', 'Nothing; CDP is often wrong'], 0, 'CDP shows what is actually connected, so the documentation does not match reality.'],

    // switch-5
    ['switch-5', 'mc', 'Which LACP mode combination forms an EtherChannel?', ['passive – passive', 'active – passive', 'auto – auto', 'on – active'], 1, 'At least one side must be active; passive–passive does not form.'],
    ['switch-5', 'mc', 'Which command puts a port in an LACP EtherChannel, actively negotiating?', ['channel-group 1 mode desirable', 'channel-group 1 mode active', 'channel-group 1 mode on', 'lacp enable'], 1, 'mode active is LACP; desirable is PAgP.'],
    ['switch-5', 'tf', 'Member ports of an EtherChannel may have different speeds and duplex settings.', TF, 1, 'False. Speed, duplex and VLAN/trunk settings must match.'],
    ['switch-5', 'mc', 'Which command shows the EtherChannel bundles and their member ports?', ['show etherchannel summary', 'show lacp', 'show interfaces trunk', 'show spanning-tree'], 0, 'show etherchannel summary.'],
    ['switch-5', 'mc', 'Why use EtherChannel instead of several separate parallel links?', ['So spanning tree blocks all but one', 'So all links forward as one logical link', 'To create more VLANs', 'To use different speeds'], 1, 'STP would block the extra separate links; a bundle lets them all forward.'],

    // switch-6
    ['switch-6', 'mc', 'Which switch becomes the root bridge?', ['Highest bridge ID', 'Lowest bridge ID', 'Most ports', 'Highest MAC address'], 1, 'The lowest bridge ID (priority, then MAC) wins.'],
    ['switch-6', 'mc', 'What is the default bridge priority?', ['0', '4096', '32768', '65535'], 2, 'Default priority is 32768.'],
    ['switch-6', 'mc', 'Which is NOT an RSTP port state?', ['Discarding', 'Learning', 'Forwarding', 'Listening'], 3, 'RSTP merges disabled, blocking and listening into discarding.'],
    ['switch-6', 'mc', 'A blocked RSTP port that offers a backup path to the root through another switch has which role?', ['Root', 'Designated', 'Alternate', 'Backup'], 2, 'An alternate port is a backup path toward the root via another switch.'],
    ['switch-6', 'sc', 'A user plugs a small switch into a PortFast access port with BPDU guard. What happens?', ['Nothing', 'The port becomes the root port', 'The port is err-disabled', 'The VLAN changes'], 2, 'BPDU guard err-disables a PortFast port that receives a BPDU.'],
    ['switch-6', 'mc', 'Where should PortFast be used?', ['On trunks between switches', 'On ports to end devices', 'On the root bridge only', 'On every port'], 1, 'Only on edge ports to end devices.'],
    ['switch-6', 'mc', 'Which command makes a switch the root bridge for VLAN 10?', ['spanning-tree vlan 10 root primary', 'spanning-tree portfast', 'spanning-tree mode rapid-pvst', 'spanning-tree vlan 10 cost 1'], 0, 'spanning-tree vlan 10 root primary.'],
    ['switch-6', 'mc', 'Which feature stops a port from becoming a root port when a superior BPDU arrives?', ['BPDU guard', 'Root guard', 'Loop guard', 'PortFast'], 1, 'Root guard puts the port in root-inconsistent state.'],

    // switch-7
    ['switch-7', 'mc', 'An interface shows "administratively down". What fixes it?', ['Replace the cable', 'no shutdown', 'clear counters', 'Change the VLAN'], 1, 'The interface has the shutdown command; no shutdown brings it up.'],
    ['switch-7', 'mc', 'In Cisco ping output, what does "!" mean?', ['Timeout', 'Reply received', 'Unreachable', 'Packet too big'], 1, '! means a reply was received; . means timeout; U means unreachable.'],
    ['switch-7', 'mc', 'How does traceroute discover each hop?', ['By increasing the TTL one hop at a time', 'By reading CDP', 'By flooding broadcasts', 'By asking DNS'], 0, 'Each router that drops a probe at TTL 0 replies.'],
    ['switch-7', 'sc', 'A ping from R1 to a remote LAN works with the default source but fails when the source is R1\'s LAN interface. What does this suggest?', ['DNS is broken', 'The remote side has no route back to R1\'s LAN', 'The cable is bad', 'The ping command is wrong'], 1, 'Testing from the LAN source checks the return route to that LAN.'],
    ['switch-7', 'mc', 'Which command gives a quick list of every interface\'s IP address and status?', ['show running-config', 'show ip interface brief', 'show version', 'show logging'], 1, 'show ip interface brief.'],
    ['switch-7', 'mc', 'A switch port shows err-disabled. Which is a likely cause?', ['A port security or BPDU guard violation', 'A missing default route', 'A DNS failure', 'An NTP problem'], 0, 'Protection features such as port security and BPDU guard err-disable ports.'],

    // switch-8
    ['switch-8', 'mc', 'Which protocol carries traffic between lightweight APs and a WLC?', ['CAPWAP', 'LACP', 'HSRP', 'SNMP'], 0, 'CAPWAP (RFC 5415), UDP 5246 control and 5247 data.'],
    ['switch-8', 'mc', 'Which AP mode is the default for a lightweight AP?', ['Monitor', 'Sniffer', 'Local', 'Bridge'], 2, 'Local mode is the default.'],
    ['switch-8', 'sc', 'A branch office must keep Wi-Fi working if its WAN link to the central WLC fails. Which AP mode fits?', ['Local', 'FlexConnect', 'Monitor', 'Sniffer'], 1, 'FlexConnect APs that lose the controller go into standalone mode, where locally switched WLANs keep working.'],
    ['switch-8', 'mc', 'How is a WLC usually connected to the switch?', ['A single access port', 'Trunk ports, often bundled in a LAG', 'A console cable', 'Wirelessly'], 1, 'WLCs use trunk ports, often in a LAG.'],
    ['switch-8', 'tf', 'A lightweight AP in local mode normally connects to a switch access port.', TF, 0, 'True. Its client traffic is tunneled to the WLC.'],

    // route-1
    ['route-1', 'mc', 'In "O 10.1.2.0/24 [110/20] via 10.0.0.2", what is 110?', ['The metric', 'The administrative distance', 'The hop count', 'The VLAN'], 1, '[AD/metric]: 110 is the AD (OSPF), 20 the metric.'],
    ['route-1', 'mc', 'What is the default administrative distance of a static route?', ['0', '1', '90', '110'], 1, 'Static routes have AD 1.'],
    ['route-1', 'mc', 'Which route code marks a directly connected network?', ['L', 'C', 'S', 'O'], 1, 'C = connected; L = local (the router\'s own address).'],
    ['route-1', 'mc', 'Which has the lowest (most trusted) default administrative distance?', ['OSPF', 'RIP', 'Internal EIGRP', 'iBGP'], 2, 'EIGRP 90 < OSPF 110 < RIP 120 < iBGP 200.'],
    ['route-1', 'tf', 'The gateway of last resort is the default route used when no more specific route matches.', TF, 0, 'True.'],
    ['route-1', 'mc', 'What is the default administrative distance of RIP?', ['100', '110', '115', '120'], 3, 'RIP is 120.'],

    // route-2
    ['route-2', 'sc', 'A router has 10.0.0.0/8 via OSPF, 10.1.0.0/16 via RIP and 10.1.1.0/24 static. Which route is used for a packet to 10.1.1.5?', ['10.0.0.0/8', '10.1.0.0/16', '10.1.1.0/24', 'The default route'], 2, 'Longest prefix match: the /24 wins.'],
    ['route-2', 'sc', 'OSPF and a static route both offer 192.168.5.0/24. Which goes into the routing table?', ['OSPF, because it is dynamic', 'The static route, because its AD (1) is lower', 'Both, load balanced', 'Neither'], 1, 'Same prefix from different sources: lowest AD wins.'],
    ['route-2', 'mc', 'What decides between two OSPF paths to the same prefix?', ['Administrative distance', 'Lowest total cost (metric)', 'Highest router ID', 'Longest prefix'], 1, 'Within one protocol, the lowest metric wins.'],
    ['route-2', 'tf', 'A less specific route with a lower administrative distance beats a more specific route.', TF, 1, 'False. Longest prefix match is checked first.'],

    // route-3
    ['route-3', 'mc', 'Which command creates an IPv4 default route to 203.0.113.1?', ['ip route 0.0.0.0 255.255.255.255 203.0.113.1', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'ip default-gateway 0.0.0.0', 'ip route default 203.0.113.1'], 1, 'ip route 0.0.0.0 0.0.0.0 <next-hop>.'],
    ['route-3', 'mc', 'What mask does an IPv4 host route use?', ['255.255.255.0', '255.255.255.252', '255.255.255.255', '0.0.0.0'], 2, 'A host route is a /32: 255.255.255.255.'],
    ['route-3', 'sc', 'The main default route is learned by OSPF (AD 110). Which static route is a correct floating backup?', ['ip route 0.0.0.0 0.0.0.0 198.51.100.1', 'ip route 0.0.0.0 0.0.0.0 198.51.100.1 100', 'ip route 0.0.0.0 0.0.0.0 198.51.100.1 130', 'ip route 0.0.0.0 0.0.0.0 198.51.100.1 1'], 2, 'The floating route needs an AD higher than 110.'],
    ['route-3', 'mc', 'Which command must be entered before IPv6 static routes forward traffic?', ['ipv6 enable', 'ipv6 unicast-routing', 'ip routing', 'ipv6 address autoconfig'], 1, 'ipv6 unicast-routing turns on IPv6 routing.'],
    ['route-3', 'mc', 'Which is an IPv6 default route?', ['ipv6 route ::/0 2001:db8:12::2', 'ipv6 route ::/128 2001:db8:12::2', 'ipv6 route 0::/64 2001:db8:12::2', 'ip route ::/0 2001:db8:12::2'], 0, 'The IPv6 default route is ::/0.'],
    ['route-3', 'tf', 'When an IPv6 static route uses a link-local next hop, the exit interface must also be given.', TF, 0, 'True. Link-local addresses are only meaningful on one link.'],

    // route-4
    ['route-4', 'mc', 'What are the default OSPF hello and dead timers on Ethernet?', ['5 and 20 seconds', '10 and 40 seconds', '30 and 120 seconds', '60 and 180 seconds'], 1, '10-second hellos and a 40-second dead interval.'],
    ['route-4', 'mc', 'A router has no router-id command, loopbacks 1.1.1.1 and 2.2.2.2, and interface 10.0.0.9. What is its router ID?', ['10.0.0.9', '1.1.1.1', '2.2.2.2', '0.0.0.0'], 2, 'With no router-id command, the highest loopback address wins.'],
    ['route-4', 'mc', 'Which router becomes DR on an Ethernet segment?', ['Lowest priority', 'Highest priority, then highest router ID', 'Lowest router ID', 'The first one booted, always'], 1, 'Highest interface priority, then highest router ID.'],
    ['route-4', 'tf', 'A router with OSPF priority 0 can never become DR.', TF, 0, 'True.'],
    ['route-4', 'sc', 'R1 and R2 are not becoming OSPF neighbors. R1 is in area 0 and R2 in area 1 on that link. What is wrong?', ['Router IDs are the same type', 'The area IDs do not match', 'Priorities are both 1', 'Nothing; they will form'], 1, 'Neighbors must agree on the area ID.'],
    ['route-4', 'mc', 'On a point-to-point OSPF network, what happens to DR/BDR election?', ['It still happens', 'There is no election', 'Only a BDR is elected', 'The highest MAC wins'], 1, 'Point-to-point networks have no DR/BDR.'],
    ['route-4', 'mc', 'Which neighbor state means the adjacency is complete?', ['2-Way', 'ExStart', 'Loading', 'Full'], 3, 'Full means the databases are synchronized.'],
    ['route-4', 'mc', 'Which command lists OSPF neighbors and their states?', ['show ip ospf neighbor', 'show ip route', 'show ip protocols', 'show ospf database'], 0, 'show ip ospf neighbor.'],

    // route-5
    ['route-5', 'mc', 'What do hosts use as their default gateway with an FHRP?', ['The active router\'s real address', 'A virtual IP shared by the routers', 'The DHCP server', 'The switch SVI MAC'], 1, 'Hosts point at the shared virtual IP.'],
    ['route-5', 'mc', 'What is the default HSRP priority?', ['0', '1', '100', '255'], 2, 'Default priority is 100.'],
    ['route-5', 'tf', 'HSRP pre-emption is enabled by default.', TF, 1, 'False. HSRP needs standby <group> preempt; VRRP pre-empts by default.'],
    ['route-5', 'mc', 'Which FHRP is an open standard?', ['HSRP', 'VRRP', 'CDP', 'PAgP'], 1, 'VRRP is defined in RFC 5798.'],
    ['route-5', 'sc', 'show standby brief shows both routers as Active for the same group. What is the likely cause?', ['They cannot hear each other\'s hellos', 'Both have priority 100', 'Pre-emption is on', 'The virtual IP is correct'], 0, 'If they cannot hear each other, each thinks it is active.'],

    // svc-1
    ['svc-1', 'mc', 'In Cisco NAT terms, what is the inside local address?', ['The public address of the inside host', 'The real (often private) address of the inside host', 'The outside server\'s address', 'The router\'s loopback'], 1, 'Inside local = the inside host\'s real address.'],
    ['svc-1', 'mc', 'Which keyword turns dynamic NAT into PAT?', ['static', 'pool', 'overload', 'outside'], 2, 'overload lets many hosts share one address by port numbers.'],
    ['svc-1', 'sc', 'NAT is not working. ip nat inside is on the internet interface and ip nat outside is on the LAN interface. What is wrong?', ['The ACL', 'Inside and outside are swapped', 'The pool is too small', 'Nothing'], 1, 'ip nat inside goes on the LAN side and ip nat outside on the internet side.'],
    ['svc-1', 'mc', 'Which command shows current NAT translations?', ['show ip nat translations', 'show nat', 'show ip route nat', 'debug nat'], 0, 'show ip nat translations.'],
    ['svc-1', 'mc', 'Which kind of NAT lets outside users always reach an inside web server at the same public address?', ['PAT', 'Static NAT', 'Dynamic NAT', 'No NAT is needed'], 1, 'Static NAT is a permanent one-to-one mapping.'],

    // svc-2
    ['svc-2', 'mc', 'Which DNS record maps a name to an IPv6 address?', ['A', 'AAAA', 'PTR', 'MX'], 1, 'AAAA maps to IPv6; A maps to IPv4.'],
    ['svc-2', 'mc', 'Which record type is used for reverse lookups (address to name)?', ['CNAME', 'NS', 'PTR', 'A'], 2, 'PTR records live in in-addr.arpa and ip6.arpa.'],
    ['svc-2', 'sc', 'ping 203.0.113.80 works but ping by the server\'s name fails. Where is the problem?', ['Routing', 'Name resolution (DNS)', 'The cable', 'NAT'], 1, 'Reaching it by address proves routing works; the name lookup fails.'],
    ['svc-2', 'mc', 'Which record tells other servers where to deliver a domain\'s email?', ['MX', 'NS', 'CNAME', 'AAAA'], 0, 'MX names the mail server, with a preference number.'],
    ['svc-2', 'tf', 'DNS uses only TCP.', TF, 1, 'False. DNS uses UDP 53 for most queries and TCP 53 for large responses and zone transfers.'],

    // svc-3
    ['svc-3', 'mc', 'Which syslog severity number is Warning?', ['2', '3', '4', '5'], 2, '0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning.'],
    ['svc-3', 'mc', 'In %LINK-3-UPDOWN, what does 3 mean?', ['Facility', 'Severity (Error)', 'Interface number', 'Sequence number'], 1, 'LINK is the facility, 3 the severity (Error), UPDOWN the mnemonic.'],
    ['svc-3', 'mc', 'With logging trap 4, which messages are sent to the syslog server?', ['Only level 4', 'Levels 0 through 4', 'Levels 4 through 7', 'All levels'], 1, 'A level includes itself and every more serious level.'],
    ['svc-3', 'mc', 'Which SNMP version adds authentication and encryption?', ['v1', 'v2c', 'v3', 'None'], 2, 'SNMPv3.'],
    ['svc-3', 'mc', 'Which SNMP message does an agent send on its own when an event happens?', ['Get', 'Set', 'Trap', 'Walk'], 2, 'Traps (and acknowledged Informs) are sent by the agent.'],
    ['svc-3', 'mc', 'Which NTP stratum is closest to the reference clock?', ['Stratum 16', 'Stratum 1', 'Stratum 8', 'Stratum 15'], 1, 'Stratum 1 is connected directly to a reference clock; a lower stratum is closer to it.'],
    ['svc-3', 'mc', 'Which command makes a Cisco router sync its clock to 192.0.2.123?', ['ntp master 192.0.2.123', 'ntp server 192.0.2.123', 'clock set 192.0.2.123', 'logging host 192.0.2.123'], 1, 'ntp server <address>.'],
    ['svc-3', 'tf', 'Syslog severity 0 is the least serious level.', TF, 1, 'False. 0 (Emergency) is the most serious; 7 (Debug) is the least.'],

    // svc-4
    ['svc-4', 'mc', 'Which file transfer method encrypts the transfer?', ['TFTP', 'FTP', 'SCP', 'Telnet'], 2, 'SCP and SFTP run over SSH and are encrypted.'],
    ['svc-4', 'mc', 'Which statement about TFTP is correct?', ['Uses TCP 21 with a login', 'Uses UDP 69 with no login', 'Runs over SSH', 'Encrypts files'], 1, 'TFTP: UDP 69, no login, no encryption.'],
    ['svc-4', 'mc', 'Which command saves the active configuration so it survives a reload?', ['copy startup-config running-config', 'copy running-config startup-config', 'write erase', 'show running-config'], 1, 'copy running-config startup-config.'],
    ['svc-4', 'tf', 'FTP sends the user name and password in clear text.', TF, 0, 'True.'],

    // svc-5
    ['svc-5', 'mc', 'Which DSCP value is Expedited Forwarding, used for voice?', ['0', '26', '34', '46'], 3, 'EF = DSCP 46.'],
    ['svc-5', 'mc', 'What is the difference between policing and shaping?', ['Policing buffers excess traffic; shaping drops it', 'Policing drops or re-marks excess; shaping buffers it', 'They are the same', 'Shaping only works on voice'], 1, 'Policing drops/re-marks; shaping delays.'],
    ['svc-5', 'mc', 'Which queuing method gives voice a strict-priority queue?', ['WRED', 'LLQ', 'FIFO only', 'Policing'], 1, 'Low-latency queuing.'],
    ['svc-5', 'tf', 'DSCP is a 6-bit field in the IP header.', TF, 0, 'True (RFC 2474).'],

    // sec-1
    ['sec-1', 'mc', 'A weakness in a system that could be exploited is called a…', ['Threat', 'Vulnerability', 'Exploit', 'Mitigation'], 1, 'That is a vulnerability.'],
    ['sec-1', 'mc', 'The method or code that takes advantage of a weakness is a…', ['Exploit', 'Risk', 'Control', 'Policy'], 0, 'That is an exploit.'],
    ['sec-1', 'sc', 'An employee gets an email asking them to "confirm" their password on a link. What kind of attack is this?', ['DoS', 'Phishing', 'Brute force', 'VLAN hopping'], 1, 'Phishing tricks people into giving away credentials.'],
    ['sec-1', 'mc', 'Which is a physical access control?', ['A badge reader on the wiring closet', 'An ACL', 'SSH', 'WPA3'], 0, 'Badges and locked rooms are physical access controls.'],
    ['sec-1', 'tf', 'Patching a known vulnerability is an example of mitigation.', TF, 0, 'True.'],

    // sec-2
    ['sec-2', 'mc', 'Which command protects privileged EXEC mode with a hashed password?', ['enable password', 'enable secret', 'service password-encryption', 'login local'], 1, 'enable secret stores a hash; use it instead of enable password.'],
    ['sec-2', 'tf', 'service password-encryption provides strong protection for passwords.', TF, 1, 'False. It uses weak, reversible type 7 encryption.'],
    ['sec-2', 'mc', 'According to NIST SP 800-63B-4, what is the minimum length for a password that is used on its own (single-factor)?', ['6 characters', '8 characters', '12 characters', '15 characters'], 3, 'NIST SP 800-63B-4: at least 15 characters for a single-factor password.'],
    ['sec-2', 'mc', 'Which pair is multifactor authentication?', ['A password and a PIN', 'A password and a code from a phone app', 'Two passwords', 'A user name and a password'], 1, 'Something you know plus something you have.'],
    ['sec-2', 'sc', 'A company forces everyone to change passwords every 30 days. What does NIST SP 800-63B-4 say?', ['This is required', 'Do not force periodic changes; force a change when there is evidence of compromise', 'Change them every 7 days', 'Never change passwords'], 1, 'NIST says not to require periodic changes, but to force a change on evidence of compromise.'],

    // sec-3
    ['sec-3', 'mc', 'Why should SSH be used instead of Telnet?', ['SSH is faster', 'SSH encrypts the session; Telnet sends everything in clear text', 'Telnet is not supported', 'SSH needs no password'], 1, 'Telnet (TCP 23) is clear text; SSH (TCP 22) is encrypted.'],
    ['sec-3', 'mc', 'Which command limits the vty lines to SSH only?', ['transport input ssh', 'ip ssh version 2', 'login local', 'crypto key generate rsa'], 0, 'transport input ssh blocks Telnet.'],
    ['sec-3', 'mc', 'Which is required before crypto key generate rsa works?', ['A hostname and a domain name', 'An ACL', 'A default route', 'A VLAN'], 0, 'The RSA key name is built from the hostname and domain name.'],
    ['sec-3', 'mc', 'Which protocol uses TCP 49 and encrypts the whole message body?', ['RADIUS', 'TACACS+', 'SNMP', 'LDAP'], 1, 'TACACS+.'],
    ['sec-3', 'mc', 'In AAA, what does "accounting" record?', ['Who you are', 'What you may do', 'What you did', 'Your password'], 2, 'Accounting records what was done.'],
    ['sec-3', 'sc', 'You want device logins to use the TACACS+ server, but still work if the server is down. Which command fits?', ['aaa authentication login default local', 'aaa authentication login default group tacacs+ local', 'aaa authentication login default group tacacs+', 'login local only'], 1, 'Server first, then fall back to local accounts.'],
    ['sec-3', 'mc', 'Which UDP port does RADIUS use for authentication?', ['49', '1812', '1813', '514'], 1, '1812 authentication, 1813 accounting.'],

    // sec-4
    ['sec-4', 'mc', 'What happens to traffic that matches no line in an ACL?', ['It is permitted', 'It is denied by the implicit deny', 'It is logged only', 'It is sent to the CPU'], 1, 'Every ACL ends with an implicit deny any.'],
    ['sec-4', 'mc', 'Which ACL number is an extended ACL?', ['10', '99', '150', '1350'], 2, 'Extended: 100–199 and 2000–2699.'],
    ['sec-4', 'mc', 'A standard ACL matches only the source address. What happens if you apply one that denies host A right next to host A?', ['Only traffic from A to one server is blocked', 'Traffic from A is blocked to every destination', 'Nothing, standard ACLs only work outbound', 'All hosts are blocked'], 1, 'Because a standard ACL cannot check the destination, denying host A near A blocks A from everything.'],
    ['sec-4', 'mc', 'Which wildcard mask matches all of 192.168.1.0/24?', ['255.255.255.0', '0.0.0.255', '0.0.0.0', '255.255.255.255'], 1, '0 = must match, 1 = ignore: 0.0.0.255.'],
    ['sec-4', 'sc', 'An extended ACL has "deny tcp any any eq 23" and nothing else. What happens to web traffic?', ['It is allowed', 'It is denied by the implicit deny', 'It is shaped', 'It is logged'], 1, 'Without "permit ip any any" everything else is denied.'],
    ['sec-4', 'mc', 'Which command applies an ACL to the vty lines?', ['ip access-group 5 in', 'access-class 5 in', 'access-list 5 vty', 'transport input 5'], 1, 'access-class applies an ACL to the vty lines.'],
    ['sec-4', 'tf', 'ACL statements are checked from top to bottom and the first match decides.', TF, 0, 'True.'],

    // sec-5
    ['sec-5', 'mc', 'What is the default port security violation mode?', ['Protect', 'Restrict', 'Shutdown', 'Log'], 2, 'Shutdown (err-disable) is the default.'],
    ['sec-5', 'mc', 'Which violation mode drops traffic, logs it and keeps the port up?', ['Protect', 'Restrict', 'Shutdown', 'Sticky'], 1, 'Restrict drops, logs and counts; protect drops without logging.'],
    ['sec-5', 'mc', 'With DHCP snooping, which ports should be trusted?', ['All access ports', 'Ports toward the real DHCP server', 'No ports', 'Only the native VLAN'], 1, 'Only uplinks toward the legitimate server are trusted.'],
    ['sec-5', 'mc', 'What does dynamic ARP inspection check ARP messages against?', ['The routing table', 'The DHCP snooping binding table', 'The MAC address table only', 'DNS'], 1, 'DAI uses the DHCP snooping binding table.'],
    ['sec-5', 'mc', 'Which feature blocks rogue IPv6 router advertisements?', ['RA guard', 'Root guard', 'BPDU guard', 'Storm control'], 0, 'RA guard (RFC 6105).'],
    ['sec-5', 'sc', 'Someone plugs a home router into an office port and clients start getting wrong addresses. Which feature prevents this?', ['DHCP snooping', 'PortFast', 'CDP', 'NTP'], 0, 'DHCP snooping drops server messages on untrusted ports.'],
    ['sec-5', 'mc', 'An attacker sends frames with two 802.1Q tags: the outer tag is the trunk\'s native VLAN and the inner tag is a target VLAN. What is this attack?', ['Double-tagging VLAN hopping', 'Switch spoofing', 'MAC flooding', 'ARP spoofing'], 0, 'Double tagging: the first switch strips only the outer (native VLAN) tag and forwards the frame over the trunk into the target VLAN. Use an unused native VLAN or tag the native VLAN to stop it.'],
    ['sec-5', 'mc', 'Which configuration best stops a switch-spoofing VLAN hopping attack on a user port?', ['switchport mode access (and DTP off)', 'switchport mode dynamic desirable', 'spanning-tree portfast', 'ip dhcp snooping trust'], 0, 'Switch spoofing uses DTP to negotiate a trunk. An access-mode port with DTP turned off cannot become a trunk.'],
    ['sec-5', 'mc', 'What does storm-control broadcast level 20 do?', ['Allows 20 broadcasts', 'Limits broadcast traffic to 20% of the port bandwidth', 'Blocks VLAN 20', 'Sets 20 MAC addresses'], 1, 'It caps broadcast traffic at 20% of the bandwidth.'],

    // sec-6
    ['sec-6', 'mc', 'Which VPN type connects two networks through gateways, with no software on the hosts?', ['Remote access', 'Site-to-site', 'Clientless only', 'SSH tunnel'], 1, 'Site-to-site VPNs connect networks via gateways.'],
    ['sec-6', 'mc', 'Which IPsec protocol provides encryption?', ['AH', 'ESP', 'IKE', 'GRE'], 1, 'ESP (protocol 50) provides encryption; AH does not.'],
    ['sec-6', 'mc', 'In tunnel mode, what does IPsec protect?', ['Only the payload', 'The whole original packet, adding a new IP header', 'Only the IP header', 'Nothing'], 1, 'Tunnel mode protects the whole original packet.'],
    ['sec-6', 'mc', 'Which protocol negotiates IPsec keys and security associations?', ['IKE', 'ESP', 'AH', 'TLS'], 0, 'IKE (IKEv2, RFC 7296) uses UDP 500, and 4500 with NAT.'],
    ['sec-6', 'tf', 'AH provides encryption.', TF, 1, 'False. AH provides integrity and authentication only.'],

    // sec-7
    ['sec-7', 'mc', 'Which encryption does WPA2 use?', ['WEP', 'TKIP only', 'AES-based CCMP', 'None'], 2, 'WPA2 (802.11i) uses AES-based CCMP.'],
    ['sec-7', 'mc', 'What does WPA3-Personal use instead of the WPA2 pre-shared key handshake?', ['SAE', 'TKIP', 'WEP', 'RADIUS'], 0, 'SAE (Simultaneous Authentication of Equals).'],
    ['sec-7', 'mc', 'What does WPA2/WPA3-Enterprise use to check each user?', ['A shared passphrase', '802.1X with a RADIUS server', 'MAC filtering only', 'The SSID'], 1, 'Enterprise mode uses 802.1X/EAP with RADIUS.'],
    ['sec-7', 'mc', 'On a Cisco WLC, which QoS profile is intended for voice?', ['Bronze', 'Silver', 'Gold', 'Platinum'], 3, 'Platinum = voice, Gold = video, Silver = best effort (default), Bronze = background.'],
    ['sec-7', 'sc', 'You are creating a WPA2-PSK WLAN in the WLC GUI. Where do you choose WPA2, AES and PSK?', ['General tab', 'Security → Layer 2', 'QoS tab', 'Advanced tab'], 1, 'Security → Layer 2 holds WPA2, AES and the PSK.'],

    // ops-1
    ['ops-1', 'mc', 'Which plane runs routing protocols and spanning tree?', ['Data plane', 'Control plane', 'Management plane', 'User plane'], 1, 'The control plane decides how to forward.'],
    ['ops-1', 'mc', 'Which API sits between a controller and the network devices?', ['Northbound', 'Southbound', 'Eastbound', 'Westbound'], 1, 'Southbound APIs face devices (NETCONF, RESTCONF, SSH, SNMP).'],
    ['ops-1', 'mc', 'In a fabric, what is the underlay?', ['Virtual tunnels', 'The physical network that carries traffic', 'The controller', 'The REST API'], 1, 'The underlay is the physical network; the overlay is the tunnels on top.'],
    ['ops-1', 'mc', 'Which approach keeps the wanted configuration in files under version control?', ['Device-based CLI', 'Infrastructure as code', 'Cloud dashboard only', 'Console cable'], 1, 'Infrastructure as code.'],
    ['ops-1', 'tf', 'Software-defined networking separates the control plane from the data plane and centralizes it in a controller.', TF, 0, 'True.'],

    // ops-2
    ['ops-2', 'mc', 'Which HTTP method is used to read data in a REST API?', ['POST', 'GET', 'PUT', 'DELETE'], 1, 'Read = GET.'],
    ['ops-2', 'mc', 'Which HTTP method creates a new resource?', ['GET', 'POST', 'DELETE', 'HEAD'], 1, 'Create = POST.'],
    ['ops-2', 'mc', 'Which status code means "Not Found"?', ['200', '201', '401', '404'], 3, '404 Not Found.'],
    ['ops-2', 'mc', 'In JSON, what do square brackets [ ] hold?', ['An object', 'An array', 'A comment', 'A key'], 1, 'Arrays use [ ]; objects use { }.'],
    ['ops-2', 'mc', 'Which is valid JSON?', ['{interface: g0/1}', '{"interface": "g0/1", "enabled": true}', "{'interface': 'g0/1'}", '[interface = g0/1]'], 1, 'Names must be strings in double quotes.'],
    ['ops-2', 'tf', 'REST APIs are stateless: each request carries what the server needs, including authentication.', TF, 0, 'True.'],

    // ops-3
    ['ops-3', 'mc', 'How does Ansible usually connect to network devices?', ['Through an installed agent', 'Over SSH (network_cli)', 'Through SNMP traps', 'By console cable'], 1, 'Ansible is agentless and uses SSH.'],
    ['ops-3', 'mc', 'In which format are Ansible playbooks written?', ['JSON', 'YAML', 'XML', 'HCL'], 1, 'Playbooks are YAML.'],
    ['ops-3', 'mc', 'Which file lists the devices Ansible manages?', ['Playbook', 'Inventory', 'Module', 'Role'], 1, 'The inventory lists hosts and groups.'],
    ['ops-3', 'sc', 'You want to collect show version from 50 IOS routers at once. Which Ansible module fits?', ['cisco.ios.ios_command', 'cisco.ios.ios_config', 'ansible.builtin.copy', 'None'], 0, 'ios_command runs commands; ios_config sends configuration.'],

    // ops-4
    ['ops-4', 'mc', 'Which kind of AI uses past data to forecast a link failure?', ['Generative AI', 'Predictive AI', 'Agentic AI', 'Rule-based scripting'], 1, 'Predictive AI forecasts or detects from past data.'],
    ['ops-4', 'mc', 'Which kind of AI plans and carries out multi-step tasks using tools?', ['Predictive AI', 'Generative AI only', 'Agentic AI', 'Spanning tree'], 2, 'Agentic AI.'],
    ['ops-4', 'sc', 'An AI assistant suggests a configuration change to fix an outage. What should you do first?', ['Paste it straight into production', 'Check it against the device and documentation, test it, and keep a rollback plan', 'Ignore it', 'Ask it again until it agrees'], 1, 'AI output can be wrong; a person verifies and stays in control.'],
    ['ops-4', 'mc', 'Which are the four functions of the NIST AI Risk Management Framework?', ['Plan, Do, Check, Act', 'Govern, Map, Measure, Manage', 'Identify, Protect, Detect, Respond', 'Create, Read, Update, Delete'], 1, 'Govern, Map, Measure and Manage.'],

    // ops-5
    ['ops-5', 'mc', 'Which part of a prompt sets the role the AI should take?', ['Output format', 'Persona', 'Data classification', 'Context'], 1, 'The persona sets the role.'],
    ['ops-5', 'sc', 'Which prompt is best for troubleshooting OSPF?', ['"Fix my network."', '"You are a network engineer. R1 and R2 are not forming OSPF neighbors. Here is sanitized show ip ospf interface output from both. List the likely causes, then the commands to check each."', '"Here is my full running-config with all passwords, what is wrong?"', '"OSPF?"'], 1, 'Specific, with persona, context, sanitized data and an output format.'],
    ['ops-5', 'tf', 'It is fine to paste passwords and SNMP community strings into any AI tool if it helps the answer.', TF, 1, 'False. Remove sensitive data unless the tool is approved for it.'],

    // infra-10
    ['infra-10', 'mc', 'Which command moves from User EXEC mode (Device>) to Privileged EXEC mode (Device#)?', ['configure terminal', 'enable', 'exit', 'show running-config'], 1, 'enable enters privileged EXEC mode (#).'],
    ['infra-10', 'mc', 'Which command enters Global Configuration mode from Privileged EXEC mode?', ['enable', 'configure terminal', 'end', 'disable'], 1, 'configure terminal enters global configuration mode (Device(config)#).'],
    ['infra-10', 'mc', 'What do you type at a Cisco IOS prompt to see the available commands or arguments?', ['help!', '?', 'list', 'man'], 1, 'Typing ? lists available commands or arguments for the current mode.'],
    ['infra-10', 'mc', 'Where is the active running-config stored, and what happens to unsaved changes on a reboot?', ['NVRAM; kept after reboot', 'RAM; lost on reboot unless saved to startup-config', 'Flash; kept automatically', 'CPU cache; saved every minute'], 1, 'running-config lives in RAM; copy running-config startup-config saves it to NVRAM.'],
    ['infra-10', 'tf', 'Entering end (or Ctrl-Z) from a sub-configuration mode returns you straight to Privileged EXEC mode.', TF, 0, 'True. exit goes back one level; end returns straight to privileged EXEC (#).'],
    // ---- 2026-11-30 coverage audit: every v2.0 concept now has practice; Cisco exam formats multi / order (drag & drop) / cli (lab) ----
    ['infra-2', 'mc', 'What does an Ethernet cable do in a network?', ['Carries Ethernet frames between two wired devices, such as a PC and a switch', 'Assigns IP addresses to hosts', 'Translates names into IP addresses', 'Encrypts wireless traffic'], 0, 'An Ethernet cable is the wired LAN connection: it carries Ethernet frames as electrical signals between two devices, such as a PC and a switch or a switch and a router.'],
    ['infra-2', 'mc', 'Neither port supports Auto-MDIX. Which cable connects a PC to a switch?', ['Straight-through', 'Crossover', 'Rollover (console)', 'Single-mode fiber'], 0, 'Cisco: use a straight-through cable to connect a PC, server, printer or router to a switch. A crossover cable is for two ports in the same layer, such as switch to switch.'],
    ['infra-2', 'mc', 'Two switches are linked and Auto-MDIX is turned off on BOTH ports. Which cable lets the link come up?', ['Crossover', 'Straight-through', 'Rollover (console)', 'Any cable works'], 0, 'Switch to switch is the same OSI layer, so it needs a crossover cable when neither side has Auto-MDIX. Cisco\'s table: both sides off with the wrong cable = link down.'],
    ['infra-2', 'mc', 'A switch port reports "Auto-MDIX on (operational: off)". What must also be set for Auto-MDIX to work?', ['The interface speed must be auto-negotiated', 'Duplex must be set to half', 'A crossover cable must be used', 'spanning-tree portfast must be on'], 0, 'Cisco: to allow auto-MDIX to function properly, the interface speed must be set to be autonegotiated.'],
    ['infra-2', 'multi', 'Which two statements about Auto-MDIX on Cisco Catalyst switches are true? (Choose two.)', ['It is enabled by default', 'It detects whether a straight-through or crossover cable is needed and corrects for it', 'It works only on SFP+ fiber modules', 'It forces the port to half duplex'], [0, 1], 'Cisco Catalyst 9300 guide: auto-MDIX is enabled by default and detects the required cable type. It works on copper 10/100/1000 ports, not on SFP+ or QSFP modules.'],
    ['infra-2', 'mc', 'A fiber uplink is down and the receiving side sees very little light. What is the most likely cause?', ['A fiber or connector problem, or a link that is too long', 'A duplex mismatch', 'A wrong native VLAN', 'A missing default gateway'], 0, 'The v2.0 topics list signal levels: low received light (dirty or damaged connector, bad fiber, or too much distance) causes errors or a down link.'],
    ['infra-5', 'mc', 'What does VLSM let you do?', ['Use different subnet masks for different subnets of the same network', 'Use only one mask size in the whole network', 'Translate private addresses into public ones', 'Assign IPv6 addresses automatically'], 0, 'Cisco: VLSM allows you to use different masks for each subnet, so address space is used efficiently.'],
    ['infra-5', 'mc', 'With VLSM, a subnet needs 7 hosts. Which is the smallest prefix that fits?', ['/28', '/29', '/30', '/27'], 0, 'A /29 gives only 6 usable hosts (8 − 2), so it is too small; a /28 gives 14. Cisco\'s VLSM example uses /28 for 7 hosts.'],
    ['infra-5', 'order', 'Put Cisco\'s VLSM planning steps in order.', ['Find how many hosts each subnet needs', 'Pick the smallest mask that fits each subnet', 'Assign the largest subnets first', 'Assign the smaller subnets in the space that is left'], null, 'Work out the mask for each subnet, then assign the largest first so the blocks line up without overlapping (Cisco\'s VLSM example).'],
    ['infra-5', 'mc', 'In Cisco\'s VLSM example, 192.168.5.0/27 and 192.168.5.32/27 are used. Where does the next /28 subnet start?', ['192.168.5.64/28', '192.168.5.48/28', '192.168.5.33/28', '192.168.5.60/28'], 0, '192.168.5.32/27 ends at .63, so the next block starts at .64. Cisco\'s example: netA 192.168.5.64/28 (hosts .65–.78).'],
    ['infra-7', 'mc', 'Which received Wi-Fi signal is the strongest?', ['−60 dBm', '−67 dBm', '−75 dBm', '−90 dBm'], 0, 'Received signals are negative dBm values; the closer to zero, the stronger.'],
    ['infra-7', 'mc', 'An AP\'s transmit power is raised by 3 dB. What happens to the power?', ['It roughly doubles', 'It is cut in half', 'It becomes 10 times higher', 'Nothing changes'], 0, 'Cisco RF Power Values: +3 dB doubles transmit power; +10 dB is 10 times the power.'],
    ['infra-7', 'mc', 'What does SNR (signal-to-noise ratio) describe?', ['How far the received signal is above the background noise', 'How many SSIDs an AP offers', 'The channel width', 'The encryption strength'], 0, 'SNR compares the signal with the noise. Cisco: the stronger the signal and the better the SNR, the faster the data rate.'],
    ['infra-7', 'mc', 'Which band was added with Wi-Fi 6E?', ['6 GHz', '2.4 GHz', '5 GHz', '900 MHz'], 0, 'Wi-Fi 6E added the 6 GHz band, with many wide channels.'],
    ['infra-6', 'mc', 'Which IPv6 address type is routable on the internet and currently assigned from 2000::/3?', ['Global unicast', 'Link-local', 'Unique local', 'Multicast'], 0, 'Global unicast addresses are internet-routable and currently come from 2000::/3.'],
    ['infra-6', 'mc', 'How does SLAAC give a host an IPv6 address?', ['The host builds its own address using the prefix in router advertisements', 'A DHCPv6 server assigns every address', 'Someone types it in by hand', 'The switch assigns it from its MAC table'], 0, 'SLAAC (RFC 4862): the host uses the prefix from router advertisements to create its own address.'],
    ['infra-6', 'cli', 'Type the interface command that gives this interface the IPv6 address 2001:db8:1:1::1 with a /64 prefix.', null, null, 'ipv6 address <address>/<prefix-length> in interface configuration mode.', { accept: ['ipv6 address 2001:db8:1:1::1/64', 'ipv6 add 2001:db8:1:1::1/64', 'ipv6 addr 2001:db8:1:1::1/64'], prompt: 'R1(config-if)#' }],
    ['infra-8', 'mc', 'What is a virtual machine (VM)?', ['A full computer in software with its own operating system', 'A switch port that carries several VLANs', 'An application package that shares the host operating system kernel', 'A router subinterface'], 0, 'A VM is a full computer in software with its own operating system; a container shares the host operating system kernel.'],
    ['infra-8', 'mc', 'A server hosts VMs in several VLANs. How is the physical switch port facing it usually set up?', ['As an 802.1Q trunk', 'As an access port in VLAN 1', 'As a routed port', 'Shut down'], 0, 'VMs connect to a virtual switch inside the host; when the host carries several VLANs, the switch port facing it is usually an 802.1Q trunk (v2.0 topic 2.2.d).'],
    ['infra-9', 'cli', 'Type the command that shows the DHCP leases this Cisco router has handed out.', null, null, 'show ip dhcp binding lists leased addresses; show ip dhcp pool shows the pools.', { accept: ['show ip dhcp binding', 'sh ip dhcp binding', 'sh ip dhcp bind', 'show ip dhcp bind'], prompt: 'R1#' }],
    ['infra-9', 'order', 'Put the DHCPv4 messages in the order they are sent when a client gets an address.', ['DHCPDISCOVER', 'DHCPOFFER', 'DHCPREQUEST', 'DHCPACK'], null, 'RFC 2131: Discover → Offer → Request → Acknowledge (DORA).'],
    ['infra-9', 'mc', 'Which command stops a Cisco DHCP server from handing out 192.168.1.1 through 192.168.1.10?', ['ip dhcp excluded-address 192.168.1.1 192.168.1.10', 'ip dhcp pool 192.168.1.1 192.168.1.10', 'no ip dhcp 192.168.1.1 192.168.1.10', 'ip helper-address 192.168.1.10'], 0, 'ip dhcp excluded-address keeps addresses such as the gateway out of the pool.'],
    ['switch-2', 'cli', 'Type the interface command that puts this access port in VLAN 10.', null, null, 'switchport access vlan 10 (together with switchport mode access).', { accept: ['switchport access vlan 10', 'sw acc vlan 10', 'switchport acc vlan 10', 'sw access vlan 10'], prompt: 'SW1(config-if)#' }],
    ['switch-3', 'cli', 'Type the interface command that makes this port a static 802.1Q trunk.', null, null, 'switchport mode trunk.', { accept: ['switchport mode trunk', 'sw mode trunk', 'switchport mo trunk', 'sw mo tr'], prompt: 'SW1(config-if)#' }],
    ['switch-3', 'cli', 'On a Layer 3 switch, type the interface command that turns this port into a routed port (so it can take an IP address).', null, null, 'no switchport makes a Layer 3 switch interface behave like a router port.', { accept: ['no switchport'], prompt: 'SW1(config-if)#' }],
    ['switch-4', 'cli', 'Type the command that shows detailed information, including IP addresses, about directly connected Cisco neighbors.', null, null, 'show cdp neighbors detail.', { accept: ['show cdp neighbors detail', 'show cdp neighbor detail', 'sh cdp nei detail', 'sh cdp neighbors detail', 'sh cdp nei det'], prompt: 'SW1#' }],
    ['switch-5', 'mc', 'Where do you configure trunk settings for an EtherChannel?', ['On the logical interface port-channel 1', 'Only on the first member link', 'On VLAN 1', 'Only in global configuration'], 0, 'Settings go on the logical port-channel interface, for example switchport mode trunk under interface port-channel 1.'],
    ['switch-5', 'multi', 'Which two LACP mode pairs form an EtherChannel? (Choose two.)', ['active – active', 'active – passive', 'passive – passive', 'on – passive'], [0, 1], 'At least one side must be active: active–active and active–passive form a channel; passive–passive does not, and "on" does not negotiate LACP.'],
    ['switch-6', 'mc', 'In Rapid PVST+, which statement about the root bridge is true?', ['All of its ports are designated ports', 'All of its ports are root ports', 'It always has one alternate port', 'Its ports are always discarding'], 0, 'The designated port sends the best BPDU on a segment, and all ports on the root bridge are designated.'],
    ['switch-6', 'multi', 'Which two features belong on an access port where a PC is connected? (Choose two.)', ['PortFast', 'BPDU guard', 'Root guard on the uplink to the root bridge', 'A trunk with native VLAN 1'], [0, 1], 'PortFast lets an edge port forward right away; BPDU guard err-disables the port if a BPDU (a switch) shows up there.'],
    ['switch-7', 'mc', 'Why run an extended ping using a LAN interface as the source?', ['To prove the remote side has a route back to that LAN', 'To make the packets smaller', 'To bypass ACLs', 'To test DNS'], 0, 'Extended ping lets you set the source address; testing from a LAN interface proves the return route to that LAN works.'],
    ['switch-7', 'mc', 'A packet capture shows TCP SYN messages from a client but no SYN-ACK replies. What does this tell you?', ['The requests leave, but no reply comes back (server down, traffic blocked, or no return route)', 'DNS is failing', 'The cable is a crossover', 'The client has no IP address'], 0, 'A capture shows what is really on the wire: SYN with no SYN-ACK means the connection request is not being answered.'],
    ['route-1', 'cli', 'Type the command that shows the IPv4 routing table.', null, null, 'show ip route.', { accept: ['show ip route', 'sh ip route', 'sh ip ro', 'sh ip rou'], prompt: 'R1#' }],
    ['route-3', 'cli', 'Type the static route to 192.168.50.0/24 through next hop 10.0.0.2.', null, null, 'ip route <network> <mask> <next-hop>.', { accept: ['ip route 192.168.50.0 255.255.255.0 10.0.0.2'], prompt: 'R1(config)#' }],
    ['route-3', 'cli', 'Type an IPv4 default route that sends traffic to next hop 203.0.113.1.', null, null, 'A default route matches everything: ip route 0.0.0.0 0.0.0.0 <next-hop>.', { accept: ['ip route 0.0.0.0 0.0.0.0 203.0.113.1'], prompt: 'R1(config)#' }],
    ['route-3', 'order', 'Order these routes from MOST specific to LEAST specific.', ['Host route 10.1.1.5/32', 'Network route 10.1.1.0/24', 'Summary route 10.0.0.0/8', 'Default route 0.0.0.0/0'], null, 'Longest prefix wins: /32 is the most specific, 0.0.0.0/0 the least.'],
    ['route-4', 'cli', 'Type the interface command that puts this interface in OSPFv3 process 1, area 0.', null, null, 'OSPFv3 is turned on per interface: ipv6 ospf 1 area 0 (with ipv6 unicast-routing enabled).', { accept: ['ipv6 ospf 1 area 0'], prompt: 'R1(config-if)#' }],
    ['route-4', 'mc', 'Which addresses do OSPFv3 neighbors use to talk to each other?', ['IPv6 link-local addresses', 'Only IPv6 global unicast addresses', 'IPv4 addresses', 'Only multicast MAC addresses'], 0, 'OSPFv3 neighbors use link-local addresses; check with show ipv6 ospf neighbor.'],
    ['route-4', 'order', 'Order how OSPF picks its router ID, from first choice to last.', ['The router-id command', 'The highest IPv4 address on a loopback interface', 'The highest IPv4 address on an active interface'], null, 'OSPF uses a configured router-id first, then the highest loopback address, then the highest active interface address.'],
    ['route-5', 'multi', 'Which two statements about HSRP are true? (Choose two.)', ['Hosts use the virtual IP address as their default gateway', 'One router is active and another is standby', 'Both routers forward for the virtual IP at the same time by default', 'It is the IEEE/IETF open standard'], [0, 1], 'HSRP (Cisco): an active and a standby router share a virtual IP used as the gateway. VRRP is the open standard (master/backup).'],
    ['infra-10', 'cli', 'Type a command that saves the running configuration so it survives a reload.', null, null, 'copy running-config startup-config (or write memory).', { accept: ['copy running-config startup-config', 'copy run start', 'copy run sta', 'write memory', 'wr mem', 'write', 'wr'], prompt: 'R1#' }],
    ['sec-3', 'cli', 'Type the command that creates local user admin with the hashed password Cisco123.', null, null, 'username <name> secret <password> stores a hashed password.', { accept: ['username admin secret Cisco123'], prompt: 'R1(config)#' }],
    ['sec-3', 'cli', 'Type the global command that turns on AAA on a Cisco device.', null, null, 'aaa new-model enables AAA.', { accept: ['aaa new-model'], prompt: 'R1(config)#' }],
    ['sec-3', 'multi', 'Which two statements about TACACS+ are true? (Choose two.)', ['It uses TCP port 49', 'It encrypts the whole message body', 'It uses UDP port 1812', 'It encrypts only the password'], [0, 1], 'TACACS+: TCP 49, encrypts the whole body and separates authentication, authorization and accounting. RADIUS uses UDP and encrypts only the password.'],
    ['svc-4', 'cli', 'Type the command that lets other devices copy files to this router with SCP (SSH and AAA are already set up).', null, null, 'ip scp server enable turns on the SCP server.', { accept: ['ip scp server enable'], prompt: 'R1(config)#' }],
    ['svc-1', 'multi', 'Inside PC 192.168.1.10 is translated to 203.0.113.5. Which two statements are true? (Choose two.)', ['192.168.1.10 is the inside local address', '203.0.113.5 is the inside global address', '192.168.1.10 is the inside global address', '203.0.113.5 is the outside local address'], [0, 1], 'Inside local = the host\'s real (often private) address; inside global = the public address it appears as.'],
    ['svc-1', 'cli', 'Type the interface command that marks this interface as the NAT inside interface.', null, null, 'ip nat inside on the LAN side; ip nat outside on the internet side.', { accept: ['ip nat inside'], prompt: 'R1(config-if)#' }],
    ['svc-1', 'mc', 'Which command creates a NAT pool of public addresses 203.0.113.20 to 203.0.113.30?', ['ip nat pool PUB 203.0.113.20 203.0.113.30 netmask 255.255.255.0', 'ip nat inside source static 203.0.113.20 203.0.113.30', 'ip dhcp pool PUB', 'ip nat outside pool 203.0.113.20 203.0.113.30'], 0, 'ip nat pool NAME start end netmask MASK, then ip nat inside source list 1 pool NAME.'],
    ['svc-2', 'mc', 'A user can reach a server by IP address but not by its name. Which tool tests name resolution from the PC?', ['nslookup', 'ping 127.0.0.1', 'show cdp neighbors', 'arp -a'], 0, 'Check the client\'s DNS server (ipconfig /all) and test with nslookup.'],
    ['sec-6', 'mc', 'Which IPsec mode protects the whole original IP packet and adds a new IP header, as used between site-to-site gateways?', ['Tunnel mode', 'Transport mode', 'Trunk mode', 'Access mode'], 0, 'Tunnel mode protects the whole original packet and adds a new IP header (gateways); transport mode protects only the payload (host to host).'],
    ['sec-4', 'mc', 'Following Cisco\'s ACL guide, where is an extended ACL usually applied?', ['On the interface closest to the source of the traffic', 'On the interface closest to the destination', 'On every interface', 'Only on loopback interfaces'], 0, 'Cisco\'s ACL guide calls it good practice to apply the ACL on the interface closest to the source of the traffic.'],
    ['sec-4', 'mc', 'What is an advantage of a named ACL?', ['Single lines can be added or removed by sequence number', 'It is processed faster than a numbered ACL', 'It has no implicit deny', 'It works only for IPv6'], 0, 'Named ACLs (ip access-list standard|extended NAME) can be edited line by line using sequence numbers.'],
    ['sec-4', 'order', 'A packet is checked against an ACL. Put what happens in order.', ['The packet is compared with the first line', 'Lines are checked top to bottom until one matches', 'The first matching line\'s permit or deny is applied', 'If no line matches, the implicit deny drops the packet'], null, 'ACLs are processed top-down; the first match wins; anything that matches no line hits the implicit deny.'],
    ['sec-5', 'cli', 'Type the interface command that makes this uplink (toward the real DHCP server) trusted for DHCP snooping.', null, null, 'ip dhcp snooping trust on the uplink toward the legitimate DHCP server; other ports stay untrusted.', { accept: ['ip dhcp snooping trust'], prompt: 'SW1(config-if)#' }],
    ['ops-4', 'mc', 'An agentic AI proposes configuration changes for your routers. What is the safest practice?', ['Keep a human in control: review it, test in a lab first, and keep a way to roll back', 'Let it apply changes straight to production', 'Turn off logging so it works faster', 'Paste the enable secret into its prompt'], 0, 'Keep a human in control of changes, test in a lab first, and keep a way to roll back.'],
    ['ops-5', 'multi', 'Which two are prompt components listed in Cisco\'s v2.0 exam topic 5.2? (Choose two.)', ['Persona', 'Output format', 'Packet size', 'Subnet mask'], [0, 1], 'Topic 5.2 lists data classification, output format, persona, and instructions.'],
    ['svc-3', 'mc', 'In SNMP, how is a device\'s management data organized?', ['In the MIB, with each item named by an OID', 'In the routing table', 'In the MAC address table', 'In the startup-config'], 0, 'The SNMP manager talks to the agent on each device; the data is organized in the MIB and each item is named by an OID.'],
    ['svc-3', 'order', 'Order these syslog severity levels from MOST severe to LEAST severe.', ['Emergency (0)', 'Alert (1)', 'Critical (2)', 'Error (3)', 'Warning (4)'], null, 'Syslog levels (RFC 5424): 0 emergency, 1 alert, 2 critical, 3 error, 4 warning … 7 debugging. Lower number = more severe.'],
    ['infra-2', 'mc', 'In a straight-through Ethernet cable, pin 1 on one end connects to which pin on the other end?', ['Pin 1', 'Pin 3', 'Pin 2', 'Pin 8'], 0, 'Cisco: straight-through means pin 1 connects to pin 1, pin 2 to pin 2, and so on. In a crossover cable the transmit and receive pins are crossed.'],
    ['infra-9', 'mc', 'A macOS laptop cannot reach the network. Where do you check its IP address, default gateway and DNS servers?', ['In its network settings or its terminal tools (as ipconfig does on Windows)', 'Only in the MAC address table of the switch', 'In the startup-config of the router', 'Nowhere — macOS hides this information'], 0, 'Windows shows the IP settings with ipconfig /all; macOS and Linux show the same information in their network settings and terminal tools.'],
    ['svc-2', 'mc', 'Which DNS record maps a name to an IPv4 address?', ['A', 'AAAA', 'CNAME', 'MX'], 0, 'A: name → IPv4 address. AAAA: name → IPv6. CNAME: alias to another name. MX: mail server. NS: authoritative name servers. PTR: address → name.'],
    ['svc-2', 'mc', 'Which record makes www.example.com an alias that points to server1.example.com?', ['CNAME', 'A', 'PTR', 'NS'], 0, 'A CNAME is an alias that points one name to another (canonical) name.'],
    ['svc-2', 'multi', 'Which two DNS record types give the IP address for a name? (Choose two.)', ['A', 'AAAA', 'MX', 'NS'], [0, 1], 'A records hold IPv4 addresses and AAAA records hold IPv6 addresses. MX names the mail server and NS the authoritative name servers.'],
    // ---- v1.1 concepts (tested until Feb 2, 2027) that had no practice question ----
    ['infra-1', 'mc', 'Which device inspects traffic and can block attacks as they happen?', ['An intrusion prevention system (IPS)', 'A Layer 2 switch', 'A wireless access point', 'A DHCP server'], 0, 'An IPS inspects traffic and can block attacks; a next-generation firewall controls which traffic may pass between networks.'],
    ['infra-1', 'multi', 'Which two are endpoints? (Choose two.)', ['A user PC', 'An IP phone', 'A core router', 'A wireless LAN controller'], [0, 1], 'Endpoints are user devices such as PCs, phones, printers and IoT devices. Routers and controllers are network infrastructure.'],
    ['infra-1', 'mc', 'What is typical of a SOHO (small office/home office) network?', ['One device often combines the router, switch, firewall and access point', 'It always uses a spine-leaf design', 'It needs a separate wireless LAN controller', 'It uses three-tier core, distribution and access layers'], 0, 'In a SOHO network one device often combines router, switch, firewall and AP.'],
    ['infra-3', 'mc', 'Which statement describes TCP?', ['Connection-oriented: it opens a connection with a three-way handshake', 'Connectionless: no handshake and no acknowledgments', 'It never retransmits lost data', 'It is used only for DNS and NTP'], 0, 'TCP is connection-oriented (SYN, SYN-ACK, ACK) with acknowledgments and retransmission; UDP is connectionless.'],
    ['infra-3', 'order', 'Put the TCP three-way handshake in order.', ['SYN', 'SYN-ACK', 'ACK'], null, 'TCP opens a connection with SYN, then SYN-ACK, then ACK.'],
    ['infra-3', 'multi', 'Which two applications use TCP? (Choose two.)', ['HTTPS (443)', 'SSH (22)', 'NTP (123)', 'SNMP (161)'], [0, 1], 'Web (HTTP/HTTPS), SSH, Telnet, FTP and SMTP use TCP; NTP and SNMP use UDP.'],
    ['switch-6', 'mc', 'What does BPDU filter do on a port (v1.1 topic)?', ['It stops sending and receiving BPDUs on that port', 'It err-disables the port when a BPDU arrives', 'It makes the port the root port', 'It speeds up STP convergence on trunks'], 0, 'BPDU filter stops sending and receiving BPDUs on a port. BPDU guard is the one that err-disables a port when a BPDU arrives.'],
    ['switch-8', 'mc', 'What is the difference between an autonomous AP and a lightweight AP?', ['An autonomous AP is managed on its own; a lightweight AP is managed by a wireless LAN controller', 'Autonomous APs use CAPWAP; lightweight APs do not', 'Lightweight APs cannot use WPA2', 'Autonomous APs need a controller to forward any traffic'], 0, 'Autonomous APs are configured individually; lightweight APs are managed by a WLC over CAPWAP (UDP 5246 control, 5247 data).'],
    ['route-5', 'mc', 'What problem does a first hop redundancy protocol (FHRP) solve?', ['Hosts keep their default gateway working if one gateway router fails', 'It speeds up OSPF convergence', 'It assigns IP addresses to hosts', 'It encrypts traffic between routers'], 0, 'An FHRP gives hosts a virtual default gateway shared by two or more routers; if the active router fails, another takes over and hosts change nothing.'],
    ['svc-5', 'mc', 'Which QoS tool drops some lower-priority packets early, before a queue is completely full?', ['Congestion avoidance (for example WRED)', 'Classification', 'Marking', 'Shaping'], 0, 'Congestion avoidance such as WRED drops some lower-priority packets early, before the queue fills.'],
    ['sec-1', 'mc', 'Which security program element teaches everyone the basic risks, such as phishing and tailgating, and how to report them?', ['User awareness', 'Role-based training', 'Physical access control', 'Network address translation'], 0, 'User awareness covers everyone; training is more detailed and role-based for staff with security duties; physical access control protects the buildings and rooms.'],
    ['sec-2', 'multi', 'Which two are examples of authentication factors? (Choose two.)', ['A fingerprint (biometrics)', 'A digital certificate with its private key', 'A VLAN number', 'A subnet mask'], [0, 1], 'Factors include something you know (password), something you have (token, phone app, certificate) and something you are (biometrics).'],
    ['ops-1', 'mc', 'How does controller-based networking differ from traditional device-by-device management?', ['A controller holds the policy and pushes configuration to many devices', 'Every device must be configured by hand with the CLI', 'It removes the need for any routers', 'It only works without IP addresses'], 0, 'Controller-based: a controller (for example Cisco Catalyst Center) holds the policy and pushes configuration to many devices.'],
    ['ops-4', 'mc', 'What is machine learning?', ['Systems that learn patterns from data instead of following only hand-written rules', 'A routing protocol', 'A type of Ethernet cable', 'A way to back up configurations'], 0, 'Machine learning systems learn patterns from data rather than relying only on hand-written rules.'],
    ['ops-2', 'order', 'Match CRUD to HTTP verbs: order these verbs as Create, Read, Update, Delete.', ['POST', 'GET', 'PUT/PATCH', 'DELETE'], null, 'Create = POST, Read = GET, Update = PUT/PATCH, Delete = DELETE.'],
    ['ops-2', 'mc', 'Which data format do REST APIs most often use to encode data?', ['JSON', 'CSV only', 'Plain binary', 'HTML only'], 0, 'REST APIs usually encode data as JSON; XML and YAML are also used.'],
    // ---- NetAcad module cross-check (2026-12-01): IPv6 Neighbor Discovery and Layer 2 attacks ----
    ['infra-6', 'mc', 'In IPv6, what replaces ARP for finding a neighbor\'s MAC address?', ['Neighbor Discovery (Neighbor Solicitation and Neighbor Advertisement)', 'DHCPv6', 'Reverse ARP', 'CDP'], 0, 'IPv6 uses Neighbor Discovery (RFC 4861): a Neighbor Solicitation asks for the link-layer address and a Neighbor Advertisement answers.'],
    ['infra-6', 'mc', 'Which ICMPv6 message do routers send to announce themselves and the prefix that SLAAC uses?', ['Router Advertisement (RA)', 'Router Solicitation (RS)', 'Neighbor Advertisement (NA)', 'Echo Reply'], 0, 'Routers send Router Advertisements with link information such as the prefix; hosts can ask for one right away with a Router Solicitation.'],
    ['infra-6', 'mc', 'Before using a new IPv6 address, a host checks that no one else has it. Which mechanism is this?', ['Duplicate Address Detection (DAD), using Neighbor Solicitation', 'ARP probing', 'DHCP snooping', 'Router Advertisement guard'], 0, 'Neighbor Solicitations are also used for Duplicate Address Detection (RFC 4861/4862).'],
    ['sec-5', 'mc', 'An attacker sends fake ARP replies so hosts send traffic through the attacker\'s computer. Which feature stops this?', ['Dynamic ARP Inspection (DAI)', 'PortFast', 'Storm control', 'HSRP'], 0, 'This is ARP spoofing (ARP cache poisoning, a man-in-the-middle attack). DAI checks ARP packets against the DHCP snooping binding table.'],
    ['sec-5', 'multi', 'Match attacks to defenses: which two pairs are correct? (Choose two.)', ['Rogue DHCP server → DHCP snooping', 'Too many MAC addresses on one port → port security', 'ARP spoofing → PortFast', 'Rogue DHCP server → BPDU guard'], [0, 1], 'DHCP snooping drops DHCP server messages on untrusted ports; port security limits the MAC addresses a port can learn. ARP spoofing is stopped by DAI.'],
  ];

  const topicOf = (lessonId) => lessonId.replace(/-\d+$/, '');
  const count = {};
  const questions = rows.map((r) => Object.assign({
    id: r[0] + '#' + (count[r[0]] = (count[r[0]] || 0) + 1),
    lesson: r[0], topic: topicOf(r[0]), type: r[1], q: r[2], choices: r[3], answer: r[4], explain: r[5],
  }, r[6] || {}));

  const api = { questions };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.questions = api; }
})(typeof self !== 'undefined' ? self : this);
