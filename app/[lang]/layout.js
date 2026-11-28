import { notFound } from 'next/navigation';
import '../globals.css';
import { display, sans } from '@/lib/fonts';
import { site } from '@/lib/site';
import { defaultLocale, getDictionary, hasLocale, localePath, locales } from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: meta.title,
      template: '%s · NBR-Développement',
    },
    description: meta.description,
    keywords: [...meta.keywords, 'Next.js', 'NBR-Développement'],
    authors: [{ name: site.owner, url: site.portfolio }],
    alternates: {
      canonical: localePath(lang),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localePath(l)])),
        'x-default': localePath(defaultLocale),
      },
    },
    openGraph: {
      type: 'website',
      locale: meta.ogLocale,
      url: localePath(lang),
      siteName: site.name,
      title: meta.ogTitle,
      description: meta.ogDescription,
    },
  };
}

export const viewport = {
  themeColor: '#0e0c0b',
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Active les animations d'apparition uniquement si JS est disponible (évite le flash). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
