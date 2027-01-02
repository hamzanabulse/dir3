// The form for a free consultation or an offer. It sends nothing and keeps nothing: it puts what you write into an e-mail, you see the whole text, and you send it yourself,
// from your own mailbox, to info@dir3.app. In plain words: https://dir3.app/privacy/
(() => {
  const two = n => String(n).padStart(2, '0'), now = new Date(), enc = s => encodeURIComponent(s.toWellFormed?.() ?? s);
  const zone = () => { const m = -now.getTimezoneOffset(), a = Math.abs(m); return `UTC${m < 0 ? '-' : '+'}${Math.floor(a / 60)}${a % 60 ? ':' + two(a % 60) : ''}`; };
  for (const form of document.querySelectorAll('[data-ask]')) {
    const f = form.elements, box = form.parentElement, letter = box.querySelector('.letter'), paper = letter.querySelector('textarea'), left = form.querySelector('.left'), { ask: to, sub, page } = form.dataset;
    const words = k => box.querySelector(`[data-say="${k}"]`), say = (where, k) => { where.querySelector(':scope > .said').innerHTML = k ? words(k).innerHTML : ''; };
    // what stands in a field; a list in which nothing was chosen counts as empty. A telephone number goes out in the digits 0-9, and in an Arabic line a mark that nobody sees keeps its parts in order
    const digits = s => s.replace(/[\u0660-\u0669\u06f0-\u06f9]/g, d => d.charCodeAt(0) & 15), filled = x => x.tagName === 'SELECT' ? x.value && x.selectedOptions[0].textContent : (x.type === 'tel' ? digits(x.value) : x.value).replace(/\s+/g, ' ').trim(), rtl = document.documentElement.dir === 'rtl', shown = x => filled(x).replace(/^(?=[+(\d])/, rtl ? '\u200e' : '');
    const subject = () => [sub, filled(f.about || f.want)].filter(Boolean).join(': ');
    const text = () => [[...form.querySelectorAll('[data-line]')].filter(filled).map(x => `${x.dataset.line}: ${shown(x)}${x.name === 'part' ? ` (${zone()})` : ''}`).join('\n'), f.words.value.trim(), `(${page})`].filter(Boolean).join('\n\n');
    const fresh = () => { if (!letter.hidden) { paper.value = text(); paper.style.height = 'auto'; paper.style.height = `${paper.scrollHeight + 2}px`; say(letter, ''); } };
    const gmail = body => `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject())}&body=${enc(body)}`, mail = body => `mailto:${to}?subject=${enc(subject())}&body=${enc(body.replace(/\n/g, '\r\n'))}`;
    const copy = async () => { try { await navigator.clipboard.writeText(paper.value); return true; } catch { paper.focus(); paper.select(); return document.execCommand('copy'); } };
    // buttons and not links: the letter never stands in an address on the page, where a counter of clicks could read it
    // An address can only be so long, and an Arabic letter counts for six: Windows passes on about 2,000 characters, Google takes about 8,000 on its way through the sign-in. Beyond that the text travels on the clipboard
    const leave = async (way, most, off) => { let at = way(paper.value), note = 'opened'; if (at.length > most) { if (!await copy()) return say(letter, 'mark'); note = 'long'; at = way(words('paste').textContent); } say(letter, note); off(at); };
    const go = {
      open: () => leave(mail, /Windows/.test(navigator.userAgent) ? 2000 : 1e5, at => { location.href = at; }),
      gmail: () => leave(gmail, 5000, at => { window.open(at, '_blank', 'noopener'); }),
      async copy() { say(letter, await copy() ? 'copied' : 'mark'); },
    };
    if (f.day) f.day.min = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
    // a button beside a service chooses it in the list; the link itself goes to the form
    for (const a of document.querySelectorAll('[data-want]')) a.addEventListener('click', () => { if (f.want && +a.dataset.want) { f.want.selectedIndex = +a.dataset.want; fresh(); } });
    for (const b of letter.querySelectorAll('[data-go]')) b.addEventListener('click', go[b.dataset.go]);
    const count = () => { left.textContent = f.words.maxLength - f.words.value.length; }; f.words.addEventListener('input', count); addEventListener('pageshow', count);
    form.addEventListener('input', () => { if (filled(f.name)) { f.name.removeAttribute('aria-invalid'); say(box, ''); } fresh(); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!filled(f.name)) { f.name.setAttribute('aria-invalid', 'true'); say(box, 'bad'); f.name.focus(); return; }
      letter.hidden = false; fresh(); letter.scrollIntoView({ block: 'start' }); letter.focus({ preventScroll: true });
    });
  }
})();
