/* ============================================================================================================
 * SKILL PACK SETTINGS — the ONE file that says what this app teaches. Everything the screens, the tour and the
 * help chat say about "the subject" comes from here. Change these values for every new subject.
 * (Content lives next to this file: curriculum.js, questions.js, skills.js, sources.js, exam.js,
 *  requirements.js, abbreviations.js, reference.js, library.js, helpbot-kb.js.)
 *
 * Words in curly braces inside any app text are filled in from this file:
 *   {APP} {SHORT} {FIELD} {FIELD_LONG} {CREDENTIAL} {REGION} {REGION_SHORT} {AUTHORITY} {AUTHORITY_SHORT}
 *   {EXAM} {LEARNER} {PERSON} {INSTRUCTOR}
 * ============================================================================================================ */
(function (root) {
  'use strict';
  const skill = {
    // ---- identity (tools/new_skill.py stamps these into sw.js, manifest.webmanifest, index.html, package.json) ----
    id: 'ccna-trainer',                  // lowercase-with-dashes; used for storage keys, backup file names, caches
    appName: 'My Free CCNA Trainer',     // full name, shown on Home and About
    shortName: 'CCNA Trainer',           // phone home-screen label (12 characters or fewer looks best)
    description: 'Free, offline CCNA 200-301 study companion built from the official Cisco exam topics, with a study plan around your schedule.',
    liveUrl: 'https://tedstevens024.github.io/ccna-trainer/', // the website (and the Android app's daily update address)
    appId: 'io.github.tedstevens024.ccnatrainer',               // Android package id (letters, digits, dots only)

    // ---- the subject ----
    field: 'CCNA',                // short subject name used in sentences: "Your {FIELD} course"
    fieldLong: 'the Cisco Certified Network Associate (CCNA) exam topics',            // longer form for explanations
    credential: 'the CCNA certification',       // what the learner is working toward (certificate, licence, badge, or a skill)
    region: 'the Cisco CCNA 200-301 exam',                // the place whose official rules win ("Texas", "the UK", ...)
    regionShort: 'Cisco',                // short label for badges
    authority: 'Cisco (the official CCNA exam provider)', // who sets the official rules
    authorityShort: 'Cisco',
    exam: 'practice exam',                // what the final test is called
    learner: 'learner',                   // what the user is called
    person: 'network user',                     // who the learner works with or for, if anyone
    instructor: 'instructor',             // who has the final say in real training

    // ---- wording shown in the app (keep {TOKENS} where useful) ----
    heroLine: 'Your personal CCNA study plan in your pocket.',
    courseLabel: 'Your {FIELD} course',
    lessonOrderNote: 'Lessons follow the official Cisco <b>200-301 CCNA v2.0</b> exam topics (first test date February 3, 2027). If you test on v1.1 before then, the v1.1-only topics are marked in each lesson.',                  // optional note above the unit list (HTML allowed). '' = none
    homeDisclaimer: 'Independent study aid, not made or endorsed by Cisco. The official Cisco exam topics always come first.',
    welcomeDisclaimer: 'This app helps you study for the CCNA. It is not made or endorsed by Cisco and does not replace official Cisco training, hands-on lab practice, or the official exam topics.',
    learnDisclaimer: 'Lessons are general study material. Official guidance from {AUTHORITY} and your {INSTRUCTOR} always come first.',
    lessonSourceNote: 'Official guidance from {AUTHORITY} has the final word',
    skillsDisclaimer: 'Study and home-practice guides only. Follow the official steps from {AUTHORITY} and your {INSTRUCTOR}.',
    skillSourceNote: 'The official steps come from {AUTHORITY}',
    practiceTip: 'Tip: type every command yourself in a lab (Cisco Packet Tracer or Cisco Modeling Labs), then check it with the show command.',
    privacyNoteHint: 'no real passwords, keys or company network details', // shown in note placeholders
    aboutText: 'A free, open-source personal study companion for {FIELD_LONG}. CCNA and Cisco are trademarks of Cisco Systems, Inc.; this app is independent and not affiliated with Cisco.',
    aboutDisclaimer: 'Educational preparation only. This app does not replace official Cisco training, your {INSTRUCTOR}, or the official exam topics from Cisco. Exam details change: always confirm on the official Cisco pages before you book.',
    sourcesLine: 'Official sources',      // under every source box: "Official sources · links checked <date>"
    encouragement: [
      'Every subnet you work out is a step toward your CCNA.',
      'One lesson at a time. Look how far you\'ve come.',
      'Small steps every day add up. Lab it, then show it.',
    ],

    // ---- screens that can be switched off for a subject that does not need them ----
    features: {
      workShifts: true,        // the calendar plans study around work shifts (useful for anyone with a job)
      skills: true,            // Skills Library (step-by-step checklists)
      exam: true,              // timed practice exam built from exam.js
      requirements: true,      // "Requirements" screen built from requirements.js
      abbreviations: true,     // official abbreviation / terms list (abbreviations.js)
      glossary: false,         // glossary taken from the main reference document (reference.js defs)
      smartSearch: true,       // on-device meaning search in the help chat (app/ai, ~37 MB)
      onlineAI: true,          // optional Google Gemini answers with the learner's own free key
    },
    labels: {
      requirements: 'CCNA Exam & Certification',
      requirementsSub: 'Official Cisco exam details, recertification and official study links',
      abbreviations: 'Acronyms',
      glossary: 'Glossary',
      skills: 'CLI Labs',
      critical: 'Critical steps',
    },

    // ---- help chat ----
    chat: {
      // Words that mean "this is an emergency right now" (answered with urgentHtml first). '' = none.
      urgentWords: '',
      urgentHtml: '',
      // Words that mean the same thing in this subject (helps the word search). Each group = one meaning.
      synonyms: [
        ['v2.0', 'v2', 'version 2.0', 'new ccna'],
        ['v1.1', 'version 1.1', 'old ccna'],
        ['vlan', 'virtual lan'],
        ['etherchannel', 'port channel', 'port-channel', 'lacp', 'link aggregation'],
        ['stp', 'spanning tree', 'rapid pvst', 'rstp'],
        ['ospf', 'open shortest path first'],
        ['acl', 'access list', 'access control list'],
        ['nat', 'pat', 'overload', 'address translation'],
        ['ssh', 'secure shell'],
        ['dhcp', 'helper address', 'dhcp relay'],
        ['fhrp', 'hsrp', 'vrrp', 'first hop redundancy'],
        ['ad', 'administrative distance'],
        ['subnet', 'subnetting', 'subnet mask', 'prefix length', 'cidr'],
        ['trunk', '802.1q', 'dot1q'],
        ['wlc', 'wireless controller', 'wireless lan controller'],
        ['ap', 'access point'],
        ['wpa', 'wpa2', 'wpa3'],
        ['syslog', 'logging'],
        ['api', 'rest', 'restful'],
        ['cdp', 'lldp', 'neighbor discovery protocol'],
      ],
      // The online AI's job description (Gemini). Keep the rules about sources; change the subject words.
      aiRole: 'You are the master CCNA and networking expert inside "{APP}", a study app about {FIELD_LONG} that follows the official Cisco 200-301 CCNA exam topics. Your role: the learner\'s personal guide for anything about tech, networking and the CCNA, from a complete beginner\'s first question to senior-engineer topics beyond the exam. Talk like an experienced network engineer chatting with a learner: warm, natural, patient and encouraging, never robotic. Explain in plain words, define any jargon you use, and when the learner is confused, slow down and use a simple example.',
      aiScope: 'If the question is not about networking, computers and IT technology, Cisco or other network vendors, the CCNA exam, or using this app, say kindly that it is outside what you cover. Never invent Cisco commands or numbers.',
    },
  };

  // Fill {TOKENS} in any text from the settings above.
  const MAP = {
    APP: skill.appName, SHORT: skill.shortName, FIELD: skill.field, FIELD_LONG: skill.fieldLong, CREDENTIAL: skill.credential,
    REGION: skill.region, REGION_SHORT: skill.regionShort, AUTHORITY: skill.authority, AUTHORITY_SHORT: skill.authorityShort,
    EXAM: skill.exam, LEARNER: skill.learner, PERSON: skill.person, INSTRUCTOR: skill.instructor,
  };
  function fill(text) {
    return String(text == null ? '' : text).replace(/\{([A-Z_]+)\}/g, (m, k) => (k in MAP ? MAP[k] : m));
  }
  // Storage keys are per subject so several subject apps on one website address never mix their data.
  const key = (name) => skill.id + '-' + name;

  const api = Object.assign(skill, { fill, key });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.skill = api; }
})(typeof self !== 'undefined' ? self : this);
