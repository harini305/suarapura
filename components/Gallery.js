'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import { Icon } from './Icons';
import { ACTIVITIES, GALLERY, GALLERY_TABS, ALT } from '@/data/site';
import { enquire } from './enquire';

const isReel = (k) => k.startsWith('reel-');

export default function Gallery() {
  const [tab, setTab] = useState('all');
  const [lb, setLb] = useState(-1);
  const grid = useRef(null);
  const dlg = useRef(null);
  const video = useRef(null);
  const items = GALLERY[tab];
  const first = useRef(true);

  useGSAP(
    () => {
      if (first.current) { first.current = false; return; }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gsap.fromTo(
        grid.current.children,
        { opacity: 0, y: reduce ? 0 : 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', stagger: 0.035, overwrite: true }
      );
    },
    { dependencies: [tab], scope: grid }
  );

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (lb >= 0 && !d.open) d.showModal();
    if (lb < 0 && d.open) d.close();
  }, [lb]);

  const step = (dir) => setLb((i) => (i + dir + items.length) % items.length);
  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  const sx = useRef(null);

  const k = lb >= 0 ? items[lb] : null;

  return (
    <section id="gallery" className="screen gallery" aria-labelledby="gallery-h">
      <div className="wrap gallery__grid">
        <aside className="gallery__side">
          <div className="gallery__intro">
            <h2 id="gallery-h" data-reveal>Days at Suarapura</h2>
            <p data-reveal>Floating breakfasts, village treks and sunrise on Mount Batur. Tap any activity and we will arrange it.</p>
          </div>
          <ul className="chips" aria-label="Activities, tap to ask about one" data-reveal-group>
            {ACTIVITIES.map((a) => (
              <li key={a} data-reveal>
                <button type="button" className="chip" onClick={() => enquire({ topic: 'Activity', message: `I'd like to arrange: ${a}` })}>
                  {a}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary" onClick={() => enquire({ topic: 'Activity' })} data-reveal>
            Plan an activity <span className="arrow" aria-hidden="true">→</span>
          </button>
        </aside>

        <div className="gallery__main">
          <div className="tabs tabs--line" role="tablist" aria-label="Gallery filter">
            {GALLERY_TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                aria-controls="gallery-tiles"
                className={`tab ${tab === t.id ? 'is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <ul id="gallery-tiles" role="tabpanel" className={`tiles ${tab === 'reels' ? 'tiles--reels' : ''}`} ref={grid} data-img-group>
            {items.map((key, i) => (
              <li key={`${tab}-${key}`}>
                <button type="button" className="tile frame" data-img-reveal onClick={() => setLb(i)} aria-label={`Open ${ALT[key] || 'photo'}`}>
                  <Pic k={key} alt="" sizes="(min-width:1024px) 18vw, 50vw" />
                  {isReel(key) && (
                    <span className="tile__play" aria-hidden="true"><Icon name="play" size={22} /></span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog
        ref={dlg}
        className="lightbox"
        aria-label="Gallery viewer"
        onClose={() => setLb(-1)}
        onKeyDown={onKey}
        onClick={(e) => e.target === dlg.current && setLb(-1)}
      >
        {k && (
          <div
            className="lightbox__inner"
            onPointerDown={(e) => (sx.current = e.clientX)}
            onPointerUp={(e) => {
              if (sx.current == null) return;
              const dx = e.clientX - sx.current;
              sx.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
          >
            <figure className={`lightbox__fig ${isReel(k) ? 'is-reel' : ''}`}>
              {isReel(k) ? (
                <video ref={video} key={k} src={`/reels/${k}.mp4`} poster={`/reels/${k}.webp`} controls autoPlay playsInline />
              ) : (
                <Pic k={k} alt={ALT[k] || ''} sizes="90vw" eager />
              )}
              <figcaption>
                <span>{ALT[k]}</span>
                <span className="lightbox__count">{lb + 1} / {items.length}</span>
              </figcaption>
            </figure>
            <div className="lightbox__bar">
              <button type="button" className="btn btn-ghost-light" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="btn btn-ghost-light" onClick={() => step(1)}>Next</button>
              <button type="button" className="icon-btn icon-btn--light" onClick={() => setLb(-1)} aria-label="Close viewer">
                <Icon name="close" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
