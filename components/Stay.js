'use client';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { CONTACT, STAY, ROOMS } from '@/data/site';

const EMPTY = { name: '', phone: '', checkin: '', checkout: '', adults: '2', room: '', topic: 'Stay', message: '', promo: '' };

export default function Stay() {
  const [f, setF] = useState(EMPTY);
  const [flash, setFlash] = useState([]);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  useEffect(() => {
    const on = (e) => {
      const d = e.detail || {};
      const changed = Object.keys(d).filter((k) => d[k]);
      setF((prev) => ({ ...prev, ...Object.fromEntries(changed.map((k) => [k, d[k]])) }));
      setFlash(changed);
      setTimeout(() => setFlash([]), 1600);
    };
    window.addEventListener('suarapura:enquire', on);
    return () => window.removeEventListener('suarapura:enquire', on);
  }, []);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const hl = (k) => (flash.includes(k) ? ' is-flash' : '');

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please add your name.';
    if (f.checkin && f.checkout && f.checkout <= f.checkin) er.checkout = 'Check-out must be after check-in.';
    setErrors(er);
    if (Object.keys(er).length) {
      formRef.current.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    const lines = [
      `Hello Suarapura, I'd like to enquire about: ${f.topic}.`,
      `Name: ${f.name}`,
      f.phone && `WhatsApp / phone: ${f.phone}`,
      (f.checkin || f.checkout) && `Dates: ${f.checkin || '?'} to ${f.checkout || '?'}`,
      `Adults: ${f.adults}`,
      f.room && `Room: ${f.room}`,
      f.promo && `Promo code: ${f.promo}`,
      f.message && `Message: ${f.message}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  };

  return (
    <section id="stay" className="screen stay" aria-labelledby="stay-h">
      <div className="wrap stay__grid">
        <div className="stay__info">
          <h2 id="stay-h" data-reveal>{STAY.title}</h2>
          <p data-reveal>{STAY.text}</p>
          <ul className="stay__contact" data-reveal-group>
            <li data-reveal><Icon name="pin" /><span>{CONTACT.address}</span></li>
            <li data-reveal><Icon name="phone" /><span><a href={CONTACT.phoneHref}>{CONTACT.phone}</a>, phone and WhatsApp</span></li>
            <li data-reveal><Icon name="clock" /><span>{CONTACT.hours}</span></li>
          </ul>
          <div className="stay__map frame" data-img-reveal>
            <iframe
              title="Map to Suarapura Resort & Spa in Sebatu"
              src={CONTACT.mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form className="stay__form" data-reveal ref={formRef} onSubmit={submit} noValidate>
          <div className="field-row">
            <label className={`field${hl('name')}`}>
              <span>Name *</span>
              <input name="name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
              {errors.name && <em id="err-name" className="field__err">{errors.name}</em>}
            </label>
            <label className={`field${hl('phone')}`}>
              <span>WhatsApp number</span>
              <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Country code + number" value={f.phone} onChange={set('phone')} />
            </label>
          </div>
          <div className="field-row field-row--3">
            <label className={`field${hl('checkin')}`}>
              <span>Check-in</span>
              <input name="checkin" type="date" value={f.checkin} onChange={set('checkin')} />
            </label>
            <label className={`field${hl('checkout')}`}>
              <span>Check-out</span>
              <input name="checkout" type="date" min={f.checkin || undefined} value={f.checkout} onChange={set('checkout')} aria-invalid={!!errors.checkout} aria-describedby={errors.checkout ? 'err-out' : undefined} />
              {errors.checkout && <em id="err-out" className="field__err">{errors.checkout}</em>}
            </label>
            <label className={`field${hl('adults')}`}>
              <span>Adults</span>
              <select name="adults" value={f.adults} onChange={set('adults')}>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </label>
          </div>
          <div className="field-row">
            <label className={`field${hl('room')}`}>
              <span>Room</span>
              <select name="room" value={f.room} onChange={set('room')}>
                <option value="">No preference</option>
                {ROOMS.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
              </select>
            </label>
            <label className={`field${hl('topic')}`}>
              <span>About</span>
              <select name="topic" value={f.topic} onChange={set('topic')}>
                {STAY.topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
          <label className={`field field--grow${hl('message')}`}>
            <span>Message</span>
            <textarea name="message" placeholder="Special requests or questions" value={f.message} onChange={set('message')} />
          </label>
          <div className="stay__submit">
            <button type="submit" className="btn btn-primary">Send on WhatsApp <span className="arrow" aria-hidden="true">→</span></button>
            <p>{STAY.privacy}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
