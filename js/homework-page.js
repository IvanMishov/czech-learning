// The homework pages. The homework itself is in homeworks.js; book answers are in private/book.js
const PDF = { U: ['textbook', 13, 'cestina_pro_cizince_a1_a_a2-marie_boccoukestrankova-palmknihynew.pdf'], PS: ['workbook', 4, 'attachment_176409.pdf'] };
const bookHere = location.protocol === 'file:';
const bookData = k => typeof BOOK === 'undefined' ? null : BOOK[k];
const hwKey = (d, i) => d + ':' + i, isDone = (d, i) => !!DB.hw[hwKey(d, i)]?.done;
function hwCount([d, ts]) { const ids = ts.map((t, i) => [t, i]).filter(([t]) => t.t !== 'drill'); return [ids.filter(([, i]) => isDone(d, i)).length, ids.length]; }
const hwDay = d => `${new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long' })} ${+d.slice(8)}. ${+d.slice(5, 7)}.`;
const keysOf = t => t.t === 'fill' ? [{ items: t.items }] : (t.key || []).map(bookData).filter(Boolean);

function homework() {
  const today = dayKey();
  const what = ts => [...new Set(ts.filter(t => t.t !== 'drill').map(t => t.t === 'book' ? `${PDF[t.b][0]} ${t.p}` : t.t === 'fill' ? `${PDF[t.open[0]][0]} ${t.open[1]}` : t.t === 'link' ? 'online exercises' : 'writing'))].slice(0, 5).join(', ');
  const li = h => { const [a, b] = hwCount(h); return `<li><a href="#/homework/${h[0]}"><b>${hwDay(h[0])}</b><span>${esc(what(h[1]))}</span><em class="${a === b ? 'all' : ''}">${a === b ? 'Done' : `${a} of ${b} done`}</em></a></li>`; };
  const next = HOMEWORK.filter(h => h[0] >= today), old = HOMEWORK.filter(h => h[0] < today);
  app.innerHTML = `<h1>Homework</h1><p class="intro">Everything Lucie set since 13 October, with checking. What she wants to see, you still send her yourself.</p>${next.length ? `<h2>To do now</h2><ul class="hwlist now">${next.map(li).join('')}</ul>` : '<p>Nothing new. Ask Claude to add the latest homework.</p>'}<h2>Earlier</h2><ul class="hwlist">${old.map(li).join('')}</ul>`;
}

function homeworkDay(d) {
  const h = HOMEWORK.find(x => x[0] === d); if (!h) return homework();
  const state = i => DB.hw[hwKey(d, i)] ||= {};
  const row = (i, k, it, j) => `<li>${it[2] ? `<span class="hs" lang="cs">${esc(it[2])}</span>` : ''}<label><b>${esc(it[0])}</b>${field(`h_${i}_${k}_${j}`, 'hwin', 'Answer ' + it[0])}</label><div class="fb" aria-live="polite"></div></li>`;
  const area = (attr, name, rows, label) => `<textarea ${attr} name="${name}" rows="${rows}" spellcheck="false" aria-label="${label}"></textarea>`;
  const open = (b, p) => bookHere ? `<div class="row"><button type="button" class="btn quiet sm" data-open="${b}" data-page="${p}">Open page ${p}</button></div>` : '';
  const check = i => `<button type="button" class="btn sm" data-check="${i}">Check</button>`, out = '<div class="out" aria-live="polite"></div>';
  const body = (t, i) => {
    if (t.t === 'link') return `<p><a href="${esc(t.url)}" target="_blank" rel="noopener">Open the exercise</a></p>`;
    if (t.t === 'drill') return `<div class="row"><button type="button" class="btn quiet sm" data-drill="${i}">Start 10 questions</button></div>`;
    if (t.t === 'write') return `<p class="hint">Example: <span lang="cs">${esc(t.eg)}</span></p>${area('data-w', 'w', Math.min(8, t.n + 2), 'My text')}<div class="row">${check(i)}<button type="button" class="btn quiet sm" data-copy>Copy my text</button></div>${out}`;
    const keys = keysOf(t), bk = t.t === 'fill' ? t.open : [t.b, t.p];
    if (!keys.length) return open(...bk) + area('', 'n', 4, 'My answers') + '<p class="hint">These answers cannot be checked here. Write yours, then tick it off.</p>';
    return open(...bk) + keys.map((k, n) => (keys.length > 1 ? `<p class="hint">Part ${n + 1}</p>` : '') + (k.list ? `<p class="hint">Write the ${k.list.length} answers in any order, one on each line.</p>${area('', `l_${n}`, 8, 'My answers')}` : `<ul class="abc">${k.items.map((it, j) => row(i, n, it, j)).join('')}</ul>`)).join('') + `<div class="row">${check(i)}</div>${out}`;
  };
  const where = t => t.t === 'book' ? `${PDF[t.b][0] === 'textbook' ? 'Textbook' : 'Workbook'} page ${t.p}, exercise ${t.ex}` : t.t === 'link' ? 'Online' : t.t === 'write' ? 'Writing' : '';
  app.innerHTML = `<div class="progress"><a href="#/homework">All homework</a></div><div class="hw"><div class="tasks"><h1>${hwDay(d)}</h1><p class="lead" id="hwn"></p>${h[1].map((t, i) => `<section class="task" data-i="${i}"><h2>${esc(t.q)}</h2>${where(t) ? `<p class="where">${where(t)}</p>` : ''}${body(t, i)}${t.t === 'drill' ? '' : `<label class="done"><input type="checkbox" data-done="${i}" ${isDone(d, i) ? 'checked' : ''}> Done</label>`}</section>`).join('')}${letterBar()}</div><aside id="bookpane" hidden></aside></div>`;
  const count = () => { const [a, b] = hwCount(h); $('#hwn').textContent = a === b ? 'All done.' : `${a} of ${b} tasks done.`; };
  const done = (i, v) => { state(i).done = v; $(`[data-done="${i}"]`).checked = v; save(); count(); };
  count();

  for (const sec of $$('.task')) {
    const i = +sec.dataset.i, st = DB.hw[hwKey(d, i)], fields = $$('textarea,input[type=text]', sec);
    if (st?.a) fields.forEach(f => { if (st.a[f.name] != null) f.value = st.a[f.name]; });
    sec.addEventListener('input', e => { if (fields.includes(e.target)) { (state(i).a ||= {})[e.target.name] = e.target.value; save(); } });
    sec.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[type=text]')) { e.preventDefault(); (fields[fields.indexOf(e.target) + 1] || $('[data-check]', sec)).focus(); } });
    const cp = $('[data-copy]', sec); if (cp) cp.onclick = async () => { const ta = $('textarea', sec); try { await navigator.clipboard.writeText(ta.value); cp.textContent = 'Copied'; } catch { ta.select(); cp.textContent = 'Press Ctrl+C to copy'; } };
  }
  $$('[data-done]').forEach(c => c.onchange = () => done(+c.dataset.done, c.checked));
  $$('[data-drill]').forEach(b => b.onclick = () => { scrollTo(0, 0); runDrill('Homework practice', 'Homework', shuffle(mixed(h[1][b.dataset.drill].codes, 10)), '#/homework/' + d); });
  $$('[data-open]').forEach(b => b.onclick = () => {
    const [book, off, file] = PDF[b.dataset.open], pane = $('#bookpane'), src = encodeURI(`../../../02 Areas/Learning/Czech/Test guides/${file}`) + `#page=${+b.dataset.page + off}&view=FitH`;
    pane.hidden = false; $('.hw').classList.add('split'); app.classList.add('wide');
    pane.innerHTML = `<div class="row"><button type="button" class="btn quiet sm" id="pclose">Close the ${book}</button><a href="${src}" target="_blank">Open in a new tab</a></div><iframe src="${src}" title="${book}, page ${b.dataset.page}"></iframe>`;
    $('#pclose').onclick = () => { pane.hidden = true; pane.innerHTML = ''; $('.hw').classList.remove('split'); app.classList.remove('wide'); };
    b.closest('.task').scrollIntoView();
  });

  $$('[data-check]').forEach(b => b.onclick = () => {
    const i = +b.dataset.check, t = h[1][i], sec = b.closest('.task'), box = $('.out', sec), label = `Homework ${hwDay(d).split(' ').slice(1).join(' ')} ${t.q.split(/[.:]/)[0]}`;
    if ($$('textarea,input[type=text]', sec).every(x => !x.value.trim())) { box.innerHTML = '<div class="verdict">Write something first.</div>'; return; }
    if (t.t === 'write') {
      const x = $('textarea', sec).value, sent = x.split(/[.!?\n]+/).filter(s => s.trim().split(/\s+/).length >= 2).length, low = ' ' + strip(x.toLowerCase()).replace(/[^a-z]+/g, ' ') + ' ';
      const list = [[`${t.n} ${t.n === 1 ? 'sentence' : 'sentences'} (you wrote ${sent})`, sent >= t.n], ...t.need.map(ws => ['a word like ' + ws.slice(0, 4).join(', '), ws.some(w => low.includes(' ' + strip(w) + (w.length < 4 ? ' ' : '')))]), ['Czech accents', /[áčďéěíňóřšťúůýž]/i.test(x)]];
      const s = list.filter(y => y[1]).length;
      box.innerHTML = `<div class="verdict ${s === list.length ? 'ok' : 'watch'}"><strong>${s} of ${list.length} points</strong><ul>${list.map(([l, ok]) => `<li>${ok ? 'Yes' : 'Missing'}: ${esc(l)}</li>`).join('')}</ul><p>This checks length and content, not grammar. Copy your text to Claude for corrections.</p></div>`;
      addLog(label, 'Homework', s, list.length); return done(i, true);
    }
    let s = 0, m = 0; box.innerHTML = '';
    const total = () => { $('.tot', box)?.remove(); box.insertAdjacentHTML('afterbegin', `<div class="verdict tot ${s === m ? 'ok' : 'watch'}"><strong>${s} of ${m} right.</strong></div>`); };
    keysOf(t).forEach((k, n) => {
      if (k.list) {
        const lines = $(`[name="l_${n}"]`, sec).value.split(/[\n,;]+/).map(clean).filter(Boolean), used = new Set(), slip = []; let left = k.list;
        // Exact answers first, then answers that only miss accents
        for (const f of [x => x, strip]) left = left.filter(a => {
          const z = lines.findIndex((l, q) => !used.has(q) && a.some(v => ` ${f(l)} `.includes(` ${f(clean(v))} `)));
          if (z < 0) return true; used.add(z); if (f === strip) slip.push(a[0]); return false;
        });
        m += k.list.length; s += k.list.length - left.length;
        const extra = lines.filter((l, z) => !used.has(z));
        box.insertAdjacentHTML('beforeend', `${slip.length ? `<div class="verdict watch">Keep a watch on the accents: <b lang="cs">${esc(slip.join(', '))}</b></div>` : ''}${left.length ? `<div class="verdict no"><strong>Missing or incorrect.</strong> The answers are <b lang="cs">${esc(left.map(a => a[0]).join(', '))}</b>.${extra.length ? ` You wrote: ${esc(extra.join(', '))}.` : ''}${t.why ? `<p>${esc(t.why)}</p>` : ''}</div>` : ''}`);
      } else k.items.forEach((it, j) => {
        const inp = $(`[name="h_${i}_${n}_${j}"]`, sec), fb = $('.fb', inp.closest('li')), g = inp.value.trim(), short = it[1][0].length < 2;
        const r = short ? { ok: clean(g) === clean(it[1][0]) } : match(g.replace(/\//g, ' '), it[1], it[1][0].includes(' ') ? 'sentence' : 'cz');
        m++; inp.className = 'hwin ' + (r.ok ? r.watch ? 'watch' : 'ok' : 'no');
        if (r.ok) { s++; fb.textContent = watchNote(r); return; }
        fb.innerHTML = `${g ? 'Incorrect' : 'Empty'}. The answer is <b lang="cs">${esc(it[1].slice(0, 2).join(' or '))}</b>. ${esc(it[3] || t.why || '')}${g && !short ? ' <button type="button" class="linkbtn">Mine is right too</button>' : ''}`;
        const ov = $('.linkbtn', fb); if (ov) ov.onclick = () => { s++; inp.className = 'hwin ok'; fb.textContent = 'Counted as right.'; total(); const e = DB.log.findLast(x => x.label === label); if (e) { e.score = s; save(); } };
      });
    });
    addLog(label, 'Homework', s, m); total(); done(i, true);
  });
}
