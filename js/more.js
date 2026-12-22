// Daily review, mistakes, case steps, speaking and class practice
const todayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);

// ---------- every practice question, by id ----------
// Step 1: which case, and why. Step 2: the form.
function stepPair(d) {
  const low = CASES[d.c - 1].name.toLowerCase(), num = d.id.includes(':pl:') ? 'plural' : 'singular';
  const say = n => `${n}. ${d.rule.replace(new RegExp(low, 'i'), CASES[n - 1].name.toLowerCase())}`;
  const others = shuffle([1, 2, 3, 4, 6, 7].filter(n => n !== d.c)).slice(0, 3);
  return [{ id: 'st:' + d.id, skill: 'Cases', topic: CASES[d.c - 1].name, step: true, kind: 'choice', mode: 'cz', level: 'easy', pts: 1, q: 'Step 1. Which case goes in the gap, and why?', s: d.s, hint: d.hint, a: [say(d.c)], o: shuffle([d.c, ...others]).map(say), why: d.rule, c: d.c },
    { ...d, q: `Step 2. Now write the form: ${low} ${num}.` }];
}
const caseDrills = n => caseItems(n).filter(i => i.rule && i.kind === 'type');
let POOL = null;
function pool() {
  if (POOL) return POOL;
  POOL = new Map();
  const cs = [1, 2, 3, 4, 5, 6, 7].flatMap(caseItems);
  for (const i of [...WORDS.flatMap(w => ['choice', 'en', 'cz'].map(k => wordItem(w, k))), ...ALL_GRAMMAR.map(grammarItem), ...SENTENCES.map(sentenceItem), ...cs, ...pronItems(), ...possItems(), ...prepItems(), ...cs.filter(i => i.rule && i.kind === 'type').map(d => stepPair(d)[0])]) POOL.set(i.id, i);
  return POOL;
}
// What an item trains, for the mistakes page
function groupOf(i) {
  if (i.step) return 'Choosing the case';
  if (i.skill === 'Cases' && /^(d|x):/.test(i.id)) return `${i.topic} ${/:pl:|, plural/.test(i.id + i.hint) ? 'plural' : 'singular'}`;
  if (i.skill === 'Cases') return i.topic;
  return i.skill === 'Words' ? 'Words: ' + i.topic : i.skill === 'Writing' ? 'Whole sentences' : 'Grammar: ' + i.topic;
}
const wordKey = i => i.word ? i.id.slice(3) : i.id;
const unique = list => { const seen = new Set(); return list.filter(i => seen.has(wordKey(i)) ? false : seen.add(wordKey(i))); };

// ---------- daily review ----------
function reviewItems() {
  const day = todayNo(), due = [], fresh = { Words: [], Grammar: [], Cases: [] }, seen = new Set(), out = [];
  for (const i of pool().values()) {
    const r = DB.items[i.id];
    if (!r) { if (fresh[i.skill] && !i.step) fresh[i.skill].push(i); }
    else if ((r[2] ?? (r[1] ? day : day + 1)) <= day) due.push([r[1] - r[0] + Math.random(), i]);
    // A word already planned for another day is not new
    else if (i.word) seen.add(wordKey(i));
  }
  const add = i => { if (!seen.has(wordKey(i))) { seen.add(wordKey(i)); out.push(i); } };
  for (const [, i] of due.sort((a, b) => b[0] - a[0])) { seen.delete(wordKey(i)); if (out.length < 14 && !out.some(o => wordKey(o) === wordKey(i))) out.push(i); seen.add(wordKey(i)); }
  const nDue = out.length, kinds = Object.values(fresh).map(a => shuffle(a));
  for (let k = 0; out.length < 20 && kinds.some(a => a.length); k++) { const i = kinds[k % 3].pop(); if (i) add(i); }
  return { items: shuffle(out), due: nDue };
}
const reviewDone = () => DB.log.some(l => l.d === dayKey() && l.label === 'Daily review');
function review() { runDrill('Daily review', 'Review', reviewItems().items, '#/'); }

// ---------- mistakes ----------
function mistakeGroups() {
  const g = {};
  for (const id in DB.items) {
    const i = pool().get(id), r = DB.items[id]; if (!i) continue;
    const h = r[4] || '0'.repeat(Math.min(3, r[1])) + '1'.repeat(Math.min(3, r[0])), x = g[groupOf(i)] ||= { wrong: 0, n: 0, items: [] };
    const w = [...h].filter(c => c === '0').length; x.wrong += w; x.n += h.length; if (w) x.items.push(i);
  }
  const bad = x => x.wrong / (x.n + 2);
  return Object.entries(g).filter(([, x]) => x.wrong).sort((a, b) => bad(b[1]) - bad(a[1]));
}
function mistakes() {
  const gs = mistakeGroups();
  app.innerHTML = `<h1>My mistakes</h1>${gs.length ? `<p class="intro">What you get wrong most, worst first. It counts your latest answers, so it shrinks as you improve.</p><ul class="bars">${gs.map(([k, x], j) => `<li><div><b>${esc(k)}</b><span>${x.wrong} of ${x.n} wrong</span></div><i style="--w:${Math.round(x.wrong / x.n * 100)}%"></i><button class="btn quiet sm" data-g="${j}" aria-label="Practise ${esc(k)}">Practise</button></li>`).join('')}</ul>` : '<p class="lead">No mistakes yet. Do a review or any exercise, and what you miss will appear here.</p><div class="row"><a class="btn" href="#/review">Start today’s review</a></div>'}`;
  $$('[data-g]').forEach(b => b.onclick = () => {
    const [k, x] = gs[b.dataset.g], rest = choose([...pool().values()].filter(i => groupOf(i) === k && !x.items.includes(i)), 20);
    runDrill('Mistakes: ' + k, 'Mistakes', unique([...shuffle(x.items), ...rest]).slice(0, 10), '#/mistakes');
  });
}

// ---------- practise a class ----------
const CLASS_TOPICS = [[/vocative/i, 'c:5'], [/accusative/i, 'g:Accusative', 'c:4'], [/genitive plural/i, 'g:Genitive plural'], [/genitive|amounts|belonging/i, 'g:Genitive', 'c:2'], [/locative/i, 'g:Locative', 'c:6'], [/dative plural/i, 'g:Dative plural', 'c:3'], [/dative/i, 'g:Dative', 'c:3'], [/instrumental plural/i, 'g:Instrumental plural', 'c:7'], [/instrumental/i, 'g:Instrumental', 'c:7'], [/nominative plural/i, 'g:Plural people'], [/possessive/i, 'g:Possessives'], [/pronoun/i, 'g:Pronouns'], [/aspect/i, 'g:Aspect'], [/prefix/i, 'g:Aspect', 'g:Verb prefixes'], [/future/i, 'g:Future'], [/\bpast\b/i, 'g:Past'], [/modal/i, 'g:Modal verbs'], [/verb groups|verbs in|být|motion/i, 'g:Present tense'], [/liking|rád/i, 'g:Like: rád, líbí se, chutná'], [/time\b|dates|ordinal|numbers|when\?/i, 'g:Dates and time'], [/kdy/i, 'g:kdy or když'], [/do or na|do, na/i, 'g:Where to: do, na, k'], [/something|some, any/i, 'g:Negatives'], [/second position/i, 'g:Word order'], [/adverb/i, 'g:Adjective or adverb'], [/jestli/i, 'g:Jestli'], [/proto/i, 'g:Protože or proto'], [/locative plural/i, 'g:Locative plural'], [/motion/i, 'g:Motion verbs: now or often'], [/holidays, nominative|instrumental, travel/i, 'g:Where is it: pod, nad, za, před'], [/locative pronouns/i, 'g:Locative pronouns'], [/instrumental pronouns/i, 'g:Instrumental pronouns'], [/dative/i, 'g:Dative pronouns'], [/family|relatives/i, 'w:Family'], [/room/i, 'w:Home'], [/routine/i, 'w:Daily routine'], [/shop|clothes|colours/i, 'w:Shopping and clothes'], [/food|restaurant|cuisine/i, 'w:Food and restaurant'], [/the way|where\?/i, 'w:Town and directions'], [/post office|bank/i, 'w:Post and bank'], [/doctor|health|body/i, 'w:Health'], [/travel|ticket|weather|holiday|hotel/i, 'w:Travel and weather'], [/opinion/i, 'w:Feelings and verbs'], [/introductions|adjectives,|opposites|jobs/i, 'w:First days'], [/všichni/i, 'g:Všichni, každý, žádný'], [/literature/i, 'w:Culture and literature']];
function practice(code) {
  const k = code.slice(0, code.indexOf(':')), v = code.slice(code.indexOf(':') + 1);
  if (k === 'g') return ALL_GRAMMAR.filter(g => g[0] === v).map(grammarItem);
  if (k === 'c') return caseItems(+v);
  if (k === 'pp') return pronItems().filter(i => i.c === +v);
  return WORDS.filter(w => w.topic === v).flatMap(w => [wordItem(w, 'choice'), wordItem(w, 'cz')]);
}
const mixed = (codes, n) => unique(codes.flatMap(c => choose(unique(choose(practice(c), 999)), Math.ceil(n / codes.length)))).slice(0, n);
function classItems(date) {
  const at = CLASSES.findIndex(c => c[0] === date), [, title, sum, notes] = CLASSES[at];
  const near = [...CLASSES.slice(Math.max(0, at - 3), at), ...CLASSES.slice(at + 1, at + 4)].flatMap(c => c[3]);
  // Short lines from the full notes; a line that repeats the Czech would give the answer away
  const ok = ([cz, en]) => cz.length < 75 && en.length < 80 && en.length > 2 && !/[✓✗]/.test(cz) && !(en.match(/\p{L}{3,}/gu) || []).some(w => cz.toLowerCase().includes(w.toLowerCase()));
  const all = (CLASS_NOTES[date] || []).flatMap(s => s[1]).filter(x => ok(x) && !notes.some(n => n[0] === x[0]));
  // Wrong options must not mean the same as the answer, and should be about as long
  const ws = e => new Set(e.toLowerCase().match(/\p{L}{4,}/gu) || []);
  const alike = (a, b) => { const x = ws(a), y = ws(b), same = [...x].filter(w => y.has(w)).length; return a.includes(b) || b.includes(a) || same > 1 || (same && same >= Math.min(x.size, y.size) / 2); };
  const ns = [...shuffle(notes).slice(0, 4), ...shuffle(all).slice(0, 8)].map(([cz, en]) => {
    const wrong = [...new Set(shuffle([...notes, ...all, ...near]).map(x => x[1]).filter(e => !alike(e, en)))].sort((a, b) => Math.abs(a.length - en.length) - Math.abs(b.length - en.length)).slice(0, 8);
    const picked = shuffle(wrong).slice(0, 3);
    return { id: `n:${date}:${cz}`, skill: 'Classes', topic: title, kind: 'choice', mode: 'cz', level: 'easy', pts: 1, q: 'Which explanation fits?', big: cz, a: [en], o: shuffle([en, ...picked]), why: `“${cz}”: ${en}` };
  });
  const codes = [...new Set(CLASS_TOPICS.filter(([re]) => re.test(title + ' ' + sum)).flatMap(x => x.slice(1)))];
  return [...ns, ...(codes.length ? shuffle(mixed(codes, 7)) : [])];
}

// ---------- speaking ----------
let recorder = null;
function stopMic() { if (recorder && recorder.state !== 'inactive') recorder.stop(); recorder = null; }
function speaking(id) {
  const t = SPEAKING.find(x => x.id === id);
  if (!t) return skills();
  const max = t.points.length + 2, noVoice = () => { $('#recmsg').textContent = 'This browser has no Czech voice. Open the site in Microsoft Edge to listen.'; };
  const speak = (lines, who, rate) => voices.length ? say(lines.map(x => [who, x]), rate) : noVoice();
  app.innerHTML = `<div class="progress"><a href="#/skills">Stop</a><span>Speaking</span></div><div class="speak"><h1>${esc(t.title)}</h1>${t.scene ? `<svg class="scene" viewBox="0 0 640 360" role="img" aria-label="Picture to describe">${SCENES[t.scene]}</svg>` : ''}
    <ul class="asks" lang="cs">${t.q.map(q => `<li>${esc(q)}</li>`).join('')}</ul><div class="row"><button class="btn" id="rec">Record my answer</button><button class="btn quiet" id="hear">Hear the questions</button></div><p id="recmsg" aria-live="polite">Speak for about a minute. The recording stays on this computer.</p><div id="mine"></div>
    <div id="cmpbox"><button class="btn quiet" id="cmp">I have answered. Compare</button></div></div>`;
  let chunks = [], url = null;
  $('#hear').onclick = () => speak(t.q, 'A', .9);
  $('#rec').onclick = async () => {
    const b = $('#rec');
    if (recorder && recorder.state === 'recording') return recorder.stop();
    stopVoice(); b.disabled = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!b.isConnected) return stream.getTracks().forEach(x => x.stop());
      const r = recorder = new MediaRecorder(stream); chunks = [];
      r.ondataavailable = e => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach(x => x.stop()); if (!b.isConnected) return;
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
        $('#mine').innerHTML = `<audio controls src="${url}" aria-label="My answer"></audio>`; b.textContent = 'Record again'; $('#recmsg').textContent = 'Listen to yourself, then compare.';
      };
      r.start(); b.textContent = 'Stop recording'; $('#recmsg').textContent = 'Recording. Speak now.';
    } catch { $('#recmsg').textContent = 'The microphone is not available. Allow it in the browser, or just answer aloud.'; }
    b.disabled = false;
  };
  $('#cmp').onclick = () => {
    stopMic();
    $('#cmpbox').innerHTML = `<h2>An example answer</h2><div class="text" lang="cs">${t.model.map(m => `<p>${esc(m)}</p>`).join('')}</div><div class="row"><button class="btn quiet" id="ex1">Hear it</button><button class="btn quiet" id="ex2">Hear it slowly</button></div>
      <form><h2>Grade yourself</h2><p>Tick what your answer really had.</p><ul class="ticks">${[...t.points, 'full sentences', 'no long pauses'].map(p => `<li><label><input type="checkbox"> ${esc(p[0].toUpperCase() + p.slice(1))}</label></li>`).join('')}</ul><button class="btn">Save my grade</button></form>`;
    $('#ex1').onclick = () => speak(t.model, 'B', .95); $('#ex2').onclick = () => speak(t.model, 'B', .65);
    $('#cmpbox form').onsubmit = e => {
      e.preventDefault(); stopVoice(); const n = $$('.ticks input:checked').length; addLog('Speaking: ' + t.title, 'Speaking', n, max);
      app.innerHTML = gradeBox(n, max) + `<div class="row"><a class="btn" href="#/speak/${t.id}">Try again</a><a class="btn quiet" href="#/skills">Back</a></div>`; scrollTo(0, 0);
    };
  };
}
