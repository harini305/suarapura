'use client';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { Icon } from './Icons';
import { EXPERIENCES, SPA_MENU } from '@/data/site';
import { enquire } from './enquire';

export default function Experiences() {
  const [open, setOpen] = useState(0);
  const timer = useRef(null);
  const dlg = useRef(null);
  const fine = useRef(false);

  useEffect(() => {
    fine.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    return () => clearTimeout(timer.current);
  }, []);

  // Hover intent: open after a short pause so sweeping across doesn't thrash.
  const hoverOpen = (i) => {
    if (!fine.current) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(i), 140);
  };
  const cancel = () => clearTimeout(timer.current);

  const openMenu = () => dlg.current?.showModal();
  const closeMenu = () => dlg.current?.close();

  return (
    <section id="experiences" className="screen xp" aria-labelledby="xp-h">
      <div className="wrap xp__head">
        <h2 id="xp-h" data-reveal>Pool, shala, spa and table</h2>
        <p data-reveal>An infinity pool, a yoga shala, a spa and a restaurant, every one of them facing the rice terraces.</p>
      </div>

      <div className="wrap xp__panels" onMouseLeave={cancel} data-img-group>
        {EXPERIENCES.map((x, i) => {
          const isOpen = i === open;
          return (
            <article
              key={x.id}
              className={`xp-panel ${isOpen ? 'is-open' : ''}`}
              data-img-reveal
              onMouseEnter={() => hoverOpen(i)}
            >
              <div className="xp-panel__img" aria-hidden={!isOpen}>
                <Pic k={x.images[0].key} alt={x.images[0].alt} sizes="(min-width:1024px) 60vw, 100vw" />
              </div>
              <h3 className="xp-panel__title">
                <button
                  type="button"
                  className="xp-panel__btn"
                  aria-label={x.name}
                  aria-expanded={isOpen}
                  aria-controls={`xp-${x.id}`}
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                >
                  <span className="xp-panel__vlabel">{x.name}</span>
                </button>
              </h3>
              <div className="xp-panel__body" id={`xp-${x.id}`} hidden={!isOpen}>
                <div className="xp-panel__copy">
                  <p className="xp-panel__name" aria-hidden="true">{x.name}</p>
                  <p>{x.text}</p>
                  {x.cta.menu ? (
                    <button type="button" className="btn btn-gold" onClick={openMenu}>
                      {x.cta.label} <span className="arrow" aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <button type="button" className="btn btn-gold" onClick={() => enquire({ topic: x.cta.topic })}>
                      {x.cta.label} <span className="arrow" aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
                <div className="xp-panel__inset frame">
                  <Pic k={x.images[1].key} alt={x.images[1].alt} sizes="240px" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <dialog ref={dlg} className="spa-menu" aria-labelledby="spa-menu-h" onClick={(e) => e.target === dlg.current && closeMenu()}>
        <div className="spa-menu__inner">
          <div className="spa-menu__head">
            <h3 id="spa-menu-h">Spa menu</h3>
            <button type="button" className="icon-btn" onClick={closeMenu} aria-label="Close spa menu">
              <Icon name="close" />
            </button>
          </div>
          <ul className="spa-menu__list">
            {SPA_MENU.map((t) => (
              <li key={t.name}>
                <span>{t.name}</span>
                <span className="spa-menu__price">{t.price}</span>
              </li>
            ))}
          </ul>
          <p className="spa-menu__note">Prices in Indonesian rupiah, subject to 15% taxes and service. Booking requires 3 hours before.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              closeMenu();
              enquire({ topic: 'Spa treatment' });
            }}
          >
            Book a treatment <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </dialog>
    </section>
  );
}
