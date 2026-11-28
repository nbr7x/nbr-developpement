import fr from './fr';
import en from './en';
import { defaultLocale, locales } from './config';

export * from './config';

const dictionaries = { fr, en };

export const hasLocale = (lang) => locales.includes(lang);

export const getDictionary = (lang) => dictionaries[lang] ?? dictionaries[defaultLocale];
