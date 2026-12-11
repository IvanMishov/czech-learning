// Building questions and grading answers. No page code here.
const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const clean = s => String(s || '').normalize('NFC').toLowerCase().replace(/[.,!?;:„“”"'’()…]/g, ' ').replace(/\s+/g, ' ').trim();
const cleanEn = s => clean(s).replace(/^(to|a|an|the) /, '');
const ORD = ['nominative', 'genitive', 'dative', 'accusative', 'vocative', 'locative', 'instrumental'];
const NUM = { sg: 'singular', pl: 'plural' };

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h; }
function shuffle(a, r = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// One wrong, missing, extra or swapped letter in the middle of a long word. Endings must be right: they carry the case.
function smallTypo(a, b, tail) {
  if (b.length < 6 || Math.abs(a.length - b.length) > 1 || a === b) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let j = 0; while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  if (i === 0 || j < tail) return false;
  const da = a.slice(i, a.length - j), db = b.slice(i, b.length - j);
  return Math.max(da.length, db.length) === 1 || (da.length === 2 && da === db[1] + db[0]);
}
const isOtherWord = (w, ans) => WORDS.some(x => x.cz.some(c => strip(clean(c)) === w && strip(clean(c)) !== ans));

// Result: {ok, watch, best}. watch = a note when the answer counts but has a slip.
function match(input, answers, mode) {
  const c = mode === 'en' ? cleanEn : clean, x = c(input);
  if (!x) return { ok: false, best: answers[0] };
  for (const a of answers) if (c(a) === x) return { ok: true, best: a };
  // hořký and horký are two different words, so that is not just an accent
  const other = mode === 'cz' && WORDS.some(w => w.cz.some(z => c(z) === x));
  for (const a of answers) if (!other && strip(c(a)) === strip(x)) return { ok: true, best: a, watch: 'accents' };
  for (const a of answers) {
    const A = strip(c(a)).split(' '), X = strip(x).split(' ');
    if (A.length !== X.length) continue;
    const off = A.map((w, i) => i).filter(i => A[i] !== X[i]);
    if (off.length === 1 && smallTypo(X[off[0]], A[off[0]], mode === 'en' ? 0 : 3) && (mode === 'en' || !isOtherWord(strip(x), strip(c(a))))) return { ok: true, best: a, watch: 'letter' };
  }
  if (mode === 'sentence') {
    const bag = s => strip(c(s)).split(' ').filter(w => !['ja', 'ty'].includes(w)).sort().join(' ');
    for (const a of answers) if (bag(a) === bag(x)) return { ok: true, best: a, watch: 'order' };
  }
  return { ok: false, best: answers[0] };
}
function watchNote(m) {
  if (m.watch === 'accents') return `Keep a watch on the accents: ${m.best}`;
  if (m.watch === 'letter') return `Keep a watch on the spelling: ${m.best}`;
  if (m.watch === 'order') return `Keep a watch on word order and accents: ${m.best}`;
  return '';
}
function gradeEssay(item, text) {
  const raw = ' ' + strip(String(text || '').toLowerCase()) + ' ', words = raw.trim().split(/\s+/).filter(Boolean).length;
  const list = item.points.map(([l, keys]) => [l, words >= 5 && keys.some(k => raw.includes(k)), 'content']);
  list.push(['at least 20 words (you wrote ' + words + ')', words >= 20]);
  list.push(['a greeting and a goodbye', /\b(ahoj|dobry|mil[ya]|cau|vazen)/.test(raw) && /(mej|hezky|shledanou|pozdrav|cau|nashle|dekuj|zatim)/.test(raw.trim().slice(5))]);
  list.push(['Czech accents used', words >= 10 && /[áčďéěíňóřšťúůýž]/i.test(text || '')]);
  return { pts: list.filter(x => x[1]).length, list };
}
// Full verdict for one question
function gradeItem(it, given) {
  if (it.kind === 'essay') { const e = gradeEssay(it, given); return { ok: e.pts >= 4, pts: e.pts, essay: e.list, best: it.model, why: '' }; }
  if (it.kind === 'choice') {
    const ok = given === it.a[0];
    return { ok, pts: ok ? it.pts : 0, best: it.a[0], why: ok ? '' : [given ? explainWrong(it, given) : '', it.why].filter(Boolean).join(' ') };
  }
  const m = match(given, it.a, it.mode);
  return { ok: m.ok, pts: m.ok ? it.pts : 0, best: m.ok ? m.best : it.a[0], watch: watchNote(m), why: m.ok ? '' : [clean(given) ? explainWrong(it, given) : '', it.why].filter(Boolean).join(' ') };
}
// What the wrong answer actually is
function explainWrong(it, given) {
  const x = strip(clean(given));
  if (it.forms) { for (const f in it.forms) if (strip(clean(f)) === x) return `You wrote the ${it.forms[f]}.`; }
  if (it.word) {
    for (const w of WORDS) {
      if (it.mode === 'en') { if (w.en.some(e => cleanEn(e) === cleanEn(given))) return `“${given.trim()}” is ${w.cz[0]}.`; }
      else if (w.cz.some(c => clean(c) === clean(given))) return `“${w.cz[0]}” means ${w.en[0]}.`;
    }
    if (it.mode === 'cz' && clean(given)) {
      const b = strip(clean(it.a[0])); let i = 0; while (i < x.length && x[i] === b[i]) i++;
      if (i >= 3) return i >= b.length ? 'The start is right, but you added something at the end.' : `The start is right, but the word changes after “${clean(it.a[0]).slice(0, i)}”.`;
      return 'That is not a form of this word.';
    }
  }
  return '';
}

// ---------- question builders (plain data, so a test can be saved) ----------
const pts = l => l === 'hard' ? 2 : 1;
function gap(text) { const m = text.match(/\{([^}]+)\}/); return { s: text.replace(m[0], '___'), a: m[1].split('|') }; }

function wordItem(w, dir) {
  const base = { word: true, skill: 'Words', topic: w.topic };
  if (dir === 'choice') {
    const bad = w2 => w2.en.some(e => w.en.includes(e));
    const pool = shuffle(WORDS.filter(v => v !== w && v.topic === w.topic && !bad(v))).filter((v, i, a) => a.findIndex(u => u.en[0] === v.en[0]) === i).slice(0, 3);
    return { ...base, id: 'wc:' + w.cz[0], kind: 'choice', mode: 'en', level: 'easy', pts: 1, big: w.cz[0], q: 'What does this mean?', a: [w.en[0]], o: shuffle([w.en[0], ...pool.map(p => p.en[0])]), why: `“${w.cz[0]}” means ${w.en[0]}. ${w.note}`.trim() };
  }
  if (dir === 'en') return { ...base, id: 'we:' + w.cz[0], kind: 'type', mode: 'en', level: 'easy', pts: 1, big: w.cz[0], q: 'Write it in English.', a: w.en, why: `“${w.cz[0]}” means ${w.en.join(' or ')}. ${w.note}`.trim() };
  return { ...base, id: 'wz:' + w.cz[0], kind: 'type', mode: 'cz', level: 'hard', pts: 2, big: w.en[0], q: 'Write it in Czech.', a: w.cz, why: `“${w.en[0]}” in Czech is ${w.cz[0]}. ${w.note}`.trim() };
}
function grammarItem(g) {
  const [topic, text, hint, why, o, c] = g, { s, a } = gap(text);
  return { id: 'g:' + text, skill: 'Grammar', topic, kind: o ? 'choice' : 'type', mode: 'cz', level: o ? 'easy' : 'hard', pts: o ? 1 : 2, q: o ? 'Choose the right word.' : 'Fill in the gap.', s, hint, a, o: o ? shuffle([a[0], ...o]) : null, why, c };
}
const phraseForms = (p, num, i) => p.noun[num][i].split('/').map(n => adjForm(p.adj, p.g, p.h, num, i, p.soft) + ' ' + n);
function ending(noun, num, i) { // null when the stem itself changes
  const st = noun.sg[0].replace(/[aeěioáéíy]$/, ''), f = noun[num][i].split('/')[0];
  return f.startsWith(st) ? f.slice(st.length) : null;
}
function endingWhy(noun, num, i) {
  const e = ending(noun, num, i), f = noun[num][i].split('/').join(' or ');
  return `${noun.sg[0]} (${noun.type}) in the ${ORD[i]} ${NUM[num]}: ${f}${e ? ', ending -' + e : e === '' ? ', with no ending' : ', and the stem changes'}.`;
}
function drill(p, c, num, t) {
  const i = c - 1;
  let text, why;
  if (c === 1) {
    const F = p.g === 'F', N = p.g === 'N';
    const l = num === 'sg' ? (F ? 'la' : N ? 'lo' : 'l') : p.g === 'Ma' ? 'li' : N ? 'la' : 'ly';
    text = [num === 'sg' ? 'To je ___.' : 'To jsou ___.', `Včera tady by${l} ___.`, num === 'sg' ? 'Zítra tady bude ___.' : 'Zítra tady budou ___.'][t];
    why = 'The subject is in the nominative.';
  } else { [text, why] = FRAMES[p.kind][c][t]; text = text.replace('{at}', p.at); }
  const a = phraseForms(p, num, i), forms = {};
  for (const n of ['pl', 'sg']) for (let k = 0; k < 7; k++) for (const f of phraseForms(p, n, k)) if (!a.includes(f)) {
    const lab = `${ORD[k]} ${NUM[n]}`; forms[f] = forms[f] && !forms[f].includes(lab) ? lab + ' or ' + forms[f] : lab;
  }
  return { id: `d:${p.adj}:${p.noun.sg[0]}:${c}:${num}:${t}`, skill: 'Cases', topic: CASES[i].name, kind: 'type', mode: 'cz', level: 'hard', pts: 2, q: 'Put the words into the right form.', s: text, hint: phraseForms(p, 'sg', 0)[0] + (num === 'pl' ? ', plural' : ''), tense: ['present', 'past', 'future'][t], a, forms, rule: why, why: why + ' ' + endingWhy(p.noun, num, i), c };
}
// Easy version: recognise the form
function easier(it) {
  const wrong = shuffle(Object.keys(it.forms)).slice(0, 3);
  return wrong.length < 3 ? it : { ...it, id: it.id + ':e', kind: 'choice', level: 'easy', pts: 1, q: 'Choose the right form.', o: shuffle([it.a[0], ...wrong]) };
}
function caseExample(ca, e) {
  const { s, a } = gap(e[2]);
  return { id: `x:${ca.n}:${e[2]}`, skill: 'Cases', topic: ca.name, kind: 'type', mode: 'cz', level: 'hard', pts: 2, q: 'Fill in the gap.', s, a, hint: e[3] + (e[1] === 'pl' ? ', plural' : ''), tense: e[0], why: `${ca.name} ${NUM[e[1]]}. “${e[4]}”`, c: ca.n };
}
function caseItems(n) { // all practice for one case
  const out = [];
  if (n === 5) for (const [b, v, w] of VOC_DRILL) out.push({ id: 'v:' + b, skill: 'Cases', topic: 'Vocative', kind: 'type', mode: 'cz', level: 'hard', pts: 2, q: 'Call this person.', s: 'Dobrý den, ___!', hint: b, a: [v], why: w, c: 5 });
  else for (const p of PHRASES) for (const num of ['sg', 'pl']) for (const t of [0, 1, 2]) { const d = drill(p, n, num, t); out.push(d, easier(d)); }
  for (const e of CASES[n - 1].ex) out.push(caseExample(CASES[n - 1], e));
  return out;
}
function pronItems() {
  return PRON_DRILL.flatMap(([c, s, forms, why]) => PRON_WHO.map((who, i) => {
    const fm = {}; PERSONAL[who].forEach((f, k) => f && f.split('/').forEach(x => { if (!forms[i].split('/').includes(x)) fm[x] = fm[x] ? fm[x] + ' or ' + ORD[k] : `form of ${who} for the ${ORD[k]}`; }));
    return { id: `p:${s}:${who}`, skill: 'Cases', topic: 'Personal pronouns', kind: 'type', mode: 'cz', level: 'hard', pts: 2, q: 'Put the pronoun into the right form.', s, hint: who, a: forms[i].split('/'), forms: fm, why: `${why} ${who} becomes ${forms[i].split('/')[0]}.`, c };
  }));
}
function possItems() { return POSS_DRILL.map(([c, t, hint, why]) => ({ id: 'o:' + t, skill: 'Cases', topic: 'Possessive pronouns', kind: 'type', mode: 'cz', level: 'hard', pts: 2, q: 'Put the possessive into the right form.', ...gap(t), hint, why, c })); }
const caseLabel = n => `${n}. ${CASES[n - 1].name}`;
function prepItems() { return PREPS.map(([p, en, c]) => ({ id: `r:${p}:${en}`, skill: 'Cases', topic: 'Prepositions', kind: 'choice', mode: 'cz', level: 'easy', pts: 1, big: p, q: `Meaning: ${en}. Which case comes after it?`, a: [caseLabel(c)], o: [2, 3, 4, 6, 7].map(caseLabel), why: `${p} (${en}) takes the ${CASES[c - 1].name.toLowerCase()}: ${CASES[c - 1].cz}`, c })); }
function textItems(t) {
  return t.q.map(([level, q, o, why], i) => ({ id: `t:${t.id}:${i}`, skill: t.kind === 'read' ? 'Reading' : 'Listening', topic: t.title, kind: o.a ? 'type' : 'choice', mode: 'cz', level, pts: pts(level), q, a: o.a || [o[0]], o: o.a ? null : shuffle(o), why }));
}
function sentenceItem([en, a, why]) { return { id: 's:' + en, skill: 'Writing', topic: 'Sentences', kind: 'type', mode: 'sentence', level: 'hard', pts: 2, big: en, q: 'Write it in Czech.', a, why, long: true }; }
function essayItem(e) { return { id: 'e:' + e.id, skill: 'Writing', topic: 'Message', kind: 'essay', level: 'hard', pts: 6, q: e.task, points: e.points, model: e.model }; }

// The weekend test. Class-doc material only.
function buildTest(seed) {
  const r = rng(hash(seed)), pick = (a, n) => shuffle(a, r).slice(0, n);
  const texts = k => pick(TEXTS.filter(t => t.kind === k), 2).map(t => ({ text: t.id, items: textItems(t) }));
  const ws = pick(WORDS.filter(w => !w.extra), 14), easy = GRAMMAR.filter(g => g[4]), hard = GRAMMAR.filter(g => !g[4]);
  return [
    { title: 'Reading', blocks: texts('read') },
    { title: 'Listening', blocks: texts('listen') },
    { title: 'Words', blocks: [{ items: [...ws.slice(0, 4).map(w => wordItem(w, 'choice')), ...ws.slice(4, 8).map(w => wordItem(w, 'en')), ...ws.slice(8).map(w => wordItem(w, 'cz'))] }] },
    { title: 'Grammar', blocks: [{ items: [...pick(easy, 8), ...pick(hard, 8)].map(grammarItem) }] },
    { title: 'Writing', blocks: [{ items: [...pick(SENTENCES, 4).map(sentenceItem), essayItem(pick(ESSAYS, 1)[0])] }] },
  ];
}
// Czech school marks
const markOf = pct => pct >= 90 ? 1 : pct >= 75 ? 2 : pct >= 60 ? 3 : pct >= 45 ? 4 : 5;
const markWord = m => ['výborně', 'chvalitebně', 'dobře', 'dostatečně', 'nedostatečně'][m - 1];
