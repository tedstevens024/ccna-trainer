/* The "Requirements" screen: how to earn the CCNA, from official sources only. The CCNA is a Cisco certification with
 * one set of requirements worldwide — there is no separate Oklahoma (or other state) licence for it. The Oklahoma box
 * lists official Oklahoma (.gov) information about local training.
 *   general:  shown as an extra box (here: Oklahoma)
 *   region:   the official Cisco requirements — facts: [{ text, src:[source indexes] }], resources, contact
 *   howToFind: steps the learner can follow to check the official rules themselves */
(function (root) {
  'use strict';

  const general = {
    title: 'Getting your CCNA in Oklahoma',
    verifiedDate: '2026-11-29',
    sources: [
      { title: 'CCNA certification page (Cisco)', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html' },
      { title: 'Cisco Certification Exams (Cisco)', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/index.html' },
      { title: 'CareerTech Champions Archive (Oklahoma CareerTech)', url: 'https://oklahoma.gov/careertech/media-center/careertech-champions/archive.html' },
      { title: 'CareerTech Abbreviations and Acronyms (Oklahoma CareerTech)', url: 'https://oklahoma.gov/careertech/media-center/brand-resources/careertech-dictionary/abbreviations-acronyms.html' },
    ],
    facts: [
      'The CCNA is a Cisco certification, not a state licence. Cisco\'s CCNA page lists one set of requirements (pass the 200-301 CCNA exam) with no state-specific rules, so the same requirements apply in Oklahoma.',
      'Cisco says its Associate exams are offered both in person and online, scheduled through the Cisco Certification Tracking System, so you can test from home in Oklahoma or at a Pearson VUE test center.',
      'Oklahoma CareerTech (the state\'s career and technology education agency) has featured Cisco and CCNA programs at Oklahoma technology centers, such as Tulsa Technology Center\'s CCNA routing and switching program (an older CCNA track name; today there is one CCNA) and the Cisco Technologies program at Indian Capital Technology Center. Ask your local technology center what it offers now.',
      'Cisco Networking Academy (from Cisco\'s CCNA page) offers free courses, in person and online.',
      'Step-by-step path in Oklahoma: (1) study this app\'s units in order and practice every CLI Lab in Packet Tracer or CML, (2) pass full timed practice exams, (3) register for 200-301 CCNA through the Cisco Certification Tracker / Pearson VUE (Cisco says its Associate exams are offered both in person and online), (4) pass the 120-minute exam, and (5) recertify every 3 years by exam or 30 CE credits.',
    ],
  };

  const region = {
    agency: 'Cisco (official CCNA exam owner)',
    title: 'CCNA — Cisco Certified Network Associate',
    verifiedDate: '2026-11-29',
    verifiedBy: 'Read on the official Cisco pages listed below (lead check). Independent re-check: see docs/VERIFICATION-CHECKLIST.md row 8.',
    sources: [
      /* 0 */ { title: 'CCNA certification page', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html' },
      /* 1 */ { title: '200-301 CCNA v2.0 Exam Topics and Study Guide', url: 'https://learningnetwork.cisco.com/s/ccna-v2-exam-topics' },
      /* 2 */ { title: '200-301 CCNA v1.1 Exam Topics and Study Guide', url: 'https://learningnetwork.cisco.com/s/ccna-exam-topics' },
      /* 3 */ { title: 'Cisco Certification Exams', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/index.html' },
    ],
    facts: [
      { text: 'To earn the CCNA you pass one exam: Implementing and Administering Cisco Solutions (200-301 CCNA).', src: [0, 1, 2] },
      { text: 'v1.1: last date to test is February 2, 2027. v2.0: first date to test is February 3, 2027.', src: [0, 1, 2] },
      { text: 'Prerequisites: none.', src: [0] },
      { text: 'Cost: US$300, or Cisco Learning Credits. Duration: 120 minutes.', src: [0, 1, 2] },
      { text: 'Grading is pass/fail; results are typically available online within 48 hours.', src: [0, 1, 2] },
      { text: 'The certification is valid for 3 years. Recertify by passing the current CCNA exam or a higher-level Cisco exam, or by earning 30 Continuing Education (CE) credits, within the three years.', src: [0] },
      { text: 'Cisco partners with Pearson VUE to deliver the exam. Register through the Cisco Certification Tracker portal, by phone with Pearson VUE, or at a Pearson VUE test center.', src: [0, 3] },
      { text: 'You need your legal name as it appears on a government-issued ID, plus a valid email address and payment method, to register.', src: [0] },
      { text: 'In the U.S. and Canada you can schedule up to six weeks ahead and as late as the same day. To retake the exam, wait five calendar days after the previous attempt.', src: [0] },
      { text: 'Before the exam starts you must accept the Cisco Certifications and Confidentiality Agreement.', src: [3] },
    ],
    resources: [
      { title: 'Official CCNA v2.0 exam topics (PDF)', url: 'https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf' },
      { title: 'Official CCNA v1.1 exam topics (PDF)', url: 'https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf' },
      { title: 'Cisco Modeling Labs (hands-on lab software)', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/training/modeling-labs/index.html' },
      { title: 'Cisco exam tutorials (question formats)', url: 'https://learningnetwork.cisco.com/s/certification-exam-tutorials' },
    ],
    contact: 'Exam details change. Always confirm on the official Cisco CCNA page before you book.',
  };

  const howToFind = [
    'Open Cisco\'s official CCNA page (cisco.com) and check the current exam version, price and test dates.',
    'Download the official exam topics PDF for the version you will take, and compare it with your study plan.',
    'Schedule through the Cisco Certification Tracker link on the Cisco page (it leads to Pearson VUE), choosing online or a test center near you.',
    'Write down the page address and the date you checked it in your Notes in this app.',
  ];

  const api = { general, region, howToFind };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.requirements = api; }
})(typeof self !== 'undefined' ? self : this);
