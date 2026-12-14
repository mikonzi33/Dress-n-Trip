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
import { PresentationFilm } from '@/components/presentation-film';
export const metadata = pageMetadata(
  'Le Dressing Atelier — Le voyage, dans les détails',
  `Personnalisez votre Dress’n Trip : deux étagères réglables, plastique mat ou cuir vegan kaki et café. Projet à ${announcedPrice} en démonstration. Prototype et projections distingués.`,
  '/',
);
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeFavorites />
      <AtelierOffer />
      <DesignExplorer />
      <QualitySection />
      <PrototypeJourney />
      <PresentationFilm />
      <Benefits />
      <BrandStory />
    </>
  );
}
