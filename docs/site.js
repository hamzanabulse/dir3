// Three small things: the replay of the test attack, the button that copies a number, and a line for readers whose language exists here. Nothing is stored and nothing is sent.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.getElementById('film');
  if (box) {
    const film = JSON.parse(box.dataset.film), tiles = [...box.querySelectorAll('.files i')], say = box.querySelector('.now'), again = box.querySelector('button');
    const hurt = box.querySelector('[data-hurt]'), safe = box.querySelector('[data-safe]'), time = box.querySelector('[data-time]');
    let run = 0;
    const play = () => {
      const me = ++run, start = performance.now(), end = film.frozen, back = end * film.slow + 1600, step = 70; let last = -1;
      const frame = now => {
        if (me !== run) return;
        const t = Math.max(0, now - start), real = Math.min(t / film.slow, end), n = film.hurt.filter(x => x <= real).length, home = Math.max(0, Math.floor((t - back) / step));
        const left = Math.max(0, n - home), state = t / film.slow < end ? 'go' : home >= n ? 'back' : 'stop';
        if (left * 1000 + n !== last || say.textContent !== box.dataset[state]) {
          last = left * 1000 + n;
          tiles.forEach((x, i) => x.classList.toggle('hurt', i < n && i >= home));
          hurt.textContent = left; safe.textContent = tiles.length - left; say.textContent = box.dataset[state];
        }
        time.textContent = (real / 1000).toFixed(2).replace('.', 'comma' in box.dataset ? ',' : '.');
        if (state !== 'back') requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    again.hidden = false; again.addEventListener('click', play);
    if (!calm) new IntersectionObserver((e, me) => { if (e.some(x => x.isIntersecting)) { me.disconnect(); setTimeout(play, 500); } }, { threshold: .4 }).observe(box);
  }

  for (const b of document.querySelectorAll('[data-copy]')) {
    if (!navigator.clipboard) continue;
    const words = b.textContent; b.hidden = false;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent.trim()); b.textContent = b.dataset.done; setTimeout(() => { b.textContent = words; }, 2000); } catch { }
    });
  }

  const here = document.documentElement.lang.slice(0, 2), menu = document.querySelector('.langs');
  if (menu) {
    const mine = (navigator.languages || [navigator.language || '']).map(x => x.slice(0, 2).toLowerCase()), first = mine.find(x => menu.querySelector(`a[hreflang^="${x}"]`));
    if (first && first !== here) {
      const a = menu.querySelector(`a[hreflang^="${first}"]`), line = document.createElement('div'), wide = document.createElement('div'), p = document.createElement('p'), go = document.createElement('a');
      line.className = 'hint'; wide.className = 'wide'; go.href = a.getAttribute('href'); go.textContent = a.dataset.say || a.textContent; go.lang = a.lang; go.dir = a.dir; p.append(go); wide.append(p); line.append(wide);
      document.querySelector('.top').after(line);
    }
    document.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  }

  // a question named in the address opens by itself
  const open = () => { const d = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', open); open();
})();
