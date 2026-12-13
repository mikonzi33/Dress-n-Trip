import { PageFrame } from '@/components/page-layout';
import { CartPage } from '@/components/cart';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Mon panier',
  'Retrouvez vos sélections et préparez votre commande de démonstration.',
  '/panier/',
  true,
);
export default function PanierPage() {
  return (
    <PageFrame
      title="Votre prochaine escapade."
      eyebrow="Mon panier"
      description="Vos essentiels, réunis au même endroit. Prix annoncé pour le projet, commande de démonstration."
    >
      <CartPage />
    </PageFrame>
  );
}
