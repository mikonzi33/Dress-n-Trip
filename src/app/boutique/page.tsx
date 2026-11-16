import { Suspense } from 'react';
import { Catalog } from '@/components/catalog';
import { PageFrame } from '@/components/page-layout';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'La collection nomade',
  'Cinq coloris, deux formats. Trouvez le dressing de voyage qui accompagne vos envies d’ailleurs. Prix et visuels de démonstration.',
  '/boutique/',
);
export default function BoutiquePage() {
  return (
    <PageFrame
      title="Les essentiels de vos échappées."
      eyebrow="La collection Dress’n Trip"
      description="Un dressing nomade, cinq nuances et deux formats pour imaginer votre prochain départ."
    >
      <Suspense fallback={<p className="state-loading">Chargement de la collection…</p>}>
        <Catalog />
      </Suspense>
    </PageFrame>
  );
}
