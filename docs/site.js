// The small things of the site: the menu on phones, the pictures and doors that follow the reader, the button that copies a number, a line for readers whose language exists here, the number of downloads, the sign-up to the letters.
// Nothing is stored here. The first page asks GitHub how often the setup was downloaded; an address is sent only when somebody presses the button for the letters. The counting stands in numbers.js.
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

  // on a phone the button sends the address of this page to the computer; a tablet with Windows can use the program itself
  if (matchMedia('(hover: none) and (pointer: coarse)').matches && !/windows/i.test(navigator.userAgent)) {
    all.classList.add('away'); const url = location.origin + location.pathname;
    for (const b of document.querySelectorAll('.send')) {
      const words = b.textContent;
      b.addEventListener('click', async () => {
        if (navigator.share) try { await navigator.share({ title: document.title, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
        try { await navigator.clipboard.writeText(url); b.textContent = b.dataset.done; setTimeout(() => { b.textContent = words; }, 2000); } catch { }
      });
    }
  }

  // the download runs, and the page goes to the steps: the browser may hold the file back, and there it stands what to do
  const steps = document.getElementById('get');
  if (steps) for (const a of document.querySelectorAll('a[href$="/Dir3Setup.exe"]')) if (!steps.contains(a)) a.addEventListener('click', () => setTimeout(() => steps.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }), 400));

  for (const b of document.querySelectorAll('[data-copy]')) {
    if (!navigator.clipboard) continue;
    const words = b.textContent; b.hidden = false;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent.trim()); b.textContent = b.dataset.done; setTimeout(() => { b.textContent = words; }, 2000); } catch { }
    });
  }

  // how often the setup was downloaded. GitHub counts; what stands in the page is the number of the day it was built, and it stays when GitHub does not answer
  const counts = [...document.querySelectorAll('[data-count]')];
  if (counts.length) {
    let shown = +counts[0].textContent.replace(/\D/g, ''), run = 0, last = 0;
    const show = n => { for (const x of counts) x.textContent = String(n).replace(/\B(?=(\d{3})+$)/g, x.dataset.count); };
    const go = to => {
      cancelAnimationFrame(run); const from = shown, t0 = performance.now(); if (to <= from) return; shown = to;
      if (calm.matches) return show(to);
      const tick = t => { const k = Math.min(1, (t - t0) / 1400); show(Math.round(from + (to - from) * (1 - (1 - k) ** 3))); if (k < 1) run = requestAnimationFrame(tick); }; run = requestAnimationFrame(tick);
    };
    const ask = async () => {
      if (document.hidden || Date.now() - last < 290000) return; last = Date.now();
      try {
        const r = await fetch('https://api.github.com/repos/hamzanabulse/dir3/releases?per_page=100', { credentials: 'omit', headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) return;
        go((await r.json()).flatMap(x => x.assets).filter(x => x.name === 'Dir3Setup.exe').reduce((n, x) => n + x.download_count, 0));
      } catch { }
    };
    ask(); setInterval(ask, 300000); document.addEventListener('visibilitychange', ask);
  }

  // the letters: the address goes to the company that sends them, and only when the button is pressed
  const news = document.querySelector('[data-news]');
  if (news) {
    const field = news.elements.email, button = news.querySelector('button'), box = news.closest('.news'), said = box.querySelector('.said'), words = k => box.querySelector(`[data-say="${k}"]`).innerHTML;
    const say = k => { said.className = 'said ' + k; said.innerHTML = k ? words(k) : ''; field.setAttribute('aria-invalid', k === 'bad'); };
    field.addEventListener('input', () => { if (said.className !== 'said ') say(''); });
    news.addEventListener('submit', async e => {
      e.preventDefault(); if (button.disabled) return; const email = field.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email)) { say('bad'); field.focus(); return; }
      button.disabled = true; say('');
      let r = null;          // the sender takes only a few addresses an hour in one form: when the first is full or gone, the next one takes it
      for (const id of news.dataset.news.split(' ')) { try { r = await fetch(`https://reach.hostinger.com/api/v1/forms/${id}/submit`, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); } catch { r = null; } if (r?.ok || r?.status === 422) break; }
      button.disabled = false; const k = r?.ok ? 'done' : r?.status === 422 ? 'bad' : 'fail'; say(k); if (k === 'done') news.hidden = true; if (k === 'bad') field.focus();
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
