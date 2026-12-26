// The small things of the site: the menu on phones, the pictures and doors that follow the reader, the button that copies a number, a line for readers whose language exists here. Nothing is stored and nothing is sent.
(() => {
  const all = document.documentElement; all.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  const bar = document.querySelector('.top'), menu = bar?.querySelector('.menu');
  if (menu) {
    const set = on => { bar.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); };
    menu.addEventListener('click', () => set(!bar.classList.contains('open')));
    bar.querySelector('nav').addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', e => { if (!bar.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); menu.focus(); } });
  }

  // before, during, after: the picture beside the words changes with them, and the doors close one by one
  const acts = document.querySelector('.acts');
  if (acts) {
    const rows = [...acts.querySelectorAll('.act')], pics = [...acts.querySelectorAll('.pic')], doors = [...acts.querySelectorAll('.doors li')], order = doors.map((_, i) => i * 13 % doors.length), which = acts.querySelector('.which'), wide = matchMedia('(min-width: 900px)');
    let busy = false;
    const look = () => {
      busy = false; const h = innerHeight; let on = 0; rows.forEach((r, i) => { if (i && r.getBoundingClientRect().top < h * .5) on = i; });
      pics.forEach((x, i) => { x.classList.toggle('past', i < on); x.classList.toggle('next', i > on); });
      const b = wide.matches ? rows[0].getBoundingClientRect() : pics[0].getBoundingClientRect(), k = calm.matches ? 1 : wide.matches ? (h * .62 - b.top) / (b.height * .78) : (h * .8 - b.top) / (h * .5);
      doors.forEach((x, i) => x.classList.toggle('shut', order[i] < k * doors.length));
    };
    pics[0].classList.add('wide-open'); const soon = () => { if (!busy) { busy = true; requestAnimationFrame(look); } };
    addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); look();
    for (const x of doors) { const a = x.firstElementChild; a.addEventListener('pointerenter', () => { which.textContent = a.title; }); }
    acts.querySelector('.doors').addEventListener('pointerleave', () => { which.textContent = ''; });
  }

  for (const b of document.querySelectorAll('[data-copy]')) {
    if (!navigator.clipboard) continue;
    const words = b.textContent; b.hidden = false;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent.trim()); b.textContent = b.dataset.done; setTimeout(() => { b.textContent = words; }, 2000); } catch { }
    });
  }

  const here = all.lang.slice(0, 2), langs = document.querySelector('.langs');
  if (langs) {
    const mine = (navigator.languages || [navigator.language || '']).map(x => x.slice(0, 2).toLowerCase()), first = mine.find(x => langs.querySelector(`a[hreflang^="${x}"]`));
    if (first && first !== here) {
      const a = langs.querySelector(`a[hreflang^="${first}"]`), line = document.createElement('div'), wide = document.createElement('div'), p = document.createElement('p'), go = document.createElement('a');
      line.className = 'hint'; wide.className = 'wide'; go.href = a.getAttribute('href'); go.textContent = a.dataset.say || a.textContent; go.lang = a.lang; go.dir = a.dir; p.append(go); wide.append(p); line.append(wide);
      bar.after(line);
    }
    document.addEventListener('click', e => { if (langs.open && !langs.contains(e.target)) langs.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && langs.open) { langs.open = false; langs.querySelector('summary').focus(); } });
  }

  // a question named in the address opens by itself
  const open = () => { const d = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', open); open();
})();
