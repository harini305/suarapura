'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const TEXT = new Set(['H1', 'H2', 'P']);
const SHUT = 'inset(100% 0% 0% 0%)';
const OPEN = 'inset(0% 0% 0% 0%)';

/*
  Global motion system.
  Purpose: preventing a jarring change as sections arrive; the shoji reveal is the
  site's signature (rare tier, marketing → may be longer than UI timings).
  Only transform + opacity are animated. Reduced motion: instant states.
  Failsafe: CSS only hides content while <html> has .motion-on (set here); anything
  still hidden in the viewport after 2s is forced visible.
*/
export default function Motion() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload') {
      history.replaceState(null, '', location.pathname);
      window.scrollTo(0, 0);
    }
  }, []);

  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
      (ctx) => {
        if (ctx.conditions.reduce) {
          root.classList.remove('motion-on');
          root.classList.add('motion-done');
          return;
        }
        root.classList.add('motion-on');
        let alive = true;
        const splits = [];

        // Headings and paragraphs: lines rise out of a mask (split after the fonts load so
        // the line breaks are final). The split is reverted afterwards, so nothing stays clipped.
        const textEls = [];
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          if (el.closest('[data-reveal-group]')) return;
          const delay = parseFloat(el.dataset.delay) || 0;
          if (TEXT.has(el.tagName)) { textEls.push(el); return; }
          gsap.to(el, {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay,
            scrollTrigger: { trigger: el, start: 'top 98%', once: true },
          });
        });
        document.fonts.ready.then(() => {
          if (!alive) return;
          textEls.forEach((el) => {
            const delay = parseFloat(el.dataset.delay) || 0;
            const big = el.tagName !== 'P';
            gsap.set(el, { opacity: 1, y: 0 });
            const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
            splits.push(split);
            gsap.from(split.lines, {
              yPercent: 110,
              duration: big ? 1.1 : 0.9,
              ease: 'power4.out',
              stagger: big ? 0.1 : 0.07,
              delay,
              scrollTrigger: { trigger: el, start: 'top 98%', once: true },
              onComplete: () => split.revert(),
            });
          });
        });

        // Images: a bottom-up wipe while the photo settles from a slight zoom.
        const wipe = (el, delay = 0) => {
          const img = el.querySelector(':scope img, :scope iframe');
          const tl = gsap.timeline({ paused: true, delay });
          tl.fromTo(el, { clipPath: SHUT }, {
            clipPath: OPEN, duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath',
          }, 0);
          if (img && img.tagName === 'IMG') {
            tl.fromTo(img, { scale: 1.18, transition: 'none' }, {
              scale: 1, duration: 1.6, ease: 'power2.out', clearProps: 'transform,transition',
            }, 0);
          }
          gsap.set(el, { clipPath: SHUT });
          return tl;
        };
        gsap.utils.toArray('[data-img-group]').forEach((g) => {
          const items = gsap.utils.toArray(g.querySelectorAll('[data-img-reveal]'));
          const tls = items.map((el, i) => wipe(el, i * 0.09));
          ScrollTrigger.create({ trigger: g, start: 'top 94%', once: true, onEnter: () => tls.forEach((t) => t.play()) });
        });
        gsap.utils.toArray('[data-img-reveal]').forEach((el) => {
          if (el.closest('[data-img-group]')) return;
          const tl = wipe(el);
          ScrollTrigger.create({ trigger: el, start: 'top 94%', once: true, onEnter: () => tl.play() });
        });

        // Hero photo settles in once on load (scale only, so the image is never hidden).
        gsap.from('.hero__media', { scale: 1.08, duration: 1.8, ease: 'power2.out', clearProps: 'transform' });
        gsap.utils.toArray('[data-reveal-group]').forEach((g) => {
          const items = g.querySelectorAll('[data-reveal]');
          gsap.to(items, {
            opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06,
            scrollTrigger: { trigger: g, start: 'top 98%', once: true },
          });
        });

        // Shoji doors slide apart when the image arrives.
        gsap.utils.toArray('.shoji').forEach((s) => {
          const l = s.querySelector('.shoji__panel--l');
          const r = s.querySelector('.shoji__panel--r');
          const img = s.querySelector('img, .shoji__media');
          if (!l || !r) return;
          const tl = gsap.timeline({
            paused: true,
            onComplete: () => s.classList.add('is-open'),
          });
          tl.to(l, { xPercent: -101, duration: 1.15, ease: 'power3.inOut' }, 0)
            .to(r, { xPercent: 101, duration: 1.15, ease: 'power3.inOut' }, 0);
          if (img) tl.fromTo(img, { scale: 1.06 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0);
          ScrollTrigger.create({ trigger: s, start: 'top 92%', once: true, onEnter: () => tl.play() });
        });

        // Route line in The Resort draws across, stops light up in order.
        const line = document.querySelector('.route__line-fill');
        if (line) {
          const stops = gsap.utils.toArray('.route__stop');
          const tl = gsap.timeline({ scrollTrigger: { trigger: '.route', start: 'top 95%', once: true } });
          tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' });
          tl.fromTo(stops, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.25 }, 0.15);
        }

        // Collage drift (very small, transform only).
        gsap.utils.toArray('[data-drift]').forEach((el) => {
          const amt = parseFloat(el.dataset.drift) || 20;
          gsap.fromTo(el, { y: amt }, {
            y: -amt, ease: 'none',
            scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          });
        });

        // Failsafe: nothing in view may stay hidden.
        const inView = (el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
        const check = () => {
          document.querySelectorAll('[data-reveal]').forEach((el) => {
            if (inView(el) && getComputedStyle(el).opacity === '0') gsap.to(el, { opacity: 1, y: 0, duration: 0.4 });
          });
          document.querySelectorAll('[data-img-reveal]').forEach((el) => {
            if (inView(el) && el.style.clipPath === SHUT) gsap.to(el, { clipPath: OPEN, duration: 0.5, clearProps: 'clipPath' });
          });
        };
        const t = setTimeout(check, 2500);
        return () => {
          alive = false;
          clearTimeout(t);
          splits.forEach((sp) => sp.revert());
        };
      }
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  });

  return null;
}
