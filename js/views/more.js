/* More menu: Skills Library, Requirements, Abbreviations, Glossary, Notes, Backup & Restore, Settings, About.
 * Every subject word comes from js/data/skill.js; screens switched off there are left out of the menu. */
(function () {
  'use strict';
  const TRAINER = window.TRAINER;
  const T = TRAINER.time, S = TRAINER.store;
  const V = (TRAINER.views = TRAINER.views || {});
  const SK = TRAINER.skill, FEAT = SK.features || {}, L = SK.labels || {};
  const on = (f) => FEAT[f] !== false;

  V.more = function (root) {
    const app = TRAINER.app, st = app.state;
    const days = st.meta.lastBackup ? Math.floor((Date.now() - new Date(st.meta.lastBackup).getTime()) / T.DAY) : null;
    const li = (href, ico, title, sub) => '<li><a class="item" href="' + href + '"><span class="ico">' + ico + '</span><span class="grow"><span class="title">' + title + '</span><br><span class="sub">' + app.esc(sub) + '</span></span><span class="chev">›</span></a></li>';
    root.innerHTML = app.header('More') +
      (days == null || days >= 7 ? '<div class="card warn small">💾 ' + (days == null ? 'You haven\'t made a backup yet.' : 'Last backup was ' + days + ' days ago.') + ' <a href="#/backup">Back up now</a></div>' : '') +
      '<div class="card"><a class="profile-link" href="#/profile">' + app.avatar(56) + '<span class="grow"><b>' + app.esc(st.profile.firstName + ' ' + st.profile.lastName) + '</b><br><span class="small muted">Edit name or picture</span></span><span class="chev">›</span></a></div>' +
      '<div class="card"><ul class="list">' +
      (on('skills') ? li('#/skills', '🧰', SK.fill(L.skills || 'Skills Library'), 'Step-by-step skills, checklists and practice') : '') +
      (on('requirements') ? li('#/state', '🗺️', SK.fill(L.requirements || 'Requirements'), SK.fill(L.requirementsSub || 'Verified official rules')) : '') +
      (on('abbreviations') ? li('#/abbreviations', '🔤', SK.fill(L.abbreviations || 'Abbreviations'), 'Official list (' + TRAINER.abbreviations.list.length + ')') : '') +
      (on('glossary') ? li('#/glossary', '📚', SK.fill(L.glossary || 'Glossary'), 'Official meanings, with page numbers') : '') +
      li('#/notes', '📝', 'My Notes', st.notes.length + ' notes') +
      li('#/backup', '💾', 'Backup & Restore', 'Save your data to a file, or restore it') +
      li('#/settings', '⚙️', 'Settings', 'Study goal, session length, study hours, text size') +
      li('#/help', '🧭', 'App tour & help', 'Watch the guided tour again, or get quick answers') +
      li('#/about', 'ℹ️', 'About & Privacy', 'Free, open source, no tracking') +
      '</ul></div>';
  };

  // ---------- Skills ----------
  // Saved checkmarks are stored by step position; if a skill's steps change in an update, drop the old checks.
  const stepSig = (s) => s.steps.length + ':' + s.steps.join('|').length;
  const skillProgress = (st, s) => {
    const p = st.skills[s.id];
    if (p && p.sig !== stepSig(s)) { p.checked = {}; p.sig = stepSig(s); }
    return p;
  };

  V.skills = function (root) {
    const app = TRAINER.app, st = app.state, esc = app.esc;
    const groups = {};
    TRAINER.skills.skills.forEach((s) => { (groups[s.topic] = groups[s.topic] || []).push(s); });
    root.innerHTML = app.header(SK.fill(L.skills || 'Skills Library'), '#/more') +
      '<div class="disclaimer">' + esc(SK.fill(SK.skillsDisclaimer)) + '</div>' +
      (TRAINER.skills.coverageNote ? '<div class="card soft small">' + esc(TRAINER.skills.coverageNote) + '</div>' : '') +
      Object.keys(groups).map((topic) => {
        const u = TRAINER.curriculum.units.find((x) => x.topic === topic);
        return '<h2>' + (u ? u.icon + ' ' + esc(u.title) : topic) + '</h2><div class="card"><ul class="list">' + groups[topic].map((s) => {
          const p = skillProgress(st, s) || {};
          const checked = Object.values(p.checked || {}).filter(Boolean).length;
          const n = (p.practiced || []).length;
          const vt = TRAINER.skills.critical && (TRAINER.skills.critical.tolerances || {})[s.id];
          return '<li><a class="item" href="#/skill/' + s.id + '"><span class="ico">' + (n ? '✅' : '🧰') + '</span><span class="grow"><span class="title">' + esc(s.title) + (vt ? ' <span class="pill crit">' + esc(vt.badge) + '</span>' : '') + '</span><br><span class="sub">' +
            (n ? 'Practiced ' + n + '×' : 'Not practiced yet') + ' · ' + checked + '/' + s.steps.length + ' steps checked</span></span><span class="chev">›</span></a></li>';
        }).join('') + '</ul></div>';
      }).join('');
  };

  V.skill = function (root, params) {
    const app = TRAINER.app, st = app.state, esc = app.esc;
    const s = TRAINER.skills.skills.find((x) => x.id === params[0]);
    if (!s) return V.skills(root);
    const p = st.skills[s.id] = skillProgress(st, s) || { checked: {}, practiced: [], sig: stepSig(s) };
    const ul = (arr) => '<ul>' + arr.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    // Optional "critical steps" (skills.js → critical): steps or checks that fail the whole test if missed.
    const crit = TRAINER.skills.critical;
    const vt = crit && (crit.tolerances || {})[s.id];
    const critList = crit ? ((crit.bySkill || {})[s.id] || []).map((id) => (crit.list || []).find((t) => t.id === id)).filter(Boolean) : [];
    const critCard = crit && (critList.length || vt) ? '<div class="card crit"><h3>🚨 ' + esc(SK.fill(L.critical || 'Critical steps')) + '</h3>' +
      (vt ? '<p style="margin-bottom:.6em"><span class="pill crit">' + esc(vt.badge || 'Critical') + '</span> <b>' + esc(vt.label) + ':</b> ' + esc(vt.text) + (vt.where ? ' <span class="small muted">(' + esc(vt.where) + ')</span>' : '') + '</p>' : '') +
      (critList.length ? '<details><summary><span class="pill crit">' + esc(SK.fill(L.critical || 'Critical steps')) + '</span> <span class="small"><b>' + critList.length + ' checks</b> related to this skill</span></summary>' +
      '<ul class="small" style="margin:.6em 0 0;padding-left:1.2em">' + critList.map((t) => '<li><b>' + esc(t.id) + ':</b> ' + esc(t.text) + (t.where ? ' <span class="muted">(' + esc(t.where) + ')</span>' : '') + '</li>').join('') + '</ul>' +
      (crit.scopeNote ? '<p class="small muted" style="margin:.5em 0 0">' + esc(crit.scopeNote) + '</p>' : '') + '</details>' : '') + '</div>' : '';
    root.innerHTML = app.header(s.title, '#/skills') +
      (s.regionRef ? '<div class="card soft small"><b>🟢 ' + esc(SK.regionShort) + ':</b> ' + esc(s.regionRef) + (s.regionNote ? '<p style="margin:.5em 0 0">' + esc(s.regionNote) + '</p>' : '') + '</div>' : '') +
      critCard +
      app.sourceBox(TRAINER.sources.forSkill(s.id), 'Where this skill comes from', SK.fill(SK.skillSourceNote)) +
      '<div class="card"><p><b>Why:</b> ' + esc(s.why) + '</p>' + ((s.equipment || []).length ? '<h3>Equipment</h3>' + ul(s.equipment) : '') + '</div>' +
      (s.noOpenClose || !TRAINER.skills.opening.length ? '' : '<div class="card soft"><h3>Opening steps (every skill)</h3>' + ul(TRAINER.skills.opening) + '</div>') +
      '<div class="card"><h3>Steps — check them off as you practice</h3>' +
      s.steps.map((step, i) => step.startsWith('—') ? '<h3>' + esc(step.replace(/—/g, '').trim()) + '</h3>' :
        '<label class="check"><input type="checkbox" data-i="' + i + '"' + (p.checked[i] ? ' checked' : '') + '><span>' + esc(step) + '</span></label>').join('') +
      '<div class="btnrow"><button class="ghost" id="clear">Clear checks</button></div></div>' +
      (s.noOpenClose || !TRAINER.skills.closing.length ? '' : '<div class="card soft"><h3>Closing steps (every skill)</h3>' + ul(TRAINER.skills.closing) + '</div>') +
      ((s.precautions || []).length ? '<div class="card warn"><h3>⚠️ Safety precautions</h3>' + ul(s.precautions) + '</div>' : '') +
      ((s.mistakes || []).length ? '<div class="card"><h3>Common mistakes</h3>' + ul(s.mistakes) + '</div>' : '') +
      '<div class="btnrow"><button id="prac">I practiced this today</button><button class="secondary" id="quiz">Practice questions</button></div>' +
      '<p class="small muted">' + (p.practiced.length ? 'Practiced ' + p.practiced.length + ' time(s). Last: ' + esc(T.fmtDate(p.practiced[p.practiced.length - 1])) : SK.fill(SK.practiceTip)) + '</p>';

    app.$$('[data-i]', root).forEach((c) => c.addEventListener('change', () => { p.checked[c.dataset.i] = c.checked; app.save(); }));
    app.$('#clear', root).addEventListener('click', () => { p.checked = {}; app.save(); app.route(); });
    app.$('#prac', root).addEventListener('click', () => {
      const d = T.dateKey(new Date());
      if (p.practiced[p.practiced.length - 1] !== d) p.practiced.push(d);
      app.save(); app.toast('Practice logged — nice!'); app.route();
    });
    app.$('#quiz', root).addEventListener('click', () => {
      const u = TRAINER.curriculum.units.find((x) => x.topic === s.topic);
      TRAINER.quiz.start({ mode: 'topic', topic: s.topic, title: (u ? u.title : 'Skills') + ' quiz', count: 10 });
    });
  };

  // ---------- Requirements (js/data/requirements.js) ----------
  V.state = function (root) {
    const app = TRAINER.app, st = app.state, esc = app.esc;
    const R = TRAINER.requirements, info = R.region || {}, G = R.general;
    const link = (x) => '<a class="srcbtn" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer"><span class="grow"><span class="t">' + esc(x.title) + '</span><span class="by">' + esc(new URL(x.url).hostname.replace(/^www\./, '')) + '</span></span><span aria-hidden="true">↗</span></a>';
    const S = info.sources || [];
    let html;
    if (!info.verifiedDate) {
      html = '<p><span class="pill unverified">Not yet verified</span></p><p>' + esc(SK.fill('The official rules for {REGION} have not been checked yet, so this app won\'t show anything that might be wrong.')) + '</p>' +
        '<h3>How to find the official rules</h3><ol>' + R.howToFind.map((x) => '<li>' + esc(SK.fill(x)) + '</li>').join('') + '</ol>';
    } else {
      html = '<p><span class="pill done">✓ Verified ' + esc(info.verifiedDate) + '</span></p>' +
        '<p class="small muted">' + esc(info.title || '') + '. Each fact below was read on the official documents. Tap "Check sources" to see them yourself.</p>' +
        (info.facts || []).map((f) => '<div class="card" style="margin:10px 0">' + (f.h ? '<h3>' + esc(f.h) + '</h3>' : '') + '<p>' + esc(f.text) + '</p>' +
          '<details><summary class="small"><b>🔎 Check sources</b> <span class="pill done">' + (f.src || []).length + ' official source' + ((f.src || []).length === 1 ? '' : 's') + '</span></summary>' + (f.src || []).map((i) => S[i]).filter(Boolean).map(link).join('') + '</details></div>').join('') +
        ((info.resources || []).length ? '<h3>Free official study materials</h3>' + info.resources.map(link).join('') : '') +
        (info.agency ? '<p class="small muted" style="margin-top:12px"><b>Agency:</b> ' + esc(info.agency) + '</p>' : '');
    }
    root.innerHTML = app.header(SK.fill(L.requirements || 'Requirements'), '#/more') +
      '<div class="card"><h2>' + esc(SK.region.charAt(0).toUpperCase() + SK.region.slice(1)) + '</h2>' + html +
      '<label class="check"><input type="checkbox" id="checked"' + (st.settings.stateChecked ? ' checked' : '') + '><span>I\'ve read the official requirements</span></label></div>' +
      (G ? '<h2>' + esc(G.title || 'General rules') + '</h2><div class="card">' + (G.verifiedDate ? '<p class="small muted">Last verified: <b>' + esc(G.verifiedDate) + '</b></p>' : '') + '<ul>' +
        (G.facts || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' + (G.sources || []).map(link).join('') + '</div>' : '') +
      '<div class="disclaimer">' + esc(SK.fill('This screen summarizes official sources for convenience. Rules change — always confirm with {AUTHORITY} before you enroll or schedule a test.')) + (info.contact ? ' ' + esc(info.contact) : '') + '</div>';
    const c = app.$('#checked', root);
    if (c) c.addEventListener('change', () => { st.settings.stateChecked = c.checked; app.save(); });
  };

  // ---------- Notes ----------
  // ---------- Abbreviations (official list, js/data/abbreviations.js) ----------
  V.abbreviations = function (root) {
    const app = TRAINER.app, esc = app.esc, A = TRAINER.abbreviations;
    let hide = false, q = '';
    root.innerHTML = app.header(SK.fill(L.abbreviations || 'Abbreviations'), '#/more') +
      '<div class="card soft small">These are the abbreviations in the official list' + (A.PAGE ? ' (page ' + esc(A.PAGE) + ')' : '') + ', in the same wording. <b>✓ sources agree</b> means at least two other official sources define it the same way; <b>2 sources agree</b> means one other does; <b>Official list only</b> means no other official source was found yet.</div>' +
      '<div class="card"><label for="ab-q">Search</label><input id="ab-q" type="search" placeholder="Type an abbreviation or word" autocomplete="off">' +
      '<label class="row" style="gap:8px;font-weight:600"><input type="checkbox" id="ab-hide"> Hide meanings (tap a row to check yourself)</label></div>' +
      '<div class="card"><ul class="list" id="ab-list"></ul><p class="small muted" id="ab-none" hidden>No match.</p></div>' +
      app.sourceBox(TRAINER.sources.get([A.SOURCE].concat(Array.from(new Set([].concat.apply([], A.list.map((x) => x.also || []))))).filter((id) => TRAINER.sources.all[id])), 'Where this list comes from');
    const ul = app.$('#ab-list', root);
    const names = (ids) => Array.from(new Set(ids.map((id) => (TRAINER.sources.all[id] || {}).by || id))).join(', ');
    const draw = () => {
      const k = q.toLowerCase();
      const rows = A.list.map((x) => Object.assign({ also: [] }, x)).map((x) => Object.assign(x, { agree: 1 + x.also.length }))
        .filter((x) => !k || x.a.toLowerCase().includes(k) || x.m.toLowerCase().includes(k));
      ul.innerHTML = rows.map((x, i) => '<li class="abbr' + (hide ? ' covered' : '') + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(x.a) + '">' +
        '<b class="ab">' + esc(x.a) + '</b><span class="grow"><span class="mean">' + esc(x.m) + '</span>' +
        (x.note ? '<br><span class="small muted mean">' + esc(x.note) + '</span>' : '') +
        '<br><span class="small mean">' + (x.agree >= 3 ? '<span class="pill done">✓ ' + x.agree + ' sources agree</span> ' : x.agree === 2 ? '<span class="pill">2 sources agree</span> ' : '<span class="pill">Official list only</span> ') +
        (x.also.length ? '<span class="muted">Also: ' + esc(names(x.also)) + '</span>' : '') + '</span></span></li>').join('');
      app.$('#ab-none', root).hidden = rows.length > 0;
    };
    app.$('#ab-q', root).addEventListener('input', (e) => { q = e.target.value.trim(); draw(); });
    app.$('#ab-hide', root).addEventListener('change', (e) => { hide = e.target.checked; draw(); });
    const reveal = (li) => { if (li) li.classList.toggle('covered'); };
    ul.addEventListener('click', (e) => { if (hide) reveal(e.target.closest('li.abbr')); });
    ul.addEventListener('keydown', (e) => { if (hide && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); reveal(e.target.closest('li.abbr')); } });
    draw();
  };

  // ---------- Glossary (definitions from the main official reference document, js/data/reference.js) ----------
  V.glossary = function (root) {
    const app = TRAINER.app, esc = app.esc;
    root.innerHTML = app.header(SK.fill(L.glossary || 'Glossary'), '#/more') + '<div class="card small muted" id="gl-wait">Loading the definitions…</div>';
    const ready = TRAINER.reference ? Promise.resolve(true) : (TRAINER.helpbot && TRAINER.helpbot.loadRef ? TRAINER.helpbot.loadRef() : Promise.resolve(false));
    ready.then(() => {
      const D = TRAINER.reference;
      if (!D || !D.defs) { app.$('#gl-wait', root).textContent = 'The glossary could not be loaded. Close and reopen the app, then try again.'; return; }
      const defs = D.defs.slice().sort((a, b) => a.term.localeCompare(b.term));
      let hide = false, q = '';
      root.innerHTML = app.header(SK.fill(L.glossary || 'Glossary'), '#/more') +
        '<div class="card soft small">These ' + defs.length + ' words and meanings come word-for-word from <b>' + esc(D.title) + '</b> (' + esc(D.by) + (D.year ? ', ' + esc(String(D.year)) : '') + '). Each one shows its page — tap it to open that page of the official document.</div>' +
        '<div class="card"><label for="gl-q">Search</label><input id="gl-q" type="search" placeholder="Type a word" autocomplete="off">' +
        '<label class="row" style="gap:8px;font-weight:600"><input type="checkbox" id="gl-hide"> Hide meanings (tap a word to check yourself)</label></div>' +
        '<div class="card"><p class="small muted" id="gl-count"></p><ul class="list" id="gl-list"></ul><p class="small muted" id="gl-none" hidden>No match. Try a shorter word, or ask the 💬 chat.</p></div>';
      const ul = app.$('#gl-list', root);
      const draw = () => {
        const k = q.toLowerCase();
        const rows = defs.filter((x) => !k || x.term.toLowerCase().includes(k) || x.def.toLowerCase().includes(k));
        // Words whose name matches come first, then words that only mention it in the meaning.
        if (k) rows.sort((a, b) => (b.term.toLowerCase().includes(k) ? 1 : 0) - (a.term.toLowerCase().includes(k) ? 1 : 0));
        ul.innerHTML = rows.slice(0, 300).map((x) => '<li class="gl' + (hide ? ' covered' : '') + '" tabindex="0" role="button" aria-label="' + esc(x.term) + '">' +
          '<b class="term">' + esc(x.term) + '</b><span class="hint">Tap to show the meaning</span>' +
          '<div class="mean">' + esc(x.def) + '<br><a class="small" href="' + esc(D.url) + '#page=' + x.p + '" target="_blank" rel="noopener">' + esc(D.title) + ', page ' + x.p + '</a></div></li>').join('');
        app.$('#gl-count', root).textContent = k ? rows.length + ' of ' + defs.length + ' words' : defs.length + ' words, A to Z';
        app.$('#gl-none', root).hidden = rows.length > 0;
      };
      app.$('#gl-q', root).addEventListener('input', (e) => { q = e.target.value.trim(); draw(); });
      app.$('#gl-hide', root).addEventListener('change', (e) => { hide = e.target.checked; draw(); });
      const reveal = (li) => { if (li) li.classList.toggle('covered'); };
      ul.addEventListener('click', (e) => { if (hide && !e.target.closest('a')) reveal(e.target.closest('li.gl')); });
      ul.addEventListener('keydown', (e) => { if (hide && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); reveal(e.target.closest('li.gl')); } });
      draw();
    });
  };

  V.notes = function (root) {
    const app = TRAINER.app, st = app.state, esc = app.esc;
    root.innerHTML = app.header('My Notes', '#/more') +
      '<div class="card"><label for="nn">New note</label><textarea id="nn" placeholder="Study notes, questions for your ' + esc(SK.instructor) + ', things to remember… (' + esc(SK.privacyNoteHint) + ')"></textarea>' +
      '<div class="btnrow"><button id="add">Save note</button></div></div>' +
      (st.notes.length ? st.notes.map((n) => {
        const l = n.lessonId ? app.lessonById(n.lessonId) : null;
        return '<div class="card"><div class="small muted">' + esc(new Date(n.at).toLocaleString()) + (l ? ' · <a href="#/lesson/' + l.id + '">' + esc(l.title) + '</a>' : '') + '</div>' +
          '<p style="white-space:pre-wrap">' + esc(n.text) + '</p><div class="btnrow"><button class="ghost" data-del="' + n.id + '">Delete</button></div></div>';
      }).join('') : '<div class="empty">No notes yet.</div>');
    app.$('#add', root).addEventListener('click', () => {
      const t = app.$('#nn', root).value.trim();
      if (!t) return;
      st.notes.unshift({ id: TRAINER.planner.uid('n'), at: new Date().toISOString(), text: t });
      app.save(); app.route();
    });
    app.$$('[data-del]', root).forEach((b) => b.addEventListener('click', () => {
      if (!confirm('Delete this note?')) return;
      st.notes = st.notes.filter((n) => n.id !== b.dataset.del); app.save(); app.route();
    }));
  };

  // ---------- Backup ----------
  V.backup = function (root) {
    const app = TRAINER.app, st = app.state, esc = app.esc;
    // Inside the Android app (APK) a browser download does nothing, so use the app's own Save as / Share (apk/native/BackupFilePlugin.java).
    const BF = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.BackupFile;
    const NATIVE = !!BF;
    const firstRun = !st.settings.onboarded;
    root.innerHTML = app.header('Backup & Restore', firstRun ? '#/welcome' : '#/more') +
      '<div class="card"><h3>💾 Make a backup</h3><p>Saves everything — your profile, shifts, study plan, progress, scores, notes — into one small file. Keep it somewhere safe (e.g. your Downloads folder, email it to yourself, or copy it to a computer).</p>' +
      '<p class="small muted">Last backup: ' + (st.meta.lastBackup ? esc(new Date(st.meta.lastBackup).toLocaleString()) : 'never') + '</p>' +
      '<div class="btnrow"><button id="exp">' + (NATIVE ? 'Save backup file' : 'Download backup file') + '</button>' + (NATIVE || navigator.canShare ? '<button class="secondary" id="share">Share backup…</button>' : '') + '</div></div>' +
      '<div class="card"><h3>📂 Restore from a backup</h3><p>This replaces the data on this phone with the data in the backup file.</p>' +
      '<label for="imp">Choose backup file</label><input type="file" id="imp" accept=".json,application/json"></div>' +
      '<div class="card"><h3>🗑️ Start over</h3><p class="small">Erases all data on this phone. Make a backup first!</p><button class="danger" id="reset">Erase all my data</button></div>' +
      '<p class="small muted">Your data is stored only in this browser on this phone. Clearing the browser\'s site data, or uninstalling the app, deletes it — so back up regularly.</p>';

    const file = () => {
      const name = SK.id + '-backup-' + T.dateKey(new Date()) + '.json';
      st.meta.lastBackup = new Date().toISOString();
      app.save();
      return { name, text: S.exportJSON(st) };
    };
    app.$('#exp', root).addEventListener('click', () => {
      if (NATIVE) {
        const prev = st.meta.lastBackup, f = file();
        BF.save({ name: f.name, text: f.text })
          .then(() => { app.toast('Backup saved: ' + f.name); app.route(); })
          .catch((e) => { st.meta.lastBackup = prev; app.save(); if (!/cancel/i.test(String(e && e.message))) app.toast(String((e && e.message) || e)); });
        return;
      }
      const f = file();
      const url = URL.createObjectURL(new Blob([f.text], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      app.toast('Backup saved: ' + f.name);
      app.route(); // refresh "Last backup"
    });
    const sh = app.$('#share', root);
    if (sh) sh.addEventListener('click', async () => {
      if (NATIVE) { const f = file(); BF.share({ name: f.name, text: f.text }).then(() => app.route()).catch((e) => app.toast(String((e && e.message) || e))); return; }
      const f = file();
      const fileObj = new File([f.text], f.name, { type: 'application/json' });
      try {
        if (navigator.canShare({ files: [fileObj] })) { await navigator.share({ files: [fileObj], title: SK.shortName + ' backup' }); app.route(); }
        else app.toast('Sharing files isn\'t supported here — use Download instead.');
      } catch (e) { /* user cancelled */ }
    });
    app.$('#imp', root).addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = S.parseBackup(r.result);
          if (!confirm('Replace the data on this phone with this backup?')) return;
          app.state = data; app.replan(true); app.applyTextSize();
          app.toast('Backup restored!'); app.go('#/home');
        } catch (err) { app.toast(err.message); }
      };
      r.readAsText(f);
    });
    app.$('#reset', root).addEventListener('click', () => {
      if (!confirm('Erase ALL data? This cannot be undone unless you have a backup.')) return;
      if (!confirm('Are you really sure?')) return;
      app.state = S.reset(); app.save(); if (TRAINER.quiz && TRAINER.quiz.clearSaved) TRAINER.quiz.clearSaved(); app.quiz = null;
      app.go('#/welcome'); app.route();
    });
  };

  // ---------- My profile ----------
  V.profile = function (root) {
    const app = TRAINER.app, st = app.state;
    const first = !app.hasProfile(); // used the app before profiles existed
    root.innerHTML = (first ? '<header class="top"><h1>Create your profile</h1></header><div class="card soft small">New: the app now has a profile. Your study progress, shifts and notes are all still here.</div>'
      : app.header('My profile', '#/more')) +
      '<div class="card">' + app.profileFields(st.profile) + '<button class="block" id="pf-save">' + (first ? 'Save and continue' : 'Save profile') + '</button></div>';
    const read = app.bindProfileFields(root, st.profile);
    app.$('#pf-save', root).addEventListener('click', () => {
      const p = read();
      if (!p) return;
      st.profile = p;
      st.settings.name = p.firstName;
      app.save();
      app.toast(first ? 'Welcome back, ' + p.firstName + '!' : 'Profile saved.');
      app.go(first ? '#/home' : '#/more');
    });
  };

  // ---------- Settings ----------
  V.settings = function (root) {
    const app = TRAINER.app, st = app.state, s = st.settings, esc = app.esc;
    const dn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const seg = (id, vals, cur, fmt) => '<div class="seg" id="' + id + '">' + vals.map((v) => '<button type="button" data-v="' + v + '" class="' + (cur === v ? 'on' : '') + '">' + fmt(v) + '</button>').join('') + '</div>';
    root.innerHTML = app.header('Settings', '#/more') +
      '<div class="card"><p class="small muted" style="margin-top:0">Your name and picture are in <a href="#/profile">My profile</a>.</p>' +
      '<label for="goal">Weekly study goal (minutes)</label><input type="number" id="goal" min="10" max="2100" step="10" value="' + s.weeklyGoalMinutes + '">' +
      '<p class="small muted" id="goalH"></p>' +
      '<label>Session length</label>' + seg('len', [10, 15, 30, 45], s.sessionLength, (v) => v + ' min') +
      '<label>Most sessions per day</label>' + seg('max', [1, 2, 3, 4, 6], s.maxSessionsPerDay, String) +
      '<label for="brk">Break between sessions (minutes)</label><input type="number" id="brk" min="0" max="120" value="' + s.breakBetween + '">' +
      '<div class="grid2"><div><label for="bb">Rest before a shift (min)</label><input type="number" id="bb" min="0" max="480" step="15" value="' + s.bufferBeforeShift + '"></div>' +
      '<div><label for="ba">Rest after a shift (min)</label><input type="number" id="ba" min="0" max="720" step="15" value="' + s.bufferAfterShift + '"></div></div>' +
      '<p class="small muted">No studying is scheduled during your shifts or these rest times (getting ready, commuting, sleeping after nights).</p></div>' +
      '<h2>Hours I could study</h2><div class="card"><p class="small muted">The planner only uses these hours (plus any "Free time" you add on the calendar), minus shifts and appointments.</p>' +
      dn.map((name, d) => {
        const w = s.studyWindows[d];
        return '<div class="dayrow"><label class="row" style="margin:0"><input type="checkbox" data-en="' + d + '"' + (w.enabled !== false ? ' checked' : '') + '> ' + name + '</label>' +
          '<div class="times"><input type="time" data-ws="' + d + '" value="' + w.start + '" aria-label="' + name + ' start"><span>to</span><input type="time" data-we="' + d + '" value="' + w.end + '" aria-label="' + name + ' end"></div></div>';
      }).join('') + '</div>' +
      (on('onlineAI') ? '<h2>Help chat</h2><a class="card item" href="#/aihelp" style="text-decoration:none"><span class="ico" aria-hidden="true">🌐</span><span class="grow"><span class="title">Online AI helper (optional)</span><br><span class="sub">' + (TRAINER.helpOnline && TRAINER.helpOnline.settings().on ? 'On' : 'Off') + ' — smarter chat answers when you have signal</span></span><span class="chev">›</span></a>' : '') +
      '<h2>Display</h2><div class="card"><label>Text size</label>' + seg('ts', ['normal', 'large', 'xl'], s.textSize, (v) => ({ normal: 'Normal', large: 'Large', xl: 'Extra large' }[v])) + '</div>' +
      '<button class="block" id="save">Save settings</button>';

    const pick = {};
    ['len', 'max', 'ts'].forEach((id) => app.$$('#' + id + ' button', root).forEach((b) => b.addEventListener('click', () => {
      app.$$('#' + id + ' button', root).forEach((x) => x.classList.remove('on')); b.classList.add('on'); pick[id] = b.dataset.v;
      if (id === 'ts') { s.textSize = b.dataset.v; app.applyTextSize(); }
    })));
    const goalH = () => { app.$('#goalH', root).textContent = '= ' + T.fmtMinutes(Number(app.$('#goal', root).value) || 0) + ' per week'; };
    app.$('#goal', root).addEventListener('input', goalH); goalH();
    app.$('#save', root).addEventListener('click', () => {
      const num = (id, lo, hi, def) => { const v = Number(app.$('#' + id, root).value); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def; };
      s.weeklyGoalMinutes = num('goal', 10, 2100, 180);
      if (pick.len) s.sessionLength = Number(pick.len);
      if (pick.max) s.maxSessionsPerDay = Number(pick.max);
      s.breakBetween = num('brk', 0, 120, 10);
      s.bufferBeforeShift = num('bb', 0, 480, 60);
      s.bufferAfterShift = num('ba', 0, 720, 60);
      for (let d = 0; d < 7; d++) {
        s.studyWindows[d] = { enabled: app.$('[data-en="' + d + '"]', root).checked, start: app.$('[data-ws="' + d + '"]', root).value || '08:00', end: app.$('[data-we="' + d + '"]', root).value || '21:00' };
      }
      app.replan();
      app.go('#/more');
    });
  };

  V.about = function (root) {
    const app = TRAINER.app;
    root.innerHTML = app.header('About & Privacy', '#/more') +
      '<div class="card"><h3>' + app.esc(SK.appName) + '</h3><p>' + app.esc(SK.fill(SK.aboutText)) + ' <span id="about-ver">Version …</span></p>' +
      '<ul><li>100% free — no ads, subscriptions, or in-app purchases</li><li>No account or login</li><li>Works offline after the first visit</li><li>MIT License — free to use, change and share</li></ul></div>' +
      '<div class="card"><h3>🔒 Privacy</h3><ul><li>All your data stays on this phone.</li><li>No analytics, tracking, accounts, or cookies. Study progress, shifts, and notes stay on this phone; network requests happen only to check for verified app updates, or when you turn on the optional Online AI helper with your own key.</li><li>Backups are files you control.</li><li><b>Never enter private information about other people.</b> This app is for your own studying only.</li></ul></div>' +
      (TRAINER.updater && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()
        ? '<div class="card"><h3>⬇️ Updates</h3><p class="small muted">The app checks the website once a day by itself. You can also check right now.</p>' +
          '<div class="btnrow"><button id="upd-now">Check for updates now</button></div><p id="upd-msg" class="small" aria-live="polite"></p></div>'
        : '') +
      '<div class="disclaimer">' + app.esc(SK.fill(SK.aboutDisclaimer)) + '</div>';
    const updBtn = document.getElementById('upd-now');
    if (updBtn) updBtn.addEventListener('click', async () => {
      const msg = document.getElementById('upd-msg'); updBtn.disabled = true; msg.textContent = 'Checking…';
      const r = await TRAINER.updater.check({ force: true });
      const say = { current: 'You already have the newest checked version.', ready: 'Update downloaded — tap Restart now.', offline: 'No internet right now. Try again when you are online.',
        unreachable: 'The update website could not be reached. Try again in a few minutes.', 'skipped-broken': 'The newest version did not start correctly on this phone, so it was skipped.',
        'no-space': 'Not enough free storage space for the update.', failed: 'The update could not be downloaded completely. Try again later.', skip: 'A check is already running.' };
      msg.textContent = say[r && r.status] || ''; updBtn.disabled = false;
    });
    // Real version number (from sw.js) and when updates were last checked.
    fetch('sw.js', { cache: 'no-store' }).then((r) => r.text()).then((t) => {
      const v = (t.match(/-v(\d+\.\d+\.\d+)/) || [])[1]; const el = document.getElementById('about-ver');
      let day = null; try { day = localStorage.getItem(SK.key('update-checked-day')); } catch (e) { /* ignore */ }
      if (el && v) el.textContent = 'Version ' + v + '. ' + (TRAINER.updater && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()
        ? 'Checks for new, verified information once a day when you have internet' + (day ? ' (last checked ' + day + ').' : '.')
        : 'Updates itself with new, verified information when you open it with internet.');
    }).catch(() => {});
  };
})();
