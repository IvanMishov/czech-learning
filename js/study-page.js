// Hints, the Study page and the case tables. Data lives in study.js.
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const starred = s => esc(s).replace(/\*([^*]+)\*/g, '<b class="hl">$1</b>');
const sayBtn = text => `<button type="button" class="say" data-say="${esc(text.replace(/\*/g, ''))}" aria-label="Listen">▶</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say([['A', b.dataset.say]], .85); });

// ---------- hints: first in Czech, then in English ----------
// Hide the answer if the explanation happens to contain it
function maskAnswer(it, text) {
  let t = String(text || '');
  for (const a of (it.a || []).slice().sort((x, y) => y.length - x.length)) t = t.replace(new RegExp(`(^|[^\\p{L}])${reEsc(a)}(?=$|[^\\p{L}])`, 'giu'), '$1…');
  return t.trim();
}
function hintsFor(it) {
  if (it.word) { const s = STUDY[it.id.slice(3)]; return s ? [['cs', s.cz], ['en', s.en]] : []; }
  if (it.step) return [['cs', 'Podívej se na slovo před mezerou. Předložka nebo sloveso určuje pád.'], ['en', 'Find the preposition or verb before the gap; it decides the case. Then check whether the sentence answers who, of what, to whom, what, where or with what.']];
  if (it.topic === 'Prepositions') return [['cs', 'Zkus říct krátkou větu s touto předložkou a zeptej se: koho? čeho? komu? co? kde? s kým?'], ['en', 'Say a short sentence with this preposition, then ask the case question for the word after it.']];
  const en = maskAnswer(it, it.rule || it.why);
  if (it.c) return [['cs', `${it.c}. pád (${CZ_CASE[it.c - 1]}): ${it.c === 5 ? 'oslovení, voláme někoho' : CASES[it.c - 1].cz}`], ...(en ? [['en', en]] : [])];
  return en ? [['en', en]] : [];
}
const HINT_LABEL = { cs: 'Česky', en: 'In English' };

// ---------- Study: words with explanations and examples ----------
function study() {
  const shown = WORDS.filter(w => STUDY[w.cz[0]]);
  app.innerHTML = `<h1>Study</h1><p class="intro">No questions here. Read each word, its meaning in Czech and English, and how it is used in a sentence. Press ▶ to hear it.</p>
  <div class="row"><a class="btn quiet" href="#/words">Practise the words</a><a class="btn quiet" href="#/study/cases">Case tables</a></div>
  <label class="find"><span>Find a word</span><input type="text" id="find" autocomplete="off" spellcheck="false" placeholder="Czech or English"></label>
  <div class="jump" role="group" aria-label="Show one topic"><button type="button" data-topic="" aria-pressed="true">All topics</button>${WORD_TOPICS.map((t, i) => shown.some(w => w.topic === t.name) ? `<button type="button" data-topic="t${i}" aria-pressed="false">${esc(t.name)}</button>` : '').join('')}</div>
  ${WORD_TOPICS.map((t, i) => { const ws = shown.filter(w => w.topic === t.name); return ws.length ? `<section class="wordtopic" id="t${i}"><h2>${esc(t.name)}</h2><ul class="wordlist">${ws.map(w => { const s = STUDY[w.cz[0]]; return `<li data-find="${esc(strip(clean([...w.cz, ...w.en].join(' '))))}"><div class="w"><p lang="cs"><b>${esc(w.cz.filter((x, k) => w.cz.findIndex(y => clean(y) === clean(x)) === k).join(' / '))}</b> ${sayBtn(w.cz[0])}</p><p>${esc(w.en.join(', '))}</p></div><div class="d"><p lang="cs">${esc(s.cz)}</p><p class="en">${esc(s.en)}</p><p class="ex"><span lang="cs">${starred(s.ex)}</span> ${sayBtn(s.ex)}<small>${esc(s.exEn)}</small></p>${w.note ? `<p class="note">${esc(w.note)}</p>` : ''}</div></li>`; }).join('')}</ul></section>` : ''; }).join('')}
  <p id="none" hidden>No word matches.</p>`;
  // A topic and the search box work together
  let topic = '';
  const filter = () => {
    const q = strip(clean($('#find').value));
    $$('.wordtopic').forEach(s => {
      const on = !topic || s.id === topic;
      $$('li', s).forEach(li => li.hidden = !on || (q && !li.dataset.find.includes(q)));
      s.hidden = !$$('li:not([hidden])', s).length;
    });
    $('#none').hidden = !!$('.wordlist li:not([hidden])');
  };
  $$('[data-topic]').forEach(b => b.onclick = () => {
    topic = b.dataset.topic === topic ? '' : b.dataset.topic;
    $$('[data-topic]').forEach(x => x.setAttribute('aria-pressed', x.dataset.topic === topic));
    filter();
  });
  $('#find').oninput = filter;
}
function studyCases() {
  app.innerHTML = `<h1>Case tables</h1><p class="intro">How words change from the nominative into each case, with short example sentences. The highlighted letters are the endings.</p>
  <ul class="caselist">${CASES.map(c => `<li><a href="#/cases/${c.n}" style="--c:${c.color};--fg:${c.fg}"><b>${c.n}</b><span><strong>${c.name}</strong> <em lang="cs">${CZ_CASE[c.n - 1]}, ${c.cz}</em><small>${esc(c.idea)}</small></span></a></li>`).join('')}</ul>`;
}

// ---------- case tables ----------
const hlEnding = (form, stem) => form.split('/').map(f => f.startsWith(stem) && f.length > stem.length ? `${esc(stem)}<b>${esc(f.slice(stem.length))}</b>` : esc(f)).join(' / ');
const fromNom = (nom, html) => `<span class="from" lang="cs">${esc(nom)} →</span> ${html}`;
function changeTable(c, num) {
  const i = c.n - 1, arrows = !(i === 0 && num === 'sg');
  const lines = s => s === '—' ? '—' : s.split(' ').map(esc).join('<br>');
  const rows = GENDERS.map(([g, label]) => {
    const adj = adjT(g, num, i).map(([stem, f], k) => { const html = hlEnding(f, stem); return arrows ? fromNom(adjT(g, 'sg', 0)[k][1], html) : html; }).join('<br>');
    const nouns = MODEL_NOUNS[g].map(([stem, sg, pl]) => { const f = (num === 'sg' ? sg : pl).split(' ')[i], html = hlEnding(f, stem); return arrows ? fromNom(sg.split(' ')[0], html) : html; }).join('<br>');
    return `<tr><th scope="row"><b>${g}</b><small>${label}</small></th><td lang="cs">${lines(DEM[num][g][i])}</td><td lang="cs">${lines(POSS_T[num][g][i])}</td><td lang="cs">${adj}</td><td lang="cs" class="nouns">${nouns}</td></tr>`;
  }).join('');
  return `<div class="scroll"><table class="change"><thead><tr><th>Rod</th><th>Ukazovací zájmeno + číslovka${num === 'sg' ? ' jeden/jedna/jedno' : ''}</th><th>Posesivní zájmeno</th><th>Adjektivum</th><th>Substantivum</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function pronTable(c) {
  const p = PRON_T[c.n];
  return `<div class="scroll"><table class="change pron"><thead><tr><th>forma</th>${PRON_T[1].rows[0].slice(1).map(h => `<th lang="cs">${h}</th>`).join('')}</tr></thead><tbody>${p.rows.map(r => `<tr><th scope="row" lang="cs">${esc(r[0])}</th>${r.slice(1).map(x => x === 'x' ? '<td class="x"><span class="sr">none</span></td>' : `<td lang="cs">${esc(x).replace(/; /g, '<br>')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${p.note ? `<p class="foot">${esc(p.note)}</p>` : ''}`;
}
function caseStudy(c) {
  const name = c.name.toLowerCase(), cz = CZ_CASE[c.n - 1];
  return `<section class="changes" style="--c:${c.color};--fg:${c.fg}">
  <h2>How it changes: ${cz} singuláru</h2>
  <p>${c.n === 1 ? 'The dictionary forms. Every other case starts from these.' : `From the nominative (in grey) to the ${name}. The highlighted letters are the ${name} ending.`}</p>
  ${c.n === 1 ? '' : '<label class="toggle"><input type="checkbox" checked data-from> Show the nominative</label>'}
  ${changeTable(c, 'sg')}
  <h2>How it changes: ${cz} plurálu</h2>
  <p>${c.n === 1 ? 'From the singular (in grey) to the plural.' : `From the nominative singular (in grey) to the ${name} plural.`}</p>
  ${changeTable(c, 'pl')}
  <h2>${cz[0].toUpperCase() + cz.slice(1)} osobních zájmen</h2><p>Personal pronouns in the ${name}.</p>
  ${pronTable(c)}
  <p class="foot">Mž masculine alive, Mn masculine not alive, F feminine, Neu neuter. Tvůj works like můj; váš like náš. Jeho and jejich never change.</p></section>`;
}
function caseUses(c) {
  return `<div class="uses">${CASE_USES[c.n].map(([t, ex]) => `<div><h3>${esc(t)}</h3><ul>${ex.map(([s, en]) => `<li><span lang="cs">${starred(s)}</span> ${sayBtn(s)}<small>${esc(en)}</small></li>`).join('')}</ul></div>`).join('')}</div>`;
}
