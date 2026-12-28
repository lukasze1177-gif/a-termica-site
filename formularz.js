// Formularz kontaktowy AC Termica: wysylka przez FormSubmit na kontakt@ac-termica.pl.
// Listener na window (capture) dziala przed starym skryptem inline i handlerem Lovable (mailto).
window.addEventListener('submit', async (e) => {
const f = e.target;
if (!(f instanceof HTMLFormElement) || !f.querySelector('input, textarea, select')) return;
e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
const btn = f.querySelector('button[type="submit"], button:not([type])');
const orig = btn ? btn.textContent : '';
let msg = f.querySelector('[data-form-msg]');
if (!msg) { msg = document.createElement('p'); msg.dataset.formMsg = '1'; msg.setAttribute('role', 'status'); msg.style.cssText = 'margin-top:12px;font-size:14px;line-height:1.5'; f.append(msg); }
const fields = {};
f.querySelectorAll('input, select, textarea').forEach((el) => {
const key = el.name || el.placeholder || el.getAttribute('aria-label') || el.type;
if (!key || el.type === 'submit') return;
fields[key] = el.type === 'checkbox' ? (el.checked ? 'tak' : 'nie') : el.value;
});
fields._subject = 'Nowe zapytanie ze strony ac-termica.pl';
fields._template = 'table';
fields._captcha = 'false';
if (btn) { btn.disabled = true; btn.textContent = 'Wysyłanie…'; }
msg.textContent = '';
try {
const r = await fetch('https://formsubmit.co/ajax/kontakt@ac-termica.pl', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fields) });
const d = await r.json().catch(() => ({}));
if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || r.status);
msg.style.color = '#1a7f37';
msg.textContent = 'Dziękujemy! Zapytanie zostało wysłane. Skontaktujemy się wkrótce.';
f.reset();
} catch (err) {
msg.style.color = '#c0392b';
msg.textContent = 'Nie udało się wysłać formularza. Zadzwoń: 791 932 008 lub napisz: kontakt@ac-termica.pl.';
} finally { if (btn) { btn.disabled = false; btn.textContent = orig; } }
}, true);
