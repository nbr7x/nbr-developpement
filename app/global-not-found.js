import './globals.css';
import { display, sans } from '@/lib/fonts';

export const metadata = {
  title: 'Page introuvable · NBR-Développement',
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body>
        <main className="notfound">
          <p className="notfound__code">404</p>
          <h1>
            Page introuvable<span lang="en"> · Page not found</span>
          </h1>
          <p>Cette page n’existe pas ou a été déplacée.</p>
          <div className="notfound__links">
            <a href="/" className="btn btn--primary">Retour à l’accueil</a>
            <a href="/en" className="btn btn--ghost" lang="en">Back to home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
