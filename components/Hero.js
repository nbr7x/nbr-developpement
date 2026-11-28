'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero({ t }) {
  const { words } = t;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--bordeaux" />
        <span className="blob blob--kaki" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="pulse" /> {t.available}
          </p>

          <h1 className="hero__title">
            <span className="line"><span>{t.title[0]}</span></span>
            <span className="line"><span>{t.title[1]}</span></span>
            <span className="line"><span><em>{t.title[2]}</em></span></span>
          </h1>

          <p className="hero__lead">
            {t.leadStart}{' '}
            <span className="rotator" aria-live="polite">
              <span key={index} className="rotator__word">{words[index]}</span>
            </span>
            {t.leadWordSuffix}
            <br />
            {t.leadEnd}
          </p>

          <div className="hero__ctas">
            <a href="#offres" className="btn btn--primary">
              {t.ctaOffers} <span className="btn__tag">{t.ctaOffersTag}</span>
            </a>
            <a href="#demos" className="btn btn--ghost">
              {t.ctaDemos} <span aria-hidden="true">→</span>
            </a>
          </div>

          <ul className="hero__stats">
            {t.stats.map((s) => (
              <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" data-tilt="10">
          <div className="orbit orbit--1" aria-hidden="true"><i /></div>
          <div className="orbit orbit--2" aria-hidden="true"><i /></div>
          <div className="hero__logo">
            <Image src="/logo-full.png" alt={t.logoAlt} width={900} height={555} priority sizes="(max-width: 900px) 90vw, 560px" />
          </div>
          <span className="chip chip--1"><b>✓</b> {t.chips[0]}</span>
          <span className="chip chip--2"><b>G</b> {t.chips[1]}</span>
          <span className="chip chip--3"><b>⚡</b> {t.chips[2]}</span>
        </div>
      </div>

      <a href="#savoir-faire" className="scroll-cue" aria-label={t.scroll}>
        <span />
      </a>
    </section>
  );
}
