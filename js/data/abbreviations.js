/* CCNA acronyms. The official list is the Cisco 200-301 CCNA v2.0 exam topics (SOURCE). `also` lists ONLY other
 * official sources whose cached text (research/source-cache) gives the acronym WITH this meaning (checked by
 * research/verification/claude-final/abbr_check.py). The app counts SOURCE + also as agreeing sources, so for an
 * acronym that is NOT in the v2.0 list the `note` says so and `also` is shortened by one, so the count shown equals
 * the number of sources that really agree (all of them are named in the note).
 *   SOURCE: the source id (sources.js) of the official list; PAGE: its page number (or '' if none)
 *   list:   [{ a, m, also?: [other source ids that agree], note? }] */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.abbreviations = api; }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const SOURCE = 'topicsV2pdf';
  const PAGE = '';
  const list = [
    { a: 'AAA', m: 'authentication, authorization and accounting', also: ['rfc5415', 'rfc6241', 'rfc8907'] },
    { a: 'ACL', m: 'access control list', also: ['rfc4251', 'cgAcl', 'ciscoACL'] },
    { a: 'AD', m: 'administrative distance', also: ['crIpInt', 'ciscoAD', 'ciscoSdwanDG'] },
    { a: 'AP', m: 'access point', also: ['nist800153', 'nist80097', 'cgEther'] },
    { a: 'API', m: 'application programming interface', also: ['topicsV11pdf', 'rfc6241', 'rfc8085'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 6241; RFC 8085; NIST SP 800-125.' },
    { a: 'ARP', m: 'Address Resolution Protocol', also: ['rfc1122', 'rfc2131', 'cgDai'] },
    { a: 'BPDU', m: 'bridge protocol data unit', also: ['cgMstp', 'cgStpOpt', 'ciscoRSTP'] },
    { a: 'CAPWAP', m: 'Control And Provisioning of Wireless Access Points', also: ['rfc5415', 'cgFlex810'], note: 'Not in the v2.0 exam-topics list. Agreeing official sources counted: RFC 5415; Cisco: Cisco Wireless Controller Configuration Guide 8.10: FlexConnect; Cisco: Command Reference, IOS XE 17.18.x.' },
    { a: 'CDP', m: 'Cisco Discovery Protocol', also: ['cgCdp', 'cgCdp3850', 'cgEther'] },
    { a: 'CRUD', m: 'create, read, update, delete', also: ['topicsV11pdf', 'rfc8040'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 8040; Cisco: Cisco IOS XE 17.15 Programmability Configuration Guide: RESTCONF and....' },
    { a: 'DAI', m: 'dynamic ARP inspection', also: ['cgDai'] },
    { a: 'DHCP', m: 'Dynamic Host Configuration Protocol', also: ['rfc1918', 'rfc2131', 'cgDhcp'] },
    { a: 'DNS', m: 'Domain Name System', also: ['rfc1034', 'rfc1122', 'rfc2131'] },
    { a: 'DR / BDR', m: 'designated router / backup designated router (OSPF)', also: ['crIpAddr', 'crIpInt', 'ciscoOSPF'] },
    { a: 'DSCP', m: 'Differentiated Services Code Point', also: ['rfc2474', 'rfc4301'], note: 'Not in the v2.0 exam-topics list. Agreeing official sources counted: RFC 2474; RFC 4301; RFC 4302.' },
    { a: 'EUI-64', m: '64-bit Extended Unique Identifier (modified EUI-64 builds an IPv6 interface ID)', also: ['rfc4291', 'cgHsrp', 'crFhrpS2'] },
    { a: 'FHRP', m: 'first hop redundancy protocol', also: ['cgVrrp', 'crFhrpS', 'crIpAddr'] },
    { a: 'FTP', m: 'File Transfer Protocol', also: ['topicsV11pdf', 'rfc3022', 'rfc959'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 3022; RFC 959; NIST SP 800-41 Rev. 1.' },
    { a: 'HSRP', m: 'Hot Standby Router Protocol', also: ['rfc2281', 'rfc5798', 'ciscoHSRP'] },
    { a: 'HTTP / HTTPS', m: 'Hypertext Transfer Protocol / HTTP Secure', also: ['topicsV11pdf', 'rfc2818', 'rfc9110'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 2818; RFC 9110; RFC 5789.' },
    { a: 'AH', m: 'Authentication Header (IPsec)', also: ['rfc4302', 'cgAcl'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'CLI', m: 'command-line interface', also: ['cgCli', 'cgCli3750'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'CoS', m: 'class of service (3-bit priority in the 802.1Q tag)', also: ['cgQos', 'cgQosLlq'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'EF', m: 'Expedited Forwarding (DSCP 46, used for voice)', also: ['rfc3246', 'ciscoQosVoip'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'ESP', m: 'Encapsulating Security Payload (IPsec)', also: ['rfc4303', 'nist80041'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'IaC', m: 'infrastructure as code', also: ['ciscoProgWP'], note: 'The v2.0 exam topics spell out "infrastructure as code" (5.3) but do not use the acronym. Agreeing official source counted: Cisco programmability and automation white paper.' },
    { a: 'IKE', m: 'Internet Key Exchange', also: ['rfc7296', 'nist80077'], note: 'Not in the v2.0 exam-topics list. Agreeing official sources counted: RFC 7296; NIST SP 800-77 Rev. 1; RFC 4250.' },
    { a: 'IPS', m: 'intrusion prevention system', also: ['topicsV11pdf', 'nist800190', 'nist80041'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; NIST SP 800-190; NIST SP 800-41 Rev. 1; Cisco: Cisco IOS Security Command Reference: Commands D to L.' },
    { a: 'IPsec', m: 'IP security', also: ['rfc7296', 'nist80041', 'nist80077'] },
    { a: 'LSA', m: 'link-state advertisement (OSPF)', also: ['rfc2328', 'cgOspf'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'MIB', m: 'Management Information Base (SNMP)', also: ['rfc3411', 'cgOspf'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'NETCONF / RESTCONF', m: 'Network Configuration Protocol / RESTCONF protocol (configure devices through APIs)', also: ['rfc6241', 'rfc8040'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'PSK', m: 'pre-shared key', also: ['ciscoWpa3', 'nist80097'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'SAE', m: 'Simultaneous Authentication of Equals (WPA3-Personal)', also: ['ciscoWpa3', 'cgWlcSec'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'SDN', m: 'software-defined networking', also: ['ciscoSdnWp', 'ciscoSda'], note: 'Not in the v2.0 exam-topics acronym list; agreeing official sources counted.' },
    { a: 'JSON', m: 'JavaScript Object Notation', also: ['topicsV11pdf', 'rfc8040', 'rfc8259'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 8040; RFC 8259; Cisco: Cisco Catalyst Programmability and Automation White Paper.' },
    { a: 'LACP', m: 'Link Aggregation Control Protocol', also: ['cgEther', 'cgEther9200', 'cgTrunk'] },
    { a: 'LAG', m: 'link aggregation group', also: ['topicsV11pdf', 'cgWlcLag', 'cgWlcQos'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; Cisco: Catalyst 9800 Series Wireless Controller Configuration Guide, IOS XE...; Cisco: Catalyst 9800 Series Wireless Controller Configuration Guide:...; Cisco: Cisco Application Centric Infrastructure.' },
    { a: 'LLDP', m: 'Link Layer Discovery Protocol', also: ['cgCdpPdf', 'cgLldp', 'crSec'] },
    { a: 'MFA', m: 'multifactor authentication', also: ['nist80063b'], note: 'Not in the v2.0 exam-topics list. Agreeing official sources counted: NIST SP 800-63B-4; CISA: Use Strong Passwords.' },
    { a: 'NAT / PAT', m: 'network address translation / port address translation', also: ['rfc3022', 'rfc4301', 'ciscoNAT'] },
    { a: 'NTP', m: 'Network Time Protocol', also: ['topicsV11pdf', 'rfc5905', 'cgNtp'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 5905; Cisco: System Management Configuration Guide, IOS XE 17.18.x; RFC 3414.' },
    { a: 'OSPF', m: 'Open Shortest Path First', also: ['rfc2328', 'nist80077', 'cgOspf'] },
    { a: 'PoE', m: 'Power over Ethernet', also: ['cgCdp', 'cgLldp', 'cgPortStat9200'] },
    { a: 'QoS', m: 'quality of service', also: ['topicsV11pdf', 'rfc4301', 'rfc5415'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 4301; RFC 5415; RFC 7296.' },
    { a: 'RA', m: 'router advertisement (IPv6)', also: ['rfc4861', 'rfc6105', 'cgIpv6'] },
    { a: 'RADIUS', m: 'Remote Authentication Dial In User Service', also: ['rfc2865', 'rfc2866', 'rfc6241'] },
    { a: 'REST', m: 'representational state transfer', also: ['topicsV11pdf', 'rfc8040', 'ciscoCatCtr'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 8040; Cisco: Cisco Catalyst Center Data Sheet; Cisco: Cisco Software-Defined Access Solution Design Guide.' },
    { a: 'RF', m: 'radio frequency', also: ['rfc5415', 'ciscoRfGuide', 'ciscoWlanDG'] },
    { a: 'SCP / SFTP', m: 'secure copy / SSH File Transfer Protocol', also: ['cgScp', 'cgScpXe', 'cgSecUsrPdf'] },
    { a: 'SNMP', m: 'Simple Network Management Protocol', also: ['rfc3411', 'rfc3414', 'rfc3417'] },
    { a: 'SOHO', m: 'small office/home office', also: ['topicsV11pdf'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 3022.' },
    { a: 'SSH', m: 'Secure Shell', also: ['topicsV11pdf', 'rfc4251', 'cgSsh'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 4251; Cisco: Security Configuration Guide, IOS XE 17.18.x; RFC 4250.' },
    { a: 'SSID', m: 'service set identifier', also: ['topicsV11pdf', 'nist80097', 'cgWlcQos'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; NIST SP 800-97; Cisco: Catalyst 9800 Series Wireless Controller Configuration Guide:...; Cisco: Cisco Wireless Controller Configuration Guide 8.10: WLAN Security.' },
    { a: 'STP / Rapid PVST+', m: 'Spanning Tree Protocol / Rapid Per-VLAN Spanning Tree Plus', also: ['rfc7348', 'cgStp', 'ciscoRSTP'] },
    { a: 'SVI', m: 'switch virtual interface', also: ['cgAcl', 'cgDhcp', 'cgHsrp'] },
    { a: 'TACACS+', m: 'Terminal Access Controller Access-Control System Plus', also: ['rfc8907', 'ciscoSda'] },
    { a: 'TCP / UDP', m: 'Transmission Control Protocol / User Datagram Protocol', also: ['topicsV11pdf', 'rfc768', 'rfc9293'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 768; RFC 9293; RFC 1122.' },
    { a: 'TFTP', m: 'Trivial File Transfer Protocol', also: ['topicsV11pdf', 'rfc1350', 'rfc2131'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 1350; RFC 2131; RFC 791.' },
    { a: 'VLAN', m: 'virtual local area network', also: ['rfc7348', 'nist800125', 'nist80077'] },
    { a: 'VPN', m: 'virtual private network', also: ['rfc4193', 'nist80077', 'ciscoVPN'] },
    { a: 'VRF', m: 'virtual routing and forwarding', also: ['topicsV11pdf', 'cgIpv6', 'cgNtp'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; Cisco: IP Routing Configuration Guide, IOS XE 17.18.x; Cisco: System Management Configuration Guide, IOS XE 17.18.x; Cisco: Interface and Hardware Guide, IOS XE.' },
    { a: 'VRRP', m: 'Virtual Router Redundancy Protocol', also: ['rfc5798', 'crFhrpS', 'crFhrpS2'] },
    { a: 'WLAN / WLC', m: 'wireless local area network / wireless LAN controller', also: ['topicsV11pdf', 'rfc5415', 'nist800153'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; RFC 5415; NIST SP 800-153; NIST SP 800-77 Rev. 1.' },
    { a: 'WPA2 / WPA3', m: 'Wi-Fi Protected Access 2 / 3', also: ['topicsV11pdf', 'nist80077', 'nist80097'], note: 'Not in the v2.0 exam-topics list (it is in the v1.1 exam topics). Agreeing official sources counted: Cisco 200-301 CCNA v1.1 exam topics; NIST SP 800-77 Rev. 1; NIST SP 800-97; Cisco: Cisco Wireless Controller Configuration Guide 8.10: FlexConnect.' },
  ];
  return { SOURCE, PAGE, list };
});
