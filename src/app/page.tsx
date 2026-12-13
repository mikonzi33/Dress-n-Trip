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
  `Découvrez Dress’n Trip à ${announcedPrice} : deux étagères réglables, blocage à vis intérieur et évolution en plastique envisagée. Prototype réel et design projeté distingués.`,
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
