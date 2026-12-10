'use client';
import { useEffect, useState } from 'react';
import { CONTACT } from '@/data/site';

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let heroIn = true;
    let footIn = false;
    const update = () => setShow(!heroIn && !footIn);
    const hero = document.getElementById('hero-end');
    const foot = document.querySelector('.site-footer');
    const a = new IntersectionObserver(([e]) => { heroIn = e.isIntersecting || e.boundingClientRect.top > 0; update(); });
    const b = new IntersectionObserver(([e]) => { footIn = e.isIntersecting; update(); });
    if (hero) a.observe(hero);
    if (foot) b.observe(foot);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  return (
    <a
      className={`wa-float ${show ? 'is-on' : ''}`}
      href={`https://wa.me/${CONTACT.wa}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Suarapura on WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
      </svg>
    </a>
  );
}
