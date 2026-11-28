// Configuration des langues, sans les dictionnaires : importable côté client sans alourdir le bundle.
export const locales = ['fr', 'en'];
export const defaultLocale = 'fr';

export const languages = [
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'en', short: 'EN', name: 'English' },
];

// La langue par défaut est servie à la racine "/", les autres sous "/<code>".
export const localePath = (lang) => (lang === defaultLocale ? '/' : `/${lang}`);
