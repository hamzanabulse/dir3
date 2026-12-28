// The pretend computer: 87 files, and a program that scrambles them at the speed of a real test attack of ours. It serves the game (/try/) and the pages for shops and agencies.
// Also here: the ten questions (/check/) and the small sum on the page for shops. No file of yours is touched, nothing is stored, and nothing you answer or type is sent anywhere.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(hover: none) and (pointer: coarse)').matches;
  const put = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]), say = x => JSON.parse(x.dataset.words);
  const show = (x, block = 'nearest') => x.scrollIntoView({ block, behavior: calm ? 'auto' : 'smooth' });

  const copy = async s => { try { await navigator.clipboard.writeText(s); return true; } catch { const t = document.createElement('textarea'); t.value = s; t.style.position = 'fixed'; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } };
  // on a phone the page is handed to the apps that are there, on a computer the words are copied
  const pass = async (b, done, text, url) => {
    if (phone && navigator.share) try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    const words = b.textContent; if (b.dataset.busy || !await copy(text ? text + '\n' + url : url)) return; b.dataset.busy = 1; b.textContent = done; setTimeout(() => { b.textContent = words; delete b.dataset.busy; }, Math.max(2200, done.length * 90));
  };
  const address = location.origin + location.pathname + '#from-shared';

  // ---- one computer with its files
  const computer = root => {
    const pc = root.querySelector('.pc'), tiles = [...pc.querySelectorAll('.files li')], all = tiles.length, names = tiles.map(x => x.lastElementChild), kept = names.map(x => x.textContent), hit = pc.querySelector('[data-hit]'), clock = pc.querySelector('[data-clock]'), film = JSON.parse(pc.dataset.film);
    const sec = (ms, n = 2) => (ms / 1000).toFixed(n).replace('.', pc.dataset.point);
    // the first twenty at the moments of the recording; the rest, which never happened, at its average speed
    const last = film.hurt.at(-1), whole = last / (film.hurt.length - 1) * all, step = (whole - last) / (all - film.hurt.length);
    const real = i => film.hurt[i] ?? last + (i - film.hurt.length + 1) * step, fast = i => (i + 1) / 280 * 1000;      // 280 files a second: LockBit, as Splunk measured it in 2022
    let lost = 0, run = 0;
    const junk = i => { let n = (i + 7) * 7919 % 2147483647, s = ''; for (let k = 0; k < 9; k++) { n = n * 16807 % 2147483647; s += 'abcdefghkmnpqrstuvwxyz23456789'[n % 30]; } return s; };
    const mark = (n, t) => { for (; lost < n; lost++) { tiles[lost].classList.add('bad'); names[lost].textContent = junk(lost); } hit.textContent = lost; clock.textContent = sec(t); };
    const heal = i => { tiles[i].classList.remove('bad'); names[i].textContent = kept[i]; };
    const clean = () => { cancelAnimationFrame(run); tiles.forEach((_, i) => heal(i)); lost = 0; mark(0, 0); pc.dataset.now = ''; };
    const attack = ({ at = real, until = Infinity, slow = 1, then }) => {
      clean(); pc.dataset.now = 'run'; const from = performance.now(); let over = false;
      const count = t => { let n = lost; while (n < all && at(n) <= t) n++; return n; };
      const end = t => { if (over) return; over = true; cancelAnimationFrame(run); mark(count(t), t); then(t, lost); };
      const tick = now => { const t = Math.max(0, now - from) / slow; if (t >= until) return end(until); if (count(t) === all) return end(at(all - 1)); mark(count(t), t); run = requestAnimationFrame(tick); };
      run = requestAnimationFrame(tick); return now => end(Math.max(0, now - from) / slow);
    };
    const back = then => {
      const n = lost, from = performance.now(), long = calm ? 0 : 700; pc.dataset.now = 'back'; let gone = 0;
      const tick = now => { const k = long ? Math.min(1, (now - from) / long) : 1; for (; gone < Math.round(n * k); gone++) heal(gone); hit.textContent = n - gone; if (k < 1) run = requestAnimationFrame(tick); else { lost = 0; pc.dataset.now = 'whole'; then(); } }; run = requestAnimationFrame(tick);
    };
    return { pc, fast, sec, film, clean, attack, back, whole };
  };

  // ---- press a button and watch: with Dir3 and without
  for (const desk of document.querySelectorAll('[data-desk]')) {
    const w = say(desk), c = computer(desk), tell = desk.querySelector('.tell'), back = desk.querySelector('.back'), slow = desk.querySelector('input'), go = [...desk.querySelectorAll('[data-go]')];
    const speak = s => { tell.textContent = s; };
    const start = on => {
      back.hidden = true; speak(w.runs); show(c.pc);
      c.attack({ until: on ? c.film.frozen : Infinity, slow: slow.checked ? c.film.slow : 1, then: (t, n) => { c.pc.dataset.now = on ? 'held' : 'lost'; speak(on ? put(w.stop, { t: c.sec(t), n }) : put(w.gone, { t: c.sec(t, 1) })); back.hidden = !on; if (on) back.focus({ preventScroll: true }); } });
    };
    for (const b of go) b.addEventListener('click', () => start(b.dataset.go === 'on'));
    back.addEventListener('click', () => { back.hidden = true; go[1].focus({ preventScroll: true }); c.back(() => speak(w.done)); });
  }

  // ---- the game: answer the customers, and pull the plug when the files begin to go
  const game = document.querySelector('[data-game]');
  if (game) {
    const w = say(game), c = computer(game), f = k => game.querySelector(`[data-f="${k}"]`), b = k => game.querySelector(`[data-do="${k}"]`), work = game.querySelector('.work'), end = game.querySelector('.result'), veil = game.querySelector('.veil'), sum = f('sum'), picks = [...game.querySelectorAll('.answers button')], plug = b('plug'), tell = game.querySelector('.tell'), back = game.querySelector('.back');
    let on = false, cut = null, timer = 0, hard = false, right = 0, asked = 0, answer = 0, lost = 0, since = -1e4, wait = 0, held = false;
    const any = n => Math.floor(Math.random() * n), near = () => { const r = game.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const next = () => {
      const a = 3 + any(7), d = [4, 5, 6, 8, 10, 12, 15, 20, 25][any(9)], set = new Set([answer = a * d]); sum.textContent = put(w.sum, { a, b: d });
      while (set.size < 3) { const v = answer + [-d, d, -10, 10, -5, 5][any(6)]; if (v > 0) set.add(v); }
      [...set].sort((x, y) => x - y).forEach((v, i) => { picks[i].textContent = v; });
    };
    const finish = (head, t, n) => {
      on = false; clearInterval(timer); lost = n; const early = n === null; c.pc.dataset.now = early ? 'dark' : n === c.film.total ? 'lost' : 'dark'; work.hidden = true; end.hidden = false; f('head').textContent = head;
      f('table').hidden = early; f('table').classList.toggle('alone', hard); f('note').hidden = early || hard; for (const k of ['with', 'share']) b(k).hidden = early || (k === 'with' && hard); b('hard').hidden = early || hard; b('easy').hidden = !hard;
      if (early) f('line').textContent = w.early; else {
        f('time').textContent = n === c.film.total ? w.never : put(w.sec, { t: c.sec(t) }); f('lost').textContent = put(w.of, { n }); f('back').textContent = 0;
        f('line').textContent = hard ? w.hardest : n < c.film.hurt.length ? w.more : w.less;
      }
      // for a moment nothing here can be pressed: the hand that pulled the plug is still on its way
      tell.textContent = w.safe; since = performance.now(); end.inert = true; wait = setTimeout(() => { end.inert = false; if (!near()) return; end.focus({ preventScroll: true }); if (innerWidth < 860) show(end); }, 700);
    };
    const start = () => {
      clearTimeout(wait); since = performance.now(); work.inert = end.inert = false; c.clean(); cut = null; on = true; right = asked = 0; f('served').textContent = 0; tell.textContent = w.safe; back.hidden = true; veil.hidden = true; end.hidden = true; work.hidden = false; next(); show(game, innerWidth < 860 ? 'start' : 'center'); picks[0].focus({ preventScroll: true });
      const from = performance.now(), when = 5000 + any(6000); clearInterval(timer);
      timer = setInterval(() => {
        const t = performance.now() - from; if (t < when || (asked < 2 && t < 11000)) return; clearInterval(timer);
        tell.textContent = w.runs; cut = c.attack({ at: hard ? c.fast : undefined, then: (time, n) => { if (on) finish(n === c.film.total ? w.gone : put(w.cut, { t: c.sec(time) }), time, n); } });
      }, 40);
    };
    const pull = when => { if (!on || performance.now() - since < 500) return; if (cut) cut(when); else { c.clean(); finish(w.none, 0, null); } };
    const pick = i => { if (!on) return; asked++; if (+picks[i].textContent === answer) f('served').textContent = ++right; next(); };
    for (const k of ['start', 'again']) b(k).addEventListener('click', start);
    b('hard').addEventListener('click', () => { hard = true; start(); }); b('easy').addEventListener('click', () => { hard = false; start(); });
    plug.addEventListener('pointerdown', e => { e.preventDefault(); pull(e.timeStamp); }); plug.addEventListener('click', e => pull(e.timeStamp));
    picks.forEach((x, i) => x.addEventListener('click', () => pick(i)));
    for (const kind of ['keydown', 'keyup']) document.addEventListener(kind, e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.target.matches?.('input')) return; const down = kind === 'keydown';
      if (e.code === 'Space') { if (!held && (!near() || !on && performance.now() - since > 1200)) return; e.preventDefault(); held = down; if (down) pull(e.timeStamp); } else if (on && down && !e.repeat && /^(Digit|Numpad)[123]$/.test(e.code)) pick(e.code.slice(-1) - 1);
    });
    b('with').addEventListener('click', () => {      // first the computer comes into view, then the attack begins: it lasts only half a second
      back.hidden = true; c.clean(); show(c.pc); clearTimeout(wait);
      wait = setTimeout(() => { tell.textContent = w.runs; c.attack({ until: c.film.frozen, then: (t, n) => { c.pc.dataset.now = 'held'; tell.textContent = put(w.stop, { t: c.sec(t), n }); back.hidden = false; back.focus({ preventScroll: true }); } }); }, calm || innerWidth >= 860 ? 0 : 500);
    });
    back.addEventListener('click', () => { back.hidden = true; b('again').focus({ preventScroll: true }); c.back(() => { tell.textContent = w.done; }); });
    b('share').addEventListener('click', e => pass(e.currentTarget, w.sent, put(w.say, { n: lost }), address));
  }

  // ---- ten questions, one after the other, and what to do first
  const quiz = document.querySelector('[data-quiz]');
  if (quiz) {
    const w = say(quiz), list = [...quiz.querySelectorAll('.q')], got = list.map(() => null), of = quiz.querySelector('.of'), prev = quiz.querySelector('[data-do="prev"]'), result = quiz.querySelector('.result'), bar = quiz.querySelector('.bar i'); let at = 0, since = -400;
    const open = () => list.map((x, i) => i).filter(i => i !== 1 || got[0] !== 0);                     // no copy: then nobody can have tried it
    const look = move => {
      const way = open(), n = way.indexOf(at); list.forEach((x, i) => { x.hidden = i !== at; }); of.textContent = put(w.of, { n: n + 1, all: way.length }); prev.hidden = n === 0; bar.style.transform = `scaleX(${n / way.length})`;
      if (move) { const h = list[at].querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); if (quiz.getBoundingClientRect().top < 0) show(quiz, 'start'); }
    };
    const end = () => {
      const part = list.map((x, i) => ({ x, i, w: +x.dataset.w, miss: +x.dataset.w * (1 - (i === 1 && got[0] === 0 ? 0 : got[i] ?? 0)) })), score = Math.round(100 - part.reduce((n, p) => n + p.miss, 0)), left = part.filter(p => p.miss && (p.i !== 1 || got[0] !== 0)).sort((a, b) => b.miss - a.miss || a.i - b.i);
      quiz.querySelector('.ask-one').hidden = true; result.hidden = false; result.querySelector('.score b').textContent = score; result.querySelector('.score').style.setProperty('--score', score);
      result.querySelector('.band').textContent = left.length ? score >= 80 ? w.good : score >= 50 ? w.half : w.weak : w.all; const to = result.querySelector('.first'); to.replaceChildren(...left.map(p => { const li = document.createElement('li'); li.append(...p.x.querySelector('.fix').cloneNode(true).childNodes); return li; }));
      result.querySelector('.todo').hidden = result.querySelector('[data-do="keep"]').hidden = !left.length; result.focus({ preventScroll: true }); show(quiz, 'start');
    };
    list.forEach((x, i) => { for (const a of x.querySelectorAll('.answers button')) a.addEventListener('click', e => { if (e.timeStamp - since < 400) return; since = e.timeStamp; got[i] = +a.value; const way = open(), n = way.indexOf(i); if (n + 1 < way.length) { at = way[n + 1]; look(true); } else end(); }); });
    prev.addEventListener('click', () => { const way = open(); at = way[way.indexOf(at) - 1]; look(true); });
    result.querySelector('[data-do="again"]').addEventListener('click', () => { got.fill(null); at = 0; result.hidden = true; quiz.querySelector('.ask-one').hidden = false; look(true); });
    result.querySelector('[data-do="print"]').addEventListener('click', () => print());
    result.querySelector('[data-do="share"]').addEventListener('click', e => pass(e.currentTarget, w.sent, w.say, address));
    result.querySelector('[data-do="keep"]').addEventListener('click', e => pass(e.currentTarget, w.kept, [w.mine, ...[...result.querySelectorAll('.first li')].map((li, i) => `${i + 1}. ${li.querySelector('b').textContent}`)].join('\n') + '\n', address));
    quiz.classList.add('on'); look(false);
  }

  // ---- what a standstill costs, with the numbers of the reader
  const cost = document.querySelector('[data-cost]');
  if (cost) {
    const value = k => {      // a sign with exactly three digits behind it separates thousands, any other one is a fraction
      let s = cost.elements[k].value.replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/[۰-۹]/g, x => '۰۱۲۳۴۵۶۷۸۹'.indexOf(x)).replace(/[^\d.,،٬٫-]/g, '');
      if (!/^0[.,،]/.test(s)) s = s.replace(/[.,،٬](?=\d{3}(?!\d))/g, '');
      const n = parseFloat(s.replace(/[,،٬٫]/g, '.')); return n > 0 ? n : 0;
    };
    const write = (k, n) => { cost.querySelector(`[data-f="${k}"]`).textContent = Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, cost.dataset.cost); };
    const reckon = () => { const days = value('days'); write('out1', value('sales') * days); write('out2', value('staff') * value('wage') * days); };
    cost.addEventListener('input', reckon); cost.addEventListener('submit', e => e.preventDefault()); reckon();
  }
})();
