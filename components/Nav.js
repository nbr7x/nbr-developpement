'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import LangSwitch from './LangSwitch';

export default function Nav({ lang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={close} aria-label={t.home}>
          <Image src="/logo-wordmark.png" alt="NBR-Développement" width={520} height={135} priority />
        </a>

        <nav className="nav__links" aria-label={t.mainNav}>
          {t.links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
        </nav>

        <LangSwitch lang={lang} label={t.language} />

        <a href="#contact" className="btn btn--primary btn--sm nav__cta">
          {t.cta}
        </a>

        <button
          type="button"
          className="nav__burger"
          aria-label={open ? t.closeMenu : t.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="nav__mobile" aria-hidden={!open}>
        {t.links.map((l, i) => (
          <a key={l.href} href={l.href} onClick={close} style={{ '--i': i }} tabIndex={open ? 0 : -1}>
            <small>0{i + 1}</small>
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={close} className="btn btn--primary" tabIndex={open ? 0 : -1}>
          {t.ctaMobile}
        </a>
      </div>
    </header>
  );
}
