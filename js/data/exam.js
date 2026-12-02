/* CCNA practice exam blueprint, weighted like the official Cisco 200-301 CCNA v2.0 exam topics.
 * Cisco publishes the time (120 minutes) and the area weights. Cisco does NOT publish the number of questions or the
 * passing score on these pages, so the practice exam's length and pass mark are this app's own practice settings and
 * are labeled that way.
 *   sources: official documents that describe the exam;  facts: the "About the real test" box (sources = indexes)
 *   duties:  the exam's areas, with how many practice questions each gets (count) and its official weight (%) */
(function (root) {
  'use strict';
  const sources = [
    /* 0 */ { title: '200-301 CCNA v2.0 Exam Topics and Study Guide', by: 'Cisco', url: 'https://learningnetwork.cisco.com/s/ccna-v2-exam-topics' },
    /* 1 */ { title: 'CCNA certification page', by: 'Cisco', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html' },
    /* 2 */ { title: '200-301 CCNA v2.0 exam topics (PDF)', by: 'Cisco', url: 'https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf' },
    /* 3 */ { title: '200-301 CCNA v1.1 Exam Topics and Study Guide', by: 'Cisco', url: 'https://learningnetwork.cisco.com/s/ccna-exam-topics' },
    /* 4 */ { title: 'Cisco Certification Exams', by: 'Cisco', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/index.html' },
  ];
  const facts = [
    { text: 'The real exam is 200-301 CCNA: 120 minutes, US$300.', sources: [0, 1, 3] },
    { text: 'v1.1 can be taken until February 2, 2027; v2.0 starts February 3, 2027. This practice exam uses the v2.0 weights.', sources: [1, 3, 0] },
    { text: 'Question formats include performance-based, multiple choice and drag-and-drop.', sources: [0, 1, 3] },
    { text: 'Grading is pass/fail; results are typically online within 48 hours.', sources: [0, 1, 3] },
    { text: 'Cisco\'s exam pages do not list the number of questions or the passing score in advance; Cisco says your score report after the exam shows the passing score for that exam. This practice exam uses 100 weighted questions in 120 minutes, no going back after Next, and an 85% goal — these are this app\'s own practice settings (chosen to be demanding), not official Cisco rules.', sources: [0, 1, 4] },
  ];
  const duties = [
    { id: 'A', title: '1.0 Network Infrastructure and Connectivity', weight: 25, count: 25 },
    { id: 'B', title: '2.0 Switching and Network Access', weight: 25, count: 25 },
    { id: 'C', title: '3.0 IP Routing', weight: 20, count: 20 },
    { id: 'D', title: '4.0 Network Services and Security', weight: 20, count: 20 },
    { id: 'E', title: '5.0 AI, and Network Operations and Management', weight: 10, count: 10 },
  ];
  const TOTAL = 100, MINUTES = 120, PASS = 85, NO_BACKTRACK = true;

  const DUTY_BY_LESSON = {
    'infra-1': 'A', 'infra-2': 'A', 'infra-10': 'A', 'infra-3': 'A', 'infra-4': 'A', 'infra-5': 'A', 'infra-6': 'A', 'infra-7': 'A', 'infra-8': 'A', 'infra-9': 'A',
    'switch-1': 'B', 'switch-2': 'B', 'switch-3': 'B', 'switch-4': 'B', 'switch-5': 'B', 'switch-6': 'B', 'switch-7': 'B', 'switch-8': 'B',
    'route-1': 'C', 'route-2': 'C', 'route-3': 'C', 'route-4': 'C', 'route-5': 'C',
    'svc-1': 'D', 'svc-2': 'D', 'svc-3': 'E', 'svc-4': 'D',
    'sec-1': 'D', 'sec-2': 'D', 'sec-3': 'D', 'sec-4': 'D', 'sec-5': 'D', 'sec-6': 'D', 'sec-7': 'A',
    'ops-1': 'E', 'ops-3': 'E', 'ops-4': 'E', 'ops-5': 'E',
    // exam-1 (about the exam), svc-5 (QoS) and ops-2 (REST/JSON) — v1.1-only topics — are not part of the v2.0 practice exam.
  };
  const DUTY_OVERRIDES = {};
  // v1.1-only questions inside lessons that are otherwise on v2.0 (NTP, WLC GUI, NIST passwords/MFA, planes/APIs/fabric):
  // kept for study, but not part of the v2.0 practice exam.
  const V11_ONLY = new Set(['svc-3#6', 'svc-3#7', 'sec-7#4', 'sec-7#5', 'sec-2#3', 'sec-2#4', 'sec-2#5', 'ops-1#1', 'ops-1#2', 'ops-1#3', 'ops-1#5', 'switch-6#11', 'sec-2#6']); // v1.1-only items are kept out of the v2.0-weighted practice exam
  const dutyOf = (q) => (V11_ONLY.has(q.id) ? null : (q.duty || DUTY_OVERRIDES[q.id] || DUTY_BY_LESSON[q.lesson] || null));

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const POSITIONAL_CHOICE = /\b(all|none|both)\s+of\s+the\s+above|\b[A-D]\s+and\s+[A-D]\b/i;

  /** Display order for answer choices, so the right answer is not always in the same place. */
  function choiceOrder(q, rand) {
    const idx = (q && Array.isArray(q.choices) ? q.choices : []).map((_, i) => i);
    if (q && q.type === 'order') { // drag-and-drop: never show the steps already in the right order
      let o = idx;
      for (let k = 0; k < 6 && o.every((v, i) => v === i); k++) o = (rand || shuffle)(idx);
      return o;
    }
    if (!q || q.type === 'tf' || q.type === 'cli' || idx.length <= 2 || q.choices.some((c) => POSITIONAL_CHOICE.test(c))) return idx;
    return (rand || shuffle)(idx);
  }

  /* Question formats Cisco lists for its exams: multiple-choice single answer (mc, tf, sc), multiple-choice multiple
     answers (multi: answer = [indexes]), drag & drop (order: choices are listed in the right order), and labs
     (cli: type the command; accept = the accepted command forms). */
  const normCmd = (t) => String(t == null ? '' : t).trim().toLowerCase().replace(/\s+/g, ' ');
  function isCorrect(q, a) {
    if (a == null) return false;
    if (q.type === 'multi') return Array.isArray(a) && Array.isArray(q.answer) && a.length === q.answer.length && q.answer.every((x) => a.indexOf(x) !== -1);
    if (q.type === 'order') return Array.isArray(a) && a.length === q.choices.length && a.every((v, i) => v === i);
    if (q.type === 'cli') return typeof a === 'string' && (q.accept || []).some((x) => normCmd(x) === normCmd(a));
    return a === q.answer;
  }
  function answerText(q, a) {
    if (a == null) return '';
    if (q.type === 'multi') return (Array.isArray(a) ? a : []).map((i) => q.choices[i]).join(' + ');
    if (q.type === 'order') return (Array.isArray(a) ? a : []).map((i) => q.choices[i]).join(' → ');
    if (q.type === 'cli') return String(a);
    return q.choices[a];
  }
  function correctText(q) {
    if (q.type === 'multi') return q.answer.map((i) => q.choices[i]).join(' + ');
    if (q.type === 'order') return q.choices.join(' → ');
    if (q.type === 'cli') return (q.accept || [])[0] || '';
    return q.choices[q.answer];
  }

  /** Build a practice exam that follows the blueprint. If an area does not have enough questions yet, the gap is
   * filled from other areas and reported in `shortages` (shown to the learner). */
  function build(questions, rand) {
    const pick = rand || shuffle;
    const pool = {};
    for (const q of questions) { const d = dutyOf(q); if (d) (pool[d] = pool[d] || []).push(q); }
    const chosen = [], shortages = [], used = new Set();
    for (const d of duties) {
      const avail = pick(pool[d.id] || []);
      const take = avail.slice(0, d.count);
      take.forEach((q) => { chosen.push(q); used.add(q.id); });
      if (take.length < d.count) shortages.push({ duty: d.id, title: d.title, have: take.length, need: d.count });
    }
    if (chosen.length < TOTAL) {
      const rest = pick(questions.filter((q) => dutyOf(q) && !used.has(q.id)));
      chosen.push(...rest.slice(0, TOTAL - chosen.length));
    }
    return { questions: pick(chosen), shortages };
  }

  /** Score by exam area. */
  function breakdown(questions, answers) {
    const by = {};
    duties.forEach((d) => { by[d.id] = { duty: d, total: 0, correct: 0 }; });
    questions.forEach((q, i) => { const d = dutyOf(q); if (!d || !by[d]) return; by[d].total++; if (isCorrect(q, answers[i])) by[d].correct++; });
    return duties.map((d) => by[d.id]);
  }

  const api = { sources, facts, duties, TOTAL, MINUTES, PASS, NO_BACKTRACK, DUTY_BY_LESSON, DUTY_OVERRIDES, dutyOf, choiceOrder, build, breakdown, isCorrect, answerText, correctText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.exam = api; }
})(typeof self !== 'undefined' ? self : this);
