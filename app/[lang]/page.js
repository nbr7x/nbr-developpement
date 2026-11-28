import Image from 'next/image';
import Effects from '@/components/Effects';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Showcase from '@/components/Showcase';
import Faq from '@/components/Faq';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';
import { getDictionary } from '@/lib/i18n';

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="check"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const aboutLogos = [
  { src: '/logos/igensiatech.png', alt: 'Igensia Tech', width: 261, height: 93 },
  { src: '/logos/infotel.png', alt: 'Infotel', width: 800, height: 207 },
  { src: '/logos/airfrance.png', alt: 'Air France', width: 994, height: 88 },
];

function Price({ value, currencyFirst }) {
  return currencyFirst ? (
    <p className="plan__price"><span>€</span><strong>{value}</strong></p>
  ) : (
    <p className="plan__price"><strong>{value}</strong><span>€</span></p>
  );
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang);
  const { skills, method, pricing, why, about, faq, contact, footer } = t;
  const { essential, serenity } = pricing;

  return (
    <>
      <Effects />
      <Nav lang={lang} t={t.nav} />

      <main>
        <Hero t={t.hero} />

        {/* ---------- Bandeau secteurs ---------- */}
        <div className="marquee" aria-label={t.sectors.label}>
          <div className="marquee__track">
            {[...t.sectors.items, ...t.sectors.items].map((s, i) => (
              <span key={i} aria-hidden={i >= t.sectors.items.length}>
                {s} <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* ---------- Savoir-faire ---------- */}
        <section className="section section--cream" id="savoir-faire">
          <div className="container">
            <div className="section__head" data-reveal>
              <p className="eyebrow">{skills.eyebrow}</p>
              <h2 className="section__title">{skills.title}</h2>
              <p className="section__lead">{skills.lead}</p>
            </div>

            <div className="bento">
              <article className="card card--design" data-reveal data-tilt="5">
                <div className="card__visual swatches" aria-hidden="true">
                  <span style={{ '--c': '#7b1730' }} />
                  <span style={{ '--c': '#8c8a5c' }} />
                  <span style={{ '--c': '#e9e1cf' }} />
                  <span style={{ '--c': '#1a1714' }} />
                  <p className="type-sample">Aa<em>Aa</em></p>
                </div>
                <h3>{skills.design.title}</h3>
                <p>{skills.design.text}</p>
              </article>

              <article className="card card--responsive" data-reveal data-tilt="5" style={{ '--d': '80ms' }}>
                <div className="card__visual devices" aria-hidden="true">
                  <span className="dev dev--laptop"><i /><i /><i /></span>
                  <span className="dev dev--tablet"><i /><i /></span>
                  <span className="dev dev--phone"><i /><i /></span>
                </div>
                <h3>{skills.responsive.title}</h3>
                <p>{skills.responsive.text}</p>
              </article>

              <article className="card card--seo" data-reveal data-tilt="5" style={{ '--d': '160ms' }}>
                <div className="card__visual serp" aria-hidden="true">
                  <div className="serp__bar"><span>{skills.seo.query}</span><b /></div>
                  <div className="serp__result">
                    <small>{skills.seo.url}</small>
                    <strong>{skills.seo.result}</strong>
                    <span className="stars">★★★★★ <em>{skills.seo.rating}</em></span>
                  </div>
                </div>
                <h3>{skills.seo.title}</h3>
                <p>{skills.seo.text}</p>
              </article>

              <article className="card card--perf" data-reveal data-tilt="5">
                <div className="card__visual gauge" aria-hidden="true">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" className="gauge__track" />
                    <circle cx="60" cy="60" r="50" className="gauge__value" />
                  </svg>
                  <span>98</span>
                </div>
                <h3>{skills.perf.title}</h3>
                <p>{skills.perf.text}</p>
              </article>

              <article className="card card--motion" data-reveal data-tilt="5" style={{ '--d': '80ms' }}>
                <div className="card__visual motion" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <h3>{skills.motion.title}</h3>
                <p>{skills.motion.text}</p>
              </article>

              <article className="card card--features" data-reveal style={{ '--d': '160ms' }}>
                <h3>{skills.features.title}</h3>
                <ul className="pills">
                  {skills.features.items.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <Showcase t={t.showcase} />

        {/* ---------- Méthode ---------- */}
        <section className="section section--cream" id="methode">
          <div className="container">
            <div className="section__head" data-reveal>
              <p className="eyebrow">{method.eyebrow}</p>
              <h2 className="section__title">{method.title}</h2>
            </div>
            <ol className="steps">
              {method.steps.map((s, i) => (
                <li key={s.t} className="step" data-reveal style={{ '--d': `${i * 100}ms` }}>
                  <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Offres ---------- */}
        <section className="section section--dark pricing" id="offres">
          <div className="container">
            <div className="section__head section__head--center" data-reveal>
              <p className="eyebrow">{pricing.eyebrow}</p>
              <h2 className="section__title">{pricing.title}</h2>
              <p className="section__lead">{pricing.lead}</p>
            </div>

            <div className="plans">
              <article className="plan" data-reveal data-tilt="4">
                <header className="plan__head">
                  <p className="plan__name">{essential.name}</p>
                  <Price value={essential.price} currencyFirst={pricing.currencyFirst} />
                  <p className="plan__sub">{essential.sub}</p>
                </header>
                <ul className="plan__list">
                  {essential.items.map((item, i) => (
                    <li key={i}><Check />{item}</li>
                  ))}
                </ul>
                <a href="#contact" className="btn btn--ghost btn--block">{essential.cta}</a>
              </article>

              <article className="plan plan--featured" data-reveal data-tilt="4" style={{ '--d': '120ms' }}>
                <span className="plan__badge">{serenity.badge}</span>
                <header className="plan__head">
                  <p className="plan__name">{serenity.name}</p>
                  <Price value={serenity.price} currencyFirst={pricing.currencyFirst} />
                  <p className="plan__sub">{serenity.sub}</p>
                </header>
                <ul className="plan__list">
                  {serenity.items.map((item, i) => (
                    <li key={i}><Check />{item}</li>
                  ))}
                </ul>
                <div className="plan__note">
                  {serenity.notes.map((n, i) => (
                    <p key={i}>{n}</p>
                  ))}
                </div>
                <a href="#contact" className="btn btn--primary btn--block">{serenity.cta}</a>
              </article>
            </div>

            <div className="compare" data-reveal>
              <p className="compare__title">{pricing.compare.title}</p>
              {pricing.compare.rows.map((r) => (
                <div key={r.label} className={`compare__row${r.me ? ' compare__row--me' : ''}`}>
                  <span>{r.label}</span>
                  <div className="bar"><i style={{ '--w': r.w }} /></div>
                  <b>{r.value}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Pourquoi ces prix ---------- */}
        <section className="section why" id="pourquoi">
          <div className="container why__inner">
            <div className="why__quote" data-reveal>
              <p className="eyebrow eyebrow--light">{why.eyebrow}</p>
              <h2>
                {why.title[0]}
                <br />
                <em>{why.title[1]}</em>
              </h2>
            </div>
            <div className="why__reasons">
              {why.reasons.map((r, i) => (
                <div key={r.t} className="reason" data-reveal style={i ? { '--d': `${i * 100}ms` } : undefined}>
                  <span className="reason__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{r.t}</h3>
                    <p>{r.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- À propos ---------- */}
        <section className="section section--cream about" id="a-propos">
          <div className="container about__inner">
            <div className="about__visual" data-reveal>
              <div className="about__card" data-tilt="6">
                <Image
                  src="/me.jpg"
                  alt={about.photoAlt}
                  fill
                  sizes="(max-width: 900px) 420px, 40vw"
                  className="about__photo"
                />
                <div className="about__meta">
                  <span>{about.role}</span>
                  <strong>{site.owner}</strong>
                </div>
              </div>
              <span className="about__badge" aria-hidden="true">
                <i /> {about.badge}
              </span>
            </div>
            <div className="about__copy" data-reveal style={{ '--d': '100ms' }}>
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 className="section__title">{about.title}</h2>
              <p className="about__lead">{about.lead}</p>
              <ul className="about__facts">
                {about.facts.map((f, i) => (
                  <li key={f.label}>
                    <span className="about__logo">
                      <Image {...aboutLogos[i]} alt={aboutLogos[i].alt} />
                    </span>
                    <span className="about__label">{f.label}</span>
                    <strong>{f.value}</strong>
                  </li>
                ))}
              </ul>
              <p>{about.more}</p>
              <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="btn btn--dark">
                {about.cta} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="section section--paper" id="faq">
          <div className="container faq__layout">
            <div className="section__head" data-reveal>
              <p className="eyebrow">{faq.eyebrow}</p>
              <h2 className="section__title">{faq.title}</h2>
              <p className="section__lead">{faq.lead}</p>
            </div>
            <Faq items={faq.items} />
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="section contact" id="contact">
          <div className="container contact__inner">
            <div className="contact__copy" data-reveal>
              <p className="eyebrow eyebrow--light">{contact.eyebrow}</p>
              <h2>
                {contact.title[0]}
                <br />
                <em>{contact.title[1]}</em>
              </h2>
              <p>{contact.lead}</p>
              <a href={`mailto:${site.email}`} className="contact__mail">{site.email}</a>
            </div>
            <div className="contact__form" data-reveal style={{ '--d': '120ms' }}>
              <ContactForm lang={lang} t={t.form} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <a href="#top" className="footer__logo" aria-label={footer.top}>
            <Image src="/logo-wordmark.png" alt="NBR-Développement" width={520} height={135} />
          </a>
          <nav className="footer__links" aria-label={footer.links}>
            {t.nav.links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
            <a href={site.portfolio} target="_blank" rel="noopener noreferrer">Portfolio ↗</a>
          </nav>
        </div>
        <div className="container footer__bottom">
          <p>© {new Date().getFullYear()} NBR-Développement · {site.owner}</p>
          <p>{footer.madeWith}</p>
        </div>
      </footer>
    </>
  );
}
