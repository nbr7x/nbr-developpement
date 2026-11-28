'use client';

import { useState } from 'react';

const demoMeta = [
  { id: 'resto', url: 'lecomptoir-gourmand.fr' },
  { id: 'fast', url: 'smashtown.fr' },
  { id: 'hair', url: 'atelier-meche.fr' },
];

function DemoResto({ s }) {
  return (
    <div className="demo demo--resto">
      <header className="d-nav">
        <span className="d-logo">Le Comptoir<small>gourmand</small></span>
        <nav>{s.nav.map((n) => <span key={n}>{n}</span>)}</nav>
        <span className="d-btn">{s.book}</span>
      </header>
      <div className="d-hero">
        <div className="d-hero__txt">
          <small>{s.kicker}</small>
          <h4>{s.title[0]}<br /><em>{s.title[1]}</em></h4>
          <p>{s.text}</p>
          <span className="d-btn">{s.bookTable}</span>
        </div>
        <div className="d-hero__img"><span className="plate" /></div>
      </div>
      <div className="d-menu">
        <h5>{s.menuTitle}</h5>
        <ul>
          {s.menu.map(([dish, price]) => (
            <li key={dish}><span>{dish}</span><i /><b>{price}</b></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DemoFast({ s }) {
  return (
    <div className="demo demo--fast">
      <header className="d-nav">
        <span className="d-logo">SMASH<b>TOWN</b></span>
        <nav>{s.nav.map((n) => <span key={n}>{n}</span>)}</nav>
        <span className="d-btn">{s.order}</span>
      </header>
      <div className="d-hero">
        <div className="d-hero__txt">
          <h4>SMASH<br />IT<b>.</b></h4>
          <p>{s.text}</p>
          <div className="d-badges">{s.badges.map((b) => <span key={b}>{b}</span>)}</div>
        </div>
        <div className="burger" aria-hidden="true">
          <span className="b-top" /><span className="b-salad" /><span className="b-cheese" />
          <span className="b-patty" /><span className="b-bottom" />
        </div>
      </div>
      <div className="d-cards">
        {s.cards.map(([name, price], i) => (
          <div key={name}><i className={`c${i + 1}`} /><span>{name}</span><b>{price}</b></div>
        ))}
      </div>
    </div>
  );
}

function DemoHair({ s }) {
  return (
    <div className="demo demo--hair">
      <header className="d-nav">
        <span className="d-logo">atelier mèche</span>
        <nav>{s.nav.map((n) => <span key={n}>{n}</span>)}</nav>
        <span className="d-btn">{s.book}</span>
      </header>
      <div className="d-hero">
        <div className="d-hero__img">
          <span className="arch">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
            </svg>
          </span>
        </div>
        <div className="d-hero__txt">
          <small>{s.kicker}</small>
          <h4>{s.title[0]}<br /><em>{s.title[1]}</em></h4>
          <p>{s.text}</p>
          <div className="d-slots">
            <span>9:30</span><span className="is-on">10:15</span><span>11:00</span><span>14:30</span>
          </div>
        </div>
      </div>
      <ul className="d-services">
        {s.services.map(([name, price]) => (
          <li key={name}>{name}<b>{price}</b></li>
        ))}
      </ul>
    </div>
  );
}

const components = { resto: DemoResto, fast: DemoFast, hair: DemoHair };

export default function Showcase({ t }) {
  const [active, setActive] = useState('resto');
  const [device, setDevice] = useState('desktop');
  const demo = t.demos[active];
  const url = demoMeta.find((d) => d.id === active).url;
  const Demo = components[active];

  return (
    <section className="section section--dark showcase" id="demos">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section__title">{t.title}</h2>
          <p className="section__lead">{t.lead}</p>
        </div>

        <div className="showcase__layout">
          <aside className="showcase__side" data-reveal>
            <div className="tabs" role="tablist" aria-label={t.chooseDemo}>
              {demoMeta.map(({ id }) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active === id}
                  className={`tab ${active === id ? 'is-active' : ''}`}
                  onClick={() => setActive(id)}
                >
                  {t.demos[id].label}
                </button>
              ))}
            </div>

            <div key={active} className="showcase__info">
              <h3>{demo.title}</h3>
              <p>{demo.text}</p>
              <ul className="tags">
                {demo.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>

            <div className="device-toggle" role="group" aria-label={t.screenSize}>
              <button type="button" className={device === 'desktop' ? 'is-active' : ''} onClick={() => setDevice('desktop')} aria-pressed={device === 'desktop'}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
                {t.desktop}
              </button>
              <button type="button" className={device === 'mobile' ? 'is-active' : ''} onClick={() => setDevice('mobile')} aria-pressed={device === 'mobile'}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>
                {t.mobile}
              </button>
            </div>
          </aside>

          <div className="showcase__stage" data-reveal>
            <div className={`browser browser--${device}`}>
              <div className="browser__bar">
                <span className="dots"><i /><i /><i /></span>
                <span className="browser__url">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                  {url}
                </span>
              </div>
              <div className="browser__screen">
                <div key={active} className="browser__page">
                  <Demo s={demo.site} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
