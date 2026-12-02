/* Bonsai Days pitch: the presenter. Arrow keys, space or a click move one beat at a time.
   N shows speaker notes with a timer, F shows the sources for the current slide, B shows or hides
   the "Slide x, beat y" label. The URL hash (#3 or #3/data) remembers where you are. */
(function () {
  const P = window.PITCH;
  const BD = window.BD;
  const $ = (q, el) => (el || document).querySelector(q);
  const STAGE_W = 1600, STAGE_H = 900;
  const LABEL_KEY = 'bonsai-pitch-label';

  BD.defs.build();
  const stage = $('#stage');
  let index = 0, beat = 0, talkStart = null;

  const motifFor = (s) => (s.finale || s.noMotif || P.SLIDES.indexOf(s) === 0 ? '' : `<div class="motif">${P.UI.bonsai(s.g, s.era, s.season)}</div>`);

  function slideHtml(s, i) {
    return `<section class="slide${i === 0 ? ' is-title' : ''}" data-i="${i}" aria-roledescription="slide" aria-label="Slide ${i + 1} of ${P.SLIDES.length}">
      <div class="bokashi" aria-hidden="true"></div>
      <div class="body">${s.html()}</div>${motifFor(s)}
      <footer><span class="src">${P.UI.sources(s.facts || [])}</span><span class="label">Slide ${i + 1}<span class="beat-part"></span></span></footer></section>`;
  }

  function factsHtml(s, i) {
    const rows = (s.facts || []).map((id) => P.FACTS[id]).filter(Boolean).map((f) => `<tr><td><b>${f.value}</b><span>${f.counts}</span></td>
      <td>${f.url ? `<a href="${f.url}" target="_blank" rel="noopener">${f.source}</a>` : f.source}${f.quote ? `<q>${f.quote}</q>` : ''}</td><td>${f.status}</td></tr>`).join('');
    return `<div class="facts-card"><h2>Sources for slide ${i + 1}</h2><table><thead><tr><th>Figure</th><th>Source and quote</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
      <p>Press F or Escape to go back to the slide.</p></div>`;
  }

  stage.innerHTML = P.SLIDES.map(slideHtml).join('');
  const slides = [...stage.querySelectorAll('.slide')];
  const beatsOf = (i) => P.SLIDES[i].beats || 0;

  function show() {
    slides.forEach((el, i) => {
      el.classList.toggle('on', i === index);
      el.querySelectorAll('[data-beat]').forEach((b) => b.classList.toggle('shown', i === index ? +b.dataset.beat <= beat : i < index));
    });
    const cur = slides[index];
    const part = beatsOf(index) ? `, beat ${beat + 1}` : '';
    cur.querySelector('.beat-part').textContent = part;
    $('#notes-text').textContent = P.SLIDES[index].notes;
    $('#notes-where').textContent = `Slide ${index + 1} of ${P.SLIDES.length}, ${P.SLIDES[index].speaker}`;
    const data = location.hash.endsWith('/data');
    history.replaceState(null, '', `#${index + 1}${data ? '/data' : ''}`);
  }

  function go(i, b) {
    index = Math.max(0, Math.min(P.SLIDES.length - 1, i));
    beat = b == null ? 0 : b;
    show();
  }
  function next() {
    if (!talkStart) talkStart = Date.now();
    if (beat < beatsOf(index)) { beat++; show(); } else if (index < slides.length - 1) go(index + 1);
  }
  function prev() {
    if (beat > 0) { beat--; show(); } else if (index > 0) go(index - 1, beatsOf(index - 1));
  }

  function toggleFacts(force) {
    const box = $('#facts');
    const open = force != null ? force : box.hidden;
    box.hidden = !open;
    if (open) box.innerHTML = factsHtml(P.SLIDES[index], index);
    history.replaceState(null, '', `#${index + 1}${open ? '/data' : ''}`);
  }

  function readLabelPref() { try { return localStorage.getItem(LABEL_KEY) !== 'off'; } catch (e) { return true; } }
  function setLabel(on) {
    document.body.classList.toggle('no-label', !on);
    try { localStorage.setItem(LABEL_KEY, on ? 'on' : 'off'); } catch (e) { /* private mode */ }
  }

  function fit() {
    const s = Math.min(innerWidth / STAGE_W, innerHeight / STAGE_H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function tick() {
    const t = talkStart ? Math.floor((Date.now() - talkStart) / 1000) : 0;
    $('#notes-timer').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} of 5:00`;
  }

  addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'n' || k === 'N') $('#notes').hidden = !$('#notes').hidden;
    else if (k === 'f' || k === 'F') toggleFacts();
    else if (k === 'b' || k === 'B') setLabel(document.body.classList.contains('no-label'));
    else if (k === 'Escape') toggleFacts(false);
    else if (k === 't' || k === 'T') talkStart = Date.now();
  });
  stage.addEventListener('click', (e) => { if (!e.target.closest('a')) (e.clientX > innerWidth * 0.25 ? next : prev)(); });
  addEventListener('resize', fit);

  const m = /^#(\d+)(\/data)?$/.exec(location.hash);
  setLabel(readLabelPref());
  fit();
  go(m ? +m[1] - 1 : 0, m ? beatsOf(+m[1] - 1) : null);
  if (m && m[2]) toggleFacts(true);
  setInterval(tick, 500);
})();
