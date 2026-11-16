import { PageFrame } from '@/components/page-layout';
import { Checkout } from '@/components/checkout';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Commande de démonstration',
  'Testez le parcours Dress’n Trip sans paiement ni expédition.',
  '/commande/',
  true,
);
export default function CheckoutPage() {
  return (
    <PageFrame title="On prépare le départ ?" eyebrow="Commande de démonstration">
      <Checkout />
    </PageFrame>
  );
}
