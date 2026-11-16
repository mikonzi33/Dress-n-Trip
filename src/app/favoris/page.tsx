import { PageFrame } from '@/components/page-layout';
import { Wishlist } from '@/components/wishlist';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Mes favoris',
  'Vos coups de cœur Dress’n Trip, conservés sur cet appareil.',
  '/favoris/',
  true,
);
export default function FavoritesPage() {
  return (
    <PageFrame
      title="Vos envies d’ailleurs."
      eyebrow="Mes favoris"
      description="Les coups de cœur que l’on garde pour le prochain départ."
    >
      <Wishlist />
    </PageFrame>
  );
}
