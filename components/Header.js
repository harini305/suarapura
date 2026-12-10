'use client';
import { useEffect, useState } from 'react';
import { NAV as ALL } from '@/data/site';
const NAV = ALL.filter((n) => n.id !== 'stay');

export default function Header({ logo }) {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('home');
    const footer = document.querySelector('.site-footer');
    const io1 = new IntersectionObserver(
      ([e]) => setSolid(!e.isIntersecting),
      { rootMargin: `-${84 + 1}px 0px 0px 0px`, threshold: 0 }
    );
    // "solid" once the hero's bottom passes under the header
    const sentinel = document.getElementById('hero-end');
    if (sentinel) io1.observe(sentinel);
    const io2 = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0 });
    if (footer) io2.observe(footer);
    const io3 = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('main > section[id]').forEach((s) => io3.observe(s));
    return () => { io1.disconnect(); io2.disconnect(); io3.disconnect(); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const cls = ['site-header', solid || open ? 'is-solid' : '', hidden && !open ? 'is-hidden' : ''].join(' ');

  return (
    <header className={cls}>
      <div className="site-header__inner">
        <a href="#home" className="site-header__logo" aria-label="Suarapura Resort & Spa, back to top" onClick={() => setOpen(false)}>
          {logo}
        </a>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#stay" className="btn btn-primary site-header__cta">Book Now</a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-toggle__bars" aria-hidden="true"><i /><i /></span>
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <ul>
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a href="#stay" className="btn btn-primary" onClick={() => setOpen(false)}>Book Now</a>
      </div>
    </header>
  );
}
