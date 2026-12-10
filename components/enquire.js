'use client';
// Every Book / Enquire button pre-fills the #stay form, then lands on it. Nothing leaves the site.
export function enquire(detail = {}) {
  window.dispatchEvent(new CustomEvent('suarapura:enquire', { detail }));
  const el = document.getElementById('stay');
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', '#stay');
}
