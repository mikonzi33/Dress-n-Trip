import { announcedPrice } from '@/lib/catalog';
import {
  Benefits,
  BrandStory,
  DesignExplorer,
  Hero,
  HomeFavorites,
  QualitySection,
  PrototypeJourney,
  AtelierOffer,
} from '@/components/home';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Le Dressing Atelier — Le voyage, dans les détails',
  `Découvrez le nouveau concept premium Dress’n Trip à ${announcedPrice} : trois compartiments, façade ouvrante, suspension et finitions projetées. Prototype réel présenté.`,
  '/',
);
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeFavorites />
      <DesignExplorer />
      <QualitySection />
      <PrototypeJourney />
      <Benefits />
      <AtelierOffer />
      <BrandStory />
    </>
  );
}
