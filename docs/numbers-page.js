// The page with the numbers: asks GitHub twice and writes down the answer. Nothing else.
(() => {
  const box = document.querySelector('.numbers'), words = JSON.parse(box.dataset.words), lang = document.documentElement.lang;
  const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ','), put = (name, n) => { box.querySelector(`[data-n=${name}]`).textContent = num(n); };
  const land = (() => { try { const d = new Intl.DisplayNames([lang], { type: 'region' }); return c => d.of(c); } catch { return c => c; } })();
  const ask = async repo => { const r = await fetch(`https://api.github.com/repos/hamzanabulse/${repo}/releases?per_page=100`, { credentials: 'omit', headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw r.status; return r.json(); };
  const make = (tag, text) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; return e; };
  const bar = (n, most) => { const e = make('i'); e.style.width = n / most * 100 + '%'; e.hidden = !n; return e; };
  const row = (name, a, b, most) => { const r = make('tr'), h = make('th'); h.scope = 'row'; h.append(make('span', name)); if (most) h.append(bar(a, most), bar(b, most)); r.append(h, make('td', num(a)), make('td', num(b))); return r; };
  const list = (where, rows, bars) => {
    const body = box.querySelector(`[data-list=${where}]`), most = bars && Math.max(1, ...rows.flatMap(r => r.slice(1))); body.replaceChildren(...rows.map(r => row(...r, most)));
    body.closest('table').hidden = !rows.length; body.closest('table').nextElementSibling.hidden = !!rows.length;
  };

  Promise.all([ask('dir3'), ask('dir3-count')]).then(([own, counted]) => {
    // a new file begins at one: something at GitHub fetches it when it is made. What stood there before the counting began is taken off
    const of = tag => Object.fromEntries((counted.find(r => r.tag_name === tag)?.assets ?? []).map(a => [a.name, Math.max(0, a.download_count - (words.before[tag]?.[a.name] ?? words.before.each))])), came = of('in'), went = of('go');
    const rows = (names, say) => names.map(n => [say(n), came[n] ?? 0, went[n] ?? 0]).filter(r => r[1] || r[2]).sort((x, y) => y[1] - x[1] || y[2] - x[2]), all = [...new Set([...Object.keys(came), ...Object.keys(went)])];
    const file = (r, name) => r.assets.find(a => a.name === name)?.download_count ?? 0, sum = (o, names) => names.reduce((n, k) => n + (o[k] ?? 0), 0);
    put('setup', Math.max(+box.querySelector('[data-n=setup]').textContent.replace(/\D/g, ''), own.reduce((n, r) => n + file(r, 'Dir3Setup.exe'), 0))); put('in', sum(came, Object.keys(words.sites))); put('go', sum(went, Object.keys(words.sites)));
    list('sites', rows(all.filter(n => n in words.sites), n => words.sites[n]), true);
    list('lands', rows(all.filter(n => /^[A-Z]{2}$/.test(n)), n => n === 'XX' ? words.unknown : land(n)), true);
    list('pages', rows(all.filter(n => n in words.pages), n => words.pages[n]), true);
    list('versions', own.filter(r => !r.draft).map(r => [r.tag_name.replace(/^v/, ''), file(r, 'Dir3Setup.exe'), file(r, 'version.txt')]), false);
    box.classList.add('ready');
  }).catch(() => { box.querySelector('.fail').hidden = false; });

  // leave me out: the browser remembers this one word, and numbers.js then fetches nothing
  const b = box.querySelector('.out'), said = box.querySelector('.out + p'); let out = false; try { out = !!localStorage.getItem('uncounted'); } catch { return; }
  const show = () => { b.textContent = out ? words.again : words.out; said.textContent = out ? words.isout : ''; }; b.hidden = false; show();
  b.addEventListener('click', () => { out = !out; try { out ? localStorage.setItem('uncounted', '1') : localStorage.removeItem('uncounted'); } catch { } show(); });
})();
