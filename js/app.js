const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const niceDate = k => { const [y, m, d] = k.split('-'); return `${+d}. ${+m}. ${y}`; };

// ---------- saved progress ----------
const KEY = 'czech-learning';
let DB = { items: {}, cases: {}, log: [], tests: {}, hw: {} };
try { DB = { ...DB, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch { $('#storage-warning').hidden = false; } }
function remember(it, ok, hinted) {
  const r = DB.items[it.id] ||= [0, 0], day = todayNo(), due = r[2] == null || r[2] <= day;
  r[ok ? 0 : 1]++;
  // When to ask again: a wrong answer comes back tomorrow, a right one waits longer each time
  if (!ok || hinted) { r[3] = 1; r[2] = day + 1; } else if (due) { r[3] = r[3] ? Math.min(60, Math.round(r[3] * 2.3)) : 3; r[2] = day + r[3]; }
  r[4] = ((r[4] || '') + (ok ? 1 : 0)).slice(-6);
  if (it.c) { const c = DB.cases[it.c] ||= []; c.push(ok ? 1 : 0); if (c.length > 30) c.shift(); }
}
// Share of the last answers that were right; needs 20 answers to reach full height
function mastery(n) { const c = DB.cases[n] || []; return c.length ? c.reduce((a, b) => a + b, 0) / Math.max(20, c.length) : 0; }
function addLog(label, skill, score, max) { if (max) { DB.log.push({ d: dayKey(), label, skill, score, max }); save(); } }
// Wrong and new questions come up first
function choose(items, n) {
  const w = it => { const r = DB.items[it.id]; return !r ? 2 : 1 / (1 + r[0]) + r[1] * .8; };
  return items.map(it => [Math.random() ** (1 / Math.max(.05, w(it))), it]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}

// ---------- Czech voice ----------
let voices = [];
const synth = window.speechSynthesis;
function loadVoices() { voices = synth ? synth.getVoices().filter(v => /^cs/i.test(v.lang)) : []; }
if (synth) { loadVoices(); synth.addEventListener('voiceschanged', () => { loadVoices(); document.dispatchEvent(new Event('voices')); }); }
let playToken = 0;
function stopVoice() { playToken++; if (synth) synth.cancel(); }
function say(lines, rate, done) {
  stopVoice(); const me = playToken; let i = 0;
  (function next() {
    if (me !== playToken) return;
    if (i >= lines.length) return done && done();
    const [who, text] = lines[i++], u = new SpeechSynthesisUtterance(text);
    u.lang = 'cs-CZ'; u.rate = rate; u.voice = voices[who === 'B' ? voices.length - 1 : 0] || null;
    if (voices.length < 2) u.pitch = who === 'B' ? .75 : 1.15;
    u.onend = () => setTimeout(next, 350);
    u.onerror = () => { if (me === playToken && done) done(true); };
    synth.speak(u);
  })();
}

// ---------- question pieces ----------
const LETTERS = 'áčďéěíňóřšťúůýž';
const letterBar = () => `<div class="letters" aria-label="Czech letters">${[...LETTERS].map(l => `<button type="button" tabindex="-1" data-letter="${l}">${l}</button>`).join('')}</div>`;
let lastField = null;
document.addEventListener('focusin', e => { if (e.target.matches('input[type=text],textarea')) lastField = e.target; });
document.addEventListener('mousedown', e => { if (e.target.closest('[data-letter]')) e.preventDefault(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-letter]'); if (!b) return;
  if (!lastField || !lastField.isConnected || lastField.disabled) lastField = $('input[type=text]:not(:disabled),textarea:not(:disabled)', app);
  if (!lastField) return;
  const s = lastField.selectionStart ?? lastField.value.length;
  lastField.setRangeText(b.dataset.letter, s, lastField.selectionEnd ?? s, 'end'); lastField.focus(); lastField.dispatchEvent(new Event('input', { bubbles: true }));
});
const field = (name, cls, label) => `<input type="text" name="${name}" class="${cls}" aria-label="${esc(label)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`;
function itemBody(it, name) {
  const inline = it.s && it.kind === 'type';
  const s = it.s ? `<p class="sentence" lang="cs">${inline ? it.s.split('___').map(esc).join(field(name, 'blank', 'Your answer')) : esc(it.s).replace('___', '<span class="hole"></span>')}</p>` : '';
  const hint = it.hint || it.tense ? `<p class="hint">${it.hint ? `<b lang="cs">${esc(it.hint)}</b>` : ''}${it.tense ? ` <span>${esc(it.tense)} tense</span>` : ''}</p>` : '';
  let input = '';
  if (it.kind === 'choice') input = `<div class="options">${it.o.map(o => `<label><input type="radio" name="${name}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`;
  else if (it.kind === 'essay') input = `<p class="hint">Include: ${it.points.map(p => esc(p[0])).join('; ')}. At least 20 words.</p><textarea name="${name}" rows="7" aria-label="Your message" spellcheck="false"></textarea>`;
  else if (!inline) input = field(name, it.long ? 'wide' : 'line', 'Your answer');
  return `<p class="q">${esc(it.q)} <span class="level ${it.level}">${it.level}, ${it.pts} ${it.pts === 1 ? 'point' : 'points'}</span></p>${it.big ? `<p class="big">${esc(it.big)}</p>` : ''}${s}${hint}${input}`;
}
function readAnswer(el, name) {
  const r = $(`input[type=radio][name="${name}"]:checked`, el); if (r) return r.value;
  const t = $(`input[type=text][name="${name}"],textarea[name="${name}"]`, el); return t ? t.value : '';
}
function verdict(it, v, given) {
  if (v.essay) return `<div class="verdict ${v.ok ? 'ok' : 'no'}"><strong>${v.pts} of 6 points</strong><ul>${v.essay.map(([l, ok]) => `<li>${ok ? 'Yes' : 'Missing'}: ${esc(l)}</li>`).join('')}</ul><p>This check looks for content and length. It cannot judge grammar, so compare with the example or ask Claude to correct it.</p><p lang="cs" class="model">${esc(v.best)}</p></div>`;
  if (v.ok && v.hinted) return `<div class="verdict watch"><strong>Correct, with ${v.hinted === 1 ? 'a hint' : 'hints'}.</strong> Half points, and it comes back tomorrow.${v.watch ? ' ' + esc(v.watch) : ''}</div>`;
  if (v.ok && v.watch) return `<div class="verdict watch"><strong>Correct, with a slip.</strong> ${esc(v.watch)}</div>`;
  if (v.ok) return `<div class="verdict ok"><strong>Correct.</strong>${it.kind === 'type' ? ` <span lang="cs">${esc(v.best)}</span>` : ''}</div>`;
  return `<div class="verdict no"><strong>Incorrect.</strong> ${given ? '' : 'You left it empty. '}The answer is <b lang="cs">${esc(v.best)}</b>.<p>${esc(v.why)}</p></div>`;
}
function gradeBox(score, max) {
  const pct = max ? Math.round(score / max * 100) : 0, m = markOf(pct);
  return `<div class="result"><span class="mark m${m}">${m}</span><div><h1>${score} of ${max} points</h1><p>${pct} %, ${markWord(m)}. ${pct >= 60 ? 'That is a pass.' : 'A pass needs 60 %.'}</p></div></div>`;
}

// ---------- one question at a time ----------
function runDrill(label, skill, items, back) {
  if (!items.length) { app.innerHTML = `<h1>Nothing here yet</h1><p><a href="${back}">Choose something else</a></p>`; return; }
  let i = 0, score = 0, max = 0; const missed = [];
  function show() {
    const it = items[i], c = it.c && it.skill === 'Cases' && it.topic !== 'Prepositions' ? CASES[it.c - 1] : null, hs = hintsFor(it); let used = 0;
    app.innerHTML = `<div class="drill"><div class="progress"><a href="${back}">Stop</a><span>${esc(label)}</span><span>${i + 1} of ${items.length}</span></div>
      <form autocomplete="off">${itemBody(it, 'a')}<div id="hints" aria-live="polite"></div><div id="v" aria-live="polite"></div><div class="row"><button class="btn" type="submit">Check</button>${hs.length ? `<button class="btn quiet" type="button" id="hint">Hint: ${HINT_LABEL[hs[0][0]].toLowerCase()}</button>` : ''}</div></form>${it.kind !== 'choice' && it.mode !== 'en' ? letterBar() : ''}</div>`;
    const f = $('form'); let done = false;
    const hb = $('#hint');
    if (hb) hb.onclick = () => {
      const [l, t] = hs[used++];
      $('#hints').insertAdjacentHTML('beforeend', `<p class="hinttext"><b>${HINT_LABEL[l]}</b> <span lang="${l}">${esc(t)}</span></p>`);
      if (used < hs.length) hb.textContent = 'Hint: ' + HINT_LABEL[hs[used][0]].toLowerCase(); else hb.remove();
      const x = $('input[type=text]:not(:disabled)', f); if (x) x.focus();
    };
    const first = $('input[type=text],textarea', f) || $('input', f); if (first) first.focus({ preventScroll: true });
    f.onsubmit = e => {
      e.preventDefault();
      if (done) { i++; return i < items.length ? show() : finish(); }
      const g = readAnswer(f, 'a');
      if (!String(g).trim()) { $('#v').innerHTML = '<div class="verdict">Give an answer first, even a guess.</div>'; return; }
      done = true;
      const v = gradeItem(it, g); if (v.ok && used) { v.pts = it.pts / 2; v.hinted = used; }
      score += v.pts; max += it.pts; if (!v.ok) missed.push(it); remember(it, v.ok, used > 0); save(); $('#hint')?.remove();
      $$('input,textarea', f).forEach(x => x.disabled = true);
      $('#v').innerHTML = verdict(it, v, g) + (c && !v.ok ? `<p class="after"><a href="#/cases/${c.n}">Read about the ${c.name.toLowerCase()}</a></p>` : '');
      const b = $('.btn', f); b.textContent = i + 1 < items.length ? 'Next' : 'See result'; b.focus();
    };
  }
  function finish() {
    addLog(label, skill, score, max);
    app.innerHTML = `${gradeBox(score, max)}<div class="row">${missed.length ? `<button class="btn" id="again">Repeat the ${missed.length} I missed</button>` : ''}<a class="btn quiet" href="${back}">Back</a></div>`;
    if (missed.length) $('#again').onclick = () => runDrill(label + ' (repeat)', skill, shuffle(missed), back);
  }
  show();
}

// ---------- a whole page of questions: texts, writing and tests ----------
function runPaper({ label, skill, sections, back, test, answers = {}, onAnswer, onDone }) {
  const all = []; let html = '';
  for (const sec of sections) {
    html += `<section class="paper"><h2>${esc(sec.title)}</h2>`;
    for (const b of sec.blocks) {
      const t = b.text && TEXTS.find(x => x.id === b.text);
      if (t && t.kind === 'read') html += `<div class="text" lang="cs">${t.lines.map(l => `<p>${esc(l[1])}</p>`).join('')}</div>`;
      if (t && t.kind === 'listen') html += `<div class="player" data-text="${t.id}"><button type="button" class="btn" data-play="0.95">Play ${esc(t.title.toLowerCase())}</button>${test ? '' : '<button type="button" class="btn quiet" data-play="0.65">Play slowly</button>'}<span class="plays">${test ? 'You can play it twice.' : 'Play it as often as you like.'}</span></div>`;
      for (const it of b.items) { const name = 'q' + all.length; all.push({ it, name, t }); html += `<div class="item" id="${name}">${itemBody(it, name)}</div>`; }
    }
    html += '</section>';
  }
  app.innerHTML = `<div class="progress"><a href="${back}">${test ? 'Leave' : 'Stop'}</a><span>${esc(label)}</span></div><form autocomplete="off">${html}<div id="confirm" aria-live="polite"></div><button class="btn" type="submit">${test ? 'Hand in the test' : 'Check my answers'}</button></form>${letterBar()}`;
  const f = $('form');
  for (const { it, name } of all) if (answers[it.id] != null) {
    const r = $$(`input[type=radio][name="${name}"]`, f); if (r.length) r.forEach(x => x.checked = x.value === answers[it.id]);
    else $(`[name="${name}"]`, f).value = answers[it.id];
  }
  f.addEventListener('input', () => { if (onAnswer) { for (const { it, name } of all) answers[it.id] = readAnswer(f, name); onAnswer(answers); } });
  f.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[type=text]')) { e.preventDefault(); const l = $$('input[type=text],textarea', f); (l[l.indexOf(e.target) + 1] || f.querySelector('[type=submit]')).focus(); } });
  const players = $$('.player', f);
  const voiceCheck = () => players.forEach(p => {
    const none = !voices.length; $$('button', p).forEach(b => { if (none || !p.dataset.out) b.disabled = none; });
    if (none) $('.plays', p).textContent = 'This browser has no Czech voice. Open the site in Microsoft Edge to listen. ' + (test ? 'These questions will not count.' : '');
    else if (/no Czech voice/.test($('.plays', p).textContent)) $('.plays', p).textContent = test ? 'You can play it twice.' : 'Play it as often as you like.';
  });
  voiceCheck(); document.addEventListener('voices', voiceCheck, { once: false });
  const counts = answers.__plays ||= {};
  players.forEach(p => {
    const id = p.dataset.text, t = TEXTS.find(x => x.id === id), limit = () => { const left = 2 - (counts[id] || 0); $('.plays', p).textContent = left > 0 ? `${left} ${left === 1 ? 'play' : 'plays'} left.` : 'No plays left.'; if (left <= 0) { p.dataset.out = 1; $$('button', p).forEach(b => b.disabled = true); } };
    if (test && counts[id] && voices.length) limit();
    $$('[data-play]', p).forEach(b => b.onclick = () => {
      if (!test) return say(t.lines, +b.dataset.play);
      players.forEach(x => $$('button', x).forEach(y => y.disabled = true));
      const free = () => players.forEach(x => { if (!x.dataset.out) $$('button', x).forEach(y => y.disabled = false); });
      say(t.lines, +b.dataset.play, failed => { if (!failed) { counts[id] = (counts[id] || 0) + 1; limit(); if (onAnswer) onAnswer(answers); } free(); });
    });
  });
  let asked = false;
  f.onsubmit = e => {
    e.preventDefault();
    // Without a Czech voice, listening questions are left out of the score
    const live = all.filter(x => !(x.t && x.t.kind === 'listen' && !voices.length && !counts[x.t.id]));
    const empty = live.filter(x => !String(readAnswer(f, x.name)).trim()).length;
    if (empty && !asked) { asked = true; $('#confirm').innerHTML = `<div class="verdict watch">${empty} ${empty === 1 ? 'question is' : 'questions are'} empty. Press the button again to hand in anyway.</div>`; return; }
    stopVoice(); document.removeEventListener('voices', voiceCheck);
    let score = 0, max = 0; const bySec = {};
    for (const x of all) {
      const el = $('#' + x.name); if (!live.includes(x)) { el.insertAdjacentHTML('beforeend', '<div class="verdict">Not counted: no Czech voice.</div>'); continue; }
      const g = readAnswer(f, x.name), v = gradeItem(x.it, g); score += v.pts; max += x.it.pts; remember(x.it, v.ok);
      const s = bySec[x.it.skill] ||= [0, 0]; s[0] += v.pts; s[1] += x.it.pts;
      el.insertAdjacentHTML('beforeend', verdict(x.it, v, g));
    }
    $$('input,textarea,[type=submit]', f).forEach(x => x.disabled = true); $('[type=submit]', f).remove(); $('#confirm').remove(); $('.letters')?.remove();
    players.forEach(p => { const t = TEXTS.find(x => x.id === p.dataset.text); p.insertAdjacentHTML('afterend', `<div class="text" lang="cs">${t.lines.map(l => `<p>${esc(l[1])}</p>`).join('')}</div>`); });
    addLog(label, skill, score, max); save(); if (onDone) onDone(score, max);
    f.insertAdjacentHTML('beforebegin', gradeBox(score, max) + (Object.keys(bySec).length > 1 ? `<ul class="parts">${Object.entries(bySec).map(([k, s]) => `<li><span>${k}</span> <b>${s[0]} of ${s[1]}</b></li>`).join('')}</ul>` : '') + `<div class="row"><a class="btn quiet" href="${back}">Back</a></div>`);
    scrollTo(0, 0);
  };
}

// ---------- pages ----------
function home() {
  const due = testState(), rv = reviewItems(), doneToday = reviewDone(), hw = HOMEWORK.find(h => h[0] >= dayKey());
  app.innerHTML = `<div class="hero"><h1 lang="cs">Ahoj, Ivane!</h1><p>You answer first. The explanation comes after.</p></div>
  <div class="today"><div><h2>${doneToday ? 'Today’s review is done' : 'Today’s review'}</h2><p>${rv.items.length} questions, about 10 minutes. ${rv.due ? rv.due + (rv.due === 1 ? ' is' : ' are') + ' due again.' : 'Words, grammar and cases mixed.'}</p></div><a class="btn" href="#/review">${doneToday ? 'Do another' : 'Start'}</a></div>
  <nav class="columns" aria-label="The seven cases">${CASES.map(c => { const m = Math.round(mastery(c.n) * 100); return `<a href="#/cases/${c.n}" style="--c:${c.color};--fg:${c.fg};--m:${m}%" aria-label="${c.n}. ${c.name}, ${m} percent learned"><i></i><b>${c.n}</b><span>${c.name}</span><small>${m} %</small></a>`; }).join('')}</nav>
  <p class="caption">Each column fills as you answer that case correctly.</p>
  <ul class="menu">
    <li><a href="#/homework"><b>Homework</b><span>${hw ? `For ${hwDay(hw[0])} ${hwCount(hw).join(' of ')} done` : 'All of Lucie’s homework'}</span></a></li>
    <li><a href="#/classes"><b>Classes</b><span>A log of all ${CLASSES.length} classes so far</span></a></li>
    <li><a href="#/words"><b>Words</b><span>${WORDS.length} words, Czech and English</span></a></li>
    <li><a href="#/study"><b>Study</b><span>Every word explained, with example sentences. No questions</span></a></li>
    <li><a href="#/grammar"><b>Grammar</b><span>${ALL_GRAMMAR.length} questions from class and homework</span></a></li>
    <li><a href="#/skills"><b>Skills</b><span>Reading, listening, writing and speaking, like the exam</span></a></li>
    <li><a href="#/mistakes"><b>My mistakes</b><span>What you get wrong most, and practice for it</span></a></li>
    <li><a href="#/test"><b>Weekend test</b><span>${esc(due.short)}</span></a></li>
  </ul>`;
}
function picker(title, intro, topics, start) {
  app.innerHTML = `<h1>${title}</h1><p class="intro">${intro}</p><form class="pick"><fieldset><legend>Difficulty</legend><div class="seg">${[['mixed', 'Mixed'], ['easy', 'Easy'], ['hard', 'Hard']].map(([v, l], i) => `<label><input type="radio" name="lv" value="${v}" ${i ? '' : 'checked'}><span>${l}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>Questions</legend><div class="seg">${[10, 20, 30].map((n, i) => `<label><input type="radio" name="n" value="${n}" ${i ? '' : 'checked'}><span>${n}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>Topic</legend><div class="topics"><button type="button" class="topic all" data-t="">Everything</button>${topics.map(t => `<button type="button" class="topic" data-t="${esc(t[0])}">${esc(t[0])}<small>${esc(t[1])}</small></button>`).join('')}</div></fieldset></form>`;
  $$('.topic').forEach(b => b.onclick = () => { const d = new FormData($('form')); start(b.dataset.t, d.get('lv'), +d.get('n')); });
}
function words() {
  picker('Words', 'Easy asks for the English. Hard asks you to write the Czech. Stuck? Press Hint. To read the words first, open <a href="#/study">Study</a>.', WORD_TOPICS.map(t => [t.name, /^home/.test(t.dates) ? t.dates : /^site/.test(t.dates) ? 'from texts and exercises' : 'class ' + t.dates]), (t, lv, n) => {
    const ws = WORDS.filter(w => !t || w.topic === t);
    let items = ws.flatMap(w => [lv !== 'hard' && wordItem(w, 'choice'), lv !== 'hard' && wordItem(w, 'en'), lv !== 'easy' && wordItem(w, 'cz'), lv === 'mixed' && wordItem(w, 'cz')].filter(Boolean));
    const seen = new Set(); items = choose(items, items.length).filter(it => { const k = it.id.slice(3); return seen.has(k) ? false : seen.add(k); }).slice(0, n);
    runDrill('Words' + (t ? ': ' + t : ''), 'Words', items, '#/words');
  });
}
function grammar() {
  const tops = [...new Set(ALL_GRAMMAR.map(g => g[0]))];
  picker('Grammar', 'Sentences from your lessons and homework. Easy gives you options; hard makes you write the word.', tops.map(t => { const k = ALL_GRAMMAR.filter(g => g[0] === t).length; return [t, `${k} questions`]; }), (t, lv, n) =>
    runDrill('Grammar' + (t ? ': ' + t : ''), 'Grammar', choose(ALL_GRAMMAR.filter(g => !t || g[0] === t).map(grammarItem).filter(i => lv === 'mixed' || i.level === lv), n), '#/grammar'));
}
function casesPage() {
  app.innerHTML = `<h1>Cases</h1>
  <div class="prose"><p>A case is the ending a noun takes to show its job in the sentence. English uses word order and small words like “of” and “to”; Czech changes the end of the word.</p>
  <h2>Does the tense change the case?</h2><p>No. The verb or the preposition picks the case, and it stays the same in the present, past and future. Only the verb moves in time:</p>
  <table class="tense"><tr><th>Present</th><td lang="cs">Kupuju <b>knihu</b>.</td><td lang="cs">Kupuju <b>knihy</b>.</td></tr><tr><th>Past</th><td lang="cs">Koupil jsem <b>knihu</b>.</td><td lang="cs">Koupil jsem <b>knihy</b>.</td></tr><tr><th>Future</th><td lang="cs">Koupím <b>knihu</b>.</td><td lang="cs">Koupím <b>knihy</b>.</td></tr></table>
  <h2>How to find the case</h2><p>Look for a preposition first, because it decides. If there is none, ask what the verb needs. Then change the ending for the word’s gender and number.</p></div>
  <h2>Choose a case</h2><ul class="caselist">${CASES.map(c => `<li><a href="#/cases/${c.n}" style="--c:${c.color};--fg:${c.fg}"><b>${c.n}</b><span><strong>${c.name}</strong> <em lang="cs">${c.cz}</em><small>${esc(c.idea)}</small></span></a></li>`).join('')}</ul>
  <h2>Practise across cases</h2><div class="topics"><button class="topic" data-p="steps">Step by step<small>first the case and why, then the form</small></button><button class="topic" data-p="mix">All cases mixed<small>present, past, future</small></button><button class="topic" data-p="prep">Prepositions<small>which case follows?</small></button><button class="topic" data-p="pers">Personal pronouns<small>mě, tebe, ním…</small></button><button class="topic" data-p="poss">Possessive pronouns<small>mého, naší, jejích…</small></button></div>`;
  const go = { steps: ['Step by step', () => choose([1, 2, 3, 4, 6, 7].flatMap(caseDrills), 7).flatMap(stepPair)], mix: ['All cases', () => [2, 3, 4, 6, 7, 1, 5].flatMap(n => choose(caseItems(n), 3))], prep: ['Prepositions', () => choose(prepItems(), 12)], pers: ['Personal pronouns', () => choose(pronItems(), 12)], poss: ['Possessive pronouns', () => choose(possItems(), 12)] };
  $$('[data-p]').forEach(b => b.onclick = () => { const [l, f] = go[b.dataset.p]; runDrill(l, 'Cases', b.dataset.p === 'steps' ? f() : shuffle(f()), '#/cases'); });
}
// Tables you fill in yourself
function tables(c) {
  const i = c.n - 1, out = [];
  out.push({ t: 'Nouns', note: 'One model word for each type of noun.', rows: NOUNS.map(n => [n.sg[0], n.type, n.sg[i], n.pl[i], endingWhy(n, 'sg', i), endingWhy(n, 'pl', i)]) });
  out.push({ t: 'Adjectives', note: 'The adjective copies the case, gender and number of its noun.', rows: ADJ_ROWS.map(([l, g, st, h, so]) => [l, h ? 'hard' : 'soft', adjForm(st, g, h, 'sg', i), adjForm(st, g, h, 'pl', i, so), 'This is a ' + (h ? 'hard' : 'soft') + ' adjective.', 'Adjectives in the plural share their endings, apart from the 1st and 4th case.']) });
  out.push({ t: 'Possessive pronouns', note: 'Tvůj and svůj work like můj. Váš works like náš. Jeho and jejich never change.', rows: POSS.map(p => [p.label, '', p.sg[i], p.pl[i], 'It agrees with the thing owned, not the owner.', 'It agrees with the thing owned, not the owner.']) });
  if (c.n !== 5) out.push({ t: 'Personal pronouns', note: 'After a preposition, he, she and they start with n-.', one: true, rows: Object.entries(PERSONAL).map(([k, f]) => [k, '', f[i], null, `${k} in the ${c.name.toLowerCase()} is ${f[i].split('/').join(' or ')}.`]) });
  return out;
}
function casePage(n) {
  const c = CASES[n - 1]; if (!c) return casesPage();
  const prev = CASES[n - 2], next = CASES[n], tb = tables(c);
  app.innerHTML = `<div class="casehead" style="--c:${c.color};--fg:${c.fg}"><b>${c.n}</b><div><h1>${c.name}</h1><p><span lang="cs">${c.cz}</span> ${c.q}</p></div></div>
  <div class="prose"><p class="lead">${esc(c.idea)}</p><p>${esc(c.inClass)}</p><h2>When you use it</h2>${caseUses(c)}${c.preps.length ? `<h2>Prepositions</h2><ul class="preps">${c.preps.map(p => { const m = p.match(/^(.*?) \((.*)\)$/); return `<li><b lang="cs">${esc(m[1])}</b> ${esc(m[2])}</li>`; }).join('')}</ul>` : `<h2>Prepositions</h2><p>None. This case never follows a preposition.</p>`}<h2>Watch out</h2><p>${esc(c.trap)}</p></div>${caseStudy(c)}
  <div class="row"><button class="btn" data-d="mixed">Practise: mixed</button>${n === 5 ? '' : '<button class="btn quiet" data-st>Step by step</button><button class="btn quiet" data-d="easy">Easy</button><button class="btn quiet" data-d="hard">Hard</button>'}</div>
  <h2>In the present, past and future</h2><p>Fill each gap, then check.</p>
  <form class="fill" id="ex"><table class="grid"><tr><td></td><th>Singular</th><th>Plural</th></tr>${['present', 'past', 'future'].map(t => `<tr><th>${t[0].toUpperCase() + t.slice(1)}</th>${['sg', 'pl'].map(s => { const k = c.ex.findIndex(e => e[0] === t && e[1] === s), e = c.ex[k], g = gap(e[2]); return `<td data-k="${k}"><p lang="cs">${g.s.split('___').map(esc).join(field('x' + k, 'blank', 'Form of ' + e[3]))}</p><small>${esc(e[3])}: ${esc(e[4])}</small><div class="fb" aria-live="polite"></div></td>`; }).join('')}</tr>`).join('')}</table><button class="btn">Check</button></form>
  <h2>Fill in the tables</h2><p>Test yourself on the endings. Rows you leave empty are not marked.</p>
  ${tb.map((t, k) => `<details class="tab" ${k ? '' : 'open'}><summary>${t.t}</summary><p>${t.note}</p><form class="fill" data-tab="${k}"><table><tr><th>Basic form</th><th>${t.one ? c.name : 'Singular'}</th>${t.one ? '' : '<th>Plural</th>'}</tr>${t.rows.map((r, j) => r[2] === null ? '' : `<tr><th><span lang="cs">${esc(r[0])}</span><small>${esc(r[1])}</small></th>${[2, 3].map(z => t.one && z === 3 ? '' : `<td>${field(`t${j}_${z}`, 'cell', r[0] + (z === 2 ? ', singular' : ', plural'))}<div class="fb" aria-live="polite"></div></td>`).join('')}</tr>`).join('')}</table><div class="row"><button class="btn">Check</button><button type="button" class="btn quiet" data-show>Show the answers</button></div></form></details>`).join('')}
  ${letterBar()}<div class="row ends">${prev ? `<a href="#/cases/${prev.n}">${prev.n}. ${prev.name}</a>` : '<span></span>'}${next ? `<a href="#/cases/${next.n}">${next.n}. ${next.name}</a>` : ''}</div>`;
  $$('[data-d]').forEach(b => b.onclick = () => { const all = caseItems(n).concat(b.dataset.d === 'easy' ? [] : pronItems().filter(x => x.c === n), b.dataset.d === 'easy' ? [] : possItems().filter(x => x.c === n)); runDrill(c.name, 'Cases', choose(b.dataset.d === 'mixed' ? all : all.filter(x => x.level === b.dataset.d), 12), '#/cases/' + n); });
  const tg = $('[data-from]'); if (tg) tg.onchange = () => $('.changes').classList.toggle('nofrom', !tg.checked);
  const sb = $('[data-st]'); if (sb) sb.onclick = () => runDrill(c.name + ', step by step', 'Cases', choose(caseDrills(n), 6).flatMap(stepPair), '#/cases/' + n);
  const mark = (inp, fb, it) => {
    const v = gradeItem(it, inp.value); inp.disabled = true; inp.classList.add(v.ok ? (v.watch ? 'watch' : 'ok') : 'no');
    fb.innerHTML = v.ok ? (v.watch ? esc(v.watch) : '') : `Incorrect: <b lang="cs">${esc(it.a.join(' or '))}</b>. ${esc(it.why)}`;
    remember(it, v.ok); return v.ok;
  };
  const tally = (label, list) => { if (list.length) addLog(label, 'Cases', list.filter(Boolean).length, list.length); };
  $('#ex').onsubmit = e => { e.preventDefault(); const r = []; $$('#ex td[data-k]').forEach(td => { const inp = $('input', td); if (inp.disabled || !inp.value.trim()) return; r.push(mark(inp, $('.fb', td), caseExample(c, c.ex[td.dataset.k]))); }); tally(c.name + ': sentences', r); };
  $$('form[data-tab]').forEach(f => {
    const t = tb[f.dataset.tab];
    const cells = $$('input.cell', f).map(inp => { const [, j, z] = inp.name.match(/t(\d+)_(\d)/), r = t.rows[j]; return { inp, it: { id: `tb:${n}:${t.t}:${r[0]}:${z}`, kind: 'type', mode: 'cz', pts: 1, a: r[z].split('/'), why: r[+z + 2], c: n } }; });
    f.onsubmit = e => { e.preventDefault(); const r = []; for (const { inp, it } of cells) if (!inp.disabled && inp.value.trim()) r.push(mark(inp, inp.nextElementSibling, it)); tally(`${c.name}: ${t.t.toLowerCase()}`, r); };
    $('[data-show]', f).onclick = () => cells.forEach(({ inp, it }) => { if (!inp.disabled) { inp.value = it.a.join(' / '); inp.disabled = true; } });
  });
}
function skills() {
  const li = t => `<li><button data-t="${t.id}">${esc(t.title)}<small>${t.q.length} questions</small></button></li>`;
  app.innerHTML = `<h1>Read, listen, write, speak</h1><p class="intro">The tasks follow the A1 and A2 exams: short notices, adverts and everyday dialogues.</p>
  <div class="three"><section><h2>Read</h2><ul class="picklist">${TEXTS.filter(t => t.kind === 'read').map(li).join('')}</ul></section><section><h2>Listen</h2><ul class="picklist">${TEXTS.filter(t => t.kind === 'listen').map(li).join('')}</ul></section><section><h2>Write</h2><ul class="picklist"><li><button data-w="s">Five sentences<small>English to Czech</small></button></li>${ESSAYS.map(e => `<li><button data-w="${e.id}">${esc(e.task)}<small>short message</small></button></li>`).join('')}</ul></section><section><h2>Speak</h2><ul class="picklist">${SPEAKING.map(s => `<li><button data-s="${s.id}">${esc(s.title)}<small>record and compare</small></button></li>`).join('')}</ul></section></div>`;
  $$('[data-s]').forEach(b => b.onclick = () => location.hash = '#/speak/' + b.dataset.s);
  $$('[data-t]').forEach(b => b.onclick = () => { const t = TEXTS.find(x => x.id === b.dataset.t); scrollTo(0, 0); runPaper({ label: t.title, skill: t.kind === 'read' ? 'Reading' : 'Listening', back: '#/skills', sections: [{ title: t.title, blocks: [{ text: t.id, items: textItems(t) }] }] }); });
  $$('[data-w]').forEach(b => b.onclick = () => { if (b.dataset.w === 's') return runDrill('Sentences', 'Writing', choose(SENTENCES.map(sentenceItem), 5), '#/skills'); const e = ESSAYS.find(x => x.id === b.dataset.w); scrollTo(0, 0); runPaper({ label: 'Message', skill: 'Writing', back: '#/skills', sections: [{ title: 'Write a message', blocks: [{ items: [essayItem(e)] }] }] }); });
}
function testState() {
  const d = new Date(), w = d.getDay(), sat = new Date(d); sat.setDate(d.getDate() + (w === 0 ? -1 : 6 - w));
  const key = dayKey(sat), open = w === 6 || w === 0, t = DB.tests[key];
  const short = open ? (t?.done ? 'Done for this weekend' : t ? 'Started. Finish it by Sunday' : 'Open now, until Sunday night') : 'Opens Saturday ' + niceDate(key);
  return { key, open, t, short };
}
function testPage() {
  const { key, open, t, short } = testState(), done = Object.entries(DB.tests).filter(x => x[1].done).sort().reverse();
  app.innerHTML = `<h1>Weekend test</h1><p class="lead">${esc(short)}.</p><div class="prose"><p>A new mix every weekend, using only material from your class doc. It has five parts: reading, listening, words, grammar and writing. Easy questions give 1 point, hard ones 2, and the message 6. You need 60 % to pass, like the A2 exam.</p><p>One try per weekend. Your answers are saved as you go, and you see the corrections after handing in.</p></div>
  <div class="row">${open && !t?.done ? `<button class="btn" id="go">${t ? 'Continue the test' : 'Start the test'}</button>` : ''}<button class="btn quiet" id="try">Try a practice test</button></div>
  ${done.length ? `<h2>Official results</h2><table><tr><th>Weekend</th><th>Points</th><th>Mark</th></tr>${done.map(([k, x]) => `<tr><td>${niceDate(k)}</td><td>${x.score} of ${x.max}</td><td><span class="mark small m${markOf(x.score / x.max * 100)}">${markOf(x.score / x.max * 100)}</span></td></tr>`).join('')}</table>` : ''}`;
  if ($('#go')) $('#go').onclick = () => {
    const st = DB.tests[key] ||= { sections: buildTest(key), answers: {} }; save(); scrollTo(0, 0);
    runPaper({ label: 'Weekend test ' + niceDate(key), skill: 'Test', sections: st.sections, answers: st.answers, test: true, back: '#/test', onAnswer: a => { st.answers = a; save(); }, onDone: (score, max) => { DB.tests[key] = { done: true, score, max }; save(); } });
  };
  $('#try').onclick = () => { scrollTo(0, 0); runPaper({ label: 'Practice test', skill: 'Practice test', sections: buildTest('p' + Math.random()), test: true, back: '#/test' }); };
}
function grades() {
  const by = {}; for (const l of DB.log) { const s = by[l.skill] ||= [0, 0, 0]; s[0] += l.score; s[1] += l.max; s[2]++; }
  app.innerHTML = `<h1>Grades</h1>${DB.log.length ? `<table><tr><th>Skill</th><th>Sessions</th><th>Points</th><th>Average</th><th>Mark</th></tr>${Object.entries(by).map(([k, s]) => { const p = s[0] / s[1] * 100, m = markOf(p); return `<tr><td>${esc(k)}</td><td>${s[2]}</td><td>${s[0]} of ${s[1]}</td><td>${Math.round(p)} %</td><td><span class="mark small m${m}">${m}</span></td></tr>`; }).join('')}</table>
  <h2>Latest sessions</h2><table><tr><th>Date</th><th>What</th><th>Points</th><th>Mark</th></tr>${DB.log.slice(-25).reverse().map(l => { const m = markOf(l.score / l.max * 100); return `<tr><td>${niceDate(l.d)}</td><td>${esc(l.label)}</td><td>${l.score} of ${l.max}</td><td><span class="mark small m${m}">${m}</span></td></tr>`; }).join('')}</table>` : '<p class="lead">No grades yet. Finish any exercise and it appears here.</p>'}
  <div class="prose"><h2>How marks work</h2><p>Czech school marks: 1 from 90 %, 2 from 75 %, 3 from 60 %, 4 from 45 %, and 5 below that.</p><h2>Back up your progress</h2><p>Progress is kept in this browser only. Save a copy before you clear browser data or change computers.</p></div><div class="row"><button class="btn quiet" id="ex">Save a copy</button><label class="btn quiet">Load a copy<input type="file" id="im" accept=".json" class="sr"></label></div><p id="msg" aria-live="polite"></p>`;
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(DB)], { type: 'application/json' })); a.download = `czech-progress-${dayKey()}.json`; a.click(); };
  $('#im').onchange = async e => { try { const x = JSON.parse(await e.target.files[0].text()); if (!Array.isArray(x.log) || !x.items || !x.tests) throw 0; DB = { items: x.items, cases: x.cases || {}, log: x.log, tests: x.tests, hw: x.hw || {} }; save(); grades(); $('#msg').textContent = 'Progress loaded.'; } catch { $('#msg').textContent = 'That file is not a saved copy of your progress. Choose a czech-progress file.'; } };
}
// The class log: newest first
function classes() {
  const list = CLASSES.slice().reverse(), at = k => new Date(k + 'T12:00'), month = k => at(k).toLocaleDateString('en-GB', { month: 'long' }), short = k => `${+k.slice(8)}. ${+k.slice(5, 7)}.`;
  const rows = ns => `<dl>${ns.map(([c, e]) => `<div><dt lang="cs">${esc(c)}</dt><dd>${esc(e)}</dd></div>`).join('')}</dl>`;
  const allNotes = k => { const ss = CLASS_NOTES[k]; return ss ? `<details class="notes"${k === list[0][0] ? ' open' : ''}><summary>All notes <span>${ss.reduce((n, s) => n + s[1].length, 0)} lines</span></summary>${ss.map(([h, ns]) => `<h3>${esc(h)}</h3>${rows(ns)}`).join('')}</details>` : ''; };
  const months = [...new Set(list.map(c => month(c[0])))];
  app.innerHTML = `<h1>Classes</h1><p class="intro">Everything from each class, newest first. Open “All notes” to see the whole lesson.</p><p><button type="button" class="btn quiet sm" id="openall">Open all notes</button></p><div class="log"><nav aria-label="Class dates">${months.map(m => `<b>${m}</b><div>${list.filter(c => month(c[0]) === m).map(c => `<button type="button" data-go="${c[0]}" aria-label="${esc(short(c[0]) + ' ' + c[1])}">${+c[0].slice(8)}</button>`).join('')}</div>`).join('')}</nav>
  <div>${list.map(([k, t, sum, notes]) => `<article id="c${k}" tabindex="-1"><p class="date"><b>${short(k)}</b> ${at(k).toLocaleDateString('en-GB', { weekday: 'long' })}</p><h2>${esc(t)}</h2><p>${esc(sum)}</p>${rows(notes)}${allNotes(k)}<p><button type="button" class="btn quiet sm" data-pc="${k}" aria-label="Practise the class of ${short(k)}">Practise this class</button></p>${CLASS_LINKS[k] ? `<p class="links">Exercises from class: ${CLASS_LINKS[k].map(([l, u]) => `<a lang="cs" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join(', ')}</p>` : ''}</article>`).join('')}</div></div>`;
  $$('[data-pc]').forEach(b => b.onclick = () => { scrollTo(0, 0); runDrill('Class ' + short(b.dataset.pc), 'Classes', classItems(b.dataset.pc), '#/classes'); });
  const oa = $('#openall');
  oa.onclick = () => { const open = oa.textContent.startsWith('Open'); $$('.notes').forEach(d => { d.open = open; }); oa.textContent = open ? 'Close all notes' : 'Open all notes'; };
  const btns = $$('[data-go]');
  btns.forEach(b => b.onclick = () => { const a = $('#c' + b.dataset.go), d = a.querySelector('.notes'); if (d) d.open = true; a.scrollIntoView(); a.focus({ preventScroll: true }); });
  // Mark the date you are reading
  const io = new IntersectionObserver(es => { if (!app.contains(btns[0])) return io.disconnect(); es.forEach(e => { if (e.isIntersecting) btns.forEach(b => b.toggleAttribute('aria-current', 'c' + b.dataset.go === e.target.id)); }); }, { rootMargin: '-15% 0px -75% 0px' });
  $$('.log article').forEach(a => io.observe(a));
}
function route() {
  stopVoice(); stopMic(); app.classList.remove('wide'); const [, p, n] = location.hash.split('/');
  $$('header nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#/' + p));
  ({ review, mistakes, speak: () => speaking(n), homework: () => n ? homeworkDay(n) : homework(), classes, words, grammar, cases: () => n ? casePage(+n) : casesPage(), study: () => n === 'cases' ? studyCases() : study(), skills, test: testPage, grades }[p] || home)();
  scrollTo(0, 0);
}
// Clicking the link of the page you are already on restarts it
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });
addEventListener('hashchange', route); route();
