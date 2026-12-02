/* Help chat: a floating bubble that opens an "Ask me" panel.
 * Offline answers come only from text already in the app — the app-help list (data/helpbot-kb.js), the lessons and
 * key points (with their official sources), the skills, the abbreviation list, the main official reference document
 * (data/reference.js, also the source of definitions) and the official library (data/library.js).
 * Optional: on-device "smart search" (meaning match, js/ai-worker.js) and online AI (js/helpbot-online.js).
 * Nothing is sent anywhere unless the learner turns on the online AI helper.
 */
(function () {
  'use strict';
  const TRAINER = window.TRAINER;
  const E = TRAINER.helpEngine;
  const SK = TRAINER.skill, F = SK.features || {};
  let index = null, docs = null;

  const MIN_COVERAGE = 0.5;   // share of the question's important words that must match
  const MIN_SCORE = 2.2;      // BM25 score floor so one weak shared word is not "an answer"
  const MIN_SCORE_ONE_WORD = 6;
  // Meaning match: all-MiniLM-L6-v2 (quantized) run by Transformers.js + ONNX Runtime, all from app/ai/ (offline,
  // no outside requests). Measured: off-topic questions score about 0.2–0.35, good matches about 0.6–0.7, but some
  // wrong picks score 0.45–0.5 — so it only overrides the word match when it is confident.
  const SEMANTIC_ENABLED = F.smartSearch !== false;
  const SEM_PICK = 0.55;      // prefer the meaning match among the word matches when it is at least this close
  const SEM_RESCUE = 0.62;    // answer by meaning alone (no word match) only at this level or higher
  const SEM_SUGGEST = 0.42;   // "Did you mean" buttons
  const URGENT = SK.chat && SK.chat.urgentWords ? new RegExp('\\b(' + SK.chat.urgentWords + ')\\b', 'i') : null;
  const URGENT_HTML = (SK.chat && SK.chat.urgentHtml) || '';
  const isUrgent = (q) => !!(URGENT && URGENT.test(q));
  const on = (feature) => F[feature] !== false;

  function buildDocs() {
    const out = [];
    TRAINER.helpbotKB.entries.filter((e) => !e.feature || on(e.feature)).forEach((e) => {
      const question = SK.fill(e.question), answerText = SK.fill(e.answer);
      out.push({ id: 'app:' + e.id, kind: 'app', title: question, keywords: e.keywords, body: answerText,
        answer: answerText, link: e.link, linkLabel: e.linkLabel, weight: 1.15 });
      // Each alternate phrasing is searchable on its own (same answer), so everyday wording finds it.
      (e.alts || []).forEach((alt, n) => out.push({ id: 'app:' + e.id + '~' + n, kind: 'app', title: question, keywords: [], body: SK.fill(alt),
        embedAs: SK.fill(alt), answer: answerText, link: e.link, linkLabel: e.linkLabel, weight: 1.15 }));
    });
    // Also index every active Tour Guide step so the chatbot has full, always-in-sync access to the tour guide.
    if (TRAINER.tour && TRAINER.tour.STEPS) {
      Object.keys(TRAINER.tour.STEPS).forEach((k) => {
        const s = TRAINER.tour.STEPS[k];
        if (!s || (s.feature && !on(s.feature)) || k === 'welcome' || k === 'done') return;
        const how = (s.how || []).join('. ');
        const answerText = s.text + (s.how && s.how.length ? ' ' + s.how.map((h) => '• ' + h).join(' ') : '');
        out.push({ id: 'tour:' + k, kind: 'app', isTour: true, title: 'App tour: ' + s.title, keywords: ['tour', 'guide', 'app', 'screen', 'button', 'how to use'],
          body: s.text + ' ' + how, answer: answerText, link: s.route || '#/help', linkLabel: s.route ? 'Open ' + s.title.split(':')[0] : 'App tour & help', weight: 1.0 });
      });
    }
    scopeDocs().forEach((d) => out.push(d));
    TRAINER.curriculum.lessons.forEach((l) => {
      (l.sections || []).forEach((s, i) => {
        const body = s.text || (s.list || []).join('. ');
        out.push({ id: 'les:' + l.id + ':' + i, kind: 'lesson', lesson: l, title: s.h, keywords: [l.topic], context: l.title, body,
          heading: s.h, text: s.text, list: s.list });
      });
      (l.keyPoints || []).forEach((k, i) => out.push({ id: 'kp:' + l.id + ':' + i, kind: 'lesson', lesson: l, title: k, context: l.title, body: '',
        heading: 'Key point', text: k, weight: 0.9 }));
    });
    if (on('skills')) TRAINER.skills.skills.forEach((s) => out.push({ id: 'sk:' + s.id, kind: 'skill', skill: s, title: s.title + ' skill steps how to', keywords: [s.topic],
      body: [s.why].concat(s.steps || []).join('. '), weight: 1.05 }));
    if (on('abbreviations') && TRAINER.abbreviations) TRAINER.abbreviations.list.forEach((a, i) => out.push({ id: 'ab:' + i, kind: 'abbr', abbr: a, title: a.a + ' abbreviation stand for',
      body: a.m, weight: 1.3 }));
    return out;
  }

  /* What the app itself contains, the real exam's official facts and the official requirements — so the chat (offline
     and the online AI) understands the whole app, not only the lessons. Counts are computed, never typed in. */
  function scopeDocs() {
    const out = [];
    const C = TRAINER.curriculum || {}, X = TRAINER.exam, R = TRAINER.requirements;
    const lessons = (C.lessons || []).length, units = (C.units || []).length;
    const qs = ((TRAINER.questions || {}).questions || []);
    const kinds = {}; qs.forEach((q) => { kinds[q.type || 'mc'] = (kinds[q.type || 'mc'] || 0) + 1; });
    const KN = { mc: 'multiple choice', tf: 'true/false', sc: 'scenario', multi: 'choose-two/three', order: 'drag-and-drop ordering', cli: 'type-the-command (CLI)' };
    const labs = ((TRAINER.skills || {}).skills || []).length;
    const srcCount = Object.keys((TRAINER.sources || {}).all || {}).length;
    const overview = 'This app has ' + units + ' units with ' + lessons + ' lessons that cover every CCNA 200-301 exam topic (v2.0 and v1.1), ' +
      qs.length + ' practice questions (' + Object.keys(kinds).map((k) => kinds[k] + ' ' + (KN[k] || k)).join(', ') + '), ' + labs + ' hands-on CLI labs, ' +
      (X ? 'a ' + X.TOTAL + '-question timed practice exam (' + X.MINUTES + ' minutes, weighted like the official exam areas), ' : '') +
      'a study calendar, an abbreviation list, an offline library of official pages, and ' + srcCount + ' official sources behind the lessons. Every fact was cross-checked against at least 3 official sources.';
    out.push({ id: 'scope:overview', kind: 'app', title: 'What is in this app and what does it cover?', keywords: ['contents', 'cover', 'how many', 'lessons', 'questions', 'labs', 'everything', 'scope'],
      body: overview, answer: overview, embedAs: 'What does this app cover? How many lessons, questions and labs?', link: '#/learn', linkLabel: 'Open the lessons', weight: 1.1 });
    if (X && X.facts) X.facts.forEach((f, i) => out.push({ id: 'scope:exam:' + i, kind: 'app', title: f.text, keywords: [],
      body: f.text, answer: f.text, link: '#/tests', linkLabel: 'Open the Testing Center', weight: 1.05 }));
    if (X && X.duties) {
      const t = 'The CCNA 200-301 v2.0 exam areas and official weights: ' + X.duties.map((d) => d.title + ' ' + d.weight + '%').join('; ') + '.';
      out.push({ id: 'scope:exam:areas', kind: 'app', title: 'CCNA exam areas, domains and weights', keywords: ['exam', 'topics', 'domains', 'weight', 'percent', 'blueprint'],
        body: t, answer: t, link: '#/tests', linkLabel: 'Open the Testing Center', weight: 1.05 });
    }
    if (R) {
      ((R.region || {}).facts || []).forEach((f, i) => out.push({ id: 'scope:req:' + i, kind: 'app', title: f.text, keywords: [],
        body: f.text, answer: f.text, link: '#/state', linkLabel: 'Open the requirements', weight: 1.05 }));
      ((R.general || {}).facts || []).forEach((f, i) => { const t = typeof f === 'string' ? f : f.text; out.push({ id: 'scope:ok:' + i, kind: 'app', title: t.slice(0, 90),
        keywords: [], body: t, answer: t, link: '#/state', linkLabel: 'Open the requirements', weight: 1.0 }); });
    }
    return out;
  }

  /* The practice questions with their checked answers and explanations. Used only as background for the online AI
     (never quoted as an offline answer), and never while a practice exam is running, so the chat cannot give away answers. */
  let qIndex = null, qDocs = null;
  function examRunning() { const z = TRAINER.app && TRAINER.app.quiz; return !!(z && z.mode === 'exam' && !z.scored && z.i < (z.questions || []).length); }
  function quizHits(q, n) {
    if (examRunning()) return [];
    if (!qIndex) {
      const X = TRAINER.exam;
      qDocs = (((TRAINER.questions || {}).questions) || []).map((x) => {
        let right = ''; try { right = X && X.correctText ? X.correctText(x) : String((x.choices || [])[x.answer] || ''); } catch (e) { right = ''; }
        return { id: 'quiz:' + x.id, kind: 'quiz', question: x, title: x.q, body: right + ' ' + (x.explain || ''), right };
      });
      qIndex = E.build(qDocs);
    }
    return E.search(qIndex, q, n || 2);
  }

  function ensureIndex() {
    if (!index) { docs = buildDocs(); index = E.build(docs); }
    return index;
  }

  // ---------- optional on-device meaning match ----------
  // If anything fails (old phone, no WebAssembly, files missing), sem.state becomes 'failed' and the chat keeps
  // using the word matcher, which works everywhere.
  const sem = { state: 'idle', worker: null, vecs: null };
  const embText = (d) => d.kind === 'abbr' ? d.abbr.a + ': ' + d.abbr.m
    : d.kind === 'skill' ? 'How to ' + d.skill.title
    : d.kind === 'app' ? (d.embedAs || d.title)
    : (d.heading && d.heading !== 'Key point' ? d.heading + '. ' : '') + String(d.text || d.body || (d.list || []).join('. ')).slice(0, 400);
  // The model runs in a background thread (js/ai-worker.js): loading it and reading every lesson on the main thread
  // froze the screen for many seconds on a phone. Each call here is one message to the worker.
  let callId = 0;
  const pending = new Map();
  function work(msg) {
    return new Promise((resolve, reject) => {
      const id = ++callId;
      pending.set(id, { resolve, reject });
      sem.worker.postMessage(Object.assign({ id }, msg));
    });
  }
  function startWorker() {
    const w = new Worker(new URL('js/ai-worker.js', document.baseURI).href, { type: 'module' });
    w.onmessage = (ev) => {
      const m = ev.data || {}, p = pending.get(m.id);
      if (!p) return;
      pending.delete(m.id);
      if (m.ok) p.resolve(m); else p.reject(new Error(m.error || 'worker error'));
    };
    w.onerror = (e) => { pending.forEach((p) => p.reject(new Error('worker failed'))); pending.clear(); if (e && e.preventDefault) e.preventDefault(); };
    return w;
  }
  async function embedMany(texts) {
    return (await work({ type: 'embed', texts })).vecs;
  }
  function dot(a, b) { let t = 0; for (let i = 0; i < a.length; i++) t += a[i] * b[i]; return t; }
  function hash(str) { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  const VEC_CACHE = SK.key('ai-vecs');

  async function loadSemantic(onReady) {
    if (!SEMANTIC_ENABLED || sem.state !== 'idle' || typeof WebAssembly === 'undefined') return;
    sem.state = 'loading';
    try {
      if (typeof Worker === 'undefined') throw new Error('no background threads');
      ensureIndex();
      const base = new URL('.', document.baseURI).href;
      sem.worker = startWorker();
      await work({ type: 'init', base, modelPath: new URL('ai/models/', document.baseURI).pathname });
      const texts = docs.map(embText);
      const key = base + '__vecs/minilm-' + hash(texts.join('|'));
      let saved = null;
      try { const c = await caches.open(VEC_CACHE); const r = await c.match(key); if (r) saved = await r.json(); } catch (e) { /* no cache: compute */ }
      if (saved && saved.length === texts.length) sem.vecs = saved.map((v) => Float32Array.from(v));
      else {
        const out = [];
        for (let i = 0; i < texts.length; i += 16) out.push(...await embedMany(texts.slice(i, i + 16)));
        sem.vecs = out;
        try {
          const c = await caches.open(VEC_CACHE);
          await Promise.all((await c.keys()).map((k) => c.delete(k)));
          await c.put(key, new Response(JSON.stringify(out.map((v) => Array.from(v, (x) => Math.round(x * 1e4) / 1e4)))));
        } catch (e) { /* fine: computed again next time */ }
      }
      sem.state = 'ready';
      if (onReady) onReady();
    } catch (e) {
      sem.state = 'failed';
      try { if (sem.worker) sem.worker.terminate(); } catch (x) { /* ignore */ }
      if (window.console) console.warn('Help chat: meaning match unavailable, using word match only.', e);
    }
  }
  async function queryVec(q) {
    if (sem.state !== 'ready') return null;
    try { return (await embedMany([String(q).slice(0, 300)]))[0]; } catch (e) { return null; }
  }

  /* "What is a router?", "what is the purpose of DHCP", "define VLAN": when a lesson has a section headed exactly
     "What is <that>", answer from it directly (works the same before the on-phone meaning search has loaded). */
  const DEF_RX = /^\s*(?:so\s+|ok(?:ay)?\s+|and\s+)?(?:what(?:'s|s|\s+is|\s+are)\s+(?:the\s+(?:purpose|role|job|point|use)\s+of\s+)?|define\s+|explain\s+|tell\s+me\s+about\s+|(?:the\s+)?(?:purpose|role)\s+of\s+)(?:an?\s+|the\s+)?([a-z0-9][a-z0-9 .\/-]{0,40}?)(?:\s+(?:used\s+for|for))?\s*[?.!]*\s*$/i;
  // Also "what does an Ethernet cable do?", "what do switches do", "how does a router work", "what is a VLAN used for".
  const DEF_RX2 = /^\s*(?:so\s+|ok(?:ay)?\s+|and\s+)?(?:what\s+(?:does|do)|how\s+(?:does|do))\s+(?:an?\s+|the\s+)?([a-z0-9][a-z0-9 .\/-]{0,40}?)\s+(?:do|does|mean|work|works)\s*[?.!]*\s*$/i;
  function defHit(q) {
    // "What is a port in the CCNA world?", "… in networking", "… for the exam": the ending does not change the subject.
    const q2 = String(q || '').replace(/\s+(?:in|for|on)\s+(?:the\s+|a\s+)?(?:ccna|cisco|exam|test|network(?:ing|s)?|it|tech(?:nology)?|computer(?:s| networking)?)(?:\s+(?:world|terms|context|exam|field|sense))?(?=\s*[?.!]*\s*$)/i, '');
    const q3 = q2.replace(/\b(?:computer|data) networks?\b/i, 'network') // "what is a computer network" = "what is a network"
      // "Which layer does a switch work at?" / "What OSI layer is a router?" → the "What is a switch / router?" part (it says the layer)
      .replace(/^(?:which|what)\s+(?:osi\s+)?layers?\s+(?:does|do|is|are)\s+(?:an?\s+|the\s+)?([a-z0-9][a-z0-9 -]*?)\s*(?:work(?:s)?|operate(?:s)?|run(?:s)?|sit(?:s)?|function(?:s)?)?\s*(?:at|on|in)?\s*\??$/i, 'what is a $1');
    const m = q3.match(DEF_RX) || q3.match(DEF_RX2);
    if (!m) return null;
    const t = m[1].trim().replace(/\s+/g, ' ');
    if (!t || t.length < 2) return null;
    // "switches" → "switch", "routers" → "router" (but "access" stays "access"), then allow either form in the heading.
    const base = t.replace(/(ch|sh|ss|x)es$/i, '$1').replace(/([^s])s$/i, '$1');
    const te = base.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&');
    // "What is a router?", "What is DHCP, and what is it for?" or "What the CCNA is"
    const rx = new RegExp('^what\\s+(?:is|are)\\s+(?:an?\\s+|the\\s+)?' + te + '(?:e?s)?(?=[\\s,?:]|$)', 'i');
    const rx2 = new RegExp('^what\\s+(?:an?\\s+|the\\s+)?' + te + '(?:e?s)?\\s+(?:is|are)(?=[\\s,?:]|$)', 'i');
    ensureIndex();
    const found = docs.filter((d) => d.kind === 'lesson' && [d.heading || '', d.title || ''].some((h) => rx.test(h) || rx2.test(h)));
    if (!found.length) {
      // "What is IPv6?": a lesson whose TITLE starts with the term ("IPv6 addresses and prefixes") — its first part.
      const rt = new RegExp('^' + te + '(?:e?s)?(?![a-z0-9])', 'i');
      const L = base.length >= 3 && (TRAINER.curriculum.lessons || []).find((l) => rt.test(l.title));
      return (L && docs.find((d) => d.id === 'les:' + L.id + ':0')) || null;
    }
    found.sort((a, b) => (a.id.startsWith('kp:') ? 1 : 0) - (b.id.startsWith('kp:') ? 1 : 0) || (a.heading || a.title || '').length - (b.heading || b.title || '').length);
    return found[0];
  }

  /* q = the question; qv = its meaning vector when the model is ready (otherwise word match only). */
  function answer(q, qv) {
    // A question that IS a lesson heading ("Why do we need subnets?", "What happens if two devices have the same IP
    // address?") goes straight to that part of the lesson.
    const norm = (t) => String(t || '').toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9+.]+/g, ' ').replace(/\s+/g, ' ').trim();
    const nq = norm(q);
    if (nq.split(' ').length >= 3) {
      ensureIndex();
      const exact = docs.find((d) => d.kind === 'lesson' && d.heading && d.heading !== 'Key point' && norm(d.heading) === nq);
      if (exact) return { hit: { doc: exact, score: 20, coverage: 1, byHeading: true }, related: [], urgent: isUrgent(q) };
    }
    const dh = defHit(q);
    if (dh) return { hit: { doc: dh, score: 20, coverage: 1, byHeading: true }, related: [], urgent: isUrgent(q) };
    let hits = E.search(ensureIndex(), q, 10);
    const ranked = qv && sem.vecs ? docs.map((d, i) => ({ doc: d, sim: dot(qv, sem.vecs[i]) })).sort((a, b) => b.sim - a.sim) : null;
    // A one-word question ("time", "tired") needs a much stronger match before it counts as an answer.
    const knownWords = Array.from(new Set(E.analyzeQuery(q))).filter((t) => index.df.has(t)).length;
    // …unless that one word is a rare technical term (it appears in only a few places, like "SLAAC" or "firewall").
    const qTerms = Array.from(new Set(E.analyzeQuery(q))).filter((t) => index.df.has(t));
    const rareTech = qTerms.length === 1 && !/^syn\d+$/.test(qTerms[0]) && index.df.get(qTerms[0]) <= 4 && qTerms[0].length >= 4;
    const floor = knownWords <= 1 && !rareTech ? MIN_SCORE_ONE_WORD : MIN_SCORE;
    const passes = (h) => h.coverage >= MIN_COVERAGE && h.score >= floor && (h.doc.kind !== 'app' || (h.score >= 6.6 && (knownWords >= 2 || h.coverage >= 0.9 || h.score >= 9)));
    if (ranked && hits.length) {
      // Among the word matches, put a confident meaning match first.
      const top = ranked[0];
      const i = hits.findIndex((h) => h.doc.id === top.doc.id);
      if (top.sim >= SEM_PICK && i > 0 && top.doc.kind !== 'abbr' && passes(hits[i])) hits = [Object.assign({}, hits[i], { sim: top.sim })].concat(hits.filter((_, k) => k !== i));
    }
    // The top word match may fail the bar while the next one is a full match: use the best match that passes, not
    // only the first. Among passing matches, prefer the one whose OWN text (not just its lesson title) has the
    // question's words — but only as a tie-break among CLOSE scores (within 70% of the best passing one).
    const qt = Array.from(new Set(E.analyzeQuery(q)));
    const own = (h) => { const t = new Set(E.analyze((h.doc.title || '') + ' ' + (h.doc.keywords || []).join(' ') + ' ' + (h.doc.body || ''))); return qt.length ? qt.filter((x) => t.has(x)).length / qt.length : 0; };
    const pass0 = hits.filter(passes);
    const topPass = pass0.length ? pass0[0].score : 0;
    const kpRank = (x, y) => (x.h.doc.kind === 'lesson' && y.h.doc.kind === 'lesson' && x.h.score >= topPass * 0.9 && y.h.score >= topPass * 0.9) ? ((x.h.doc.id.startsWith('kp:') ? 1 : 0) - (y.h.doc.id.startsWith('kp:') ? 1 : 0)) : 0;
    const passing = pass0.map((h, i) => ({ h, i, o: h.score >= topPass * 0.7 ? own(h) : -1 })).sort((x, y) => y.o - x.o || (x.o >= 0 && Math.abs(x.h.score - y.h.score) <= topPass * 0.05 ? y.h.coverage - x.h.coverage : 0) || kpRank(x, y) || x.i - y.i); // near-tie: the passage that covers more of the question wins
    const best = passing.length ? passing[0].h : hits[0];
    // App-help answers win only when the question is about USING the app; a subject question goes to a close-scoring
    // lesson instead.
    if (best && best.doc.kind === 'app' && !APP_INTENT.test(q)) {
      const lessonHit = passing.map((x) => x.h).find((h) => h.doc.kind !== 'app' && h.score >= best.score * 0.75);
      if (lessonHit) { hits = [lessonHit].concat(hits.filter((h) => h !== lessonHit)); return answerFrom(lessonHit, hits, q); }
    }
    const ok = best && passes(best);
    if (!ok && ranked && ranked[0].sim >= SEM_RESCUE) {
      // The words did not match but the meaning clearly does ("what if I forget to study one day").
      const b = { doc: ranked[0].doc, score: 0, coverage: 1, sim: ranked[0].sim, byMeaning: true };
      const rel = uniqueRel(ranked.slice(1).filter((r) => r.sim >= SEM_RESCUE - 0.08), b).slice(0, 2);
      return { hit: b, related: rel, urgent: isUrgent(q) };
    }
    if (!ok && ranked) {
      const sug = uniqueRel(ranked.filter((r) => r.sim >= SEM_SUGGEST)).slice(0, 3);
      return { hit: null, related: sug, urgent: isUrgent(q) };
    }
    const related = ok ? uniqueRel(hits.filter((h) => h !== best).filter((h) => h.score >= best.score * 0.55 && h.coverage >= MIN_COVERAGE), best).slice(0, 2)
      : uniqueRel(hits.filter((h) => h.coverage >= MIN_COVERAGE && h.score >= MIN_SCORE)).slice(0, 3);
    return { hit: ok ? best : null, related, urgent: isUrgent(q) };
  }
  const APP_INTENT = /\b(where|find|open|add|edit|change|set|delete|remove|tap|button|screen|page|app|my|backup|restore|see|show|calendar|shifts?|schedule|reminders?|notifications?|tour|settings?|key|plan|study|practice|quiz|score|progress|notes?|tab)\b|\bturn\s+(?:on|off)\b[^?.!]*\b(ai|helper|key|notifications?|reminders?|dark\s*mode|online|chat)\b|\b(ai|helper|key|notifications?|reminders?|dark\s*mode|online|chat)\b[^?.!]*\bturn\s+(?:on|off)\b/i;
  function answerFrom(best, hits, q) {
    const related = uniqueRel(hits.filter((h) => h !== best).filter((h) => h.score >= best.score * 0.55 && h.coverage >= MIN_COVERAGE), best).slice(0, 2);
    return { hit: best, related, urgent: isUrgent(q) };
  }
  function uniqueRel(list, best) {
    const seen = new Set(best ? [relTitle(best)] : []);
    return list.filter((h) => { const t = relTitle(h); if (seen.has(t)) return false; seen.add(t); return true; });
  }
  function relTitle(h) {
    const d = h.doc;
    if (d.kind === 'app') return d.title;
    if (d.kind === 'skill') return 'How to: ' + d.skill.title;
    if (d.kind === 'abbr') return 'What does ' + d.abbr.a.replace(/\s*\(.*\)$/, '') + ' mean?';
    return d.lesson.title + (d.heading && d.heading !== 'Key point' ? ' — ' + d.heading : '');
  }

  // ---------- rendering ----------
  function sourcesHtml(lessonId) {
    const esc = TRAINER.app.esc;
    const list = (TRAINER.sources.forLesson(lessonId) || []).slice(0, 3);
    if (!list.length) return '';
    return '<div class="chat-src"><span class="small muted">Official sources:</span> ' + list.map((s) =>
      '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>').join(' · ') + '</div>';
  }
  function hitHtml(h) {
    const esc = TRAINER.app.esc, d = h.doc;
    if (d.kind === 'app') {
      return '<p>' + esc(d.answer) + '</p>' + (d.link ? '<a class="btn secondary chat-go" href="' + d.link + '">' + esc(d.linkLabel || 'Open') + '</a>' : '');
    }
    if (d.kind === 'abbr') {
      const a = d.abbr, page = TRAINER.abbreviations.PAGE;
      const note = a.note && !/^Not in the v2\.0|Agreeing official sources/i.test(a.note) ? ' ' + esc(a.note) : '';
      return '<p><b>' + esc(a.a) + '</b> means <b>' + esc(a.m) + '</b>.' + note + '</p>' +
        '<p class="small muted">From the official abbreviation list' + (page ? ' (page ' + esc(page) + ')' : '') + '.</p>' +
        '<a class="btn secondary chat-go" href="#/abbreviations">See all abbreviations</a>';
    }
    if (d.kind === 'skill') {
      const s = d.skill;
      return '<p><b>' + esc(s.title) + '</b> — ' + esc(s.why) + '</p>' +
        '<ol class="chat-steps">' + (s.steps || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
        '<a class="btn secondary chat-go" href="#/skill/' + encodeURIComponent(s.id) + '">Open the full skill</a>';
    }
    const l = d.lesson;
    return '<p class="small muted">From the lesson “' + esc(l.title) + '”</p>' +
      (d.heading !== 'Key point' ? '<p><b>' + esc(d.heading) + '</b></p>' : '') +
      (d.text ? '<p>' + esc(d.text) + '</p>' : '') +
      (d.list ? '<ul class="chat-steps">' + d.list.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      sourcesHtml(l.id) +
      '<a class="btn secondary chat-go" href="#/lesson/' + encodeURIComponent(l.id) + '">Open the lesson</a>';
  }

  function reply(q, qv) {
    const esc = TRAINER.app.esc;
    const r = answer(q, qv);
    let html = '';
    if (r.urgent) html += URGENT_HTML;
    if (r.hit) html += hitHtml(r.hit);
    else {
      html += '<p>Sorry — I couldn\'t find that in the app. I only answer from this app\'s lessons and features, so I won\'t guess.</p>' +
        '<p class="small">Try different words, or ask something like “how do I add a shift”.</p>';
    }
    if (r.related.length) {
      html += '<div class="chat-rel"><span class="small muted">' + (r.hit ? 'Related:' : 'Did you mean:') + '</span>' +
        r.related.map((h) => '<button type="button" class="chip" data-ask="' + esc(relTitle(h)) + '" data-doc="' + esc(h.doc.id) + '">' + esc(relTitle(h)) + '</button>').join('') + '</div>';
    }
    return html;
  }

  // ---------- UI ----------
  let fab, panel, log, input, open = false;

  function addMsg(who, html) {
    const m = document.createElement('div');
    m.className = 'chat-msg ' + who;
    m.innerHTML = html;
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }
  // ---------- optional online AI (js/helpbot-online.js) ----------
  const ON = () => (on('onlineAI') ? TRAINER.helpOnline : null);
  function itemOf(d) {
    if (d.kind === 'app') return { label: (d.isTour ? 'App tour guide: ' : 'App help: ') + d.title, text: d.answer };
    if (d.kind === 'abbr') return { label: 'Official abbreviation list', text: d.abbr.a + ' means ' + d.abbr.m + (d.abbr.note ? '. ' + d.abbr.note : '') };
    if (d.kind === 'skill') return { label: 'Skill: ' + d.skill.title, text: [d.skill.why].concat(d.skill.steps || []).join('. ') };
    if (d.kind === 'lib') return { label: 'Official page: ' + d.src.t + ' (' + d.src.a + ')', text: d.snippet || d.chunk.x };
    if (d.kind === 'quiz') return { label: 'Practice question (checked answer)', text: 'Question: ' + d.question.q + ' Correct answer: ' + d.right + (d.question.explain ? '. Why: ' + d.question.explain : '') };
    if (d.kind === 'ref') return { label: 'Official reference "' + ((ref.data && ref.data.title) || 'reference') + '", page ' + d.page.p, text: d.snippet || d.page.t };
    return { label: 'Lesson "' + d.lesson.title + '"' + (d.heading !== 'Key point' ? ' — ' + d.heading : ' — key point'), text: d.text || (d.list || []).join('. ') };
  }
  /* The app text sent with the question: the best word matches plus the best meaning matches, then the official
   * reference document and library (each with its own slots, so lessons never crowd them out). */
  function contextDocs(q, qv) {
    const out = [], seen = new Set();
    const add = (d) => { if (d && !seen.has(d.id) && out.length < 14) { seen.add(d.id); out.push(d); } };
    const words = E.search(ensureIndex(), q, 6).map((h) => h.doc);
    const meaning = qv && sem.vecs ? docs.map((d, i) => ({ d, s: dot(qv, sem.vecs[i]) })).sort((a, b) => b.s - a.s).slice(0, 6).map((x) => x.d) : [];
    for (let i = 0; i < 6; i++) { add(words[i]); add(meaning[i]); }
    const od = refDefinition(q);
    if (od) out.unshift({ id: 'refdef:' + od.term, kind: 'ref', page: { p: od.p }, snippet: 'Official definition: ' + defText(od) });
    refHits(q, 3).filter((h) => h.coverage >= 0.4).forEach((h) => {
      out.push({ id: h.doc.id, kind: 'ref', page: h.doc.page, snippet: snippet(h.doc.page.t, q, 700) });
    });
    // Measured cutoff on real and off-topic questions: off-topic ones never score 8 here.
    libHits(q, 5).filter((h) => h.score >= 8 && h.coverage >= 0.3).forEach((h) => {
      out.push({ id: h.doc.id, kind: 'lib', chunk: h.doc.chunk, src: h.doc.src, snippet: snippet(h.doc.chunk.x, q, 700) });
    });
    quizHits(q, 3).filter((h) => h.score >= 6 && h.coverage >= 0.5).slice(0, 2).forEach((h) => { if (out.length < 16) out.push(h.doc); });
    if (out.length < 4) docs.filter((d) => d.kind === 'app').slice(0, 4).forEach(add);
    return out;
  }
  /* Everything the online AI compares for one question. */
  async function gatherAll(q, qv) {
    await Promise.all([loadRef(), loadLib()]);
    return contextDocs(q, qv);
  }
  function linkFor(d) {
    const esc = TRAINER.app.esc;
    if (d.kind === 'app') return d.link ? '<a class="btn secondary chat-go" href="' + d.link + '">' + esc(d.linkLabel || 'Open') + '</a>' : '';
    if (d.kind === 'abbr') return '<a class="btn secondary chat-go" href="#/abbreviations">See all abbreviations</a>';
    if (d.kind === 'skill') return '<a class="btn secondary chat-go" href="#/skill/' + encodeURIComponent(d.skill.id) + '">Skill: ' + esc(d.skill.title) + '</a>';
    if (d.kind === 'ref' || d.kind === 'lib') return '';
    if (d.kind === 'quiz') { const L = (TRAINER.curriculum.lessons || []).find((x) => x.id === d.question.lesson); return L ? '<a class="btn secondary chat-go" href="#/lesson/' + encodeURIComponent(L.id) + '">Lesson: ' + esc(L.title) + '</a>' : ''; }
    return '<a class="btn secondary chat-go" href="#/lesson/' + encodeURIComponent(d.lesson.id) + '">Lesson: ' + esc(d.lesson.title) + '</a>';
  }
  function onlineHtml(r, used, urgent) {
    const esc = TRAINER.app.esc;
    const lesson = used.find((d) => d.lesson);
    const links = [], seenLink = new Set();
    used.forEach((d) => { const l = linkFor(d); if (l && !seenLink.has(l) && links.length < 3) { seenLink.add(l); links.push(l); } });
    return (urgent ? URGENT_HTML : '') +
      '<p class="small muted">🌐 Online AI answer, compared across ' + sourceNames(used) + '. Check the source to be sure.</p>' +
      String(r.text).split(/\n+/).map((line) => '<p>' + esc(line) + '</p>').join('') +
      (lesson ? sourcesHtml(lesson.lesson.id) : '') +
      (used.some((d) => d.kind === 'ref') ? '<div class="chat-src"><span class="small muted">Official reference:</span> ' +
        Array.from(new Set(used.filter((d) => d.kind === 'ref').map((d) => d.page.p))).slice(0, 2).map(refLink).join(' · ') + '</div>' : '') +
      (used.some((d) => d.kind === 'lib') ? '<div class="chat-src"><span class="small muted">Official page:</span> ' +
        Array.from(new Map(used.filter((d) => d.kind === 'lib').map((d) => [d.src.u, d.src])).values()).slice(0, 2).map(libLink).join(' · ') + '</div>' : '') +
      '<div class="chat-links">' + links.join('') + '</div>';
  }
  function onlinePresentation(r, ctx, urgent) {
    if (!r || !r.text) return null;
    const used = Array.isArray(r.used) ? r.used.map((i) => ctx[i]).filter(Boolean) : [];
    if (!used.length) return { error: 'citation' };
    return { html: onlineHtml(r, used, urgent) };
  }
  /* "your lessons and the official reference" — the kinds of source the answer used. */
  function sourceNames(used) {
    const names = [];
    if (used.some((d) => d.lesson || d.kind === 'skill' || d.kind === 'abbr')) names.push('your lessons');
    if (used.some((d) => d.kind === 'app')) names.push('the app tour and help guide');
    if (used.some((d) => d.kind === 'ref')) names.push('the official reference document');
    if (used.some((d) => d.kind === 'lib')) names.push('official pages');
    if (used.some((d) => d.kind === 'quiz')) names.push('your practice questions');
    if (!names.length) return 'the app\'s official sources';
    return names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  }

  // ---------- lazy loader for the big data files (reference.js, library.js) ----------
  function lazy(st, globalName, file, build) {
    if (st.state === 'ready') return Promise.resolve(true);
    if (st.state === 'failed') return Promise.resolve(false);
    return new Promise((resolve) => {
      st.waiters.push(resolve);
      if (st.state === 'loading') return;
      st.state = 'loading';
      const done = (ok) => { st.state = ok ? 'ready' : 'failed'; st.waiters.splice(0).forEach((w) => w(ok)); };
      const finish = () => { const D = TRAINER[globalName]; if (!D || !build(D)) return done(false); st.data = D; done(true); };
      if (TRAINER[globalName]) return finish();
      if (typeof document === 'undefined') return done(false);
      const s = document.createElement('script');
      s.src = file;
      s.onload = finish;
      s.onerror = () => done(false);
      document.head.appendChild(s);
    });
  }
  /* The few sentences of a long text that best match the question. */
  function snippet(pageText, q, maxLen) {
    const want = new Set(E.analyzeQuery(q));
    const sents = pageText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [pageText];
    const score = sents.map((x) => E.analyze(x).filter((t) => want.has(t)).length);
    let best = 0, bestScore = -1;
    for (let i = 0; i < sents.length; i++) {
      let len = 0, sc = 0;
      for (let j = i; j < sents.length && len < (maxLen || 450); j++) { len += sents[j].length; sc += score[j]; }
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    let out = '';
    for (let j = best; j < sents.length && out.length < (maxLen || 450); j++) out += sents[j];
    return out.trim();
  }

  // ---------- the main official reference document (data/reference.js), full text by page + definitions ----------
  const ref = { state: 'idle', index: null, data: null, waiters: [] };
  function loadRef() {
    return lazy(ref, 'reference', 'js/data/reference.js', (D) => {
      if (!D.pages) return false;
      ref.index = E.build(D.pages.map((pg) => ({ id: 'ref:' + pg.p, kind: 'ref', page: pg, title: '', body: pg.t })));
      return true;
    });
  }
  function refHits(q, n) { return ref.state === 'ready' ? E.search(ref.index, q, n || 3) : []; }
  function refLink(p) {
    const esc = TRAINER.app.esc, D = ref.data;
    return '<a href="' + esc(D.url) + '#page=' + p + '" target="_blank" rel="noopener">' + esc(D.title) + ', page ' + p + '</a>';
  }
  function refLabel(p) {
    const esc = TRAINER.app.esc, D = ref.data;
    return '📘 From the official <b>' + esc(D.title) + '</b> (' + esc(D.by) + (D.year ? ', ' + esc(String(D.year)) : '') + '), page ' + p + '.';
  }
  /* "what is X", "define X", "what does X mean" → the official definition of X (word for word, with its page). */
  function defTerm(q) {
    const m = String(q).trim().replace(/[?.!]+$/, '').match(/^(?:what(?:'s| is| are| does)|whats|define|definition of|meaning of|what is meant by)\s+(?:a |an |the )?(.+?)(?:\s+mean(?:s)?)?$/i);
    return m ? m[1].trim() : '';
  }
  function refDefinition(q) {
    if (ref.state !== 'ready' || !ref.data.defs) return null;
    const t = defTerm(q);
    if (!t) return null;
    const norm = (x) => String(x).toLowerCase().replace(/['’]s\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/s$/, '');
    const want = norm(t);
    if (!want) return null;
    const defs = ref.data.defs;
    const short = (d) => { const m = d.term.match(/\(([A-Za-z]{2,8})\)/); return m ? m[1].toLowerCase() : ''; }; // "Long Name (LN)" → ln
    return defs.find((d) => norm(d.term) === want) || defs.find((d) => short(d) && short(d) === want.replace(/ /g, '')) ||
      defs.find((d) => { const n = norm(d.term); return n.split(' ').length <= 3 && n.indexOf(want + ' ') === 0; }) || null;
  }
  function defText(d) { return /^(is|are|means)\b/i.test(d.def) ? d.term + ' ' + d.def.charAt(0).toLowerCase() + d.def.slice(1) : d.term + ': ' + d.def; }
  function refDefinitionHtml(q) {
    const d = refDefinition(q);
    if (!d) return '';
    const esc = TRAINER.app.esc;
    return '<p class="small muted">' + refLabel(d.p).replace('📘 From the official', '📘 Official definition —') + '</p>' +
      '<p><b>' + esc(d.term) + '</b>' + esc(defText(d).slice(d.term.length)) + '</p>' +
      '<div class="chat-src"><span class="small muted">Official source:</span> ' + refLink(d.p) + '</div>';
  }
  /* Offline: quote the best-matching passage word for word, when the page clearly matches. */
  function refOfflineHtml(q) {
    if (!onSubject(q)) return '';
    const h = refHits(q, 1)[0];
    if (!h || h.coverage < 0.6 || h.score < 6) return '';
    const pg = h.doc.page;
    return '<p class="small muted">' + refLabel(pg.p) + '</p><p>' + TRAINER.app.esc(snippet(pg.t, q, 500)) + '</p>' +
      '<div class="chat-src"><span class="small muted">Official source:</span> ' + refLink(pg.p) + '</div>';
  }

  // ---------- the official library (data/library.js): official pages split into chunks ----------
  const lib = { state: 'idle', index: null, data: null, waiters: [] };
  function loadLib() {
    return lazy(lib, 'library', 'js/data/library.js', (D) => {
      if (!D.chunks || !D.sources) return false;
      lib.index = E.build(D.chunks.map((c, i) => {
        const src = D.sources[c.s] || {};
        return { id: 'lib:' + i, kind: 'lib', chunk: c, src, title: (src.t || '') + ' ' + (c.h || ''), body: c.x };
      }));
      return true;
    });
  }
  /* The passage must contain the question's most specific word ("BGP" in "how does BGP path selection work"), so a
     page that only shares the common words is never quoted. */
  function hasRarest(I, q, text) {
    const qt = Array.from(new Set(E.analyzeQuery(q))).filter((t) => !/^syn\d+$/.test(t));
    if (!qt.length) return true;
    const df = (t) => (I && I.df && I.df.get(t)) || 0;
    const rare = qt.slice().sort((a, b) => df(a) - df(b))[0];
    const has = new Set(E.analyze(text));
    // Any acronym in the question (typed in capitals like "BGP", or one of the app's official acronyms) must be on the page too.
    const abbr = new Set(((TRAINER.abbreviations && TRAINER.abbreviations.list) || []).map((x) => String(x.a).toLowerCase()));
    const caps = (String(q).match(/\b[A-Z][A-Z0-9]{1,7}\b/g) || []).map((w) => w.toLowerCase());
    const must = E.analyze(String(q)).filter((t) => abbr.has(t) || caps.includes(t));
    return has.has(rare) && must.every((t) => has.has(t));
  }
  function libHits(q, n) { return lib.state === 'ready' ? E.search(lib.index, q, n || 2) : []; }
  function libLink(src) {
    return '<a href="' + TRAINER.app.esc(src.u) + '" target="_blank" rel="noopener">' + TRAINER.app.esc(src.t) + ' (' + TRAINER.app.esc(src.a) + ')</a>';
  }
  function onSubject(q) {
    const I = ensureIndex();
    return Array.from(new Set(E.analyzeQuery(q))).some((t) => /^syn\d+$/.test(t) || I.df.has(t));
  }
  function libOfflineHtml(q) {
    if (!onSubject(q)) return '';
    const h = libHits(q, 1)[0];
    // Only quote an official page that covers most of the question (an unrelated page that shares one word is never shown).
    if (!h || h.score < 8 || h.coverage < 0.6 || !hasRarest(lib.index, q, (h.doc.title || '') + ' ' + h.doc.chunk.x)) return '';
    // "What is a jumbo frame?": the page must use the subject as a phrase ("jumbo frame"), not just both words somewhere
    // (a packet trace from a computer named JUMBO-WS is not about jumbo frames).
    const subj = (String(q).match(/^\s*(?:what|who)(?:'s|\s+(?:is|are))\s+(?:an?\s+|the\s+)?([a-z0-9][a-z0-9 .+-]*?)\s*[?.!]*$/i) || [])[1];
    if (subj && subj.trim().split(/\s+/).length >= 2) {
      const ph = subj.trim().toLowerCase().replace(/s$/, '');
      if (((h.doc.title || '') + ' ' + h.doc.chunk.x).toLowerCase().replace(/\s+/g, ' ').indexOf(ph) === -1) return '';
    }
    // A page menu (a long run of feature names with no sentences) is not an answer.
    if (h.doc.chunk.x.length > 200 && (h.doc.chunk.x.match(/[.!?:;]/g) || []).length < 2) return '';
    const src = h.doc.src;
    return '<p class="small muted">🏛️ Official page — <b>' + TRAINER.app.esc(src.t) + '</b> (' + TRAINER.app.esc(src.a) +
      (lib.data && lib.data.date ? ', saved ' + TRAINER.app.esc(lib.data.date) : '') + ').</p><p>' + TRAINER.app.esc(snippet(h.doc.chunk.x, q, 520)) + '</p>' +
      '<div class="chat-src"><span class="small muted">Official source:</span> ' + libLink(src) + '</div>';
  }

  /* The offline answer: an official definition, then the lessons, then the reference document and the library. */
  const LESSON_WEAK = 6;   // measured: wrong lesson matches that should give way score about 5.4; right ones 6.4 and up
  async function offlineReply(q, qv) {
    const r = answer(q, qv);
    if (defTerm(q) && await loadRef()) {
      const def = refDefinitionHtml(q);
      if (def) return def + (r.hit ? '<div class="chat-more"><p class="small muted">In your lessons:</p>' + reply(q, qv) + '</div>' : '');
    }
    // Lessons first: a lesson match that passes wins unless it is truly weak (score < LESSON_WEAK). Then the official
    // reference document and the library. (Raw scores are not compared across sources — they score differently.)
    const lessonScore = r.hit ? (r.hit.byMeaning ? 99 : r.hit.score) : 0;
    if (r.hit && r.hit.doc.kind === 'app') return reply(q, qv);
    // The question's own subject word is in no lesson ("CPU cache", "jumbo frame"): a lesson that only shares a common
    // word ("cache" in DNS, "frame" in 802.1Q) is NOT the answer — never show it as one.
    const FILLER2 = /^(explain|basically|actually|really|exactly|simple|simply|kinda|sort|thing|things|stuff|please|thanks|someone|something|anyone|example|examples|mean|means|meaning|difference|differences|different|differ|between|compare|compared|comparison|versus|vs|better|best|worse|pros|cons|pro|con|advantage|advantages|disadvantage|disadvantages|benefit|benefits|happen|happens|work|works|working|used|use|uses|need|needed|purpose|reason|reasons)$/;
    const unknownSubject = Array.from(new Set(E.analyzeQuery(q))).some((t) => !/^syn\d+$/.test(t) && t.length >= 3 && !ensureIndex().df.has(t) && !FILLER2.test(t));
    const notCovered = unknownSubject && r.hit && !r.hit.byHeading && (r.hit.doc.kind === 'lesson' || r.hit.doc.kind === 'skill' || r.hit.doc.kind === 'abbr');
    if (r.hit && lessonScore >= LESSON_WEAK && !notCovered) {
      let extra = '';
      // "What is OSPF?": the acronym's meaning alone is not an explanation — add the lesson part that explains it.
      if (r.hit.doc.kind === 'abbr' && /^\s*(what|why|how|explain|tell me about|describe)\b/i.test(q)) {
        const acr = String(r.hit.doc.abbr.a).split(/\s*[\/(]\s*/)[0].trim().toLowerCase();
        const full = String(r.hit.doc.abbr.m).split(/\s*\/\s*/)[0].toLowerCase().replace(/\b(protocol|the|of|and)\b/g, ' ').replace(/\s+/g, ' ').trim();
        const esc2 = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const named = new RegExp('(^|[^a-z0-9])' + esc2(acr) + '(v[0-9]|s)?(?![a-z0-9])|' + (full.length >= 6 ? esc2(full) : '^$'), 'i');
        const L = (TRAINER.curriculum.lessons || []).find((l) => named.test(l.title));
        const words = new Set(E.analyze(acr));
        const hasAcr = (t) => E.analyze(t || '').some((w) => words.has(w));
        const cands = E.search(ensureIndex(), q, 12).map((h) => h.doc).filter((d) => (d.kind === 'lesson' || d.kind === 'skill') &&
          hasAcr((d.heading || d.title || '') + ' ' + (d.text || d.body || '') + ' ' + (d.list || []).join(' ')));
        // In the lesson named for it, the part whose heading names it ("SNMP" in "NTP, SNMP and syslog"), else its first part.
        const inL = L ? docs.filter((d) => d.kind === 'lesson' && d.lesson === L && d.id.startsWith('les:')) : [];
        const lh = (L && (inL.find((d) => hasAcr(d.heading)) || inL[0])) || cands.find((d) => hasAcr(d.heading)) || cands[0];
        if (lh) extra = '<div class="chat-more"><p class="small muted">In your lessons:</p>' + hitHtml({ doc: lh }) + '</div>';
      }
      if (r.hit.doc.kind === 'lesson' && await loadLib()) {
        // Only cross-check with an official document that this lesson itself cites (or a near-exact match), so an
        // unrelated page that merely shares words (e.g. "private" in a VPN page) is never shown as confirmation.
        const lessonUrls = new Set(TRAINER.sources.forLesson(r.hit.doc.lesson.id).map((s) => String(s.url).replace(/\/+$/, '')));
        const lh = libHits(q, 8).find((h) => h.score >= 10 && h.coverage >= 0.45 &&
          (lessonUrls.has(String(h.doc.src.u).replace(/\/+$/, '')) || h.coverage >= 0.8));
        if (lh) {
          const src = lh.doc.src;
          extra = '<div class="chat-more"><p class="small muted">Cross-checked in offline official library — <b>' +
            TRAINER.app.esc(src.t) + '</b> (' + TRAINER.app.esc(src.a) + '):</p><p class="small">' +
            TRAINER.app.esc(snippet(lh.doc.chunk.x, q, 320)) + '</p><div class="chat-src">' + libLink(src) + '</div></div>';
        }
      }
      return reply(q, qv) + extra;
    }
    await Promise.all([loadRef(), loadLib()]);
    const lead = (what) => (r.urgent ? URGENT_HTML : '') + '<p class="small muted">Your lessons don\'t answer this directly, but ' + what + ':</p>';
    const refHtml = refOfflineHtml(q);
    if (refHtml) return lead('the official reference document does') + refHtml;
    const libHtml = libOfflineHtml(q);
    if (libHtml) return lead('an official page does') + libHtml;
    if (notCovered) return '<p>Your lessons and the offline library don\'t cover that one, so I won\'t guess. When your online AI is reachable I can look it up on official pages.</p>';
    return reply(q, qv);
  }

  /* Official pages already known to be about this question: the sources behind the closest lessons and the closest
     official library pages. The online look-up tries them too, so it does not depend only on the AI's own search. */
  function topicUrls(q) {
    const urls = [];
    try {
      const hits = E.search(ensureIndex(), q, 8).filter((h) => h.coverage >= 0.5 && h.doc.lesson);
      const ids = [...new Set(hits.map((h) => h.doc.lesson.id))].slice(0, 3);
      const cand = [];
      ids.forEach((id) => (TRAINER.sources.forLesson(id) || []).forEach((s) => s && s.url && cand.push({ url: s.url, title: s.title || '' })));
      libHits(q, 3).filter((h) => h.coverage >= 0.5 && h.doc.src && h.doc.src.u).forEach((h) => cand.push({ url: h.doc.src.u, title: h.doc.src.t || '' }));
      // Pages whose titles share the most words with the question go first ("Neighbor Discovery for IP version 6" for ARP-in-IPv6).
      const qw = new Set(E.analyze(q));
      cand.forEach((c, i) => { c.score = E.analyze(c.title).filter((w) => qw.has(w)).length; c.i = i; });
      cand.sort((x, y) => y.score - x.score || x.i - y.i).forEach((c) => urls.push(c.url));
    } catch (e) { /* no hints: the AI's search alone is used */ }
    return [...new Set(urls)];
  }


  // ---------- conversation: memory, follow-ups and small talk ----------
  const convo = []; // this chat's recent turns: { q, el } (el = the bot's reply element, read back as text)
  const turnText = (t) => (t && t.el ? String(t.el.innerText || '').replace(/\s+/g, ' ').trim() : '');
  function history() { return convo.slice(0, -1).slice(-2).map((t) => ({ q: t.q, a: turnText(t).slice(0, 300) })); }
  /* "why?", "what about IPv6?", "how do I configure it?": a follow-up borrows the subject of the last question. */
  function resolveFollowUp(q) {
    const prev = convo.length > 1 ? convo[convo.length - 2] : null;
    if (!prev) return q;
    const known = Array.from(new Set(E.analyzeQuery(q))).filter((t) => index && index.df && index.df.has(t)).length;
    // "Why would I use VLANs?" names its own subject (VLANs): a new question, not a follow-up — even though it starts
    // with "why". Only a question with no subject of its own, or one that points back ("it", "that"), borrows one.
    const pronoun = /\b(it|its|that|this|those|these|they|them|one|ones)\b/i.test(q) && q.split(/\s+/).length <= 9;
    const starter = /^(and|but|so|also|then|ok(ay)?|what about|how about|why|how come|what if|is that|does that|can it|is it|are they|do they)\b/i.test(q.trim());
    // A subject word the lessons may not know ("NetFlow", "MPLS") counts too: any word that is not a question/filler word.
    const FILLER = /^(why|how|what|when|where|which|who|whom|whose|is|are|was|were|be|do|does|did|can|could|would|should|will|i|we|you|me|my|a|an|the|to|of|in|on|for|and|or|but|so|also|then|ok|okay|about|come|if|need|use|used|using|work|works|mean|means|more|tell|explain|show|example|really|exactly|actually|again|please|thanks|still|get|got|understand|go|deeper|detail|details|happen|happens|matter|important|different|difference|better|best|good|bad)$/i;
    const subjectWords = (q.toLowerCase().match(/[a-z0-9][a-z0-9+.\-]*/g) || []).filter((w) => w.length >= 2 && !FILLER.test(w));
    const ownSubject = (known >= 1 || subjectWords.length >= 1) && !pronoun && !/^(and|but|so|also|then|ok(ay)?|what about|how about)\b/i.test(q.trim());
    const follow = !ownSubject && (starter || pronoun || (known === 0 && q.split(/\s+/).length <= 4));
    if (follow && /^(why|how come|why\s+(is\s+)?that|why\s+so)\s*[?!.]*$/i.test(q.trim())) {
      const x = topicOf(prev.q);
      if (x) return 'why is ' + x + ' used';
    }
    return follow ? prev.q + ' — ' + q : q;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  /* Small talk gets a natural, instant reply (no AI needed) that steers back to networking. */
  function smallTalk(q) {
    const t = q.trim().toLowerCase().replace(/[!.?,]+$/g, '');
    const name = TRAINER.app.firstName ? TRAINER.app.firstName() : '';
    const hi = name ? ' ' + TRAINER.app.esc(name) : '';
    if (/^(hi|hello|hey|hey there|hiya|yo|howdy|sup|good (morning|afternoon|evening))( there)?$/.test(t))
      return '<p>' + pick(['Hey' + hi + '! 👋 What networking topic is on your mind today?', 'Hi' + hi + '! Ready to talk shop? Ask me anything — subnetting, VLANs, OSPF, the exam…', 'Hello' + hi + '! What are we digging into today?']) + '</p>';
    if (/^(how are you|how's it going|hows it going|what's up|whats up|how are things)( today)?$/.test(t))
      return '<p>' + pick(['Doing great and ready to talk networking! What are you studying right now?', 'All good here — always happy to talk routers and switches. What can I help you with?']) + '</p>';
    if (/^(thanks|thank you|thx|ty|thanks a lot|thank you so much|appreciate it|cool|awesome|got it|nice|perfect|great)( thanks)?$/.test(t))
      return '<p>' + pick(['Anytime! Want to go deeper on that, or try a related practice question?', 'Glad that helped! Ask me a follow-up whenever you like.', 'You got it! What would you like to tackle next?']) + '</p>';
    if (/^(bye|goodbye|see you|see ya|later|good night|goodnight|ttyl)$/.test(t))
      return '<p>' + pick(['Good luck with your studying' + hi + '! I\'ll be right here when you\'re back. 💪', 'See you soon — keep up the great work!']) + '</p>';
    if (/(nervous|scared|anxious|worried|stressed|overwhelmed|afraid|freaking out)\b.*\b(exam|test|ccna)|\b(exam|test|ccna)\b.*\b(nervous|scared|anxious|worried|stressed|overwhelmed|afraid)|^is (the )?ccna (hard|difficult|tough)$/.test(t))
      return '<p>That feeling is completely normal — it means you care about doing well. 💚 The best cure is practice: take the <a href="#/tests">practice exam</a> under the timer, then work through <b>Review missed questions</b> until they stick. Want to start with a topic that feels shaky?</p>';
    return '';
  }


  // ---------- saved answers: a checked online answer is kept on this phone for 7 days (per app version), so asking
  // the same question again is instant. Only answers that passed every check are saved. ----------
  const ACACHE = (SK && SK.key ? SK.key('chat-answers') : 'chat-answers');
  let verFp = '';
  // Saved answers are thrown away when the lessons/questions change OR when the chat itself is improved: bump
  // CHAT_REV with every change to how answers are found or checked (otherwise old answers stay for 7 days).
  const CHAT_REV = 'v1.0.61';
  const contentVersion = () => verFp || (verFp = CHAT_REV + ':' + String(((TRAINER.questions || {}).questions || []).length) + ':' + JSON.stringify(TRAINER.curriculum || {}).length);
  const ckey = (q) => String(q || '').toLowerCase().replace(/[^a-z0-9+./ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  function cacheGet(q) {
    try {
      const all = JSON.parse(localStorage.getItem(ACACHE) || '{}'); const e = all[ckey(q)];
      const ver = contentVersion();
      return e && Date.now() - e.at < 7 * 864e5 && e.v === ver ? e.html : '';
    } catch (e) { return ''; }
  }
  function cachePut(q, html) {
    try {
      const all = JSON.parse(localStorage.getItem(ACACHE) || '{}');
      all[ckey(q)] = { html, at: Date.now(), v: contentVersion() };
      const keys = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
      keys.slice(60).forEach((k) => delete all[k]);
      localStorage.setItem(ACACHE, JSON.stringify(all));
    } catch (e) { /* storage full: fine */ }
  }

  /* No networking word at all, no acronym, and no general tech word: not something this chat answers. (General tech
     questions — computers, the internet, Linux … — still go to the online AI.) */
  const TECH = /\b(comput\w*|pc|laptop|phone|tablet|server|cloud|internet|web\w*|wi-?fi|bluetooth|network\w*|cable\w*|fiber|router\w*|switch\w*|modem|cpu|ram|memory|disk|ssd|storage|software|hardware|program\w*|code|coding|script\w*|python|java\w*|linux|windows|mac ?os|android|ios|app|apps|data\w*|byte\w*|bit|bits|security|hack\w*|virus\w*|malware|password\w*|encrypt\w*|email|browser|cisco|ccna|exam|tech\w*|it|ai|chip\w*|signal|bandwidth|speed|latency|ping|port\w*|protocol\w*|address\w*|packet\w*|firewall\w*|vpn|dns|ip)\b/i;
  function offTopic(q) {
    // Product and protocol names written in CamelCase or with capitals ('NetFlow', 'EtherChannel', 'IPsec') are tech words.
    if (TECH.test(q) || /\b[A-Z]{2,}[0-9+]*\b/.test(q) || /\b[A-Za-z]*[a-z][A-Z][A-Za-z]*\b/.test(q)) return false;
    const I = ensureIndex();
    const qt = Array.from(new Set(E.analyzeQuery(q))).filter((t) => !/^syn\d+$/.test(t));
    if (!qt.length) return false;
    const known = qt.filter((t) => I.df.has(t)).length;
    return known / qt.length < 0.5;
  }

  /* "Explain more", "I don't get it", "simpler please", "show me an example", "how do I configure that?": the learner
     wants a fuller explanation — of the last topic, or of a topic named in the same message ("I don't understand VLSM"). */
  const MORE_RX = /^(?:(?:ok(?:ay)?|hmm+|sorry|wait)[,.!]?\s+)?(?:(?:can|could|would|will) you\s+|please\s+)?(?:explain(?:\s+(?:that|this|it|again|more|further|better|simpler|slower|in (?:more )?detail|step by step|like i'?m (?:5|five)))*\s*[?.!]*$|(?:tell|show) me more|more (?:detail|details|info|information)|go deeper|elaborate|break (?:it|that|this) down|simplify|(?:say|put) (?:it|that) (?:in )?(?:simpler|easier|plain)|in (?:simpler|plain|easier) (?:terms|words|english)|i (?:still )?(?:don'?t|do not|didn'?t|did not) (?:get|understand|follow)|i'?m (?:confused|lost|not sure i understand)|what do you mean|huh|(?:give|show) me (?:an? )?(?:example|demo)|example please|for example|how (?:do|would) (?:i|you) (?:configure|set up|setup|do|use) (?:that|it|this)|(?:what|how) does (?:that|it|this) look like)/i;
  const MORE_ANY = /\b(step by step|in (?:more )?detail|more detail|explain like|eli5|in simple(?:r)? (?:terms|words)|for a beginner|with an example|like i'?m (?:5|five))\b/i;
  const MORE_GENERIC = 'explain more detail details example examples step steps simple simpler simply understand mean meaning show tell configure configuration set setup again further deeper break down confused lost follow beginner terms words elaborate please demo look like plain english easier';
  function wantsMore(q) {
    const t = String(q || '').trim();
    if (!MORE_RX.test(t) && !MORE_ANY.test(t)) return null;
    const I = ensureIndex(), gen = new Set(E.analyze(MORE_GENERIC));
    const subject = Array.from(new Set(E.analyzeQuery(t))).filter((w) => !gen.has(w) && (I.df.has(w) || /^syn\d+$/.test(w)));
    return { example: /example|show me|demo|configur|set ?up|command|look like/i.test(t), newTopic: subject.length > 0 };
  }
  /* The lesson behind a topic, and the long, step-by-step version of it: every part of the lesson (the part that
     matched first), its key points, the CLI lab that shows it on a device, and a practice question to check yourself. */
  function deeperDoc(topic) {
    const r = answer(topic, null);
    let d = r.hit && r.hit.doc;
    if (!d || d.kind === 'lesson' || d.kind === 'skill') return d || null;
    const lh = E.search(ensureIndex(), topic, 12).map((h) => h.doc).find((x) => x.kind === 'lesson');
    return lh || null;
  }
  function deeperHtml(topic, example) {
    const esc = TRAINER.app.esc;
    const d = deeperDoc(topic);
    if (!d) return '';
    if (d.kind === 'skill') return hitHtml({ doc: d });
    const L = d.lesson;
    const secs = docs.filter((x) => x.lesson === L && x.id.startsWith('les:'));
    const ordered = (d.id.startsWith('les:') ? [d] : []).concat(secs.filter((x) => x !== d)).slice(0, 5);
    let html = '<p><b>Let\'s go through “' + esc(L.title) + '” step by step.</b></p>';
    ordered.forEach((x, i) => {
      html += '<p><b>' + (i + 1) + '. ' + esc(x.heading) + '</b></p>' + (x.text ? '<p>' + esc(x.text) + '</p>' : '') +
        (x.list ? '<ul class="chat-steps">' + x.list.map((y) => '<li>' + esc(y) + '</li>').join('') + '</ul>' : '');
    });
    if (secs.length > ordered.length) html += '<p class="small muted">The lesson has ' + (secs.length - ordered.length) + ' more part(s) — open it below.</p>';
    if ((L.keyPoints || []).length) html += '<p><b>Remember:</b></p><ul class="chat-steps">' + L.keyPoints.map((k) => '<li>' + esc(k) + '</li>').join('') + '</ul>';
    const qw = new Set(E.analyze(topic + ' ' + L.title));
    const sk = ((TRAINER.skills || {}).skills || []).map((s) => ({ s, n: E.analyze(s.title + ' ' + (s.steps || []).join(' ')).filter((w) => qw.has(w)).length }))
      .filter((x) => x.n > 0 && x.s.topic === L.topic).sort((a, b) => b.n - a.n)[0];
    if (sk) html += '<p><b>' + (example ? 'Here\'s how it looks on a real device' : 'See it on a device') + ' — CLI lab “' + esc(sk.s.title) + '”:</b></p>' +
      '<ol class="chat-steps">' + (sk.s.steps || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
      '<a class="btn secondary chat-go" href="#/skill/' + encodeURIComponent(sk.s.id) + '">Open the CLI lab</a>';
    const pq = examRunning() ? null : (((TRAINER.questions || {}).questions) || []).find((x) => x.lesson === L.id && (x.type === 'mc' || x.type === 'tf' || x.type === 'sc'));
    if (pq) {
      let right = ''; try { right = TRAINER.exam && TRAINER.exam.correctText ? TRAINER.exam.correctText(pq) : String(pq.choices[pq.answer]); } catch (e) { right = ''; }
      html += '<details class="chat-check"><summary><b>Check yourself:</b> ' + esc(pq.q) + ' <span class="small muted">(tap for the answer)</span></summary><p><b>' + esc(right) + '</b>' + (pq.explain ? ' — ' + esc(pq.explain) : '') + '</p></details>';
    }
    return html + sourcesHtml(L.id) + '<a class="btn secondary chat-go" href="#/lesson/' + encodeURIComponent(L.id) + '">Open the full lesson</a>';
  }

  /* "What is OSPF?" → "OSPF" (the subject of a what-is question), else ''. */
  function topicOf(q) {
    const m = String(q || '').trim().match(/^(?:what|who)(?:'s|\s+(?:is|are))\s+(?:an?\s+|the\s+)?(.{2,40}?)\s*[?.!]*$/i);
    return m && !/\b(it|that|this|they)\b/i.test(m[1]) ? m[1].trim() : '';
  }
  function followChips(userQ) {
    const x = topicOf(userQ);
    if (!x || /\b(app|exam|test|ccna|recipe|love)\b/i.test(x)) return '';
    const esc = TRAINER.app.esc;
    const qs = ['Why is ' + x + ' used?', 'How does ' + x + ' work?', 'How do I configure ' + x + '?'];
    return '<div class="chat-rel"><span class="small muted">Ask next:</span>' + qs.map((t) => '<button type="button" class="chip" data-ask="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>';
  }
  async function ask(q, docId) {
    await askOne(q, docId);
    // A "what is X" answer gets quick follow-up buttons (why use it / how it works / how to configure it).
    const t = convo[convo.length - 1];
    if (t && t.el && !t.more && t.q === String(q || '').trim().slice(0, 300) && !t.el.querySelector('.chat-wait')) {
      const chips = followChips(t.q);
      if (chips && !/outside my lane|only talk tech/i.test(t.el.textContent || '')) t.el.insertAdjacentHTML('beforeend', chips);
    }
  }

  async function askOne(q, docId) {
    q = String(q || '').trim().slice(0, 300);
    if (!q) return;
    addMsg('me', TRAINER.app.esc(q));
    const turn = { q, el: null }; convo.push(turn); if (convo.length > 6) convo.shift();
    const st = smallTalk(q);
    if (st) { turn.el = addMsg('bot', st); return; }
    const d = docId && docs ? docs.find((x) => x.id === docId) : null;
    if (d) { turn.el = addMsg('bot', hitHtml({ doc: d })); turn.topic = q; return; }
    const more = wantsMore(q);
    if (more) {
      const prevT = convo.slice(0, -1).reverse().find((t) => t.topic);
      const topic = more.newTopic || !prevT ? q : prevT.topic;
      turn.topic = topic;
      if (!more.newTopic && !prevT) {
        turn.el = addMsg('bot', '<p>Sure! Which topic should I explain in more detail? For example: “explain subnetting step by step” or “I don\'t understand OSPF”.</p>');
        return;
      }
      const deep = deeperHtml(topic, more.example);
      const w = addMsg('bot', '<p class="small muted chat-wait">Putting together a step-by-step explanation…</p>');
      turn.el = w;
      const showM = (html) => { w.innerHTML = html; log.scrollTop = log.scrollHeight; };
      if (ON() && ON().ready()) {
        try {
          const ctx = await gatherAll(topic, null);
          const lead = deeperDoc(topic);
          if (lead && lead.lesson) docs.filter((x) => x.lesson === lead.lesson && x.id.startsWith('les:')).slice(0, 4).forEach((x) => { if (!ctx.includes(x)) ctx.unshift(x); });
          const r = await ON().ask('Explain this again in more detail, step by step, in simple words with an example' + (more.example ? ' (show how it is configured or how it looks)' : '') + ': ' + topic, ctx.map(itemOf), history(), { detail: true });
          const online = onlinePresentation(r, ctx, false);
          if (online && !online.error) {
            showM(online.html + (deep ? '<details class="chat-check"><summary><b>See the full lesson, step by step</b></summary>' + deep + '</details>' : ''));
            return;
          }
        } catch (e) { /* the app's own step-by-step version below */ }
        // No lesson on it (BGP, MPLS …): look it up online again, asking for the fuller explanation.
        if (!deep && typeof ON().askWeb === 'function') {
          try {
            const web = await ON().askWeb(topic + ' — explain it in more detail, step by step', topicUrls(topic));
            if (web && web.text && web.sources && web.sources.length) {
              const esc = TRAINER.app.esc;
              showM('<p>Sure — here\'s a fuller explanation.</p><p class="small muted">🌐 Online AI web answer — ' + (web.crossChecked ? 'every fact was found on at least two websites (🏛️ = official)' : web.wiki ? 'taken from official pages and Wikipedia' : 'taken from official pages') + '.</p>' +
                String(web.text).split(/\n+/).map((line) => '<p>' + esc(line) + '</p>').join('') +
                '<div class="chat-src"><span class="small muted">' + (web.crossChecked ? 'Sources that agree:' : web.wiki ? 'Sources:' : 'Official sources:') + '</span> ' +
                web.sources.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>').join(' · ') + '</div>');
              return;
            }
          } catch (e) { /* the source text itself, below */ }
          // The AI's longer version did not pass the checks: show more of the source text itself (the Wikipedia article's
          // opening and its parts closest to the question) — always accurate, with the link to read on.
          try {
            const wk = typeof ON().wikiLookup === 'function' ? await ON().wikiLookup(topic) : null;
            if (wk && wk.items && wk.items.length) {
              const esc = TRAINER.app.esc;
              showM('<p>Sure — here\'s more detail, straight from the source:</p>' +
                wk.items.map((it) => '<p>' + esc(String(it.text).replace(/==+[^=]+==+/g, ' ').replace(/\s+/g, ' ').trim()) + '</p>').join('') +
                '<div class="chat-src"><span class="small muted">Source:</span> <a href="' + esc(wk.url) + '" target="_blank" rel="noopener">' + esc(wk.items[0].title) + '</a></div>');
              return;
            }
          } catch (e) { /* message below */ }
        }
      }
      showM(deep ? pick(['<p>No problem — let\'s slow down and go through it piece by piece.</p>', '<p>Sure! Here\'s the fuller version, one step at a time.</p>', '<p>Of course — here it is in more detail.</p>']) + deep
        : '<p>I don\'t have a longer lesson on that one yet. Try asking it a different way, or ask about a specific part (for example “what does the router ID do?”).</p>');
      return;
    }
    const userQ = q;
    q = resolveFollowUp(q); // a follow-up searches with the subject of the previous question
    turn.topic = q;
    const qv = await queryVec(q);
    if (!(ON() && ON().ready())) {
      // Show "Looking…" first and let the screen draw it: the first search of the big official files can take a moment.
      const w = addMsg('bot', '<p class="small muted chat-wait">Looking in your lessons and official sources…</p>');
      turn.el = w;
      await new Promise((r) => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(() => setTimeout(r, 0)) : setTimeout(r, 0)));
      let html;
      try { html = await offlineReply(q, qv); } catch (e) { html = '<p>Sorry — something went wrong. Please try asking again.</p>'; }
      w.innerHTML = html; log.scrollTop = log.scrollHeight;
      return;
    }

    // "What is a port?": when a lesson section is headed exactly that, show it directly — exact, instant, and no AI
    // rewording that could change its meaning.
    { const dh = defHit(userQ) || defHit(q); if (dh) { turn.el = addMsg('bot', pick(['<p>Good question! Here\'s how it works:</p>', '<p>Sure — here\'s the short version:</p>', '<p>Happy to explain:</p>']) + hitHtml({ doc: dh })); return; } }
    // A lesson that clearly answers the question (it has every technical term of it, like "TACACS+" and "RADIUS", or
    // nearly all of its words) is shown right away: checked text, instant, nothing for an AI to reword wrongly.
    if (userQ === q) {
      const off = answer(q, qv);
      const terms = (userQ.match(/\b[A-Z][A-Za-z0-9+]*[A-Z0-9+][A-Za-z0-9+]*\b|\b\d+(?:\.\d+)+\b/g) || []).map((x) => x.toLowerCase());
      const d0 = off.hit && off.hit.doc;
      const own = d0 ? String((d0.heading || d0.title || '') + ' ' + (d0.text || d0.body || '') + ' ' + (d0.list || []).join(' ')).toLowerCase() : '';
      const sure = d0 && d0.kind === 'lesson' && ((terms.length >= 2 && terms.every((x) => own.indexOf(x) !== -1)) || (off.hit.coverage >= 0.9 && off.hit.score >= 10));
      if (sure) {
        // The AI may reword and shorten it in plain words — from ONLY this lesson's text, and the app checks every fact
        // against it (helpbot-online: supported). If the AI is slow or its wording fails the check, the lesson text
        // itself is shown. The lesson text is always one tap away under the AI's version.
        const lessonHtml = await offlineReply(q, qv);
        const w = addMsg('bot', '<p class="small muted chat-wait">Checking your lessons…</p>');
        turn.el = w;
        let html = '';
        try {
          const items = [d0].concat(docs.filter((x) => x.lesson === d0.lesson && x !== d0 && x.id.startsWith('les:')).slice(0, 3));
          const r = await ON().ask(userQ, items.map(itemOf), history());
          const online = onlinePresentation(r, items, isUrgent(q));
          if (online && !online.error) html = online.html.replace(/<p class="small muted">🌐[^<]*<\/p>/, '<p class="small muted">🌐 Your AI put your lesson in plain words — every fact was checked against it.</p>') +
            '<details class="chat-check"><summary><b>Show the lesson text</b></summary>' + lessonHtml + '</details>';
        } catch (e) { html = ''; }
        w.innerHTML = html || pick(['<p>Good question! Here\'s what your lessons say:</p>', '<p>Sure — here it is from your lessons:</p>', '<p>Happy to explain:</p>']) + lessonHtml;
        log.scrollTop = log.scrollHeight;
        return;
      }
    }
    // Clearly not a tech question ("a good chili recipe"): answer at once instead of searching the web for it.
    if (offTopic(userQ)) {
      turn.el = addMsg('bot', '<p>' + pick(['Ha — that one\'s outside my lane! I\'m your networking and CCNA expert, so I stick to tech: routers, switches, IP addressing, security, the exam and this app. What can I help you with there?', 'I wish I could help with that, but I only talk tech, networking and CCNA. Got a question about subnetting, VLANs, routing or the exam?']) + '</p>');
      return;
    }
    { const saved = cacheGet(q); if (saved) { turn.el = addMsg('bot', saved + '<p class="small muted">(Saved answer from earlier — already checked.)</p>'); return; } }
    const wait = addMsg('bot', '<p class="small muted chat-wait">Checking all official sources… (online AI)</p>');
    turn.el = wait;
    const show = (html) => { wait.innerHTML = html; log.scrollTop = log.scrollHeight; };
    // Gather EVERY source first — lessons, the official reference document and the library — and let the AI compare
    // them in one pass, so the best answer wins instead of whichever source happened to be checked first.
    let ctx = [], r = null;
    try {
      ctx = await gatherAll(q, qv);
      r = await ON().ask(userQ === q ? q : userQ + ' (the learner is following up on: ' + q.split(' — ')[0] + ')', ctx.map(itemOf), history());
    } catch (err) {
      // Never leave a question stuck on "Checking…": fall back to the app's own answer.
      let off = ''; try { off = await offlineReply(q, qv); } catch (e2) { off = '<p>Sorry — something went wrong. Please try asking again.</p>'; }
      show('<p class="small muted">The online AI did not answer. Here is what the app itself found:</p>' + off);
      return;
    }
    const online = onlinePresentation(r, ctx, isUrgent(q));
    if (online && !online.error) {
      show(online.html);
      // The AI said the app text only PARTLY answers it ("What is VXLAN?" — one lesson line): also look it up online
      // and add the checked web answer underneath.
      if (r && r.partial && typeof ON().askWeb === 'function') {
        wait.insertAdjacentHTML('beforeend', '<p class="small muted chat-wait chat-more-wait">Looking for more detail online…</p>');
        let web = null;
        try { web = await ON().askWeb(q, topicUrls(q)); } catch (e) { web = null; }
        const mw = wait.querySelector('.chat-more-wait'); if (mw) mw.remove();
        if (web && web.text && web.sources && web.sources.length) {
          const esc = TRAINER.app.esc;
          wait.insertAdjacentHTML('beforeend', '<div class="chat-more"><p class="small muted">🌐 More detail from the web — ' +
            (web.crossChecked ? 'every fact was found on at least two websites' : web.wiki ? 'from official pages and Wikipedia' : 'from official pages') + ':</p>' +
            String(web.text).split(/\n+/).map((line) => '<p>' + esc(line) + '</p>').join('') +
            '<div class="chat-src"><span class="small muted">Sources:</span> ' + web.sources.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>').join(' · ') + '</div></div>');
          log.scrollTop = log.scrollHeight;
        }
      }
      cachePut(q, wait.innerHTML);
      return;
    }
    if (r && r.notFound) {
      // Offline downloaded resources didn't cover it — if it's a CCNA question, try verified official online search.
      let web = null;
      if (ON() && typeof ON().askWeb === 'function') {
        show('<p class="small muted chat-wait">Not in downloaded library — checking verified official CCNA sources online…</p>');
        // At most 75 s online; then the best lesson/source answer below is shown instead of more waiting.
        // A follow-up ("why", "how do I configure it") is labelled as one, so the AI answers IT, not the earlier question again.
        const webQ = userQ === q ? q : q.split(' — ')[0] + ' — follow-up question: ' + userQ;
        try { web = await Promise.race([ON().askWeb(webQ, topicUrls(q)), new Promise((res) => setTimeout(() => res(null), 75000))]); } catch (e) { web = null; }
        if (web && web.text && web.sources && web.sources.length) {
          const esc = TRAINER.app.esc;
          show((isUrgent(q) ? URGENT_HTML : '') +
            '<p class="small muted">🌐 Online AI web answer — ' + (web.crossChecked ? 'every fact was found on at least two websites (🏛️ = official)' : web.wiki ? 'taken from official pages and Wikipedia' : 'taken from official pages') + '. Check the source to be sure.</p>' +
            String(web.text).split(/\n+/).map((line) => '<p>' + esc(line) + '</p>').join('') +
            '<div class="chat-src"><span class="small muted">' + (web.crossChecked ? 'Sources that agree:' : web.wiki ? 'Sources:' : 'Official sources:') + '</span> ' +
            web.sources.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>').join(' · ') + '</div>');
          cachePut(q, wait.innerHTML);
          return;
        }
        if (web && web.outOfScope) {
          show('<p class="small muted">🌐 That question is outside CCNA networking and this app, so the online AI did not answer it.</p>' +
            '<p>Ask me anything about CCNA 200-301 topics, Cisco IOS commands, the exam, or using this app.</p>');
          return;
        }
      }
      // The online AI found nothing it could prove — but if the lessons or the official library DO answer it (a small
      // home AI often fails the strict citation step), show that instead of "nothing found".
      const off = answer(q, qv);
      // Only a lesson that truly matches the question (a "What is X" section, or a match on nearly every word) — never a
      // loosely related one (no DAI section for a VLAN-hopping question).
      // …or a lesson that contains EVERY technical term of the question ("TACACS+" and "RADIUS" for "what is the
      // difference between TACACS+ and RADIUS" — filler words like "difference between" do not count).
      const terms = (userQ.match(/\b[A-Z][A-Za-z0-9+]*[A-Z0-9+][A-Za-z0-9+]*\b|\b\d+(?:\.\d+)+\b/g) || []).map((x) => x.toLowerCase());
      const docText = off.hit ? String((off.hit.doc.title || '') + ' ' + (off.hit.doc.body || '') + ' ' + ((off.hit.doc.lesson || {}).title || '')).toLowerCase() : '';
      const allTerms = off.hit && terms.length > 0 && terms.every((x) => docText.indexOf(x) !== -1);
      const strong = off.hit && (off.hit.byHeading || off.hit.byMeaning || allTerms || (off.hit.coverage >= 0.85 && off.hit.score >= 7));
      if (strong || libOfflineHtml(q)) {
        let html = ''; try { html = await offlineReply(q, qv); } catch (e) { html = ''; }
        if (html) { show('<p class="small muted">🌐 The online AI could not add a checked web answer, so here is what your lessons and official sources say:</p>' + html); return; }
      }
      // Don't show a lesson here: nothing answers this, so a "closest lesson" would be off-topic.
      const rel = off.related;
      // No networking word in the question at all ("chili recipe"): say plainly it is outside what this chat covers.
      // Only a question that is clearly not tech gets the 'outside my lane' reply — a tech word the lessons never use
      // ('MPLS') gets the honest 'could not verify' message below instead.
      if (!rel.length && offTopic(userQ)) {
        show('<p>' + pick(['Ha — that one\'s outside my lane! I\'m your networking and CCNA expert, so I stick to tech: routers, switches, IP addressing, security, the exam and this app. What can I help you with there?', 'I wish I could help with that, but I only talk tech, networking and CCNA. Got a question about subnetting, VLANs, routing or the exam?']) + '</p>');
        return;
      }
      const we = web && web.error;
      const webMsg = !we ? 'The online AI checked your lessons, the offline library, and verified official CCNA sources, and none of them answered that question.'
        : we === 'unofficial' ? 'Your lessons and offline library do not cover this, and the online search found only pages that are not official sources, so nothing was shown.'
        : 'Your lessons and offline library do not cover this, and the official online search could not finish: ' + whyText(we);
      show('<p class="small muted">🌐 ' + TRAINER.app.esc(webMsg) + '</p>' +
        (web && web.tried && web.tried.length ? '<p class="small muted">Details: ' + TRAINER.app.esc(web.tried.join('; ')) + '</p>' : '') +
        (web && web.why ? '<p class="small muted">Details: ' + TRAINER.app.esc(web.why) + '.</p>' : '') +
        '<p>Try asking with different words. ' + TRAINER.app.esc(SK.fill('For anything official, check with {AUTHORITY}.')) + '</p>' +
        (rel.length ? '<div class="chat-rel"><span class="small muted">Did you mean:</span>' + rel.map((h) => '<button type="button" class="chip" data-ask="' + TRAINER.app.esc(relTitle(h)) + '" data-doc="' + TRAINER.app.esc(h.doc.id) + '">' + TRAINER.app.esc(relTitle(h)) + '</button>').join('') + '</div>' : ''));
      return;
    }
    // Always say what happened, so a silent fallback never looks like "the AI is not working".
    const e = online && online.error === 'citation' ? 'citation' : r && r.error;
    const why = whyText(e);
    show('<p class="small muted">' + TRAINER.app.esc(why) + ' Here is what the app itself found:</p>' + await offlineReply(q, qv));
  }

  /* Plain words for an online AI problem, so a silent fallback never looks like "the AI is not working". */
  const AIN = () => (ON() && ON().providerName ? ON().providerName() : 'The online AI');
  function whyText(e) {
    return e === 'badkey' || e === 401 ? AIN() + ' did not accept its key — check it in Settings → Online AI helper.' :
      e === 400 || e === 403 ? AIN() + ' did not accept the request right now.' :
      e === 429 ? 'The free online AI limit is used up for now (it resets later).' :
      typeof e === 'number' && e >= 500 ? AIN() + ' is having trouble right now — try again in a minute.' :
      e === 'timeout' || e === 'network' ? 'Couldn\'t reach ' + AIN().replace(/^Y/, 'y') + (/\.ts\.net|\/\/100\./.test(String(((ON() && ON().settings().own) || {}).base || '')) ? ' — check that Tailscale is turned on on this phone (and your computer, Tailscale and AnythingLLM are running).' : ' (weak signal, no internet, or the computer is off or on another Wi-Fi).') :
      e === 404 || e === 'model' ? AIN() + ' is not available right now (check the model or workspace name).' :
      e === 'safety' ? 'The online AI would not answer that question.' :
      e === 'citation' ? 'The online AI answer did not include a valid source citation, so it was not shown.' :
      e === 'unverified' ? 'An answer was found, but not every fact in it could be confirmed on a second website, so it was not shown.' :
      e === 'unsupported' ? 'The online AI wrote something the pages it read do not say, so it was not shown.' :
      e ? 'The online AI did not send an answer (' + e + ').' : 'The online AI did not send an answer.';
  }

  function setOpen(v) {
    open = v;
    panel.hidden = !v;
    fab.setAttribute('aria-expanded', String(v));
    fab.setAttribute('aria-label', v ? 'Close help chat' : 'Open help chat');
    fab.innerHTML = v ? '<span aria-hidden="true">✕</span>' : '<span aria-hidden="true">💬</span>';
    document.documentElement.classList.toggle('chat-open', v);
    if (v) {
      ensureIndex();
      modeLabel();
      loadSemantic(modeLabel);
      if (!log.childElementCount) greet();
      setTimeout(() => input.focus(), 50);
    } else fab.focus();
  }

  function modeLabel() {
    const t = panel && panel.querySelector('.chat-mode');
    if (!t) return;
    const online = ON() && ON().ready();
    t.textContent = (online ? 'Online AI on' : sem.state === 'ready' ? 'Smart search on' : 'App help + lessons') + ' · ' + (online ? 'offline answers if no signal' : 'works offline');
  }

  function greet() {
    const esc = TRAINER.app.esc, name = TRAINER.app.firstName ? TRAINER.app.firstName() : '';
    addMsg('bot', '<p>Hi' + (name ? ' ' + esc(name) : '') + '! 👋 ' + esc(SK.fill('Ask me how to use the app, or about anything in your {FIELD} lessons.')) + '</p>' +
      '<p class="small muted">' + esc(SK.fill('I answer only from this app\'s lessons and official sources. {AUTHORITY} and your {INSTRUCTOR} always have the final word.')) +
      (!ON() ? '' : ON().ready() ? ' Online AI is on: your questions go to ' + (ON().settings().own ? (ON().settings().own.type === 'anythingllm' ? 'your AnythingLLM computer' : 'your own AI') : 'Google') + ' when you have signal — never type private information.' : ' I work offline. <a href="#/aihelp" class="chat-go-link">Turn on online AI</a> for smarter answers when you have signal.') + '</p>' +
      '<div class="chat-rel">' + TRAINER.helpbotKB.starters.map((s) => '<button type="button" class="chip" data-ask="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>');
  }

  function syncVisible() {
    const tabs = document.getElementById('tabs');
    const show = tabs && tabs.style.display !== 'none';
    fab.hidden = !show;
    if (!show && open) setOpen(false);
  }

  function mount() {
    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'chat-fab';
    fab.setAttribute('aria-controls', 'chat-panel');
    panel = document.createElement('section');
    panel.id = 'chat-panel';
    panel.className = 'chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Help chat');
    panel.hidden = true;
    panel.innerHTML =
      '<div class="chat-head"><span class="chat-ava" aria-hidden="true">💬</span><div class="grow"><b>Ask me</b><br><span class="small muted chat-mode">App help + lessons · works offline</span></div>' +
      '<button type="button" class="ghost chat-x" aria-label="Close help chat">✕</button></div>' +
      '<div class="chat-log" aria-live="polite"></div>' +
      '<form class="chat-form"><label for="chat-in" class="sr-only">Your question</label>' +
      '<input id="chat-in" autocomplete="off" maxlength="300" placeholder="Type a question…" enterkeyhint="send">' +
      '<button type="submit" aria-label="Send">➤</button></form>';
    document.body.appendChild(panel);
    document.body.appendChild(fab);
    log = panel.querySelector('.chat-log');
    input = panel.querySelector('#chat-in');
    setOpen(false);

    fab.addEventListener('click', () => setOpen(!open));
    panel.querySelector('.chat-x').addEventListener('click', () => setOpen(false));
    panel.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const q = input.value; input.value = ''; ask(q); });
    log.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-ask]');
      if (chip) { ask(chip.dataset.ask, chip.dataset.doc); return; }
      const go = e.target.closest('a.chat-go, a.chat-go-link');
      if (go) setOpen(false); // the link itself navigates
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) setOpen(false); });
    window.addEventListener('hashchange', () => setTimeout(syncVisible, 0));
    setTimeout(syncVisible, 0);
  }

  // ---------- More → Settings → Online AI helper ----------
  TRAINER.views = TRAINER.views || {};
  TRAINER.views.aihelp = function (root) {
    const app = TRAINER.app, esc = app.esc;
    if (!ON()) { root.innerHTML = app.header('Online AI helper', '#/settings') + '<div class="empty">The online AI helper is switched off in this app.</div>'; return; }
    const c = ON().settings();
    const own = c.ownSaved || { type: '', base: '', key: '', model: '' };
    const active = c.own ? c.own.type : 'gemini'; // owner's rule: only ONE AI is used at a time
    root.innerHTML = app.header('Online AI helper', '#/settings') +
      '<div class="card hero"><div style="font-size:1.1em;font-weight:800">🌐 Smarter chat answers when you have signal</div>' +
      '<p style="margin:6px 0 0">When this is on, the help chat asks <b>one</b> AI — the one you choose below — to answer in plain words: first from <b>only</b> this app\'s lessons and official sources, and for CCNA questions the app does not cover, from <b>official pages</b> (Cisco, RFCs, IEEE, NIST …) that the app checks itself. It always shows the source. With no signal, the chat works offline like before.</p></div>' +
      '<div class="card warn small" id="ai-privacy"></div>' +
      '<div class="card"><label for="ai-which">Which AI</label><select id="ai-which">' +
      '<option value="gemini"' + (active === 'gemini' ? ' selected' : '') + '>Google Gemini (free key)</option>' +
      '<option value="anythingllm"' + (active === 'anythingllm' ? ' selected' : '') + '>AnythingLLM on my computer</option>' +
      '<option value="openai"' + (active === 'openai' ? ' selected' : '') + '>Other AI with an OpenAI-style API (Ollama, LM Studio, OpenAI …)</option></select>' +
      '<p class="small muted" style="margin-bottom:0">Only the AI you choose here is used. Other saved details are kept so you can switch back.</p></div>' +
      '<div id="gem-box"><h2>Google Gemini</h2><div class="card">' +
      '<ol class="small" style="padding-left:20px;margin-top:0"><li>On this phone, open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> and sign in with a Google account.</li><li>Tap <b>Create API key</b> and copy it.</li><li>Paste it below.</li></ol>' +
      '<label for="ai-key">Gemini API key</label><input id="ai-key" type="password" autocomplete="off" spellcheck="false" placeholder="' + (c.key ? 'Key saved (hidden) — paste a new one to replace it' : 'Paste your key here') + '" value="">' +
      '<p class="small muted">Gemini looks things up by reading official pages (free). Google Search itself needs billing turned on for the key in Google AI Studio (Google\'s pricing page: the first 5,000 searches a month are free).</p></div></div>' +
      '<div id="own-box"><h2 id="own-title">Your own AI</h2><div class="card">' +
      '<div id="own-help" class="small"></div>' +
      '<label for="own-base">Address</label><input id="own-base" type="url" autocomplete="off" spellcheck="false" inputmode="url" value="' + esc(own.base) + '">' +
      '<label for="own-key">API key</label><input id="own-key" type="password" autocomplete="off" spellcheck="false" value="">' +
      '<label for="own-model" id="own-model-label">Workspace</label><input id="own-model" autocomplete="off" spellcheck="false" value="' + esc(own.model || (own.type !== 'openai' ? 'ccna' : '')) + '">' +
      '<div class="btnrow" id="own-find-row"><button class="ghost" id="own-find" type="button">Find my workspaces</button></div>' +
      '<p class="small muted" id="own-find-msg"></p></div></div>' +
      '<div class="card"><label class="row"><input type="checkbox" id="ai-on"' + (c.on ? ' checked' : '') + '> Use online AI in the help chat</label>' +
      '<p class="small muted" id="ai-msg" aria-live="polite"></p>' +
      '<div class="btnrow"><button id="ai-save">Test & save</button><button class="ghost" id="ai-clear">Remove keys</button></div>' +
      '<p class="small muted">Keys are saved only on this phone. They are not in backup files, so add them again on a new phone.</p></div>';
    const $ = (s) => app.$(s, root);
    const msg = $('#ai-msg');
    function sync() {
      const t = $('#ai-which').value;
      const isOwn = t !== 'gemini';
      $('#gem-box').hidden = isOwn;
      $('#own-box').hidden = !isOwn;
      $('#own-find-row').hidden = t !== 'anythingllm';
      $('#own-title').textContent = t === 'anythingllm' ? 'AnythingLLM on your computer' : 'Your own AI';
      $('#own-model-label').textContent = t === 'anythingllm' ? 'Workspace (short name)' : 'Model name';
      $('#own-base').placeholder = t === 'anythingllm' ? 'http://192.168.1.20:3001' : 'http://192.168.1.20:11434/v1';
      // A saved key is never put back on the screen (screen readers and screenshots could expose it).
      $('#own-key').placeholder = own.key && t === own.type ? 'Key saved (hidden) — paste a new one to replace it' : t === 'anythingllm' ? 'Paste the AnythingLLM API key here' : 'Key (leave empty if your AI needs none)';
      $('#own-help').innerHTML = t === 'anythingllm'
        ? '<ol style="padding-left:20px;margin-top:0"><li>In AnythingLLM on your computer: <b>Settings → Admin → General</b> → turn on <b>Enable network discovery</b>, then fully close and reopen AnythingLLM.</li>' +
          '<li><b>Settings → Tools → Developer API</b> → <b>Generate new API key</b>, and copy it to this phone.</li>' +
          '<li>On the computer, run <b>ipconfig</b> and use its <b>IPv4 Address</b>, like <code>http://192.168.1.20:3001</code>. The phone must be on the same Wi-Fi. If Windows asks, allow AnythingLLM on <b>private</b> networks.</li>' +
          '<li><b>Away from home (mobile data):</b> install the free Tailscale app on the computer and on this phone, sign in to both with the same account, and use the computer\'s Tailscale address instead, like <code>http://100.101.102.103:3001</code>. It is a private, encrypted connection — your computer is not opened to the internet.</li>' +
          '<li>Its web search (DuckDuckGo by default, or the search provider you pick in AnythingLLM\'s agent settings) is used to find official pages.</li></ol>'
        : t === 'openai' ? '<p style="margin-top:0">Use the address that ends in <code>/v1</code> (for example Ollama <code>http://computer-address:11434/v1</code>, LM Studio <code>http://computer-address:1234/v1</code>, or an online service\'s https address) and the exact model name it serves.</p>' : '';
      $('#ai-privacy').innerHTML = '<b>Privacy:</b> your question and the matching lesson text are sent to ' +
        (isOwn ? 'your own AI only. If it searches the web, its search words go to its search engine (for example DuckDuckGo). ' : 'Google. On the free plan, Google says it may use this to improve its products. ') +
        '<b>Never type private information about yourself or other people.</b> Everything else in the app stays on this phone.';
    }
    $('#ai-which').addEventListener('change', () => { if ($('#ai-which').value === 'anythingllm' && !$('#own-model').value) $('#own-model').value = 'ccna'; sync(); });
    sync();
    $('#own-find').addEventListener('click', async () => {
      const fm = $('#own-find-msg');
      const o = { type: 'anythingllm', base: ON().normBase($('#own-base').value, 'anythingllm'), key: $('#own-key').value.trim() || (own.type === 'anythingllm' ? own.key : '') };
      if (!ON().okBase(o.base)) { fm.textContent = 'Type the computer\'s address first, like http://192.168.1.20:3001'; return; }
      if (!o.key) { fm.textContent = 'Paste the AnythingLLM API key first.'; return; }
      fm.textContent = 'Asking AnythingLLM…';
      const w = await ON().listWorkspaces(o);
      if (w.list && w.list.length) {
        fm.innerHTML = 'Tap your workspace: ' + w.list.map((x) => '<button type="button" class="chip" data-slug="' + esc(x.slug) + '">' + esc(x.name) + '</button>').join(' ');
        fm.querySelectorAll('[data-slug]').forEach((b) => b.addEventListener('click', () => { $('#own-model').value = b.dataset.slug; fm.textContent = 'Workspace set to ' + b.textContent + '.'; }));
      } else fm.textContent = w.error === 'badkey' ? 'AnythingLLM did not accept that API key.' : w.list ? 'AnythingLLM has no workspaces yet.' : 'Could not reach AnythingLLM at that address (' + w.error + '). Check the address, Wi-Fi and "Enable network discovery".';
    });
    $('#ai-save').addEventListener('click', async () => {
      const onNow = $('#ai-on').checked;
      const t = $('#ai-which').value;
      if (t === 'gemini') {
        const key = $('#ai-key').value.trim() || c.key; // empty box = keep the saved key
        if (onNow && key.length < 20) { msg.textContent = 'Paste your Gemini API key first.'; return; }
        let note = '';
        if (onNow) {
          if (!navigator.onLine) note = 'Offline — the key was saved without a test.';
          else {
            msg.textContent = 'Testing the key…';
            const t = await ON().testKey(key);
            // Only a real "invalid key" answer from Google (or 401) rejects the key; anything else saves it with an honest note.
            const badKey = t.error === 'badkey' || t.error === 401;
            if (!t.ok && badKey) { msg.textContent = 'That key did not work — Google says it is not a valid key. Check that you copied all of it.'; return; }
            note = t.ok ? 'Gemini key works.' : t.error === 429 ? 'The key works but the free limit is used up for now.' : 'Google\'s AI did not answer the test (' + t.error + '); the key was not rejected, so it is saved.';
          }
        }
        ON().save(onNow, key, { type: '' }); // Gemini only; your own AI's details are kept but not used
        app.toast(onNow ? (note || 'Online AI is on (Google Gemini).') : 'Saved. Online AI is off.');
        app.go('#/settings');
        return;
      }
      const o = { type: t, base: ON().normBase($('#own-base').value, t), key: $('#own-key').value.trim() || (t === own.type ? own.key : ''), model: $('#own-model').value.trim() };
      if (!ON().okBase(o.base)) { msg.textContent = 'Type your AI\'s address, like http://192.168.1.20:3001 (http:// works only for addresses on your home network; anything else needs https://).'; return; }
      if (!o.model) { msg.textContent = t === 'anythingllm' ? 'Type the workspace short name (for example ccna).' : 'Type the model name.'; return; }
      if (t === 'anythingllm' && o.key.length < 8) { msg.textContent = 'Paste the AnythingLLM API key.'; return; }
      let note = '';
      if (onNow) {
        msg.textContent = 'Testing your AI… (a computer AI can take up to a minute to wake up)';
        const r = await ON().testOwn(o);
        if (!r.ok && r.error === 'badkey') { msg.textContent = 'Your AI did not accept that API key.'; return; }
        if (!r.ok && r.error === 'workspace') { msg.textContent = 'AnythingLLM has no workspace called "' + o.model + '". Tap Find my workspaces.'; return; }
        if (!r.ok && r.error === 'address') { msg.textContent = 'That address is not allowed.'; return; }
        note = r.ok ? 'Your AI answered.' : r.error === 'network' || r.error === 'timeout' ? 'Could not reach your AI right now (is the computer on, on the same Wi-Fi, with network discovery on?). Saved — the chat will use it when it can reach it.' : 'Your AI did not answer the test (' + r.error + (r.detail ? ': ' + r.detail : '') + '). Saved anyway.';
      }
      ON().save(onNow, c.key, o); // your own AI only; a saved Gemini key is kept but not used
      app.toast(onNow ? (note || 'Online AI is on (your own AI).') : 'Saved. Online AI is off.');
      app.go('#/settings');
    });
    $('#ai-clear').addEventListener('click', () => { ON().save(false, '', null); app.toast('Keys removed. Online AI is off.'); app.route(); });
  };

  // followUpOf: for tests only — how a question is read after a previous one (it does not touch a live chat).
  const followUpOf = (prevQ, q) => { const keep = convo.splice(0); convo.push({ q: prevQ }, { q }); ensureIndex(); const r = resolveFollowUp(q); convo.splice(0); keep.forEach((t) => convo.push(t)); return r; };
  TRAINER.helpbot = { followUpOf, contextDocs: (q) => contextDocs(q, null), itemOf, answer, offlineReply: (q) => offlineReply(q, null), onlinePresentation, wordHits: (q, n) => E.search(ensureIndex(), q, n || 8), loadRef, refHits, refOfflineHtml, refDefinition, refDefinitionHtml, loadLib, libHits, libOfflineHtml, answerSmart: async (q) => answer(q, await queryVec(q)), loadSmart: () => loadSemantic(), semanticState: () => sem.state, ask: (q) => { if (!open) setOpen(true); ask(q); }, open: () => setOpen(true), close: () => setOpen(false) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
