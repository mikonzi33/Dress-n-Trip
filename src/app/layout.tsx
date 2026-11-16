import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import { SiteFooter, SiteHeader, ShopRuntime } from '@/components/shell';
import { origin } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: 'Dress’n Trip — Voyagez léger, restez organisé.',
    template: '%s | Dress’n Trip',
  },
  description:
    'De la valise au placard, sans tout déballer. Découvrez le concept du dressing de voyage Dress’n Trip, en 5 coloris et 2 formats. Boutique de démonstration.',
  applicationName: 'Dress’n Trip',
  icons: { icon: '/icon.png' },
  openGraph: {
    locale: 'fr_FR',
    type: 'website',
    siteName: 'Dress’n Trip',
    images: [
      {
        url: '/images/concept/hero.webp',
        width: 1600,
        height: 900,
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
