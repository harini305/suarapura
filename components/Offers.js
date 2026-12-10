'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import { Icon } from './Icons';
import { PetalOutline } from './PetalOutline';
import { PROMOS, PROMO_PLANS, SCORES, REVIEWS, RATE } from '@/data/site';
import { enquire } from './enquire';

const BUILD_DATE = process.env.NEXT_PUBLIC_BUILD_DATE || '2026-12-10';
const fmt = (n) => 'Rp ' + n.toLocaleString('de-DE');

export default function Offers() {
  const [today, setToday] = useState(BUILD_DATE);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const seasons = PROMOS.filter((p) => p.ends >= today);
  const [sid, setSid] = useState(null);
  const season = seasons.find((s) => s.id === sid) || seasons[0];
  const [nights, setNights] = useState(2);
  const plan = PROMO_PLANS[nights];
  const priceEl = useRef(null);
  const box = useRef(null);
  const first = useRef(true);

  useGSAP(
    () => {
      if (first.current) { first.current = false; return; }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce && priceEl.current) {
        const o = { v: PROMO_PLANS[nights === 2 ? 3 : 2].priceNum };
        gsap.to(o, {
          v: plan.priceNum, duration: 0.5, ease: 'power3.out', overwrite: true,
          onUpdate: () => priceEl.current && (priceEl.current.textContent = fmt(Math.round(o.v / 1000) * 1000)),
          onComplete: () => priceEl.current && (priceEl.current.textContent = plan.price),
        });
      }
      gsap.fromTo(box.current.querySelectorAll('.incl li'), { opacity: 0, x: reduce ? 0 : -6 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.03, ease: 'power3.out' });
    },
    { dependencies: [nights, season?.id], scope: box }
  );

  // Review carousel: native scroll-snap (touch + keyboard) plus mouse drag.
  const track = useRef(null);
  const drag = useRef(null);
  const onDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.setPointerCapture(e.pointerId);
    track.current.classList.add('is-dragging');
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    track.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    track.current.classList.remove('is-dragging');
  };
  const page = (dir) => {
    const t = track.current;
    const card = t.querySelector('.review');
    const w = card ? card.getBoundingClientRect().width + 20 : 320;
    t.scrollBy({ left: dir * w, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section id="offers" className="screen offers" aria-labelledby="offers-h">
      <div className="offers__grid">
        <div className="offers__promo" ref={box}>
          <div className="offers__promo-text">
            <h2 id="offers-h" data-reveal>A Year of Promos</h2>
            {season ? (
              <>
                <div className="seg" role="tablist" aria-label="Season" data-reveal>
                  {seasons.map((s) => (
                    <button key={s.id} role="tab" aria-selected={s.id === season.id} className={`seg__btn ${s.id === season.id ? 'is-active' : ''}`} onClick={() => setSid(s.id)}>
                      {s.name}
                    </button>
                  ))}
                </div>
                <p className="offers__dates">Available {season.dates}</p>
                <div className="offers__price-row">
                  <div className="nights" role="radiogroup" aria-label="Length of stay">
                    {[2, 3].map((n) => (
                      <button key={n} role="radio" aria-checked={nights === n} className={`nights__btn ${nights === n ? 'is-active' : ''}`} onClick={() => setNights(n)}>
                        {n} nights
                      </button>
                    ))}
                  </div>
                  <p className="offers__price" aria-live="polite">
                    <span ref={priceEl}>{plan.price}</span>
                  </p>
                </div>
                <ul className="incl">
                  {plan.incl.map((i) => (
                    <li key={i}><Icon name="check" size={18} />{i}</li>
                  ))}
                </ul>
                <button type="button" className="btn btn-primary" onClick={() => enquire({ topic: 'Seasonal offer', message: `${season.name}, ${nights} nights promo (${plan.price})` })}>
                  Book this offer <span className="arrow" aria-hidden="true">→</span>
                </button>
              </>
            ) : (
              <>
                <p className="offers__dates">New seasonal offers are coming soon. Ask us for current rates, {RATE.toLowerCase()}.</p>
                <button type="button" className="btn btn-primary" onClick={() => enquire({ topic: 'Seasonal offer' })}>Ask for current offers</button>
              </>
            )}
          </div>
          <div className="offers__photo petal" data-img-reveal>
            <PetalOutline />
            <div className="petal__clip">
              {(season ? [season] : []).map((s) => (
                <Pic key={s.image} k={s.image} alt="" sizes="20vw" />
              ))}
            </div>
          </div>
        </div>

        <div className="offers__reviews">
          <div className="reviews__head">
            <h2 data-reveal>What our guests say</h2>
            <ul className="scores" data-reveal-group>
              {SCORES.map((s) => (
                <li key={s.label} data-reveal>
                  <strong>{s.score}</strong>
                  <span>{s.label}<br />{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="reviews__track"
            data-reveal-group
            ref={track}
            tabIndex={0}
            role="region"
            aria-label="Guest reviews, scroll sideways"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            {REVIEWS.map((r) => (
              <article className="review" key={r.name + r.date} data-reveal>
                <div className="review__top">
                  <span className="review__score" aria-label={`Score ${r.score} out of 10`}>{r.score}</span>
                  <span className="review__src">{r.src}, {r.date}</span>
                </div>
                <span className="review__quote" aria-hidden="true">“</span>
                <h3 className="review__title">{r.title}</h3>
                <p className="review__text">{r.text}</p>
                <p className="review__by"><strong>{r.name}</strong>, {r.from}</p>
              </article>
            ))}
          </div>
          <div className="reviews__nav">
            <button type="button" className="btn btn-ghost" onClick={() => page(-1)}>Previous</button>
            <button type="button" className="btn btn-ghost" onClick={() => page(1)}>Next</button>
          </div>
        </div>
      </div>
    </section>
  );
}
