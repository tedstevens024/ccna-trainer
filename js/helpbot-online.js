/* Optional online AI for the help chat (Google Gemini API, free tier).
 *
 * OFF until the user turns it on and pastes their OWN free API key (More → Settings → Online AI helper).
 * The key is kept only on this phone (localStorage), never in backup files and never in the app's code.
 * The AI is told to answer ONLY from the app text we send with the question (lesson sections, key points,
 * skills, abbreviations, app-help answers), and the chat always shows which lessons it used plus their
 * official sources. If the phone is offline, the key is missing/wrong, or anything fails, the chat quietly
 * uses its offline answer instead.
 * Google's free tier may use what is sent to improve Google's products — the settings screen says so.
 */
(function (root, factory) {
  let skill = null;
  try { skill = (typeof module !== 'undefined' && module.exports) ? require('./data/skill.js') : (root.TRAINER && root.TRAINER.skill); } catch (e) { skill = null; }
  const api = factory(skill);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.TRAINER = root.TRAINER || {}; root.TRAINER.helpOnline = api; }
})(typeof self !== 'undefined' ? self : this, function (SK) {
  'use strict';

  const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/';
  // Free-tier models listed on Google's official pricing page (checked 2026-11-23). First that works is used.
  const MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite']; // built-in fallback list
  // Google Search (the official online look-up) is free only on these models — Google's pricing page, checked 2026-11-30:
  // Gemini 2.5 Flash / 2.5 Flash-Lite "Free of charge, up to 500 RPD"; newer Flash models "Not available" on the free tier.
  const WEB_MODELS = ['gemini-2.5-flash', 'gemini-2.5-flash-lite'];
  // Automatic model choice (user rule 2026-11-25): once a week (or when a model is retired) the app asks Google which
  // Gemini models exist and uses the newest free "Flash" and "Flash-Lite" models. The model that answered last is tried
  // first, so a slow or busy model doesn't make every answer wait.
  const KEY = (n) => (SK && SK.key ? SK.key(n) : 'trainer-' + n);
  const K_MODELS = KEY('ai-models'), K_GOOD = KEY('ai-good-model'), WEEK = 7 * 864e5;
  // Stable model names only: "gemini-3.8-flash", "gemini-3.5-flash-lite", or with a numbered suffix ("-001").
  function versionOf(id) { const m = id.match(/^gemini-(\d+)(?:\.(\d+))?-flash(-lite)?(?:-\d{3})?$/); return m ? +m[1] + (+(m[2] || 0)) / 100 : null; }
  const isLite = (n) => /-flash-lite(?:-\d{3})?$/.test(n);
  function pickModels(names) {
    const ok = names.map((n) => String(n).replace(/^models\//, '')).filter((n) => versionOf(n) != null);
    // newest version first; for the same version prefer the plain name over a numbered one
    const best = (lite) => ok.filter((n) => isLite(n) === lite).sort((a, b) => versionOf(b) - versionOf(a) || a.length - b.length)[0];
    return [best(false), best(true)].filter(Boolean);
  }
  // A short fingerprint of the key (never the key itself) so a saved model list belongs to the key that found it.
  function keyTag(key) { let h = 0; for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) | 0; return String(h); }
  async function refreshModels(key, force) {
    const s = store(); let saved = null;
    try { saved = JSON.parse((s && s.getItem(K_MODELS)) || 'null'); } catch (e) { saved = null; }
    if (saved && saved.tag !== keyTag(key)) saved = null;
    if (!force && saved && Date.now() - saved.at < WEEK) return saved.list;
    try {
      const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 8000);
      const names = [];
      let page = '';
      for (let i = 0; i < 5; i++) { // follow the next pages too
        const res = await fetch(ENDPOINT.replace(/models\/$/, 'models') + '?pageSize=1000' + (page ? '&pageToken=' + encodeURIComponent(page) : ''), { headers: { 'x-goog-api-key': key }, signal: ctrl.signal, cache: 'no-store' });
        if (!res.ok) { clearTimeout(t); return saved ? saved.list : null; }
        const data = await res.json();
        (data.models || []).filter((m) => (m.supportedGenerationMethods || []).includes('generateContent')).forEach((m) => names.push(m.name));
        page = data.nextPageToken || ''; if (!page) break;
      }
      clearTimeout(t);
      const list = pickModels(names);
      if (list.length && s) s.setItem(K_MODELS, JSON.stringify({ at: Date.now(), list, tag: keyTag(key) }));
      return list.length ? list : (saved ? saved.list : null);
    } catch (e) { return saved ? saved.list : null; }
  }
  // The weekly list lookup never makes a question wait if a list is already saved: it refreshes in the background.
  const OWN = '__own-ai__'; // stands for the owner's own AI in the model lists below
  async function modelOrder(key, force) {
    { const c = settings(); if (c.own && key === c.key) return [OWN]; } // one AI at a time: your own AI only
    return geminiOrder(key, force);
  }
  async function geminiOrder(key, force) {
    const s = store(); let saved = null;
    try { saved = JSON.parse((s && s.getItem(K_MODELS)) || 'null'); } catch (e) { saved = null; }
    let found;
    if (!force && saved && saved.tag === keyTag(key)) { found = saved.list; if (Date.now() - saved.at >= WEEK) refreshModels(key, true); }
    else found = (await refreshModels(key, force)) || [];
    const all = [...new Set(found.concat(MODELS))];
    let good = null; try { good = JSON.parse((s && s.getItem(K_GOOD)) || 'null'); } catch (e) { good = null; }
    // The model that answered last is tried first for 6 hours only, so a newer or stronger model gets its turn again.
    return good && good.m && Date.now() - good.at < 6 * 3600000 && all.includes(good.m) ? [good.m].concat(all.filter((m) => m !== good.m)) : all;
  }
  function rememberGood(model) { const s = store(); try { if (s) s.setItem(K_GOOD, JSON.stringify({ m: model, at: Date.now() })); } catch (e) { /* ignore */ } }
  // Errors that are not the key's fault: retired model (404), free limit (429), Google server trouble (500-504), too slow.
  // 400/403 that are NOT "invalid key" (e.g. a model this key may not use) also go to the next model.
  const RETRY = (e) => e === 404 || e === 429 || e === 400 || e === 403 || (typeof e === 'number' && e >= 500 && e <= 504) || e === 'timeout'; // stronger model first; lighter one if busy/limited
  const K_ON = KEY('ai-on'), K_KEY = KEY('ai-key');
  const TIMEOUT_MS = 22000;              // per model; at most 2 models per question, so an answer never waits ~45 s+              // the stronger model can take 10-25 s with several official passages
  const NOT_FOUND = 'NOT_IN_APP';
  const OUT_OF_SCOPE = 'OUT_OF_SCOPE';
  // Official domains allowed for verified online CCNA search fallback (matches tools/official_domains.json + .gov/.mil).
  const OFFICIAL_DOMAINS = ['cisco.com', 'netacad.com', 'rfc-editor.org', 'ieee.org', 'ieee802.org', 'iana.org', 'wi-fi.org', 'ansible.com', 'microsoft.com'];
  // For the online web search only government sites named in the prompt count, and community/forum sites on official
  // domains (anyone can post there) never count.
  const WEB_GOV = ['nist.gov', 'cisa.gov', 'oklahoma.gov'];
  const NOT_OFFICIAL_HOSTS = /(^|\.)(community\.cisco\.com|answers\.microsoft\.com|techcommunity\.microsoft\.com|forum\.ansible\.com|discuss\.ansible\.com|groups\.google\.com)$/;
  // For online look-ups of tech/network questions the lessons do not cover: the official documentation of the major
  // network vendors and standards bodies also counts (their own docs about their own products and the standards).
  // Their community, forum, blog and Q&A sites never count (anyone can post there).
  const WEB_VENDOR = ['juniper.net', 'arista.com', 'arubanetworks.com', 'hpe.com', 'redhat.com', 'docs.aws.amazon.com', 'cloud.google.com',
    'kernel.org', 'ietf.org', 'w3.org', 'itu.int', 'docs.fortinet.com', 'docs.paloaltonetworks.com', 'ubuntu.com', 'debian.org'];
  const FORUM_HOST = /(^|\.)(community|communities|forum|forums|discuss|discussions|answers|blog|blogs|support-forums|kb-community)\./;
  const FORUM_PATH = /\/(blog|blogs|community|communities|forum|forums|t5|question|questions|discussion|discussions|thread|threads)(\/|$)/i;
  function isOfficialHost(host, forWeb) {
    host = String(host || '').toLowerCase().replace(/^www\./, '');
    if (!host || NOT_OFFICIAL_HOSTS.test(host)) return false;
    if (forWeb === true && FORUM_HOST.test(host + '.')) return false;
    if (forWeb === true && WEB_VENDOR.some((d) => host === d || host.endsWith('.' + d))) return true;
    if (forWeb !== false && WEB_GOV.some((d) => host === d || host.endsWith('.' + d))) return true;
    if (forWeb === false && (/\.(gov|mil)$/.test(host) || /(^|\.)(state\.)?[a-z]{2}\.us$/.test(host))) return true;
    return OFFICIAL_DOMAINS.some((d) => host === d || host.endsWith('.' + d));
  }
  function isOfficialUrl(url, forWeb) {
    try {
      const u = new URL(String(url || '').trim());
      if (u.protocol !== 'https:') return false;
      // Learning Network question/answer pages are a community forum, not Cisco documentation.
      if (/(^|\.)learningnetwork\.cisco\.com$/.test(u.hostname) && /^\/s\/question\//.test(u.pathname)) return false;
      if (forWeb === true && FORUM_PATH.test(u.pathname)) return false; // community/forum/blog pages on an official site
      return isOfficialHost(u.hostname, forWeb === true ? true : false);
    } catch (e) { return false; }
  }

  const fill = (t) => (SK && SK.fill ? SK.fill(t) : t);
  const chat = (SK && SK.chat) || {};
  const SYSTEM = [
    fill(chat.aiRole || 'You are the help assistant inside a study app.'),
    'The APP TEXT items come from official sources and the app\'s built-in guide; each item says which one in its label: the app\'s lessons, the app tour guide and app help,',
    'the main official reference document (with its official definitions), and official pages saved in the app.',
    'Before answering, read ALL the items and compare what they say. Combine the facts that agree into one clear answer, using every item that helps.',
    fill('Which source wins: for anything the official test covers, the lessons and the official documents from {AUTHORITY} decide.'),
    'If two sources disagree, give the lessons\' answer first and then add one short sentence such as "Another official source says …" — never hide a disagreement and never blend two different numbers into one.',
    fill(chat.aiScope || 'If the question is not about this app\'s subject or using this app, say that it is outside what this app covers.') + ' In that case reply with exactly ' + NOT_FOUND + ' even if a word in it appears in the APP TEXT.',
    'Answer ONLY with information found in the APP TEXT items given with the question. Do not use outside knowledge.',
    'Never add facts, numbers or steps that are not in the APP TEXT.',
    'For questions about using the app, explain which tab, screen and buttons to use, exactly as the APP TEXT describes. Never invent app features.',
    'If the APP TEXT answers only PART of the question, answer that part. Do not suggest that a missing detail exists; just state what the lessons say.',
    'On the line before the USED line, write COVERED: FULL if the APP TEXT fully answers the question, or COVERED: PARTIAL if part of the question is not covered.',
    'Reply with exactly ' + NOT_FOUND + ' and nothing else ONLY if nothing in the APP TEXT is related to the question.',
    'If the question is about a real emergency, tell them to get help right away (call 911), then answer from the APP TEXT if it helps.',
    'Sound like a real person: you may start with a short friendly phrase (for example "Good question!") and end with a short offer to go deeper, but every networking fact must come from the numbered items.',
    'Write for an adult learner: short, kind, plain words, under 150 words. Plain text only — no markdown, no bullet symbols other than "- ".',
    'On the very last line write USED: followed by the numbers of EVERY APP TEXT item you took a fact from, including items that agree with each other, for example USED: 2,5,11',
  ].join('\n');

  const WEB_SYSTEM = [
    fill(chat.aiRole || 'You are the help assistant inside a CCNA study app.'),
    'The learner asked a question that was not fully covered by the app\'s downloaded offline library.',
    'STEP 1 — STRICT CCNA-ONLY GATE: Decide whether the question is about Cisco CCNA 200-301 networking topics, Cisco IOS/IOS XE commands, networking standards (IETF/IEEE/NIST/Wi-Fi Alliance), or earning the CCNA (including in Oklahoma).',
    'If the question is NOT about CCNA networking or the CCNA exam (for example weather, recipes, jokes, sports, medical/legal advice, general trivia), reply with exactly ' + OUT_OF_SCOPE + ' and nothing else.',
    'STEP 2 — OFFICIAL SOURCES ONLY: Use Google Search to cross-reference ONLY credible, official sources: cisco.com (including learningnetwork.cisco.com), rfc-editor.org, ieee.org, ieee802.org, iana.org, nist.gov, cisa.gov, wi-fi.org, docs.ansible.com, learn.microsoft.com, or oklahoma.gov.',
    'When you search, restrict every search to those official sites (for example add site:cisco.com OR site:rfc-editor.org OR site:nist.gov), so every page you use is official.',
    'NEVER rely on blogs, forums (including community.cisco.com and Cisco Learning Network question pages), wikis, YouTube, or test-prep sites. Every page your answer is built from must be official; if a page is not, do not use it. Never invent commands, numbers, or quotes.',
    'If you cannot verify the answer from those official sources, reply with exactly ' + NOT_FOUND + ' and nothing else.',
    'Write for an adult learner: short, kind, plain words, under 150 words. Plain text only — no markdown, no bullet symbols other than "- ".',
    'On the very last line write SOURCES: followed by the exact https:// official URLs you verified, separated by spaces.',
  ].join('\n');

  function store() { try { return window.localStorage; } catch (e) { return null; } }
  // The owner's OWN AI (optional): AnythingLLM on a home computer, or any OpenAI-compatible AI (Ollama, LM Studio,
  // OpenAI, OpenRouter …). It can be used together with a Google Gemini key: own AI answers, Gemini adds Google.
  const K_OWN_TYPE = KEY('ai-own-type'), K_OWN_BASE = KEY('ai-own-base'), K_OWN_KEY = KEY('ai-own-key'), K_OWN_MODEL = KEY('ai-own-model');
  function settings() {
    const s = store();
    let on = false, key = '', ownType = '', ownBase = '', ownKey = '', ownModel = '';
    try {
      on = !!s && s.getItem(K_ON) === '1'; key = (s && s.getItem(K_KEY)) || '';
      ownType = (s && s.getItem(K_OWN_TYPE)) || ''; ownBase = (s && s.getItem(K_OWN_BASE)) || '';
      ownKey = (s && s.getItem(K_OWN_KEY)) || ''; ownModel = (s && s.getItem(K_OWN_MODEL)) || '';
    } catch (e) { /* storage blocked */ }
    let last = ''; try { last = (s && s.getItem(KEY('ai-own-last'))) || ''; } catch (e) { /* ignore */ }
    return { on, key, own: ownType ? { type: ownType, base: ownBase, key: ownKey, model: ownModel } : null,
      ownSaved: { type: ownType || last, base: ownBase, key: ownKey, model: ownModel } };
  }
  /* save(on, geminiKey[, own]) — own = { type: 'anythingllm' | 'openai', base, key, model } or null to remove it. */
  function save(on, key, own) {
    const s = store();
    if (!s) return false;
    try {
      s.setItem(K_ON, on ? '1' : '0');
      const old = s.getItem(K_KEY) || '';
      if (key) s.setItem(K_KEY, String(key).trim()); else s.removeItem(K_KEY);
      if (String(key || '').trim() !== old) s.removeItem(KEY('ai-nosearch')); // a new key may have Google Search: try it again
      if (own !== undefined) {
        if (own && own.type) {
          s.setItem(K_OWN_TYPE, own.type); s.setItem(K_OWN_BASE, normBase(own.base, own.type));
          s.setItem(K_OWN_MODEL, String(own.model || '').trim());
          if (own.key) s.setItem(K_OWN_KEY, String(own.key).trim()); else s.removeItem(K_OWN_KEY);
        } else if (own) { // Gemini chosen: your own AI is switched off, but its details are kept for switching back
          if (s.getItem(K_OWN_TYPE)) s.setItem(KEY('ai-own-last'), s.getItem(K_OWN_TYPE));
          s.removeItem(K_OWN_TYPE);
        } else [K_OWN_TYPE, K_OWN_BASE, K_OWN_KEY, K_OWN_MODEL, KEY('ai-own-last')].forEach((k) => s.removeItem(k));
      }
      return true;
    } catch (e) { return false; }
  }
  /* http:// is allowed only for addresses on the owner's own computer or home network; anything else must be https. */
  function okBase(u) {
    try {
      const x = new URL(String(u || '').trim());
      if (x.protocol === 'https:') return true;
      if (x.protocol !== 'http:') return false;
      const h = x.hostname.replace(/^\[|\]$/g, '');
      // Also a private VPN to the owner's own computer (Tailscale: 100.64.0.0/10 addresses, *.ts.net names; traffic is
      // WireGuard-encrypted inside the tunnel), so the home AI works away from home on mobile data without being public.
      const tailnet = /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(h) || /\.ts\.net$/i.test(h) || /^fd7a:115c:a1e0:/i.test(h);
      return tailnet || h === 'localhost' || h === '::1' || /^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /\.(local|lan|home\.arpa)$/i.test(h);
    } catch (e) { return false; }
  }
  function normBase(u, type) {
    let b = String(u || '').trim().replace(/\/+$/, '');
    if (b && !/^https?:\/\//i.test(b)) b = 'http://' + b;
    if (type === 'anythingllm') b = b.replace(/\/api(\/v1)?(\/openai)?$/i, '');
    return b;
  }
  const ownReady = (c) => !!(c.own && okBase(c.own.base) && c.own.model && (c.own.type !== 'anythingllm' || c.own.key.length >= 8));
  const geminiReady = (c) => c.key.length >= 20;
  function ready() {
    const c = settings();
    return c.on && (c.own ? ownReady(c) : geminiReady(c)) && (typeof navigator === 'undefined' || navigator.onLine !== false); // one AI at a time
  }
  function providerName() {
    const c = settings();
    if (c.own) return c.own.type === 'anythingllm' ? 'Your AnythingLLM AI' : 'Your own AI';
    return 'Google\'s online AI';
  }

  /* Network call that works from the Android app to any address (the app's native HTTP: no browser CORS / mixed-content
     limits), and falls back to fetch in a browser. Never logs headers (they hold the key). */
  async function http(url, opt) {
    opt = opt || {};
    const W = typeof window !== 'undefined' ? window : null;
    const CH = W && W.Capacitor && W.Capacitor.isNativePlatform && W.Capacitor.isNativePlatform() && W.Capacitor.Plugins && W.Capacitor.Plugins.CapacitorHttp;
    const timeout = opt.timeout || 30000;
    if (CH) {
      try {
        const r = await CH.request({ url, method: opt.method || 'GET', headers: opt.headers || {}, data: opt.body === undefined ? undefined : opt.body,
          connectTimeout: 10000, readTimeout: timeout, responseType: 'text' });
        return { status: r.status, text: typeof r.data === 'string' ? r.data : JSON.stringify(r.data), url: r.url || url };
      } catch (e) { return { status: 0, error: /time/i.test(String(e && (e.message || e))) ? 'timeout' : 'network' }; }
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = ctrl ? setTimeout(() => ctrl.abort(), timeout) : null;
    try {
      const r = await fetch(url, { method: opt.method || 'GET', headers: opt.headers || {}, body: opt.body === undefined ? undefined : (typeof opt.body === 'string' ? opt.body : JSON.stringify(opt.body)), signal: ctrl ? ctrl.signal : undefined, cache: 'no-store' });
      return { status: r.status, text: await r.text(), url: r.url || url };
    } catch (e) { return { status: 0, error: e && e.name === 'AbortError' ? 'timeout' : 'network' }; } finally { if (t) clearTimeout(t); }
  }

  /* Fast answers: AnythingLLM's built-in model manager (Lemonade) is shared on the owner's private tailnet at port 8443
     (see "AI Chat Server - On Off.cmd"). Through it the app can switch the model's slow "thinking" off — Qwen3.5 9B then
     answers in about a second instead of 4–6 minutes — while using exactly the model AnythingLLM has loaded. The web
     search still goes through AnythingLLM's agent. If the fast route cannot be reached, the normal route is used. */
  const fastCache = {};
  async function fastInfo(own) {
    let base = '';
    try { const u = new URL(own.base); u.port = '8443'; u.pathname = ''; base = u.toString().replace(/\/+$/, ''); } catch (e) { return null; }
    const hit = fastCache[base];
    if (hit && Date.now() - hit.at < 5 * 60000) return hit.info;
    let info = null;
    const r = await http(base + '/api/v1/health', { headers: { Accept: 'application/json' }, timeout: 8000 });
    if (r.status === 200) { try { const d = JSON.parse(r.text); if (d && d.model_loaded) info = { base, model: d.model_loaded }; } catch (e) { info = null; } }
    fastCache[base] = { at: Date.now(), info };
    return info;
  }
  async function callFast(info, prompt, system, temp) {
    const r = await http(info.base + '/api/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, timeout: 120000,
      body: { model: info.model, temperature: typeof temp === 'number' ? temp : 0.2, max_tokens: 700, stream: false, enable_thinking: false, chat_template_kwargs: { enable_thinking: false },
        messages: (system ? [{ role: 'system', content: system }] : []).concat([{ role: 'user', content: prompt }]) } });
    if (r.status !== 200) return { error: r.status || r.error || 'network' };
    let text = '';
    try { text = (((JSON.parse(r.text).choices || [])[0] || {}).message || {}).content || ''; } catch (e) { return { error: 'empty' }; }
    text = String(text).replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    return text ? { text, links: [] } : { error: 'empty' };
  }

  /* One answer from the owner's own AI. tool === 'web' lets AnythingLLM use its agent tools (e.g. its web search). */
  async function callOwn(own, prompt, system, tool, temp) {
    if (own.type === 'anythingllm' && tool !== 'web') {
      const info = await fastInfo(own);
      if (info) { const f = await callFast(info, prompt, system, temp); if (!f.error) return f; fastCache[info.base] = { at: Date.now(), info: null }; }
    }
    const auth = own.key ? { Authorization: 'Bearer ' + own.key } : {};
    const json = Object.assign({ 'Content-Type': 'application/json', Accept: 'application/json' }, auth);
    let r;
    if (own.type === 'anythingllm') {
      r = await http(own.base + '/api/v1/workspace/' + encodeURIComponent(own.model) + '/chat', { method: 'POST', headers: json, timeout: 150000,
        body: { message: (system ? 'INSTRUCTIONS (follow exactly):\n' + system + '\n\n' : '') + prompt, mode: tool === 'web' ? 'automatic' : 'chat',
          sessionId: 'ccna-trainer-' + Date.now() + '-' + Math.floor(Math.random() * 1e6), reset: false } });
    } else {
      r = await http(own.base + '/chat/completions', { method: 'POST', headers: json, timeout: 150000,
        body: { model: own.model, temperature: 0.2, stream: false, messages: (system ? [{ role: 'system', content: system }] : []).concat([{ role: 'user', content: prompt }]) } });
    }
    if (!r.status) return { error: r.error || 'network' };
    if (r.status === 401 || r.status === 403) return { error: 'badkey' };
    if (r.status < 200 || r.status >= 300) return { error: r.status, detail: String(r.text || '').replace(/\s+/g, ' ').slice(0, 140) };
    let data = null; try { data = JSON.parse(r.text); } catch (e) { return { error: 'empty' }; }
    let text = own.type === 'anythingllm' ? (data.textResponse || '') : (((data.choices || [])[0] || {}).message || {}).content || '';
    if (own.type === 'anythingllm' && data.error && data.error !== 'null' && !text) return { error: 'model', detail: String(data.error).slice(0, 140) };
    text = String(text).replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    if (!text) return { error: 'empty' };
    // Web addresses AnythingLLM attached to the reply (its agent's sources/citations), not only those in the AI's words.
    const links = urlsIn(JSON.stringify(own.type === 'anythingllm' ? (data.sources || []) : (data.citations || data.search_results || [])).replace(/\\\//g, '/'));
    return { text, links };
  }
  /* AnythingLLM: the workspaces this key can use (so the owner can pick one instead of typing its short name). */
  async function listWorkspaces(own) {
    const r = await http(normBase(own.base, 'anythingllm') + '/api/v1/workspaces', { headers: { Authorization: 'Bearer ' + own.key, Accept: 'application/json' }, timeout: 15000 });
    if (!r.status) return { error: r.error || 'network' };
    if (r.status === 401 || r.status === 403) return { error: 'badkey' };
    if (r.status !== 200) return { error: r.status };
    try { return { list: (JSON.parse(r.text).workspaces || []).map((w) => ({ slug: w.slug, name: w.name || w.slug })) }; } catch (e) { return { error: 'empty' }; }
  }

  /* items: [{ label, text }] — the app text the AI may use. */
  function buildPrompt(question, items, header, maxChars, history) {
    const lines = items.map((it, i) => '[' + (i + 1) + '] (' + it.label + ') ' + String(it.text).replace(/\s+/g, ' ').slice(0, maxChars || 700));
    // Earlier turns of this chat: only so "it", "that" or "what about IPv6?" can be understood. Facts still come only
    // from the numbered items.
    const hist = (Array.isArray(history) ? history : []).filter((t) => t && t.q).slice(-2)
      .map((t) => 'Learner: ' + String(t.q).slice(0, 200) + (t.a ? '\nYou: ' + String(t.a).replace(/\s+/g, ' ').slice(0, 300) : '')).join('\n');
    return (hist ? 'EARLIER IN THIS CHAT (only to understand the new question; never a source of facts):\n' + hist + '\n\n' : '') +
      (header || 'APP TEXT') + ':\n' + lines.join('\n') + '\n\nQUESTION: ' + String(question).slice(0, 1200);
  }


  /* Small models add things the sources never say: an empty "Another official source says -", or a lead-in such as
     "According to Cisco official documentation and other reliable sources," that claims sources it did not use. */
  function tidyAnswer(text) {
    return String(text || '').split(/\n+/).map((line) => line.split(/(?<=[.!?])\s+/).filter((sen) => {
      const m = sen.match(/^another (official )?source says[:,]?\s*-?\s*/i);
      if (!m) return true;
      const rest = sen.slice(m[0].length);
      return (rest.match(/[a-z][a-z0-9+/-]{3,}/gi) || []).length >= 3;
    }).map((sen) => sen.replace(/^(according to|based on|as stated (in|by)|per) [^,.]{3,90}, /i, (all) => '').replace(/^([a-z])/, (c) => c.toUpperCase())).join(' ')).filter((l) => l.trim()).join('\n').trim();
  }

  /* Returns { text, used: [0-based indexes] }, { notFound: true } when the AI says the app does not cover it,
   * or { error: 'citation' } when the answer has no valid USED citation. Citation formats such as
   * "USED: 1,3", "Used: [1, 3].", and "USED 2" are accepted; missing, malformed, or out-of-range
   * citations fail closed so unsupported AI text is never shown as a sourced answer. */
  function parseReply(raw, count) {
    let text = String(raw || '').trim();
    if (!text) return null;
    if (/^\W*NOT_IN_APP\W*$/i.test(text) || (text.indexOf(NOT_FOUND) !== -1 && text.length < 40)) return { notFound: true };
    const hadNotFound = text.indexOf(NOT_FOUND) !== -1;
    text = text.replace(new RegExp(NOT_FOUND, 'g'), '').trim();
    // A reply that OPENS by saying the texts don't cover it ("The provided texts do not mention metformin…") is a
    // not-found, even though the model wrote a sentence instead of NOT_IN_APP — so the chat moves on to the next source.
    // Only when nothing real follows: "The lessons do not list it by weight. For adults, … 120/80." is still an answer.
    if (/^\W*(the\s+)?(provided\s+|given\s+)?(texts?|app\s+texts?|lessons?|information|sources?)\s+(provided\s+|given\s+)?(do(es)?\s+not|do(es)?n['’]t|did\s+not|contains?\s+no)\s*(mention|contain|include|cover|say|discuss|provide|address|list|give|describe|information)/i.test(text)) {
      const rest = text.replace(/(?:^|\n)[ \t*_]*(covered|used)[ \t*_]*:?[^\n]*/ig, '')
        .split(/(?<=[.!?])\s+/).slice(1)
        .filter((sen) => !/(ask (your )?(instructor|teacher)|call 911|consult|talk to|check with)/i.test(sen))
        .join(' ').trim();
      if (rest.length < 25) return { notFound: true };
    }
    // Same when the admission comes later ("The provided text mentions X, but it does not explain how BGP chooses…"):
    // drop every sentence that only says the texts fall short; if almost nothing real is left, it is a not-found.
    const ADMIT = /\b(provided|given|these|the)\s+(app\s+)?(texts?|pages?|sources?|passages?|information|lessons?|excerpts?|documents?)\b[^.!?]*\b(do(es)?\s+not|do(es)?n['’]t|did\s+not|cannot|can['’]t|contains?\s+no|only)\b[^.!?]*\b(explain|mention|contain|include|cover|say|discuss|provide|address|list|give|describe|detail|answer|information|mentions?)\b/i;
    const ADMIT2 = /\bnot\s+(explicitly\s+|directly\s+|clearly\s+|specifically\s+)?(covered|mentioned|stated|included|found|described|explained)\b[^.!?]*\b(provided|given|app|lessons?)\b/i;
    if (ADMIT2.test(text)) {
      text = text.split('\n').map((line) => line.split(/(?<=[.!?])[ \t]+/).filter((sen) => !ADMIT2.test(sen)).join(' ')).filter((l) => l.trim()).join('\n').trim();
      if (!text.replace(/(?:^|\n)[ \t*_]*(covered|used)[ \t*_]*:?[^\n]*/ig, '').trim()) text = NOT_FOUND;
    }
    if (text === NOT_FOUND) return { notFound: true };
    if (ADMIT.test(text)) {
      const body = text.replace(/(?:^|\n)[ \t*_]*(covered|used)[ \t*_]*:?[^\n]*/ig, '');
      const real = body.split(/(?<=[.!?])\s+/).filter((sen) => sen.trim() && !ADMIT.test(sen) && !/\bmentions?\b[^.!?]*\b(but|however)\b/i.test(sen)).join(' ').trim();
      if (real.length < 60) return { notFound: true };
    }
    // "COVERED: PARTIAL" (any position, any case) is noted on the answer.
    let partial = false;
    text = text.replace(/(?:^|\n)[ \t*_]*covered[ \t*_]*:?[ \t*_]*(full|partial)[ \t*_.]*(?=\n|$)/ig, (all, k) => { if (/partial/i.test(k)) partial = true; return ''; }).trim();
    let used = [];
    const m = text.match(/(?:^|\n)[ \t*_]*used[ \t*_]*:?[ \t*_]*\[?([0-9][0-9,\s and]*)\]?\.?[ \t*_]*$/i);
    if (!m) return { error: 'citation' };
    const nums = (m[1].match(/\d+/g) || []).map(Number);
    if (!nums.length || nums.some((n) => n < 1 || n > count)) return { error: 'citation' };
    used = Array.from(new Set(nums.map((n) => n - 1)));
    text = text.slice(0, m.index).trim();
    text = text.replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '').trim();
    // Drop sentences like "The lessons do not list blood pressure by weight." — they suggest a missing number
    // exists. Kept only if nothing else would be left.
    const MISSING = /(^|[.!?]\s+|\n)\s*(the\s+)?(lessons?|app|text|app text)\s+(do(es)?\s+not|do(es)?n['’]t)\s+(list|give|include|cover|mention|say|provide|show)[^.!?\n]*[.!?]?/gi;
    const trimmed = text.replace(MISSING, (all, lead) => (lead && lead.trim() ? lead.replace(/\s+$/, ' ') : '')).replace(/\s{2,}/g, ' ').trim();
    if (trimmed.length >= 25) text = trimmed;
    text = text.replace(/^(hello|hi|hey)( there)?[!,.]\s*/i, '');   // no chatty greeting before the answer
    // Nothing real left (e.g. "NOT_IN_APP" plus a USED line): the app texts do not answer it, so try the web search.
    // Item numbers like "[1]" or "According to [2] (Lesson …)," mean nothing to the learner: the sources are shown below.
    text = text.replace(/\baccording to (?:item\s*)?\[\d+\](?:\s*\([^)]*\))?(?:\s*and[^,]*\[\d+\](?:\s*\([^)]*\))?)?,?\s*/gi, '').replace(/\s*\[\d+(?:\s*[,-]\s*\d+)*\]/g, '').replace(/^\s*([a-z])/, (m, ch) => ch.toUpperCase()).trim();
    text = tidyAnswer(text);
    if (!text || (hadNotFound && text.length < 60)) return { notFound: true };
    const out = { text: text.slice(0, 1500), used: Array.from(new Set(used)) };
    if (partial) out.partial = true;
    return out;
  }

  function parseWebReply(raw, groundingChunks, groundingSupports) {
    let text = String(raw || '').trim();
    if (!text) return null;
    if (/^\W*OUT_OF_SCOPE\W*$/i.test(text) || (text.indexOf(OUT_OF_SCOPE) !== -1 && text.length < 40)) return { outOfScope: true };
    if (/^\W*NOT_IN_APP\W*$/i.test(text) || (text.indexOf(NOT_FOUND) !== -1 && text.length < 40)) return { notFound: true };
    // Only pages Google Search actually returned count (groundingChunks). URLs the model writes itself are never trusted:
    // a model can invent a believable cisco.com address. Every page the answer was built from must be an official,
    // non-forum source; if any is not, the whole answer is refused.
    const found = new Map();
    let unofficial = 0;
    const okIdx = new Set();
    (Array.isArray(groundingChunks) ? groundingChunks : []).forEach((ch, idx) => {
      const w = ch && ch.web ? ch.web : ch;
      if (!w) return;
      const url = String(w.uri || w.url || '');
      // Google returns redirect links; its `title` is then the site's domain (e.g. "cisco.com"). Judge that domain.
      const viaRedirect = /^https:\/\/vertexaisearch\.cloud\.google\.com\/grounding-api-redirect\//.test(url);
      const site = viaRedirect ? String(w.title || '').trim().toLowerCase() : url;
      const ok = viaRedirect ? isOfficialHost(site) : isOfficialUrl(url, true);
      if (!ok) { unofficial++; return; }
      okIdx.add(idx);
      if (!found.has(url)) found.set(url, { title: viaRedirect ? site : (w.title || url), url });
    });
    // Drop the model's own "SOURCES:" line — it is not evidence.
    text = text.replace(/(?:^|\n)[ \t*_]*sources?[ \t*_]*:?[ \t*_]*([^\n]+)$/i, '').trim();
    text = text.replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '').trim();
    const sources = Array.from(found.values()).slice(0, 4);
    if (sources.length && unofficial && Array.isArray(groundingSupports) && groundingSupports.length) {
      // Some pages Google found were not official. Keep ONLY the sentences Google says were built from official pages
      // (every page behind that sentence official); everything else is dropped. Too little left = refused.
      const keep = []; const used = new Set();
      groundingSupports.forEach((sp) => {
        const ids = (sp && sp.groundingChunkIndices) || []; const seg = String((sp && sp.segment && sp.segment.text) || '').trim();
        if (seg && ids.length && ids.every((i) => okIdx.has(i)) && keep.indexOf(seg) === -1) { keep.push(seg); ids.forEach((i) => used.add(i)); }
      });
      const kept = keep.join(' ').replace(/\*\*|__|`/g, '').trim();
      const srcs = Array.from(used).sort((a, b) => a - b).map((i) => { const w = groundingChunks[i].web || groundingChunks[i]; const u = String(w.uri || w.url || ''); return found.get(u); }).filter(Boolean)
        .filter((x, k, a) => a.indexOf(x) === k).slice(0, 4);
      if (kept.length >= 80 && srcs.length) return { text: kept.slice(0, 1500), sources: srcs, trimmed: true };
      return { error: 'unofficial' };
    }
    if (!sources.length || unofficial) return { error: 'unofficial' };
    if (!text) return null;
    return { text: text.slice(0, 1500), sources };
  }

  async function callModel(model, key, prompt, system, useSearch) {
    if (model === OWN) { const c = settings(); return c.own ? callOwn(c.own, prompt, system, useSearch === 'web' ? 'web' : '') : { error: 'off' }; }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), useSearch ? 40000 : TIMEOUT_MS) : null; // reading official pages takes longer
    try {
      const payload = {
        systemInstruction: { parts: [{ text: system || SYSTEM }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 4096 }, // room for the model's thinking + the answer
      };
      if (useSearch === 'pages') payload.tools = [{ url_context: {} }];
      else if (useSearch) payload.tools = [{ google_search: {} }];
      const res = await fetch(ENDPOINT + encodeURIComponent(model) + ':generateContent', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined,
        cache: 'no-store',
      });
      if (!res.ok) {
        // Only Google's own "invalid key" answer means the key is wrong; other 400/403s are about the model.
        let body = ''; try { body = await res.text(); } catch (e) { /* ignore */ }
        // Google's own short reason (quota name, limit value or message) — never contains the key.
        const metric = (body.match(/"quotaMetric"\s*:\s*"([^"]+)"/) || [])[1];
        const limit = (body.match(/"quotaValue"\s*:\s*"?(\d+)/) || [])[1];
        const msg = (body.match(/"message"\s*:\s*"([^"]{0,160})/) || [])[1];
        const detail = metric ? metric.split('/').pop() + (limit != null ? ' limit ' + limit : '') : (msg || '');
        return { error: (res.status === 400 || res.status === 403) && /API_KEY_INVALID|API key not valid|API key expired/i.test(body) ? 'badkey' : res.status, detail };
      }
      const data = await res.json();
      const cand = (data.candidates || [])[0] || {};
      const parts = (cand.content || {}).parts || [];
      const text = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
      const chunks = (cand.groundingMetadata && cand.groundingMetadata.groundingChunks) || [];
      const supports = (cand.groundingMetadata && cand.groundingMetadata.groundingSupports) || [];
      const um = cand.urlContextMetadata || cand.url_context_metadata || {};
      const pages = (um.urlMetadata || um.url_metadata || []).map((x) => ({ url: x.retrievedUrl || x.retrieved_url || '', status: x.urlRetrievalStatus || x.url_retrieval_status || '' }));
      if (!text.trim()) return { error: cand.finishReason === 'SAFETY' ? 'safety' : 'empty' };
      return { text, chunks, supports, pages };
    } catch (e) {
      return { error: e && e.name === 'AbortError' ? 'timeout' : 'network' };
    } finally { if (timer) clearTimeout(timer); }
  }

  /* Verified official online look-up (CCNA-only, official sites only). Google Search is tried only while the key can use
     it (Google's free tier has no search on current models); otherwise the free "read these pages" route is used. */
  const K_NOSEARCH = KEY('ai-nosearch');
  /* extra = official pages the app already knows are about this topic (the sources behind the closest lessons). */
  async function askWeb(question, extra) {
    extra = (Array.isArray(extra) ? extra : []).filter((u) => isOfficialUrl(u, true) && !/\.pdf($|\?)/i.test(u)).slice(0, 6);
    const c = settings();
    if (!ready()) return { error: 'off' };
    if (c.own) return askOwnPages(question, c, extra);
    const tried = [];
    const s = store();
    let noSearch = null; try { noSearch = JSON.parse((s && s.getItem(K_NOSEARCH)) || 'null'); } catch (e) { noSearch = null; }
    if (!(noSearch && noSearch.tag === keyTag(c.key) && Date.now() - noSearch.at < WEEK)) {
      const prompt = 'CCNA QUESTION: ' + String(question).slice(0, 1200);
      const order = [...new Set(WEB_MODELS.concat(await modelOrder(c.key)))].slice(0, 3);
      let blocked = 0;
      for (const model of order) {
        const r = await callModel(model, c.key, prompt, WEB_SYSTEM, true);
        if (r.error) tried.push(model + ' search: ' + r.error + (r.detail ? ' (' + r.detail + ')' : ''));
        if (r.error === 404 || r.error === 429 || r.error === 403 || r.error === 400) { blocked++; continue; }
        if (RETRY(r.error)) continue;
        if (r.error) break;
        const w = parseWebReply(r.text, r.chunks, r.supports);
        if (w && (w.text || w.outOfScope)) return w;
        break; // search worked but found nothing official: try reading official pages instead
      }
      // Every model refused search (no search on this key's plan): stop spending tries on it for a week.
      if (blocked === order.length) { try { s && s.setItem(K_NOSEARCH, JSON.stringify({ tag: keyTag(c.key), at: Date.now() })); } catch (e) { /* ignore */ } }
    }
    const p = await askPages(question, c.key, extra);
    if (p && p.error && tried.length) p.tried = tried.concat(p.tried || []);
    return p;
  }

  /* Free route: the AI names official pages, Google reads them (URL context, free tier), and the answer is kept only
     when at least one OFFICIAL page was really read and the answer comes from it. */
  const PICK_SYSTEM = [
    'You help a CCNA study app find official pages.',
    'STEP 1: If the question is NOT about networking (any level, including topics beyond the CCNA such as BGP, MPLS, VXLAN or data centers), computers and IT technology, Cisco or other network vendors\' products, networking standards (IETF/IEEE/NIST/Wi-Fi Alliance) or earning the CCNA, reply with exactly ' + OUT_OF_SCOPE + ' and nothing else.',
    'STEP 2: Otherwise list up to 3 exact https:// addresses of OFFICIAL pages most likely to answer it, one per line, nothing else.',
    'Allowed sites only: cisco.com (documentation, not community.cisco.com), rfc-editor.org (for RFCs use https://www.rfc-editor.org/rfc/rfcNNNN.html), ieee.org, ieee802.org, iana.org, nist.gov, cisa.gov, wi-fi.org, docs.ansible.com, learn.microsoft.com.',
    'Prefer RFCs and Cisco configuration guides you are sure exist. If you know no official page, reply with exactly ' + NOT_FOUND + '.',
  ].join('\n');
  const PAGES_SYSTEM = [
    fill(chat.aiRole || 'You are the help assistant inside a CCNA study app.'),
    'Read the official pages listed in the message with your URL tool and answer the CCNA question ONLY from what those pages say. Never add facts from memory; never invent commands, numbers or quotes.',
    'If the pages could not be read or do not answer the question, reply with exactly ' + NOT_FOUND + ' and nothing else.',
    'Write for an adult learner: short, kind, plain words, under 150 words. Plain text only — no markdown, no bullet symbols other than "- ".',
    'On the very last line write USED: followed by the exact page addresses you used, separated by spaces.',
  ].join('\n');
  function parsePagesReply(raw, pages) {
    let text = String(raw || '').trim();
    if (!text) return null;
    if (/^\W*OUT_OF_SCOPE\W*$/i.test(text)) return { outOfScope: true };
    if (text.indexOf(NOT_FOUND) !== -1 && text.replace(new RegExp(NOT_FOUND, 'g'), '').replace(/(?:^|\n)[ \t*_]*used[^\n]*/ig, '').trim().length < 60) return { notFound: true };
    // Only pages Google really read count — never the addresses the model writes.
    const read = (Array.isArray(pages) ? pages : []).filter((p) => /SUCCESS/i.test(p.status) && isOfficialUrl(p.url, true));
    if (!read.length) return { error: 'unofficial' };
    const usedLine = (text.match(/(?:^|\n)[ \t*_]*used[ \t*_]*:?([^\n]*)$/i) || [])[1] || '';
    text = text.replace(/(?:^|\n)[ \t*_]*used[ \t*_]*:?[^\n]*$/i, '').replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '').trim();
    if (text.length < 25) return { notFound: true };
    const norm = (u) => String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/[#?].*$/, '').replace(/\/$/, '').toLowerCase();
    const cited = read.filter((p) => usedLine && usedLine.toLowerCase().indexOf(norm(p.url)) !== -1);
    const srcs = (cited.length ? cited : read).slice(0, 4).map((p) => { let h = ''; try { h = new URL(p.url).hostname.replace(/^www\./, ''); } catch (e) { h = p.url; } return { title: h + ' — ' + norm(p.url).split('/').slice(1).join('/').slice(0, 60), url: p.url }; });
    return { text: text.slice(0, 1500), sources: srcs, viaPages: true };
  }
  async function askPages(question, key, extra) {
    const tried = [];
    const order = (await modelOrder(key)).slice(0, 2);
    for (const model of order) {
      const pick = await callModel(model, key, 'CCNA QUESTION: ' + String(question).slice(0, 1200), PICK_SYSTEM);
      if (pick.error) { tried.push(model + ': ' + pick.error + (pick.detail ? ' (' + pick.detail + ')' : '')); if (RETRY(pick.error)) continue; return { error: pick.error, tried }; }
      if (/^\W*OUT_OF_SCOPE\W*$/i.test(pick.text.trim())) return { outOfScope: true };
      const urls = [...new Set((pick.text.match(/https:\/\/[^\s<>"')\]]+/g) || []).map((u) => u.replace(/[.,;]+$/, '')).concat(extra || []))].filter((u) => isOfficialUrl(u, true)).slice(0, 6);
      if (!urls.length) return { notFound: true };
      const r = await callModel(model, key, 'CCNA QUESTION: ' + String(question).slice(0, 1200) + '\nOFFICIAL PAGES:\n' + urls.join('\n'), PAGES_SYSTEM, 'pages');
      if (r.error) { tried.push(model + ' pages: ' + r.error + (r.detail ? ' (' + r.detail + ')' : '')); if (RETRY(r.error)) continue; return { error: r.error, tried }; }
      const out = parsePagesReply(r.text, r.pages);
      if (out && out.text) rememberGood(model);
      return out || { notFound: true };
    }
    return { error: 'model', tried };
  }

  /* Ask the AI. Returns { text, used } | { error } | null (not answerable from app text). */
  async function ask(question, items, history, opts) {
    const c = settings();
    if (!ready()) return { error: 'off' };
    const detail = !!(opts && opts.detail);
    // A small home AI has a small memory: send it fewer, shorter items (a few more when the learner asked for detail).
    const prompt = c.own ? buildPrompt(question, items.slice(0, detail ? 8 : 6), 'APP TEXT', detail ? 900 : 700, history) : buildPrompt(question, items, 'APP TEXT', 1000, history);
    // Small models follow the LAST instruction best: repeat the required citation line at the very end.
    const REMIND = detail
      ? '\n\nThe learner did not fully understand the short answer. Explain it again step by step in simple, everyday words, using one concrete example that is in the items (up to 10 short sentences). Then on the very last line write USED: and the numbers of the items you used.'
      : '\n\nAnswer the QUESTION in a few short sentences, then on the very last line write USED: and the numbers of the items you used.';
    const system = detail ? SYSTEM.replace('under 150 words', 'under 260 words; the learner asked for a fuller, step-by-step explanation with an example') : SYSTEM;
    let last = null, retired = false;
    for (const model of (await modelOrder(c.key)).slice(0, 2)) {
      let r = await callModel(model, c.key, model === OWN ? prompt + REMIND : prompt, system);
      if (r.error === 404) retired = true;
      if (RETRY(r.error)) { last = r; continue; } // retired, over its free limit, Google server trouble (5xx) or too slow: try the next
      if (r.error) return r;
      rememberGood(model);
      if (retired) refreshModels(c.key, true); // a model was retired: look up the current list for next time
      const out = parseReply(r.text, items.length);
      if (model === OWN && out && out.text) out.text = onTopic(out.text, question);
      if (out && out.text) out.text = leadFix(out.text, topicWord(question));
      // Own AI: show only answers whose facts are in the items it cited; otherwise treat as "not in the app".
      if (model === OWN && out && out.error === 'citation') { // one retry with a firmer reminder
        const again = await callModel(model, c.key, prompt + REMIND + ' Do not forget the USED line.', system);
        const o2 = again.error ? null : parseReply(again.text, items.length);
        if (o2 && o2.text && !o2.error) {
          o2.text = onTopic(o2.text, question);
          const u2 = o2.used.map((i) => items[i]).filter(Boolean);
          if (o2.text && supported(o2.text, u2)) return o2;
          const k2 = o2.text ? keepSupported(o2.text, u2, false, topicWord(question)) : null;
          if (k2) { o2.text = k2.text; return o2; }
        }
        return { notFound: true, unsupported: true };
      } // small models often skip the USED line: look it up on official pages instead
      if (model === OWN && out && out.text && !supported(out.text, out.used.map((i) => items[i]).filter(Boolean))) {
        const k = keepSupported(out.text, out.used.map((i) => items[i]).filter(Boolean), false, topicWord(question));
        if (!k) return { notFound: true, unsupported: true };
        out.text = k.text;
      }
      return out;
    }
    if (retired) refreshModels(c.key, true);
    return last || { error: 'model' };
  }


  /* Owner's own AI: official pages are FOUND by the AI's own web search (e.g. DuckDuckGo in AnythingLLM) and — when a
     Gemini key is saved too — by Google (Gemini with Google Search when the key's plan has it, else Gemini naming pages).
     The APP then downloads each official page itself and the AI must answer only from that downloaded text, so the
     answer is official whatever AI or search engine is used. */
  const OWN_PICK = [
    'You help a CCNA study app find OFFICIAL web pages. Search the web if you can.',
    'STEP 1: If the question is NOT about networking (any level, including topics beyond the CCNA such as BGP, MPLS, VXLAN or data centers), computers and IT technology, Cisco or other network vendors\' products, networking standards (IETF/IEEE/NIST/Wi-Fi Alliance) or earning the CCNA, reply with exactly ' + OUT_OF_SCOPE + ' and nothing else.',
    'STEP 2: Otherwise reply with up to 3 exact https:// addresses of official pages that answer it, one per line, nothing else.',
    'Allowed sites only: cisco.com documentation (not community.cisco.com), rfc-editor.org (RFCs as https://www.rfc-editor.org/rfc/rfcNNNN.html), ieee.org, ieee802.org, iana.org, nist.gov, cisa.gov, wi-fi.org, docs.ansible.com, learn.microsoft.com.',
  ].join('\n');
  const PAGE_SYSTEM = [
    fill(chat.aiRole || 'You are the help assistant inside a CCNA study app.'),
    'The WEB PAGE TEXT items were downloaded by the app from web pages: official documentation (Cisco, IETF RFCs, IEEE …) and other sites such as tutorials. Each item says which.',
    'Prefer facts that official pages state or that two or more items agree on. Ignore anything only one non-official item claims.',
    'Sound like a real person: you may start with a short friendly phrase (for example "Good question!") and end with a short offer to go deeper, but every networking fact must come from the numbered items.',
    'Write short sentences, one fact each. You may explain in your own simple words, but keep every fact, number and command exactly as the items say. Do not say which sources you used in the text and do not start with "According to".',
    'If the question asks how something is chosen, an order, steps or a process, and the items list them, give EVERY step in the same order as the items (you may use up to 180 words for this). Never skip, merge or reorder steps.',
    'Answer the question ONLY with facts found in those items. Do not use outside knowledge. Never invent commands, numbers or steps.',
    'If the items do not answer the question, reply with exactly ' + NOT_FOUND + ' and nothing else.',
    'Write for an adult learner: short, kind, plain words a beginner understands, under 100 words (shorten long explanations to the main points, but keep every number and command exact). Plain text only — no markdown, no bullet symbols other than "- ".',
    'On the very last line write USED: followed by the numbers of every item you took a fact from, for example USED: 1,3',
  ].join('\n');
  const STOPQ = new Set('the a an and or of to in on for is are was be how what which who why when where does do did can could should would with from by at as it its this that these those about into than then there their your you i me my we our'.split(' '));
  function pageText(html) {
    return String(html || '').replace(/<(script|style|noscript|svg|nav|footer|header)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr|pre)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(x[0-9a-f]+|\d+);/gi, (m, n) => String.fromCharCode(n[0] === 'x' || n[0] === 'X' ? parseInt(n.slice(1), 16) : +n))
      .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  }
  /* The passages of a page that share the most words with the question. */
  function bestPassages(text, question, n) {
    // Long words are matched by their stem ("feasibility" also finds "feasible", "selection" finds "select").
    const qw = Array.from(new Set((String(question).toLowerCase().match(/[a-z0-9][a-z0-9+.-]*/g) || []).filter((w) => w.length > 2 && !STOPQ.has(w))
      .map((w) => (w.length > 7 ? w.slice(0, Math.max(6, w.length - 5)) : w))));
    if (!qw.length) return [];
    // Everyday words → the words technical pages use ("how does BGP choose the best path" → "route selection", "preferred").
    const ALIAS = { choose: ['select', 'decision'], chooses: ['select', 'decision'], pick: ['select'], picks: ['select'], decide: ['decision', 'select'],
      best: ['prefer', 'selection'], path: ['route'], paths: ['routes'], work: ['operat'], works: ['operat'], fast: ['speed'], slow: ['latency'],
      broken: ['fail'], fix: ['troubleshoot'], troubleshoot: ['debug', 'verify'], flapping: ['flap'], difference: ['differ', 'compar'] };
    qw.slice().forEach((w) => (ALIAS[w] || []).forEach((a) => { if (!qw.includes(a)) qw.push(a); }));
    const must = Array.from(new Set((String(question).match(/\b(?:[A-Z][A-Z0-9]{1,7}|\d+(?:\.\d+)*[a-zA-Z]+|[a-zA-Z]+\d[\w.]*)\b/g) || []).map((w) => w.toLowerCase()))).filter((w) => !STOPQ.has(w));
    const parts = []; const lines = text.split('\n'); let cur = '';
    lines.forEach((l) => { if ((cur + ' ' + l).length > 1100) { if (cur) parts.push(cur); cur = l.slice(0, 1600); } else cur = (cur + ' ' + l).trim(); });
    if (cur) parts.push(cur);
    const count = (low, w) => { let c = 0, i = low.indexOf(w); while (i !== -1 && c < 4) { c++; i = low.indexOf(w, i + w.length); } return c; };
    return parts.map((p) => {
      const low = p.toLowerCase();
      const present = qw.filter((w) => low.indexOf(w) !== -1).length;
      // How often the question's words appear (capped), favouring passages written in sentences over page menus.
      let s = qw.reduce((t, w) => t + count(low, w) * (w.length > 4 ? 2 : 1), 0);
      const sentences = (p.match(/[a-z)][.:;](\s|$)/g) || []).length;
      s *= Math.min(1, 0.3 + sentences / 6);
      if (/skip to (content|search|footer)|log in to save|cookie/i.test(p)) s *= 0.2;
      // Reference lists ("[RFC2281] Li, T., … March 1998") and tables of contents mention every term but teach nothing.
      if ((p.match(/\[\s*(RFC|I-D\.)?\s*[A-Z0-9.-]{2,}\s*\]|\bRFC \d{3,4}\s*,\s*[A-Z][a-z]+ \d{4}|\bet al\.|\.{5,}/g) || []).length >= 2) s *= 0.1;
      return { p, s, present, low };
    }).map((x, i, all) => Object.assign(x, { i, p: (x.p + ' ' + (all[i + 1] ? all[i + 1].p : '')).slice(0, 1600) })) // a list often runs on into the next part; i = its place on the page
      // The question's technical terms ("BGP", "OSPF", "802.1Q" — typed in capitals or with digits) must be in the passage,
      // so a page that only shares words like "best" or "path" (a sales page) never counts.
      .filter((x) => x.present >= Math.min(2, qw.length) && x.s > 0 && must.every((m) => x.low.indexOf(m) !== -1 || x.p.toLowerCase().indexOf(m) !== -1))
      .sort((a, b) => b.s - a.s).slice(0, n || 3).map(({ p, s, present, i }) => ({ p, s, present, i }));
  }
  const urlsIn = (t) => [...new Set((String(t || '').match(/https:\/\/[^\s<>"')\]]+/g) || []).map((u) => u.replace(/[.,;:]+$/, '')))];
  async function geminiFind(question, c) {
    // Google Search (when the key's plan allows it) gives Google's own result pages; otherwise Gemini names pages.
    const out = []; const q = 'CCNA QUESTION: ' + String(question).slice(0, 1200);
    const order = (await geminiOrder(c.key)).slice(0, 1);
    for (const m of order) {
      const s = store(); let noSearch = null; try { noSearch = JSON.parse((s && s.getItem(K_NOSEARCH)) || 'null'); } catch (e) { noSearch = null; }
      if (!(noSearch && noSearch.tag === keyTag(c.key) && Date.now() - noSearch.at < WEEK)) {
        const r = await callModel(m, c.key, q + '\nList the official pages you found, one https:// address per line.', WEB_SYSTEM, true);
        if (r.error === 429 || r.error === 404 || r.error === 403 || r.error === 400) { try { s && s.setItem(K_NOSEARCH, JSON.stringify({ tag: keyTag(c.key), at: Date.now() })); } catch (e) { /* ignore */ } }
        else if (!r.error) {
          if (/^\W*OUT_OF_SCOPE\W*$/i.test(r.text.trim())) return { outOfScope: true };
          (r.chunks || []).forEach((ch) => { const w = ch && ch.web ? ch.web : ch; if (w && w.uri && isOfficialHost(String(w.title || '').toLowerCase())) out.push(w.uri); });
          urlsIn(r.text).forEach((u) => out.push(u));
        }
      }
      const p = await callModel(m, c.key, q, PICK_SYSTEM);
      if (!p.error) { if (/^\W*OUT_OF_SCOPE\W*$/i.test(p.text.trim())) return { outOfScope: true }; urlsIn(p.text).forEach((u) => out.push(u)); }
      else return { urls: out, err: p.error + (p.detail ? ' (' + p.detail + ')' : '') };
    }
    return { urls: out };
  }
  /* Wikipedia look-up for a technical topic: one request (search + the top article's plain text). Returns its passages
     that fit the question and the RFC numbers it mentions most. Nothing personal is sent: only the topic words. */
  function topicWord(question) {
    const m = String(question || '').split(' — ')[0].trim().match(/^(?:what|who)(?:'s|\s+(?:is|are))\s+(an?\s+|the\s+)?(.{2,40}?)\s*[?.!]*$/i);
    if (!m || /\b(it|that|this|they)\b/i.test(m[2])) return '';
    return ((m[1] || '').trim() ? m[1].trim().replace(/^./, (c) => c.toUpperCase()) + ' ' : '') + m[2].trim();
  }
  function wikiQuery(question) {
    // "What is BGP used for — explain it in more detail": search the topic part, never the instruction or a bare "why".
    const parts = String(question || '').split(' — ').filter((x) => !/^explain it in more detail/i.test(x.trim()));
    let q = (parts.length > 1 && parts[parts.length - 1].split(/\s+/).length < 4 ? parts[0] : parts[parts.length - 1] || '')
      .replace(/^(?:hey|hi|ok(?:ay)?|so|and|but)[,!]?\s+/i, '')
      .replace(/^(?:what|how|why|when|where|which|who)(?:'s|\s+(?:is|are|does|do|did|can|would|should|was|were))?\s+(?:an?\s+|the\s+)?/i, '')
      .replace(/^(?:can you |could you |please )?(?:explain|describe|tell me about|define)\s+(?:an?\s+|the\s+)?/i, '')
      .replace(/\b(?:used for|use(?:d)?|work|works|working|mean|means|do|does|in networking|in the ccna world|for the exam|for ccna|exactly|actually)\b/gi, ' ')
      .replace(/[?!,]+/g, ' ').replace(/\.(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim(); // keeps "802.1X", "2.4 GHz"
    if (!q) return '';
    if (/^[A-Z0-9.+\/-]{2,10}$/.test(q)) q += ' network'; // a bare acronym ("VRF", "MPLS") is ambiguous outside networking
    return q.slice(0, 120);
  }
  async function wikiLookup(question) {
    const none = { items: [], rfcs: [], refs: [], url: '' };
    try {
      const q = wikiQuery(question);
      if (!q) return none;
      const r = await http('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&generator=search&gsrlimit=1&prop=extracts%7Cinfo%7Cextlinks&ellimit=200&inprop=url&explaintext=1&exlimit=1&gsrsearch=' + encodeURIComponent(q),
        { headers: { Accept: 'application/json', 'Api-User-Agent': 'CCNA-Trainer-study-app/1.0 (personal study tool)' }, timeout: 10000 });
      if (r.status !== 200) return none;
      const p = ((JSON.parse(r.text).query || {}).pages || [])[0];
      if (!p || !p.extract) return none;
      // The article must be about the question: its title shares a word with it (not "Air conditioning" for "VRF").
      const tw = new Set(String(p.title).toLowerCase().match(/[a-z0-9.+]+/g) || []);
      const qw = String(question).toLowerCase().match(/[a-z0-9.+]+/g) || [];
      const acr = String(p.extract.slice(0, 400)).match(/\(([A-Z][A-Za-z0-9.+-]{1,10})\)/g) || [];
      // …and the article must be about technology (so 'what is love' never gets an answer from the 'Love' article).
      const techy = /\b(network|networking|protocol|computer|computing|software|hardware|internet|router|routing|switch|packet|data|server|standard|IEEE|IETF|Cisco|operating system|processor|memory|wireless|encryption|security|interface|device|technology)\b/i.test(String(p.extract).slice(0, 1500));
      const fits = techy && (qw.some((w) => w.length >= 3 && tw.has(w)) || acr.some((a) => qw.includes(a.slice(1, -1).toLowerCase())));
      if (!fits) return none;
      const url = p.fullurl || ('https://en.wikipedia.org/wiki/' + encodeURIComponent(String(p.title).replace(/ /g, '_')));
      // The article's opening paragraph is its plain definition ("BGP is a standardized exterior gateway protocol …"): always kept, first.
      const lead = String(p.extract).split(/\n\s*\n|\n==/)[0].replace(/\s+/g, ' ').trim().slice(0, 900);
      const picked = bestPassages(p.extract, question, 3).filter((x) => x.p.slice(0, 60) !== lead.slice(0, 60));
      const items = (lead.length > 80 ? [{ p: lead, s: 99 }] : []).concat(picked).slice(0, 3).map((x) => ({ label: 'Web page (en.wikipedia.org): ' + p.title, text: x.p, url,
        host: 'en.wikipedia.org', official: false, trusted: true, full: String(p.extract).slice(0, 80000), title: 'en.wikipedia.org — ' + p.title, s: x.s }));
      const n = {};
      (p.extract.match(/\bRFC\s?\d{3,4}\b/g) || []).forEach((m) => { const k = m.replace(/\D/g, ''); n[k] = (n[k] || 0) + 1; });
      const rfcs = Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 2).map((k) => 'https://www.rfc-editor.org/rfc/rfc' + k + '.html');
      // The article's own references on reliable official sites (Cisco, RFC Editor/IETF, IEEE, NIST, Microsoft …): downloaded
      // too, so what Wikipedia says can be confirmed by a second website.
      const refs = [...new Set((p.extlinks || []).map((x) => String(x.url || x['*'] || '').replace(/^\/\//, 'https://')).filter((u) => /^https:\/\//.test(u) && isOfficialUrl(u, true) && !/\.pdf($|\?)/i.test(u)))].slice(0, 3);
      return { items, rfcs, refs, url };
    } catch (e) { return none; }
  }

  /* NetworkLessons.com (owner's wish 2026-12-01): picks up to 2 articles from the shipped ADDRESS list
     (js/data/nl-index.js, built by tools/build_nl_index.py) whose address words match the question. Only those pages are
     downloaded, when asked — the site's search and API are never used (its robots.txt disallows them). Not official:
     its facts must also be on a second website (crossVerified), like any tutorial site. */
  function nlLookup(question) {
    let N = null;
    try { N = (typeof window !== 'undefined' && window.TRAINER && window.TRAINER.nlIndex) || (typeof require === 'function' ? require('./data/nl-index.js') : null); } catch (e) { N = null; }
    if (!N || !N.paths) return [];
    const q = wikiQuery(question).replace(/ network$/, '').toLowerCase();
    const words = Array.from(new Set((q.match(/[a-z0-9.+]{2,}/g) || []).filter((w) => !STOPQ.has(w) && !GENERIC.has(w) && w !== 'difference' && w !== 'between')));
    if (!words.length) return [];
    const acr = (String(question).match(/\b[A-Z][A-Z0-9]{1,7}\b/g) || []).map((w) => w.toLowerCase());
    const scored = N.paths.map((p) => {
      const toks = p.toLowerCase().split(/[\/-]+/).filter(Boolean);
      const has = (w) => toks.includes(w) || (w.length >= 5 && toks.some((t) => t.startsWith(w.slice(0, Math.max(5, w.length - 2)))));
      const hit = words.filter(has).length;
      // basics first: an introduction / explained article, never a packet-capture or a narrow example page
      const intro = toks.some((t) => /^(introduction|intro|explained|basics|overview)$/.test(t)) ? 1 : 0;
      const niche = toks.some((t) => /^(packet|captures|example|examples|lab|filter)$/.test(t)) ? 1 : 0;
      return { p, hit, rank: hit + intro * 0.6 - niche * 0.4, ok: acr.every(has), len: toks.length };
    }).filter((x) => x.ok && x.hit >= Math.max(1, Math.ceil(words.length * 0.6)));
    scored.sort((a, b) => b.rank - a.rank || a.len - b.len);
    return scored.slice(0, 2).map((x) => N.base + x.p);
  }

  async function msLearnLookup(question) {
    try {
      const q = wikiQuery(question).replace(/ network$/, '');
      if (!q) return [];
      const r = await http('https://learn.microsoft.com/api/search?locale=en-us&%24top=4&search=' + encodeURIComponent(q), { headers: { Accept: 'application/json' }, timeout: 8000 });
      if (r.status !== 200) return [];
      const qw = (q.toLowerCase().match(/[a-z0-9.+]{3,}/g) || []).filter((w) => !GENERIC.has(w));
      return (JSON.parse(r.text).results || []).filter((x) => x && x.url && x.title && qw.some((w) => String(x.title).toLowerCase().indexOf(w) !== -1))
        .slice(0, 2).map((x) => String(x.url));
    } catch (e) { return []; }
  }

  async function askOwnPages(question, c, extra) {
    const tried = [];
    const q = 'CCNA QUESTION: ' + String(question).slice(0, 1200);
    const isGoogle = (u) => /^https:\/\/vertexaisearch\.cloud\.google\.com\/grounding-api-redirect\//.test(u);
    const okWeb = (u) => /^https:\/\//i.test(u) && !BLOCKED_SITE.test(u) && !/\.pdf($|\?)/i.test(u);
    const isOff = (u) => isGoogle(u) || isOfficialUrl(u, true);
    const seen = new Set(); let tries = 0, got = 0;

    // Downloads pages IN PARALLEL (5 at a time, 10 s each) and keeps the passages that fit the question.
    async function fetchItems(urls, maxPages) {
      const list = [...new Set(urls)].filter((u) => (isGoogle(u) || okWeb(u)) && !seen.has(u.replace(/[#?].*$/, ''))).slice(0, maxPages);
      const out = [];
      for (let i = 0; i < list.length; i += 5) {
        const batch = await Promise.all(list.slice(i, i + 5).map(async (u) => {
          tries++;
          const r = await http(u, { headers: { Accept: 'text/html,text/plain' }, timeout: 10000 });
          return { u, r };
        }));
        batch.forEach(({ u, r }) => {
          const finalUrl = r.url || u;
          if (r.status === 200) got++;
          const key = finalUrl.replace(/[#?].*$/, '');
          if (r.status !== 200 || !okWeb(finalUrl) || seen.has(key)) return;
          seen.add(key); seen.add(u.replace(/[#?].*$/, ''));
          let host = ''; try { host = new URL(finalUrl).hostname.replace(/^www\./, ''); } catch (e) { host = finalUrl; }
          const official = isOfficialUrl(finalUrl, true);
          const title = pageText((String(r.text).match(/<title[^>]*>([^<]{3,140})<\/title>/i) || [])[1] || host).replace(/\s+/g, ' ').trim();
          const whole = pageText(r.text);
          // A question about an order, steps or a choice: a list's FIRST step must be there too, so the earliest matching
          // part of the page is always included (its later steps often score higher and push it out).
          const cand = bestPassages(whole, question, 6).map((x) => Object.assign(x, { pos: x.i }));
          const top = cand.slice(0, 3);
          if (/\b(choose|chooses|chosen|select|selection|pick|decide|order|steps?|process|sequence|algorithm|first|priority)\b/i.test(question)) {
            const early = cand.slice().sort((x, y) => x.pos - y.pos)[0];
            if (early && !top.includes(early)) top[top.length - 1] = early;
          }
          top.forEach((x) => out.push({ pos: x.pos, label: (official ? 'Official page' : 'Web page') + ' (' + host + '): ' + title, text: x.p, url: finalUrl,
            host, official, title: (official ? '🏛️ ' : '') + host + ' — ' + title.slice(0, 70), s: x.s * (official ? 1.5 : 1), full: whole.slice(0, 80000) }));
        });
      }
      return out;
    }

    // The AI answers only from the text the app downloaded; then the app checks every sentence (see supported /
    // crossVerified). Returns the answer, or { fail } with the reason.
    // STRICT retry (owner: fewer "could not verify" answers): zero randomness, and stay close to the pages' wording.
    const STRICT = PAGE_SYSTEM + '\nSTRICT MODE: use only sentences you can copy or closely reword from the items. Leave out any detail, number or example you are not sure the items say. Shorter is fine.';
    async function answerFrom(items, strict) {
      const perHost = {};
      const picked = items.slice().sort((x, y) => (y.s || 0) - (x.s || 0)).filter((it) => (perHost[it.host] = (perHost[it.host] || 0) + 1) <= 3).slice(0, 7);
      // Same page together, in the page's own order (steps and ordered lists keep their real order); the page with the
      // best passage first.
      const best = {}; picked.forEach((it) => { const k = it.url || it.host; best[k] = Math.max(best[k] || 0, it.s || 0); });
      const use = picked.slice().sort((x, y) => (best[y.url || y.host] - best[x.url || x.host]) || String(x.url || x.host).localeCompare(String(y.url || y.host)) || ((x.pos || 0) - (y.pos || 0)));
      if (!use.length) return { fail: 'nopassages' };
      let r = await callOwn(c.own, buildPrompt(question, use, 'WEB PAGE TEXT', 1400), strict ? STRICT : PAGE_SYSTEM, undefined, strict ? 0 : undefined);
      if (r.error) return { fail: 'error', error: r.error, detail: r.detail };
      let p = parseReply(r.text, use.length);
      if (p && p.error === 'citation') { // one more try with a reminder of the required last line
        const again = await callOwn(c.own, buildPrompt(question, use, 'WEB PAGE TEXT', 1400) + '\n\nREMEMBER: the very last line must be USED: followed by the item numbers you used, for example USED: 1', strict ? STRICT : PAGE_SYSTEM, undefined, strict ? 0 : undefined);
        if (!again.error) p = parseReply(again.text, use.length);
      }
      if (!p || p.notFound) return { fail: 'notfound', count: use.length };
      if (p.error) return { fail: 'citation' };
      // A small model may add its own expansion in brackets ("RD (Route Destination)"): keep only brackets the pages say.
      // The AI read short passages but may explain with any fact from the same pages (owner's rule: own words, accurate):
      // every check below compares against the WHOLE text of the pages it cited, never against anything else.
      const wholeOf = (it) => (it && it.full ? Object.assign({}, it, { text: it.full }) : it);
      const citedText = p.used.map((i) => (use[i] ? (use[i].full || use[i].text) : '')).join(' ').toLowerCase();
      p.text = p.text.replace(/\s*\(([^()]{3,60})\)/g, (all, inner) => (citedText.indexOf(inner.toLowerCase().trim()) !== -1 ? all : ''));
      const usedItems = p.used.map((i) => wholeOf(use[i])).filter(Boolean);
      items = items.map(wholeOf);
      // A small AI often takes a fact from one downloaded page but cites another: a sentence also counts when it is in ANY
      // page the app downloaded for this question (still only real pages the app fetched itself).
      if (!supported(p.text, usedItems) && !supported(p.text, items)) {
        const k = keepSupported(p.text, usedItems, false, topicWord(question)) || keepSupported(p.text, items, false, topicWord(question));
        if (!k) return { fail: 'unsupported' };
        p.text = k.text;
      }
      let agreeHosts = null;
      // Owner's rule 2026-12-01: Wikipedia counts as a source on its own (trusted), like an official page.
      if (!usedItems.every((it) => it.official || it.trusted)) {
        const cv = crossVerified(p.text, items);
        if (cv.ok) agreeHosts = cv.hosts;
        else { const k = keepSupported(p.text, items, true, topicWord(question)); if (!k || !k.hosts.size) return { fail: 'unverified' }; p.text = k.text; agreeHosts = k.hosts; }
      }
      // A Wikipedia answer: look for a second website that says the same (owner's wish 2026-12-01) — then it is shown
      // as confirmed by two websites.
      if (!agreeHosts && usedItems.some((it) => it.trusted)) {
        const strict = crossVerified(p.text, items.map((it) => (it.trusted ? Object.assign({}, it, { trusted: false }) : it)));
        if (strict.ok && strict.hosts.size >= 2) agreeHosts = strict.hosts;
      }
      p.text = leadFix(p.text, topicWord(question));
      const srcs = [];
      const addSrc = (it) => { if (it && !srcs.some((x) => x.url === it.url)) srcs.push({ title: it.title, url: it.url }); };
      usedItems.forEach(addSrc);
      if (agreeHosts) items.filter((it) => agreeHosts.has(it.host)).forEach(addSrc);
      return { text: p.text, sources: srcs.slice(0, 5), viaPages: true, checkedByApp: true, crossChecked: !!agreeHosts && agreeHosts.size >= 2, wiki: usedItems.some((it) => it.trusted) };
    }

    // 1) The AI's own web search (AnythingLLM's agent, slow: its model "thinks" first) starts NOW, in the background.
    // 1b) At the same time the app looks the topic up itself (Wikipedia's public search API — built for apps): the
    //     article's passages, and the RFC standards it names (downloaded from rfc-editor.org as the official second
    //     source). Wikipedia is not official, so each of its facts must also be on a second website (crossVerified).
    const wikiPromise = wikiLookup(question);
    const msPromise = msLearnLookup(question);
    const pickPromise = (async () => {
      let pick = await callOwn(c.own, q, OWN_PICK, 'web');
      // A small model sometimes fumbles its tool format ("The agent model failed to respond"): try once more.
      if (!pick.error && !(pick.links || []).length && /failed to respond|does not match the expected/i.test(pick.text)) pick = await callOwn(c.own, q, OWN_PICK, 'web');
      return pick;
    })();

    // 2) Meanwhile: the official pages behind the closest lessons (Cisco guides, RFCs …), downloaded in parallel. If they
    //    answer the question and pass every check, the answer is shown right away — no waiting for the web search.
    let itemsA = [];
    if ((extra || []).length) {
      itemsA = await fetchItems(extra, 5);
      if (itemsA.length) {
        let a = await answerFrom(itemsA);
        if (!a.text && /unsupported|unverified|citation/.test(a.fail || '')) a = await answerFrom(itemsA, true);
        if (a.text) return a;
      }
    }

    // 3) Otherwise wait for the web search and use what it found (official pages first, then other sites such as
    //    tutorials or forums — owner's rule 2026-12-01: their facts must also be on a second website).
    // The AI's own web search gets at most 40 s (a slow search must not keep the learner waiting): after that the app
    // goes on with what its own look-ups found.
    const pickCapped = Promise.race([pickPromise, new Promise((res) => setTimeout(() => res({ error: 'slow', text: '', links: [] }), 40000))]);
    const [pick, wiki, ms] = await Promise.all([pickCapped, wikiPromise, msPromise]);
    let found = [];
    if (pick.error) tried.push(providerName() + ': ' + pick.error + (pick.detail ? ' (' + pick.detail + ')' : ''));
    else {
      found = urlsIn(pick.text).concat(pick.links || []);
      // A small AI sometimes calls a real tech question "out of scope" ("how does a CPU cache work"): when the app's own
      // look-up found a matching technical article, the question is answered from it instead.
      if (/out[\s_]*of[\s_]*scope/i.test(pick.text) && !found.some((u) => isOfficialUrl(u, true)) && !itemsA.length && !wiki.items.length) return { outOfScope: true };
      if (!found.length && !wiki.items.length) tried.push(providerName() + ' found no pages' + (/failed to respond/i.test(pick.text) ? ' (its web search tool failed)' : ''));
    }
    if (wiki.url) seen.add(wiki.url.replace(/[#?].*$/, ''));
    const ordered = found.filter(isOff).concat(wiki.rfcs, wiki.refs, ms, nlLookup(question), found.filter((u) => !isOff(u)).slice(0, 6));
    const itemsB = await fetchItems(ordered, 8);
    const items = itemsA.concat(wiki.items, itemsB);
    if (!items.length) {
      if (tried.length && !found.length && !(extra || []).length) return { error: pick.error, tried };
      return { notFound: true, why: (!found.length && !(extra || []).length ? 'no pages were suggested' + (tried.length ? ' — ' + tried.join('; ') : '') : got ? 'the pages found did not contain the words of the question' : 'the pages could not be downloaded (' + tries + ' tried)') };
    }
    let b = itemsB.length || wiki.items.length ? await answerFrom(items) : { fail: 'nopassages' };
    if (!b.text && /unsupported|unverified|citation/.test(b.fail || '')) b = await answerFrom(items, true);
    if (b.text) return b;
    if (b.fail === 'error') return { error: b.error, tried: tried.concat([String(b.error) + (b.detail ? ' (' + b.detail + ')' : '')]) };
    if (b.fail === 'citation') return { error: 'citation' };
    if (b.fail === 'unsupported') return { error: 'unsupported' };
    if (b.fail === 'unverified') return { error: 'unverified', why: 'an answer was found, but not every fact in it could be confirmed on a second website, so it was not shown' };
    return { notFound: true, why: 'the AI said the pages it was given do not answer it (' + Math.min(6, items.length) + ' passages from ' + seen.size + ' pages)' };
  }


  // Sites with no readable text for the app (video, social media behind sign-in).
  const BLOCKED_SITE = /^https:\/\/([a-z0-9-]+\.)*(youtube\.com|youtu\.be|facebook\.com|instagram\.com|tiktok\.com|pinterest\.[a-z.]+|x\.com|twitter\.com|linkedin\.com)(\/|$)/i;
  // Sentence-level check: an answer sentence counts as found in a text only if ONE sentence of that text has its numbers,
  // every acronym it uses (DAI, DHCP, 802.1Q …) and most of its meaningful words. (Words spread over different sentences
  // let a small model glue two true facts into one false one, e.g. "DAI also stops rogue DHCP servers".)
  const ACRO = /\b(?:[A-Z][A-Z0-9+-]{1,9}|\d+(?:\.\d+)+[a-z]*)\b/g;
  function splitSents(text) { return String(text || '').split(/(?<=[.!?])\s+|\n+|\s+[–•]\s+/).map((x) => ' ' + x.toLowerCase().replace(/[^a-z0-9.+/-]+/g, ' ') + ' ').filter((x) => x.length > 12); }

  /* Friendly conversation (openers/closers) carries no networking fact, so it does not need a source. Only short
     sentences that start like chat and contain no numbers or acronyms count. */
  const CHATTER = /^(great|good|nice|sure|absolutely|of course|happy to help|glad you asked|let's|let me|here's|here is|in short|short answer|simply put|think of it|hope (this|that) helps|want me to|would you like|feel free|you've got|no problem|that's a great|that is a great|good question|great question|keep (it )?up|you're doing|nice work|ask me|any time|anytime)\b/i;
  /* Owner's rule (2026-12-01): the AI may explain in its own words, shorten and reorder, as long as it stays accurate.
     So each sentence is checked on its own: a sentence whose facts are in the sources stays, one that is not is
     dropped. byHost: also each kept fact must be on two websites (or one official page). Returns { text, hosts } or
     null when too little survives (under 70%, unless at least 3 verified facts and half of them). */
  /* After a sentence was removed, the next one may lean on it ("Instead, …", "It routes …" when "OSPF is …" was
     removed): drop the leftover linking word, and give a leading "It"/"This" its subject back (the question's topic). */
  const LINKER = /^(instead|however|also|so|therefore|thus|then|additionally|moreover|furthermore|in addition|as a result|because of this|for this reason|in contrast|on the other hand)\s*,?\s+/i;
  function smooth(sen, subject, firstFact) {
    let t = sen.replace(LINKER, '');
    if (subject && /^(it|this)\s+(?!is\s+why\b)/i.test(t)) t = t.replace(/^(it|this)\b/i, subject);
    else if (firstFact && /^(it|this|they|these)\b/i.test(t) && !subject) return t.charAt(0).toUpperCase() + t.slice(1);
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  /* The first real sentence of an answer must name its subject ("Good question! It routes …" → "OSPF routes …"). */
  function leadFix(text, subject) {
    if (!subject) return text;
    let done = false;
    return String(text).split(/\n/).map((line) => line.split(/(?<=[.!?])\s+/).map((sen) => {
      if (done || sen.length <= 3 || isChatter(sen)) return sen;
      done = true;
      return /^(it|this)\s+(?!is\s+why\b)/i.test(sen) ? sen.replace(/^(it|this)\b/i, subject) : sen;
    }).join(' ')).join('\n');
  }
  function keepSupported(answer, items, byHost, subject) {
    const out = [], hosts = new Set();
    let facts = 0, kept = 0, dropped = false, anyFact = false;
    String(answer).split(/\n+/).forEach((line) => {
      const keep = [];
      line.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean).forEach((sen) => {
        if (sen.length <= 3 || isChatter(sen)) { keep.push(sen); return; }
        facts++;
        let ok = supported(sen, items);
        if (ok && byHost) { const cv = crossVerified(sen, items); ok = cv.ok; if (ok) cv.hosts.forEach((h) => hosts.add(h)); }
        if (ok) { kept++; keep.push(dropped || !anyFact ? smooth(sen, dropped || !anyFact ? subject : '', !anyFact) : sen); anyFact = true; dropped = false; }
        else dropped = true;
      });
      if (keep.length) out.push(keep.join(' '));
    });
    // Every sentence shown is verified either way; the share only guards against a choppy, mostly-invented answer:
    // at least 70% must pass, or at least 3 verified facts AND at least half of them.
    if (!kept || (facts > 1 && kept < 2)) return null;
    if (kept / facts < 0.7 && !(kept >= 3 && kept / facts >= 0.5)) return null;
    return { text: out.join('\n'), hosts };
  }
  function isChatter(sen) {
    const t = String(sen || '').trim();
    if (!CHATTER.test(t) || /\d/.test(t) || t.split(/\s+/).length > 18) return false;
    // an offer or question back to the learner ("Want me to go deeper on OSPF timers?") states no fact, even with a topic name
    return /\?$/.test(t) || !(t.match(ACRO) || []).length;
  }
  function sentenceFound(sen, srcSents, ctx) {
    ctx = ' ' + String(ctx || '').toLowerCase().replace(/[^a-z0-9.+/-]+/g, ' ') + ' '; // the page titles: what the pages are about
    const low = sen.toLowerCase();
    const nums = (low.match(/\d+(?:\.\d+)*/g) || []).filter((n) => !/^[1-9]$/.test(n));
    const acros = [...new Set((sen.match(ACRO) || []).map((a) => a.toLowerCase()))];
    const words = (low.match(/[a-z][a-z0-9+/-]{3,}/g) || []).filter((w) => !GENERIC.has(w));
    if (words.length < 2 && !nums.length && !acros.length) return true;
    if (isChatter(sen)) return true;
    const has = (t, w) => t.indexOf(' ' + w) !== -1 || t.indexOf(' ' + w.replace(/(es|s|ed|ing)$/, '')) !== -1;
    return srcSents.some((t) => nums.every((n) => t.indexOf(n) !== -1) && acros.every((a) => has(t, a) || has(ctx, a)) &&
      (!words.length || words.filter((w) => has(t, w)).length / words.length >= 0.5));
  }

  // A long answer sentence is checked clause by clause ("…, such as …", "…; …"), so a faithful paraphrase is not
  // rejected just because no single source sentence has all of it. Each clause must still be found in ONE sentence.
  function clauses(sen) {
    const parts = String(sen).split(/,\s+(?:such as|including|for example|like|which|so|and|but|while)\s+|;\s+|\s+—\s+|:\s+/i).map((x) => x.trim()).filter((x) => (x.match(/[a-z][a-z0-9+/-]{3,}/gi) || []).length >= 2 || /\d/.test(x) || /\b[A-Z]{2,}/.test(x));
    return parts.length ? parts : [sen];
  }
  function claimFound(sen, srcSents, ctx) { return sentenceFound(sen, srcSents, ctx) || clauses(sen).every((cl) => sentenceFound(cl, srcSents, ctx)); }
  /* Owner's rule: a fact from a non-official page counts only if a SECOND, different website (or an official page) says
     it too: every sentence of the answer must be found (sentence by sentence) on two websites, or on one official page. */
  function crossVerified(answer, items) {
    const byHost = {};
    items.forEach((it) => { const h = (byHost[it.host] = byHost[it.host] || { official: false, sents: [], ctx: '' }); h.official = h.official || !!it.official || !!it.trusted; h.sents = h.sents.concat(splitSents(it.text)); h.ctx += ' ' + (it.label || ''); });
    const hosts = new Set();
    const sents = String(answer).split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter((x) => x.length > 3);
    for (const sen of sents) {
      const agree = Object.keys(byHost).filter((h) => claimFound(sen, byHost[h].sents, byHost[h].ctx));
      if (!(agree.length >= 2 || agree.some((h) => byHost[h].official))) return { ok: false };
      agree.forEach((h) => hosts.add(h));
    }
    return { ok: true, hosts };
  }


  /* A small home AI tacks on sentences copied from unrelated items ("Another official source says: The skills it
     builds …" for a question about ports). Keep only sentences that share a meaningful word with the question or with
     the first sentence of the answer, and never the "Another source says" pattern. */
  function onTopic(text, question) {
    const stem = (w) => w.toLowerCase().replace(/(ies|es|s|ed|ing)$/, '');
    const words = (x) => (String(x).match(/[a-z][a-z0-9+/-]{2,}/gi) || []).map(stem).filter((w) => !GENERIC.has(w) && w.length > 2);
    const qw = new Set(words(question));
    const sents = String(text).split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter(Boolean)
      .filter((sen) => !/^another (official )?source (says|states|notes)/i.test(sen));
    if (!sents.length) return '';
    const lead = sents.find((x) => !isChatter(x)) || sents[0];
    const first = new Set(words(lead));
    const kept = sents.filter((sen) => sen === lead || isChatter(sen) || words(sen).some((w) => qw.has(w) || first.has(w)));
    return kept.join(' ').trim();
  }
  /* A small home AI may ignore "answer only from the text". So its answer is shown only when its facts are really in
     the items it cited: every number must appear there, and almost all of each sentence's meaningful words too. */
  const GENERIC = new Set(('also uses used using based factors information provided source sources official says said another according lesson lessons item items text app ' +
    'answer question chooses choose choosing best main also however therefore called known following takes take into account important example these those their there which while where when what that this with from have has will would could should into about other such each every more most only same than then them they very just like make makes made does done being been were your youre learner learners').split(' '));
  function supported(answer, items) {
    // A fact may span two NEIGHBOURING sentences of the same page ("Prefer the lowest origin type. Note: IGP is lower than
    // EGP …"); facts from far-apart places are still never glued together.
    // Only when the second sentence CONTINUES the first ("Note: …", "This …", "It …", "For example …") — two sentences
    // about different subjects ("DAI checks ARP …" / "DHCP snooping drops …") are never joined.
    const CONT = /^(?:note\b|notes?:|this\b|that\b|these\b|those\b|it\b|its\b|they\b|such\b|for example|e\.g\.|i\.e\.|in other words|otherwise\b|however\b)/i; // (sentences arrive lower-cased: continuation WORDS only)
    const withPairs = (ss) => ss.concat(ss.slice(1).map((x, i) => (CONT.test(x.trim()) || /^note/i.test(x.trim()) ? ss[i] + ' ' + x : null)).filter(Boolean));
    const srcSents = items.reduce((a, it) => a.concat(withPairs(splitSents(it.text)), splitSents(it.label)), []);
    const answerSents = String(answer).split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter((x) => x.length > 3);
    if (answerSents.some((sen) => !claimFound(sen, srcSents, items.map((it) => it.label || '').join(' ')))) return false;
    const src = ' ' + items.map((it) => String(it.text || '') + ' ' + String(it.label || '')).join(' ').toLowerCase().replace(/[^a-z0-9.+/-]+/g, ' ') + ' ';
    const sents = String(answer).split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter((x) => x.length > 3 && !isChatter(x));
    let all = 0, hit = 0;
    for (const sen of sents) {
      const low = sen.toLowerCase();
      for (const n of (low.match(/\d+(?:\.\d+)*/g) || [])) if (n.length && src.indexOf(n) === -1 && !/^[1-9]$/.test(n)) return false; // a number not in the sources
      const words = (low.match(/[a-z][a-z0-9+/-]{3,}/g) || []).filter((w) => !GENERIC.has(w));
      if (!words.length) continue;
      const found = words.filter((w) => src.indexOf(' ' + w) !== -1 || src.indexOf(w.replace(/(es|s|ed|ing)$/, '')) !== -1).length;
      if (words.length >= 3 && found / words.length < 0.6) return false; // a sentence mostly made of words the sources never use
      all += words.length; hit += found;
    }
    return all === 0 || hit / all >= 0.75;
  }

  /* Quick check from the settings screen: does this key work? Google server trouble (5xx), a busy model or a used-up
     free limit on one model is not the key's fault, so the next model is tried and the most useful error is returned. */
  /* Settings screen check for the owner's own AI: can the app reach it, is the key accepted, does it answer? */
  async function testOwn(own) {
    own = Object.assign({}, own, { base: normBase(own.base, own.type) });
    if (!okBase(own.base)) return { ok: false, error: 'address' };
    if (own.type === 'anythingllm') {
      const a = await http(own.base + '/api/v1/auth', { headers: { Authorization: 'Bearer ' + own.key, Accept: 'application/json' }, timeout: 15000 });
      if (!a.status) return { ok: false, error: a.error || 'network' };
      if (a.status === 401 || a.status === 403) return { ok: false, error: 'badkey' };
      const w = await listWorkspaces(own);
      if (w.list && own.model && !w.list.some((x) => x.slug === own.model)) return { ok: false, error: 'workspace', list: w.list };
    }
    const r = await callOwn(own, 'Reply with the single word OK.', '');
    return r.error ? { ok: false, error: r.error, detail: r.detail } : { ok: true };
  }
  async function testKey(key) {
    let last = null;
    for (const model of await geminiOrder(String(key).trim(), true)) {
      const r = await callModel(model, String(key).trim(), 'Reply with the single word OK.');
      if (RETRY(r.error)) { if (!last || last.error === 404) last = r; continue; }
      if (r.error) return { ok: false, error: r.error };
      rememberGood(model);
      return { ok: true, model };
    }
    return { ok: false, error: last && last.error !== 404 ? last.error : 'model' };
  }

  return { settings, save, ready, buildPrompt, parseReply, parseWebReply, parsePagesReply, isOfficialUrl, okBase, normBase, bestPassages, supported, crossVerified, sentenceFound, claimFound, tidyAnswer, onTopic, isChatter, fastInfo, pageText, providerName, wikiQuery, topicWord, wikiLookup, msLearnLookup, nlLookup, keepSupported, PAGE_SYSTEM, listWorkspaces, testOwn, ask, askWeb, testKey, MODELS, pickModels, modelOrder, WEB_MODELS, SYSTEM, WEB_SYSTEM, OFFICIAL_DOMAINS, NOT_FOUND, OUT_OF_SCOPE };
});
