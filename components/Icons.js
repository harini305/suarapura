// Small line icons (UI only).
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function Icon({ name, size = 20 }) {
  const paths = {
    bed: <><path {...P} d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M7 9V6h10v3" /></>,
    sofa: <><path {...P} d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 17v-4a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v4zM6 17v2M18 17v2" /></>,
    door: <><path {...P} d="M4 20V4h16v16M12 4v16M8 12h1M15 12h1M2 20h20" /></>,
    check: <><path {...P} d="M5 12.5l4.5 4.5L19 7.5" /></>,
    pin: <><path {...P} d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle {...P} cx="12" cy="9.5" r="2.5" /></>,
    phone: <><path {...P} d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></>,
    clock: <><circle {...P} cx="12" cy="12" r="8.5" /><path {...P} d="M12 7.5V12l3 2" /></>,
    lotus: <><path {...P} d="M12 5c2 2.2 2.6 4.6 2.6 6.6S13.6 16 12 17c-1.6-1-2.6-3.4-2.6-5.4S10 7.2 12 5zM9.4 9.5C7 9 5 9.8 4 11c1 2.7 3.6 5 8 6M14.6 9.5C17 9 19 9.8 20 11c-1 2.7-3.6 5-8 6M5 19.5h14" /></>,
    play: <><path fill="currentColor" d="M9 6.5v11l9-5.5z" /></>,
    close: <><path {...P} d="M6 6l12 12M18 6L6 18" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

export function SocialIcon({ name }) {
  const d = {
    fb: 'M14 8h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.6V10H8v3h2.5v7h3v-7H16l.5-3h-3V8.8c0-.5.2-.8.5-.8z',
    tt: 'M15 4c.3 1.9 1.6 3.3 3.5 3.5v2.8c-1.3 0-2.5-.4-3.5-1v5.4a4.7 4.7 0 1 1-4.7-4.7h.4v2.9h-.4a1.8 1.8 0 1 0 1.8 1.8V4z',
  };
  if (name === 'ig')
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4.5" {...P} />
        <circle cx="12" cy="12" r="3.6" {...P} />
        <circle cx="17" cy="7" r="0.9" fill="currentColor" />
      </svg>
    );
  if (name === 'ta')
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="7.5" cy="13" r="3.2" {...P} />
        <circle cx="16.5" cy="13" r="3.2" {...P} />
        <circle cx="7.5" cy="13" r="0.9" fill="currentColor" />
        <circle cx="16.5" cy="13" r="0.9" fill="currentColor" />
        <path {...P} d="M4 8.5c2.4-1.6 5-2.3 8-2.3s5.6.7 8 2.3M12 16.2l-1 1.6h2z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d={d[name]} />
    </svg>
  );
}
