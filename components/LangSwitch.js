'use client';

import { useEffect, useRef, useState } from 'react';
import { languages, localePath } from '@/lib/i18n/config';

export default function LangSwitch({ lang, label }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const current = languages.find((l) => l.code === lang) ?? languages[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  // Conserve la section en cours (#offres, #faq…) lors du changement de langue.
  const switchTo = (e, code) => {
    e.preventDefault();
    setOpen(false);
    if (code === lang) return;
    window.location.assign(localePath(code) + window.location.hash);
  };

  return (
    <div ref={rootRef} className="lang" data-open={open}>
      <button
        ref={btnRef}
        type="button"
        className="lang__btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${label}${lang === 'fr' ? ' :' : ':'} ${current.name}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="lang__globe">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <span>{current.short}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="lang__chevron"><path d="M6 9l6 6 6-6" /></svg>
      </button>

      <ul id="lang-menu" className="lang__menu" aria-label={label} inert={!open}>
        {languages.map((l) => {
          const isCurrent = l.code === lang;
          return (
            <li key={l.code}>
              <a
                href={localePath(l.code)}
                hrefLang={l.code}
                lang={l.code}
                aria-current={isCurrent ? 'true' : undefined}
                className="lang__item"
                onClick={(e) => switchTo(e, l.code)}
              >
                <span className="lang__code">{l.short}</span>
                <span className="lang__name">{l.name}</span>
                {isCurrent && (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="lang__check"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
