import { announcedPrice } from '@/lib/catalog';
import { Suspense } from 'react';
import { Catalog } from '@/components/catalog';
import { PageFrame } from '@/components/page-layout';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Le Dressing Atelier',
  `Dress’n Trip à ${announcedPrice} : deux étagères réglables, trois espaces, blocage intérieur à vis et plastique envisagé. Boutique de démonstration.`,
  '/boutique/',
);
export default function BoutiquePage() {
  return (
    <PageFrame
      title="Le Dressing Atelier."
      eyebrow="La collection Dress’n Trip"
      description="Deux étagères réglables, trois espaces à composer. Une évolution en plastique, avec la légèreté comme objectif de développement."
    >
      <Suspense fallback={<p className="state-loading">Chargement de la collection…</p>}>
        <Catalog />
      </Suspense>
    </PageFrame>
  );
}
