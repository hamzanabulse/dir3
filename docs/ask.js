// The form for a free consultation or an offer. What you write is sent once, when you press the button, to Hostinger Reach. That is the service that also sends our letters, and it passes your words on
// to info@dir3.app as an e-mail. Your address goes on no list, and nothing is stored here. In plain words: https://dir3.app/privacy/
(() => {
  const two = n => String(n).padStart(2, '0'), one = s => s.replace(/\s+/g, ' ').trim(), now = new Date();
  for (const form of document.querySelectorAll('[data-ask]')) {
    const f = form.elements, box = form.parentElement, button = form.querySelector('button'), said = box.querySelector('.said'), left = form.querySelector('.left'), words = k => box.querySelector(`[data-say="${k}"]`).innerHTML;
    const value = k => f[k] ? one(f[k].value) : '', shown = k => !f[k] ? '' : f[k].tagName === 'SELECT' ? f[k].selectedOptions[0].textContent : f[k].value.trim();
    const say = k => { said.className = 'said ' + k; said.innerHTML = k ? words(k) : ''; };
    const zone = () => { const m = -now.getTimezoneOffset(), a = Math.abs(m); return `UTC${m < 0 ? '-' : '+'}${Math.floor(a / 60)}${a % 60 ? ':' + two(a % 60) : ''}`; };
    if (f.day) f.day.min = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
    // a button beside a service chooses it in the list; the link itself goes to the form
    for (const a of document.querySelectorAll('[data-want]')) a.addEventListener('click', () => { if (f.want) f.want.selectedIndex = +a.dataset.want; });
    f.words.addEventListener('input', () => { left.textContent = f.words.maxLength - f.words.value.length; });
    form.addEventListener('input', () => { if (said.classList.contains('bad')) say(''); for (const x of form.querySelectorAll('[aria-invalid]')) x.removeAttribute('aria-invalid'); });
    // when the service does not answer: the same words as a letter in your own mail program
    const letter = () => `mailto:${form.dataset.mail}?subject=${encodeURIComponent(document.querySelector('h1').textContent.trim().slice(0, 90))}&body=${encodeURIComponent([...form.querySelectorAll('label[for]')].map(l => [l.textContent.trim(), document.getElementById(l.htmlFor)]).filter(([, x]) => x.type !== 'checkbox' && x.value.trim()).map(([l, x]) => `${l}: ${shown(x.name)}`).join('\n'))}`;
    const failed = () => { say('fail'); const a = said.querySelector('[data-letter]'); if (a) a.href = letter(); };
    form.addEventListener('submit', async e => {
      e.preventDefault(); if (button.disabled) return;
      const wrong = [!value('name') && f.name, !/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(value('mail')) && f.mail, !f.yes.checked && f.yes].filter(Boolean);
      if (wrong.length) { for (const x of wrong) x.setAttribute('aria-invalid', 'true'); say('bad'); wrong[0].focus(); return; }
      if (f.empty.value) return failed();          // only a machine fills in the hidden field; should a person ever get here, there is still the letter
      const who = [value('name').slice(0, 40), value('mail'), value('phone'), one(`${value('land').slice(0, 24)} ${zone()}`), one(`${value('day')} ${value('part')}`), value('how'), value('about') || value('want'), form.dataset.page].filter(Boolean).join(' | ').slice(0, 255);
      button.disabled = true; say(''); let r = null;
      // the service takes only a few requests an hour in one form: when the first is full, the same words go to the next
      for (const id of form.dataset.ask.split(' ')) {
        try { r = await fetch(`https://reach.hostinger.com/api/v1/forms/${id}/submit`, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.dataset.mail, name: who, surname: value('words').slice(0, 250) || '(بلا رسالة)' }) }); } catch { r = null; }
        if (r?.ok) break;
      }
      button.disabled = false;
      if (r?.ok) { say('done'); form.hidden = true; said.focus(); return; }
      failed();
    });
  }
})();
