import { announcedPrice } from '@/lib/catalog';
import { Suspense } from 'react';
import { Catalog } from '@/components/catalog';
import { PageFrame } from '@/components/page-layout';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Le Dressing Atelier',
  `Le concept premium Dress’n Trip à ${announcedPrice} : une évolution à trois compartiments, présentée en démonstration.`,
  '/boutique/',
);
export default function BoutiquePage() {
  return (
    <PageFrame
      title="Le Dressing Atelier."
      eyebrow="La collection Dress’n Trip"
      description="Un seul projet, une nouvelle ambition : trois compartiments et des détails premium en développement."
    >
      <Suspense fallback={<p className="state-loading">Chargement de la collection…</p>}>
        <Catalog />
      </Suspense>
    </PageFrame>
  );
}
