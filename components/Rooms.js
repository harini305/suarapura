'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import Shoji from './Shoji';
import { Icon } from './Icons';
import { ROOMS, AMENITIES, RATE } from '@/data/site';
import { enquire } from './enquire';

const FACT_ICONS = ['bed', 'sofa', 'door'];

export default function Rooms() {
  const [ri, setRi] = useState(0);
  const [ii, setIi] = useState(0);
  const [prev, setPrev] = useState(null);
  const stage = useRef(null);
  const card = useRef(null);
  const tabs = useRef([]);
  const room = ROOMS[ri];
  const cur = room.images[ii];

  // Sliding-door swap: the new photo opens from the centre over the previous one.
  useGSAP(
    () => {
      if (!prev) return;
      const front = stage.current.querySelector('.stage__front');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        gsap.fromTo(front, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' });
        return;
      }
      gsap.fromTo(
        front,
        { clipPath: 'inset(0% 50% 0% 50%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut', overwrite: true }
      );
      gsap.fromTo(front.querySelector('img'), { scale: 1.05 }, { scale: 1, duration: 1, ease: 'power2.out', overwrite: true });
    },
    { dependencies: [ri, ii], scope: stage }
  );

  useGSAP(
    () => {
      if (!prev) return;
      gsap.fromTo(card.current.querySelectorAll('[data-swap]'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', stagger: 0.04 });
    },
    { dependencies: [ri], scope: card }
  );

  const pickRoom = (n) => {
    if (n === ri) return;
    setPrev(room.images[ii].key);
    setRi(n);
    setIi(0);
  };
  const pickImg = (n) => {
    if (n === ii) return;
    setPrev(cur.key);
    setIi(n);
  };
  const onTabKey = (e) => {
    const k = e.key;
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(k)) return;
    e.preventDefault();
    const n = k === 'Home' ? 0 : k === 'End' ? ROOMS.length - 1 : (ri + (k === 'ArrowRight' ? 1 : -1) + ROOMS.length) % ROOMS.length;
    pickRoom(n);
    tabs.current[n]?.focus();
  };

  // touch swipe on the stage
  const sx = useRef(null);
  const onDown = (e) => (sx.current = e.clientX);
  const onUp = (e) => {
    if (sx.current == null) return;
    const dx = e.clientX - sx.current;
    sx.current = null;
    if (Math.abs(dx) > 40) pickImg((ii + (dx < 0 ? 1 : -1) + room.images.length) % room.images.length);
  };

  return (
    <section id="rooms" className="screen rooms" aria-labelledby="rooms-h">
      <div className="wrap rooms__head">
        <h2 id="rooms-h" data-reveal>Rooms &amp; suites</h2>
        <div className="tabs" role="tablist" aria-label="Room types" data-reveal>
          {ROOMS.map((r, n) => (
            <button
              key={r.id}
              ref={(el) => (tabs.current[n] = el)}
              role="tab"
              id={`tab-${r.id}`}
              aria-selected={n === ri}
              aria-controls="room-panel"
              tabIndex={n === ri ? 0 : -1}
              className={`tab ${n === ri ? 'is-active' : ''}`}
              onClick={() => pickRoom(n)}
              onKeyDown={onTabKey}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap rooms__body" id="room-panel" role="tabpanel" aria-labelledby={`tab-${room.id}`}>
        <Shoji className="stage">
          <div className="stage__inner" ref={stage} onPointerDown={onDown} onPointerUp={onUp}>
            {prev && (
              <div className="stage__back" aria-hidden="true">
                <Pic k={prev} alt="" sizes="(min-width:1024px) 60vw, 100vw" />
              </div>
            )}
            <div className="stage__front shoji__media" key={`${ri}-${ii}`}>
              <Pic k={cur.key} alt={cur.alt} sizes="(min-width:1024px) 60vw, 100vw" eager={false} />
            </div>
          </div>
        </Shoji>

        <div className="room-card" ref={card} data-reveal>
          <div className="room-card__top">
            <h3 data-swap>{room.name}</h3>
            <p className="room-card__view" data-swap>{room.view}</p>
          </div>
          <p className="room-card__text" data-swap>{room.text}</p>
          <ul className="room-card__facts" data-swap>
            {room.facts.map((f, n) => (
              <li key={f}><Icon name={FACT_ICONS[n]} />{f}</li>
            ))}
          </ul>
          <p className="room-card__named" data-swap>
            Named rooms:{' '}
            {room.named.map((n) => (
              <span key={n} className="chip chip--sm">{n}</span>
            ))}
          </p>
          <p className="room-card__amen" data-swap>{AMENITIES}</p>
          <div className="thumbs" data-img-group role="group" aria-label={`${room.name} photos`}>
            {room.images.map((im, n) => (
              <button
                key={im.key}
                type="button"
                className={`thumb ${n === ii ? 'is-active' : ''}`}
                data-img-reveal
                aria-label={`Show photo ${n + 1} of ${room.images.length}: ${im.alt}`}
                aria-pressed={n === ii}
                onClick={() => pickImg(n)}
              >
                <Pic k={im.key} alt="" sizes="120px" />
              </button>
            ))}
          </div>
          <div className="room-card__foot">
            <p className="room-card__rate"><span>{RATE.split(' / ')[0]}</span> / night</p>
            <button type="button" className="btn btn-primary" onClick={() => enquire({ room: room.name, topic: 'Stay' })}>
              Enquire this room <span className="arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
