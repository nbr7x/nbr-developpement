// English copy of the site. Same structure as fr.js.
const en = {
  meta: {
    title: 'NBR-Développement · Custom websites for local businesses',
    description:
      'Custom websites for restaurants, fast-food spots, hair salons and local businesses. A complete website from €250, or €350 including hosting, domain name and Google SEO.',
    ogTitle: 'NBR-Développement · Your business deserves a website that truly reflects it',
    ogDescription: 'Custom websites for local businesses, from €250.',
    ogLocale: 'en_GB',
    keywords: ['website creation', 'showcase website', 'restaurant website', 'hair salon website', 'fast-food website', 'web developer'],
  },

  nav: {
    links: [
      { href: '#savoir-faire', label: 'Expertise' },
      { href: '#demos', label: 'Demos' },
      { href: '#methode', label: 'Process' },
      { href: '#offres', label: 'Pricing' },
      { href: '#a-propos', label: 'About' },
      { href: '#faq', label: 'FAQ' },
    ],
    home: 'NBR-Développement, back to top',
    mainNav: 'Main navigation',
    cta: 'Get a quote',
    ctaMobile: 'Get a free quote',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Site language',
  },

  hero: {
    available: 'Available for new projects',
    title: ['Your business', 'deserves a website', 'that reflects it.'],
    leadStart: 'I build your',
    words: ['restaurant', 'fast-food', 'hair salon', 'bakery', 'bar', 'beauty salon', 'business'],
    leadWordSuffix: ' website from A to Z.',
    leadEnd: 'Modern, fast, mobile-first… and built to be found on Google.',
    ctaOffers: 'See pricing',
    ctaOffersTag: 'from €250',
    ctaDemos: 'Explore the demos',
    stats: [
      { value: '€250', label: 'complete website' },
      { value: '100%', label: 'custom-made' },
      { value: '0', label: 'recycled templates' },
    ],
    logoAlt: 'NBR-Développement logo',
    chips: ['Responsive', 'Ranked on Google', 'Lightning fast'],
    scroll: 'Scroll down',
  },

  sectors: {
    label: 'Industries I work with',
    items: ['Restaurants', 'Fast-food', 'Hair salons', 'Bakeries', 'Bars & cafés', 'Beauty salons', 'Pizzerias', 'Barbers', 'Food trucks', 'Florists'],
  },

  skills: {
    eyebrow: 'Expertise',
    title: <>Everything you need to <em>shine</em> online.</>,
    lead: 'No off-the-shelf templates: every website is designed and built for your business, using the same technologies as the biggest brands.',
    design: {
      title: 'Custom design',
      text: 'Colours, fonts, atmosphere: a unique identity that stays true to your brand. Your website won’t look like any other.',
    },
    responsive: {
      title: '100% responsive',
      text: 'Flawless on phones, tablets and computers. Most of your customers will discover you on their phone.',
    },
    seo: {
      title: 'Google SEO',
      text: 'Meta tags, speed, structured data, Google Business Profile: everything is designed to help people find you.',
      query: 'restaurant near me',
      url: 'your-business.com',
      result: 'Your Business · The best in town',
      rating: '4.9',
    },
    perf: {
      title: 'Lightning fast',
      text: 'Pages that load in a flash. A slow website drives customers away — not yours.',
    },
    motion: {
      title: 'Polished animations',
      text: 'Elegant micro-animations that make every visit pleasant and memorable, without ever overdoing it.',
    },
    features: {
      title: 'The features that matter',
      items: ['Online menu', 'Opening hours', 'Google Maps', 'Tap-to-call button', 'Contact form', 'Photo gallery', 'Booking / appointment link', 'Social media', 'Customer reviews', 'Legal notice'],
    },
  },

  showcase: {
    eyebrow: 'Interactive demos',
    title: <>A style for <em>every</em> business.</>,
    lead: 'Cosy restaurant, bold fast-food or ultra-chic salon: every website is designed around your world. Try it, switch screens — everything adapts.',
    chooseDemo: 'Choose a demo',
    screenSize: 'Screen size',
    desktop: 'Desktop',
    mobile: 'Mobile',
    demos: {
      resto: {
        label: 'Restaurant',
        title: 'Elegant & warm',
        text: 'An atmosphere that makes people want to book: refined typography, an easy-to-read online menu and a booking button always within reach.',
        tags: ['Online menu', 'Bookings', 'Hours & map'],
        site: {
          nav: ['Menu', 'Our story', 'Contact'],
          book: 'Book',
          kicker: 'Seasonal cooking · Homemade',
          title: ['A taste', 'of the land.'],
          text: 'Local produce, family recipes and a table where you feel at home.',
          bookTable: 'Book a table',
          menuTitle: 'À la carte',
          menu: [
            ['Duck breast, honey & thyme', '€22'],
            ['Porcini mushroom risotto', '€18'],
            ['House cassoulet', '€19'],
            ['Chocolate fondant, vanilla ice cream', '€8'],
          ],
        },
      },
      fast: {
        label: 'Fast-food',
        title: 'Bold & mouth-watering',
        text: 'Striking colours, a visual menu and clear calls to action to turn every visitor into an order.',
        tags: ['Visual menu', 'Click & collect', 'Current deals'],
        site: {
          nav: ['Menu', 'Deals', 'Info'],
          order: 'Order',
          text: 'Freshly smashed burgers, homemade fries & secret sauces.',
          badges: ['20% off Tuesdays', 'Click & collect'],
          cards: [
            ['Classic', '€9.50'],
            ['Double cheese', '€12'],
            ['Veggie', '€10'],
          ],
        },
      },
      hair: {
        label: 'Hair salon',
        title: 'Minimal & chic',
        text: 'A clean design that radiates craftsmanship: clear services and prices, visible time slots and one-click booking.',
        tags: ['Services & prices', 'Online booking', 'Gallery'],
        site: {
          nav: ['Services', 'Gallery', 'Salon'],
          book: 'Book now',
          kicker: 'Hair salon',
          title: ['The art', 'of detail.'],
          text: 'Cut, colour, care: a moment just for you.',
          services: [
            ['Women’s cut', '€35'],
            ['Men’s cut', '€22'],
            ['Balayage', '€75'],
          ],
        },
      },
    },
  },

  method: {
    eyebrow: 'Process',
    title: <>Simple, clear, <em>hassle-free.</em></>,
    steps: [
      { t: 'Let’s talk', d: 'A free first chat to understand your business, your customers and what you want.' },
      { t: 'Mock-up', d: 'I suggest a tailor-made visual direction. We fine-tune it together until it feels like you.' },
      { t: 'Development', d: 'I code your website from scratch: fast, responsive, tastefully animated and optimised for Google.' },
      { t: 'Delivery', d: 'You receive your website as a .zip, with the PDF guide or fully online, depending on your pack.' },
    ],
  },

  pricing: {
    eyebrow: 'Pricing',
    title: <>Unbeatable <em>value for money.</em></>,
    lead: 'Two clear packs, no surprises. The same care, the same level of quality: the only difference is how much you want to hand over to me.',
    currencyFirst: true,
    essential: {
      name: 'Essential Pack',
      price: '250',
      sub: 'One-off payment · you stay in control',
      items: [
        'Complete website, built from scratch and fully custom',
        'Responsive design: mobile, tablet, desktop',
        'Professional animations and finishing touches',
        <>Source code delivered as a <b>.zip</b> — the website is yours</>,
        <span><b>Comprehensive PDF guide</b>: host and publish your website step by step (hosting provider, domain name, HTTPS…)</span>,
      ],
      cta: 'Choose Essential',
    },
    serenity: {
      badge: 'Most worry-free',
      name: 'Peace of Mind Pack',
      price: '350',
      sub: <>then <b>€30/month</b> from the following month</>,
      items: [
        <>Everything in the Essential Pack: complete website delivered as a <b>.zip</b></>,
        <span><b>Hosting</b>: I take care of putting it online</span>,
        <span><b>Domain name</b> registered and configured</span>,
        <span><b>Google SEO</b>: search optimisation, Search Console, Business Profile</span>,
        <span><b>Small changes included</b>: headings, images, descriptions, opening hours, prices…</span>,
        <span><b>Maintenance</b> and ongoing support for your website</span>,
      ],
      notes: [
        <><b>€30/month</b> from the month after launch, covering hosting and maintenance.</>,
        'Major changes (new page, new feature, redesign…) will require a new quote.',
      ],
      cta: 'Choose Peace of Mind',
    },
    compare: {
      title: 'Typical price range for a custom showcase website',
      rows: [
        { label: 'Web agency', value: '€1,500 – €5,000', w: '100%' },
        { label: 'Freelancer', value: '€800 – €2,000', w: '45%' },
        { label: 'NBR-Développement', value: 'from €250', w: '9%', me: true },
      ],
    },
  },

  why: {
    eyebrow: 'Why such low prices?',
    title: ['It’s not cheap.', 'It’s the fair price.'],
    reasons: [
      {
        t: 'Artificial intelligence has changed the game',
        d: 'I have deliberately chosen to keep my prices well below the market. Today, thanks to AI, building a website no longer takes as much time as it used to. I’d rather you benefit from that than charge you for hours that no longer exist.',
      },
      {
        t: 'I’m a work-study student',
        d: 'NBR-Développement is what I do alongside my studies and my work-study programme. No offices, no sales team, no agency overheads to cover: just a passionate developer who wants to help local businesses in his city.',
      },
      {
        t: 'Quality doesn’t drop',
        d: 'AI speeds things up, but every website is still thought through, designed, checked and polished by hand. You deal directly with the person who codes your website.',
      },
    ],
  },

  about: {
    photoAlt: 'Portrait of Natanael BURGAUD',
    role: 'Founder · NBR-Développement',
    badge: 'Master’s 1st year · Work-study',
    eyebrow: 'About',
    title: <>Who’s behind <em>NBR?</em></>,
    lead: (
      <>
        My name is <b>Natanael BURGAUD</b>. I’m a first-year Master’s student at <b>Igensia Tech</b> (Blagnac, France),
        where I’m working towards the <b>Software Development Expert</b> qualification, on a work-study programme with{' '}
        <b>Infotel</b> for <b>Air France</b>.
      </>
    ),
    facts: [
      { label: 'School', value: 'Master’s 1st year · Software Development Expert qualification' },
      { label: 'Company', value: 'Work-study at Infotel' },
      { label: 'For', value: 'Work-study at Infotel for Air France' },
    ],
    more: 'Want to know more about me? My portfolio covers my background and projects I’ve built.',
    cta: 'Visit my portfolio',
  },

  faq: {
    eyebrow: 'FAQ',
    title: <>Your questions, <em>my answers.</em></>,
    lead: 'Another question? Drop me a message, I reply quickly.',
    items: [
      {
        q: 'What’s the difference between the two packs?',
        a: 'In both cases, I build your complete website from scratch and deliver it as a .zip: it belongs to you. With the Essential Pack (€250), you also get a comprehensive PDF guide to host it yourself. With the Peace of Mind Pack (€350), I handle everything: hosting, domain name, Google SEO and small changes.',
      },
      {
        q: 'I know nothing about tech. Is the Essential Pack right for me?',
        a: 'The PDF guide is written step by step, with simple explanations to get your website online. But if you don’t want to deal with it at all, the Peace of Mind Pack is clearly the most comfortable option: there’s nothing for you to manage.',
      },
      {
        q: 'When does the €30/month for the Peace of Mind Pack start?',
        a: 'The first month is included in the €350. The €30/month applies from the following month and covers hosting and maintenance of your website.',
      },
      {
        q: 'What counts as a “small change”?',
        a: 'Changing a heading, an image, a description, your opening hours or your prices… This kind of tweak is included in the Peace of Mind Pack. Major changes (new page, new feature, redesign of a section) will require a new quote.',
      },
      {
        q: 'Do I really own the website?',
        a: 'Yes. Whichever pack you choose, you receive the full source code of your website as a .zip. No hidden lock-in to any platform.',
      },
      {
        q: 'I have no photos or logo. Is that a problem?',
        a: 'Not at all. We’ll go over it together during our first chat to see how to showcase what you already have: your dishes, your salon, your team…',
      },
      {
        q: 'How long does it take to build my website?',
        a: 'It depends on the size of the website and how quickly we communicate. We agree on a clear timeline from the start, and you follow the progress at every step.',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: ['Ready to launch', 'your website?'],
    lead: 'Tell me about your business: I’ll get back to you with a clear proposal and a free, no-obligation quote.',
  },

  form: {
    name: 'Your name *',
    namePh: 'John Smith',
    business: 'Business name *',
    businessPh: 'The Corner Café',
    type: 'Type of business',
    types: ['Restaurant', 'Fast-food', 'Hair salon', 'Bakery / Pastry shop', 'Bar / Café', 'Beauty salon', 'Other business'],
    email: 'Your email *',
    emailPh: 'you@example.com',
    phone: 'Phone',
    phonePh: '+33 6 00 00 00 00',
    pack: 'Pack you’re interested in',
    packs: [
      { value: 'Essentiel – 250 €', label: 'Essential · €250' },
      { value: 'Sérénité – 350 €', label: 'Peace of Mind · €350', default: true },
      { value: 'Je ne sais pas encore', label: 'Not sure yet' },
    ],
    message: 'Your project *',
    messagePh: 'Tell me about your business and what you expect from your website…',
    submit: 'Send my request',
    sending: 'Sending…',
    note: 'Free, no-obligation quote · Fast reply.',
    sent: 'Thank you! Your request has been sent, I’ll get back to you very soon.',
    errorStart: 'Oops, sending failed. Email me directly at',
  },

  footer: {
    top: 'Back to top',
    links: 'Footer links',
    madeWith: 'Designed & built with Next.js · Hosted on Vercel',
  },
};

export default en;
