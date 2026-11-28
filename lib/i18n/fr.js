// Textes du site en français. Les éléments JSX (<b>, <em>…) permettent la mise en forme.
const fr = {
  meta: {
    title: 'NBR-Développement · Sites web sur-mesure pour commerces locaux',
    description:
      'Création de sites web sur-mesure pour restaurants, fast-foods, salons de coiffure et commerces locaux. Site complet dès 250 €, ou 350 € avec hébergement, nom de domaine et référencement Google.',
    ogTitle: 'NBR-Développement · Votre commerce mérite un site qui lui ressemble',
    ogDescription: 'Sites web sur-mesure pour commerces locaux, dès 250 €.',
    ogLocale: 'fr_FR',
    keywords: ['création site web', 'site vitrine', 'site restaurant', 'site coiffeur', 'site fast-food', 'développeur web'],
  },

  nav: {
    links: [
      { href: '#savoir-faire', label: 'Savoir-faire' },
      { href: '#demos', label: 'Démos' },
      { href: '#methode', label: 'Méthode' },
      { href: '#offres', label: 'Offres' },
      { href: '#a-propos', label: 'À propos' },
      { href: '#faq', label: 'FAQ' },
    ],
    home: 'NBR-Développement, retour en haut',
    mainNav: 'Navigation principale',
    cta: 'Demander un devis',
    ctaMobile: 'Demander un devis gratuit',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue du site',
  },

  hero: {
    available: 'Disponible pour de nouveaux projets',
    title: ['Votre commerce', 'mérite un site', 'qui lui ressemble.'],
    leadStart: 'Je crée de A à Z le site web de votre',
    words: ['restaurant', 'fast-food', 'salon de coiffure', 'boulangerie', 'bar', 'institut de beauté', 'commerce'],
    leadWordSuffix: '',
    leadEnd: 'Moderne, rapide, pensé pour le mobile… et pour être trouvé sur Google.',
    ctaOffers: 'Voir les offres',
    ctaOffersTag: 'dès 250 €',
    ctaDemos: 'Explorer les démos',
    stats: [
      { value: '250 €', label: 'site complet' },
      { value: '100 %', label: 'sur-mesure' },
      { value: '0', label: 'template recyclé' },
    ],
    logoAlt: 'Logo NBR-Développement',
    chips: ['Responsive', 'Référencé Google', 'Ultra rapide'],
    scroll: 'Descendre vers la suite',
  },

  sectors: {
    label: 'Secteurs accompagnés',
    items: ['Restaurants', 'Fast-foods', 'Salons de coiffure', 'Boulangeries', 'Bars & cafés', 'Instituts de beauté', 'Pizzerias', 'Barbiers', 'Food-trucks', 'Fleuristes'],
  },

  skills: {
    eyebrow: 'Savoir-faire',
    title: <>Tout ce qu’il faut pour <em>briller</em> en ligne.</>,
    lead: 'Pas de modèle tout fait : chaque site est dessiné et développé pour votre commerce, avec les technologies qu’utilisent les plus grandes marques.',
    design: {
      title: 'Design sur-mesure',
      text: 'Couleurs, typographies, ambiance : une identité unique, fidèle à votre enseigne. Votre site ne ressemblera à aucun autre.',
    },
    responsive: {
      title: '100 % responsive',
      text: 'Parfait sur téléphone, tablette et ordinateur. La majorité de vos clients vous découvriront depuis leur téléphone.',
    },
    seo: {
      title: 'Référencement Google',
      text: 'Balises, vitesse, données structurées, fiche Google : tout est pensé pour que l’on vous trouve.',
      query: 'restaurant près de chez moi',
      url: 'votre-commerce.fr',
      result: 'Votre Commerce · Le meilleur de la ville',
      rating: '4,9',
    },
    perf: {
      title: 'Ultra rapide',
      text: 'Des pages qui s’affichent en un éclair. Un site lent fait fuir les clients — pas le vôtre.',
    },
    motion: {
      title: 'Animations soignées',
      text: 'Des micro-animations élégantes qui rendent la visite agréable et mémorable, sans jamais en faire trop.',
    },
    features: {
      title: 'Les fonctionnalités qui comptent',
      items: ['Carte / menu en ligne', 'Horaires d’ouverture', 'Plan Google Maps', 'Bouton d’appel direct', 'Formulaire de contact', 'Galerie photos', 'Lien de réservation / RDV', 'Réseaux sociaux', 'Avis clients', 'Mentions légales'],
    },
  },

  showcase: {
    eyebrow: 'Démos interactives',
    title: <>Un style pour <em>chaque</em> enseigne.</>,
    lead: 'Restaurant cosy, fast-food explosif ou salon ultra-chic : chaque site est pensé pour votre univers. Testez, changez d’écran — tout s’adapte.',
    chooseDemo: 'Choisir une démo',
    screenSize: 'Taille d’écran',
    desktop: 'Ordinateur',
    mobile: 'Mobile',
    demos: {
      resto: {
        label: 'Restaurant',
        title: 'Élégant & chaleureux',
        text: 'Une ambiance qui donne envie de réserver : typographie raffinée, carte en ligne lisible, bouton de réservation toujours à portée de main.',
        tags: ['Carte en ligne', 'Réservation', 'Horaires & plan'],
        site: {
          nav: ['Carte', 'Histoire', 'Contact'],
          book: 'Réserver',
          kicker: 'Cuisine de saison · Fait maison',
          title: ['Le goût', 'du terroir.'],
          text: 'Produits locaux, recettes de famille et une table où l’on se sent bien.',
          bookTable: 'Réserver une table',
          menuTitle: 'À la carte',
          menu: [
            ['Magret de canard, miel & thym', '22 €'],
            ['Risotto aux cèpes', '18 €'],
            ['Cassoulet de la maison', '19 €'],
            ['Fondant chocolat, glace vanille', '8 €'],
          ],
        },
      },
      fast: {
        label: 'Fast-food',
        title: 'Punchy & gourmand',
        text: 'Des couleurs qui claquent, un menu visuel et des appels à l’action clairs pour transformer chaque visiteur en commande.',
        tags: ['Menu visuel', 'Click & collect', 'Promos du moment'],
        site: {
          nav: ['Menu', 'Offres', 'Infos'],
          order: 'Commander',
          text: 'Burgers smashés minute, frites maison & sauces secrètes.',
          badges: ['-20 % le mardi', 'Click & collect'],
          cards: [
            ['Classic', '9,50 €'],
            ['Double cheese', '12 €'],
            ['Veggie', '10 €'],
          ],
        },
      },
      hair: {
        label: 'Coiffeur',
        title: 'Minimaliste & chic',
        text: 'Un design épuré qui respire le savoir-faire : prestations et tarifs clairs, créneaux visibles, prise de rendez-vous en un clic.',
        tags: ['Prestations & tarifs', 'Prise de RDV', 'Galerie'],
        site: {
          nav: ['Prestations', 'Galerie', 'Salon'],
          book: 'Prendre RDV',
          kicker: 'Salon de coiffure',
          title: ['L’art', 'du détail.'],
          text: 'Coupe, couleur, soin : un moment rien que pour vous.',
          services: [
            ['Coupe femme', '35 €'],
            ['Coupe homme', '22 €'],
            ['Balayage', '75 €'],
          ],
        },
      },
    },
  },

  method: {
    eyebrow: 'Méthode',
    title: <>Simple, clair, <em>sans prise de tête.</em></>,
    steps: [
      { t: 'On échange', d: 'Un premier contact gratuit pour comprendre votre commerce, vos clients et vos envies.' },
      { t: 'Maquette', d: 'Je vous propose une direction visuelle sur-mesure. On ajuste ensemble jusqu’à ce qu’elle vous ressemble.' },
      { t: 'Développement', d: 'Je code votre site de zéro : rapide, responsive, animé avec goût et optimisé pour Google.' },
      { t: 'Livraison', d: 'Vous recevez votre site en .zip, avec la doc PDF ou directement mis en ligne selon votre pack.' },
    ],
  },

  pricing: {
    eyebrow: 'Offres',
    title: <>Un rapport <span className="nowrap">qualité-prix</span> <em>incroyable.</em></>,
    lead: 'Deux packs clairs, sans surprise. Le même soin, le même niveau de qualité : seule change la part que vous souhaitez me déléguer.',
    currencyFirst: false,
    essential: {
      name: 'Pack Essentiel',
      price: '250',
      sub: 'Paiement unique · vous gardez la main',
      items: [
        'Site web complet, créé de zéro et sur-mesure',
        'Design responsive : mobile, tablette, ordinateur',
        'Animations et finitions professionnelles',
        <>Code source livré en <b>.zip</b> — le site est à vous</>,
        <span><b>PDF de documentation ultra complet</b> : héberger et mettre en ligne votre site pas à pas (hébergeur, nom de domaine, HTTPS…)</span>,
      ],
      cta: 'Choisir l’Essentiel',
    },
    serenity: {
      badge: 'Le plus serein',
      name: 'Pack Sérénité',
      price: '350',
      sub: <>puis <b>30 €/mois</b> à partir du mois suivant</>,
      items: [
        <>Tout le Pack Essentiel : site complet livré en <b>.zip</b></>,
        <span><b>Hébergement</b> : je m’occupe de la mise en ligne</span>,
        <span><b>Nom de domaine</b> réservé et configuré</span>,
        <span><b>Référencement Google</b> : optimisation SEO, Search Console, fiche d’établissement</span>,
        <span><b>Petites modifications incluses</b> : titres, images, descriptions, horaires, prix…</span>,
        <span><b>Maintenance</b> et suivi de votre site</span>,
      ],
      notes: [
        <><b>30 €/mois</b> dès le mois suivant la mise en ligne, pour l’hébergement et la maintenance.</>,
        'Les grosses modifications (nouvelle page, nouvelle fonctionnalité, refonte…) feront l’objet d’un nouveau devis.',
      ],
      cta: 'Choisir la Sérénité',
    },
    compare: {
      title: 'Ordre de grandeur pour un site vitrine sur-mesure',
      rows: [
        { label: 'Agence web', value: '1 500 – 5 000 €', w: '100%' },
        { label: 'Freelance', value: '800 – 2 000 €', w: '45%' },
        { label: 'NBR-Développement', value: 'dès 250 €', w: '9%', me: true },
      ],
    },
  },

  why: {
    eyebrow: 'Pourquoi des prix si bas ?',
    title: ['Ce n’est pas du low-cost.', 'C’est le juste prix.'],
    reasons: [
      {
        t: 'L’intelligence artificielle a changé la donne',
        d: 'J’ai fait le choix de pratiquer des prix volontairement bas par rapport au marché. Aujourd’hui, grâce à l’IA, on ne passe plus autant de temps qu’avant pour créer un site web. Je préfère que vous en profitiez plutôt que de vous facturer des heures qui n’existent plus.',
      },
      {
        t: 'Je suis alternant',
        d: 'NBR-Développement est mon activité à côté de mes études et de mon alternance. Pas de locaux, pas d’équipe commerciale, pas de frais d’agence à rembourser : juste un développeur passionné qui veut aider les commerces de sa ville.',
      },
      {
        t: 'La qualité, elle, ne baisse pas',
        d: 'L’IA accélère, mais chaque site reste pensé, dessiné, vérifié et peaufiné à la main. Vous échangez directement avec la personne qui code votre site.',
      },
    ],
  },

  about: {
    photoAlt: 'Portrait de Natanael BURGAUD',
    role: 'Fondateur · NBR-Développement',
    badge: 'Master 1 · Alternant',
    eyebrow: 'À propos',
    title: <>Qui se cache derrière <em>NBR&nbsp;?</em></>,
    lead: (
      <>
        Je m’appelle <b>Natanael BURGAUD</b>. Je suis étudiant en première année de Master à <b>Igensia Tech</b> (Blagnac),
        où je prépare le titre d’<b>Expert en développement logiciel</b>, en alternance chez <b>Infotel</b> pour{' '}
        <b>Air France</b>.
      </>
    ),
    facts: [
      { label: 'École', value: 'Master 1 · Titre Expert en développement logiciel' },
      { label: 'Entreprise', value: 'Alternance chez Infotel' },
      { label: 'Pour', value: 'Alternance chez Infotel pour Air France' },
    ],
    more: 'Envie d’en savoir plus sur moi ? Mon portfolio présente mon parcours ainsi que des projets que j’ai pu réaliser.',
    cta: 'Découvrir mon portfolio',
  },

  faq: {
    eyebrow: 'FAQ',
    title: <>Vos questions, <em>mes réponses.</em></>,
    lead: 'Une autre question ? Écrivez-moi, je réponds rapidement.',
    items: [
      {
        q: 'Quelle est la différence entre les deux packs ?',
        a: 'Dans les deux cas, je crée votre site complet de zéro et je vous le livre en .zip : il vous appartient. Avec le Pack Essentiel (250 €), vous recevez en plus un PDF ultra complet pour l’héberger vous-même. Avec le Pack Sérénité (350 €), je m’occupe de tout : hébergement, nom de domaine, référencement Google et petites modifications.',
      },
      {
        q: 'Je n’y connais rien en informatique, le Pack Essentiel est-il fait pour moi ?',
        a: 'La documentation PDF est écrite pas à pas, avec des explications simples pour mettre votre site en ligne. Mais si vous ne voulez pas vous en occuper du tout, le Pack Sérénité est clairement le plus confortable : vous n’avez rien à gérer.',
      },
      {
        q: 'Quand commencent les 30 € par mois du Pack Sérénité ?',
        a: 'Le premier mois est compris dans les 350 €. Les 30 €/mois s’appliquent à partir du mois suivant et couvrent l’hébergement et la maintenance de votre site.',
      },
      {
        q: 'Qu’est-ce qu’une « petite modification » ?',
        a: 'Changer un titre, une image, une description, vos horaires ou vos prix… Ce genre d’ajustement est inclus dans le Pack Sérénité. Les grosses modifications (nouvelle page, nouvelle fonctionnalité, refonte d’une section) feront l’objet d’un nouveau devis.',
      },
      {
        q: 'Le site m’appartient-il vraiment ?',
        a: 'Oui. Quel que soit le pack, vous recevez l’intégralité du code source de votre site en .zip. Pas de dépendance cachée à une plateforme.',
      },
      {
        q: 'Je n’ai ni photos ni logo, c’est grave ?',
        a: 'Pas du tout. On fait le point ensemble lors du premier échange pour voir comment mettre en valeur ce que vous avez déjà : vos plats, votre salon, votre équipe…',
      },
      {
        q: 'Combien de temps faut-il pour créer mon site ?',
        a: 'Cela dépend de la taille du site et de la rapidité de nos échanges. On fixe ensemble un délai clair dès le départ, et vous suivez l’avancement à chaque étape.',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: ['Prêt à lancer', <>votre site&nbsp;?</>],
    lead: 'Parlez-moi de votre commerce : je vous réponds avec une proposition claire, un devis gratuit et sans engagement.',
  },

  form: {
    name: 'Votre nom *',
    namePh: 'Jean Dupont',
    business: 'Nom du commerce *',
    businessPh: 'Le Comptoir',
    type: 'Activité',
    types: ['Restaurant', 'Fast-food', 'Salon de coiffure', 'Boulangerie / Pâtisserie', 'Bar / Café', 'Institut de beauté', 'Autre commerce'],
    email: 'Votre e-mail *',
    emailPh: 'vous@exemple.fr',
    phone: 'Téléphone',
    phonePh: '06 00 00 00 00',
    pack: 'Pack qui vous intéresse',
    packs: [
      { value: 'Essentiel – 250 €', label: 'Essentiel · 250 €' },
      { value: 'Sérénité – 350 €', label: 'Sérénité · 350 €', default: true },
      { value: 'Je ne sais pas encore', label: 'Je ne sais pas' },
    ],
    message: 'Votre projet *',
    messagePh: 'Parlez-moi de votre commerce et de ce que vous attendez de votre site…',
    submit: 'Envoyer ma demande',
    sending: 'Envoi en cours…',
    note: 'Devis gratuit et sans engagement · Réponse rapide.',
    sent: 'Merci ! Votre demande a bien été envoyée, je vous réponds très vite.',
    errorStart: 'Oups, l’envoi a échoué. Écrivez-moi directement à',
  },

  footer: {
    top: 'Retour en haut',
    links: 'Liens du pied de page',
    madeWith: 'Conçu & développé avec Next.js · Hébergé sur Vercel',
  },
};

export default fr;
