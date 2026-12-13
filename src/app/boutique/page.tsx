import { announcedPrice } from '@/lib/catalog';
import { Suspense } from 'react';
import { Catalog } from '@/components/catalog';
import { PageFrame } from '@/components/page-layout';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Le Dressing Atelier',
  `Quatre finitions Dress’n Trip à explorer : plastique mat et cuir vegan kaki, café foncé et café clair. Personnalisation en démonstration au prix de projet de ${announcedPrice}.`,
  '/boutique/',
);
export default function BoutiquePage() {
  return (
    <PageFrame
      title="Le Dressing Atelier."
      eyebrow="La collection Dress’n Trip"
      description="Un même module, quatre allures : plastique mat, cuir vegan kaki, café foncé et café clair. Finitions et personnalisation à explorer en démonstration."
    >
      <Suspense fallback={<p className="state-loading">Chargement de la collection…</p>}>
        <Catalog />
      </Suspense>
    </PageFrame>
  );
}
