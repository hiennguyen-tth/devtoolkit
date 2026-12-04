// Shared helpers for DevToolKit tools (all client-side).
window.$ = id => document.getElementById(id);
window.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.copyText = async (text, btn) => {
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
  if (btn) { const o = btn.textContent; btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = o, 1200); }
};
// Any element with data-copy="<id>" copies the value/text of that element.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const el = document.getElementById(b.dataset.copy);
  if (el) copyText('value' in el && el.tagName !== 'DIV' && el.tagName !== 'PRE' ? el.value : el.innerText, b);
});
