import { CONTACT, NAV } from '@/data/site';
import { LogoInline } from './Logo';
import { SocialIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__row">
        <a href="#home" className="site-footer__logo" aria-label="Suarapura Resort & Spa, back to top">
          <LogoInline />
        </a>
        <nav className="site-footer__nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>{n.label}</a>
          ))}
        </nav>
        <div className="site-footer__contact">
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <span>Sebatu, Ubud, Bali</span>
        </div>
        <ul className="site-footer__social">
          {CONTACT.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Suarapura on ${s.label}`}>
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap site-footer__base">
        <span>© 2026 Suarapura Resort &amp; Spa</span>
        <span>{CONTACT.address}</span>
      </div>
    </footer>
  );
}
