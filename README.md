# NBR-Développement — Site vitrine

Site vitrine de **NBR-Développement**, réalisé avec [Next.js](https://nextjs.org) (App Router), React et du CSS pur.

## Lancer le projet en local

```bash
npm install
npm run dev
```

Puis ouvrir <http://localhost:3000>.

Build de production :

```bash
npm run build
npm start
```

## Personnaliser

- **Infos générales** (e-mail de contact, URL du site, lien du portfolio) : [`lib/site.js`](lib/site.js)
- **Tous les textes du site** (sections, FAQ, démos, formulaire, SEO) : [`lib/i18n/fr.js`](lib/i18n/fr.js) pour le français et [`lib/i18n/en.js`](lib/i18n/en.js) pour l'anglais. Les deux fichiers ont exactement la même structure : toute modification d'un texte doit être faite dans les deux.
- **Structure de la page** : [`app/[lang]/page.js`](app/[lang]/page.js)
- **Démos interactives** (restaurant, fast-food, coiffeur) : [`components/Showcase.js`](components/Showcase.js)
- **Couleurs / styles** : variables CSS en haut de [`app/globals.css`](app/globals.css)
- **Logos** : `public/logo-full.png` et `public/logo-wordmark.png` (versions détourées de `images/logo.png`)

## Langues (FR / EN)

Le site est bilingue, avec un sélecteur de langue dans l'en-tête :

- `/` → français (langue par défaut)
- `/en` → anglais
- `/fr` redirige vers `/`

Le changement de langue conserve la section en cours (ex. `/#offres` → `/en#offres`). Les demandes reçues via le formulaire restent rédigées en français, avec un champ « Langue » indiquant la version utilisée par le visiteur. La configuration est dans [`lib/i18n/config.js`](lib/i18n/config.js) et [`next.config.mjs`](next.config.mjs).

## Formulaire de contact

Le formulaire de contact envoie les demandes directement à l'adresse définie dans `lib/site.js` via [FormSubmit](https://formsubmit.co) (gratuit, sans compte). Lors du tout premier envoi, FormSubmit envoie un e-mail d'activation à cette adresse : cliquez sur le lien pour activer le formulaire (une seule fois). En cas d'échec, le visiteur voit un lien vers votre e-mail.

## Déployer sur Vercel

1. Créer un dépôt GitHub et y pousser le projet :
   ```bash
   git init
   git add .
   git commit -m "Site NBR-Développement"
   git branch -M main
   git remote add origin https://github.com/<votre-compte>/nbr-developpement.git
   git push -u origin main
   ```
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt : Vercel détecte Next.js automatiquement, aucune configuration n'est nécessaire.
3. Une fois l'URL définitive connue (ou votre nom de domaine branché), mettre à jour `url` dans [`lib/site.js`](lib/site.js) pour les métadonnées SEO / réseaux sociaux.
