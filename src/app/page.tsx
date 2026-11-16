import {
  Benefits,
  BrandStory,
  ColorCollection,
  Hero,
  HomeFavorites,
  QualitySection,
} from '@/components/home';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Voyagez léger, restez organisé.',
  'Le dressing qui vous suit, de la valise au placard. Découvrez notre concept d’organisateur de voyage, en cinq coloris et deux formats.',
  '/',
);
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeFavorites />
      <ColorCollection />
      <QualitySection />
      <Benefits />
      <BrandStory />
    </>
  );
}
