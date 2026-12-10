'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

        // Reveals: single elements and staggered groups.
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          if (el.closest('[data-reveal-group]')) return;
          gsap.to(el, {
            opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 98%', once: true },
          });
        });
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
        const t = setTimeout(() => {
          document.querySelectorAll('[data-reveal]').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < innerHeight && r.bottom > 0 && getComputedStyle(el).opacity === '0') {
              gsap.to(el, { opacity: 1, y: 0, duration: 0.4 });
            }
          });
        }, 2000);
        return () => clearTimeout(t);
      }
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  });

  return null;
}
