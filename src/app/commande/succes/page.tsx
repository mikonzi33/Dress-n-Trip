import { CheckoutSuccess } from '@/components/checkout';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Simulation terminée',
  'Récapitulatif de démonstration. Aucun paiement effectué, aucune commande réelle.',
  '/commande/succes/',
  true,
);
export default function SuccessPage() {
  return (
    <div className="section">
      <CheckoutSuccess />
    </div>
  );
}
