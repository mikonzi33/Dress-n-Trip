import { announcedPrice } from '@/lib/catalog';
import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import { SiteFooter, SiteHeader, ShopRuntime } from '@/components/shell';
import { origin } from '@/lib/seo';
import './globals.css';
import './atelier.css';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: 'Dress’n Trip — Le Dressing Atelier',
    template: '%s | Dress’n Trip',
  },
  description: `Le Dressing Atelier : un mini-dressing de voyage à trois compartiments, repensé avec une façade et des finitions premium. Projet à ${announcedPrice}, boutique de démonstration.`,
  applicationName: 'Dress’n Trip',
  icons: { icon: '/icon.png' },
  openGraph: {
    locale: 'fr_FR',
    type: 'website',
    siteName: 'Dress’n Trip',
    images: [
      {
        url: '/images/atelier/overview.webp',
        width: 1800,
        height: 1200,
        alt: 'Le concept de dressing de voyage Dress’n Trip',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#10382F', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <ShopRuntime />
      </body>
    </html>
  );
}
