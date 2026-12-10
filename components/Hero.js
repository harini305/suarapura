'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import { HERO } from '@/data/site';
import { enquire } from './enquire';

const today = () => new Date().toISOString().slice(0, 10);

export default function Hero() {
  const root = useRef(null);
  const [form, setForm] = useState({ checkin: '', checkout: '', adults: '2', promo: '' });
  const [err, setErr] = useState('');
  // Only the first slide loads with the page; the rest follow once the page has loaded
  // (the first crossfade is 7s in), so a quick visit costs one hero request, not four.
  const [more, setMore] = useState(false);
  useEffect(() => {
    let t;
    const go = () => { t = setTimeout(() => setMore(true), 600); };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => { clearTimeout(t); window.removeEventListener('load', go); };
  }, []);

  useGSAP(
    () => {
      const frames = gsap.utils.toArray('.hero__frame');
      const zooms = gsap.utils.toArray('.hero__zoom');
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {

        // Ken Burns: one zoom wrapper per frame, opacity-only crossfade, sine ease.
        // Chained (never rewinds), so a loop can't flash or snap.
        const HOLD = 7;
        const FADE = 1.4;
        const n = frames.length;
        let call;
        let alive = true;
        gsap.set(frames, { opacity: 0, zIndex: 1 });
        gsap.set(frames[0], { opacity: 1, zIndex: 2 });
        const show = (idx) => {
          gsap.fromTo(zooms[idx], { scale: 1 }, { scale: 1.04, duration: HOLD + FADE * 2, ease: 'sine.inOut', force3D: true, overwrite: true });
          call = gsap.delayedCall(HOLD, () => {
            if (!alive) return;
            const nx = (idx + 1) % n;
            frames.forEach((f, j) => (f.style.zIndex = j === nx ? '2' : '1'));
            show(nx);
            gsap.fromTo(frames[nx], { opacity: 0 }, {
              opacity: 1, duration: FADE, ease: 'sine.inOut', overwrite: true,
              onComplete: () => gsap.set(frames[idx], { opacity: 0 }),
            });
          });
        };
        show(0);
        return () => {
          alive = false;
          if (call) call.kill();
          gsap.killTweensOf([...frames, ...zooms]);
        };
      });
    },
    { scope: root }
  );

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    if (form.checkin && form.checkout && form.checkout <= form.checkin) {
      setErr('Check-out must be after check-in.');
      return;
    }
    setErr('');
    enquire({ ...form, topic: 'Stay' });
  };

  return (
    <section id="home" className="hero" ref={root} aria-label="Suarapura Resort & Spa">
      <div className="hero__media" aria-hidden="false">
        {HERO.frames.map((f, i) => (
          <div className="hero__frame" key={f.key} style={{ opacity: i === 0 ? 1 : 0 }}>
            <div className="hero__zoom">
              {(i === 0 || more) && <Pic k={f.key} alt={i === 0 ? f.alt : ''} sizes="100vw" eager={i === 0} />}
            </div>
          </div>
        ))}
        <div className="hero__shade" />
      </div>

      <div className="wrap hero__content">
        <div className="hero__intro">
          <h1 data-reveal data-delay="0.15">{HERO.title}</h1>
          <p data-reveal data-delay="0.45">{HERO.lead}</p>
          <div className="hero__actions" data-reveal data-delay="0.7">
            <button type="button" className="btn btn-primary" onClick={() => enquire({ topic: 'Stay' })}>
              Book your stay <span className="arrow" aria-hidden="true">→</span>
            </button>
            <a href="#resort" className="btn btn-ghost-light">Explore the resort</a>
          </div>
        </div>

        <form className="booking" onSubmit={submit} aria-label="Check availability" data-reveal data-delay="0.85">
          <label className="booking__field">
            <span>Check-in</span>
            <input type="date" min={today()} value={form.checkin} onChange={set('checkin')} />
          </label>
          <label className="booking__field">
            <span>Check-out</span>
            <input type="date" min={form.checkin || today()} value={form.checkout} onChange={set('checkout')} />
          </label>
          <label className="booking__field booking__field--sm">
            <span>Adults</span>
            <select value={form.adults} onChange={set('adults')}>
              <option value="1">1</option>
              <option value="2">2</option>
            </select>
          </label>
          <label className="booking__field">
            <span>Promo code</span>
            <input type="text" placeholder="Enter your code" autoComplete="off" value={form.promo} onChange={set('promo')} />
          </label>
          <button type="submit" className="btn btn-primary booking__go">Check availability</button>
          <p className="booking__err" role="alert">{err}</p>
        </form>
      </div>
      <span id="hero-end" className="hero__end" aria-hidden="true" />
    </section>
  );
}
