import Link from 'next/link';
import { ArrowRight, CirclePause } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Simulation annulée',
  'Votre panier est conservé. Aucun paiement effectué.',
  '/commande/annulee/',
  true,
);
export default function CancelPage() {
  return (
    <div className="section status-page">
      <CirclePause size={58} strokeWidth={1.2} />
      <span className="eyebrow">Rien ne presse</span>
      <h1>La simulation est annulée.</h1>
      <p>
        Votre panier est conservé sur cet appareil. Aucun paiement n’a été effectué et aucune
        commande réelle n’a été créée.
      </p>
      <Link className="button button-green" href="/panier/">
        Retrouver mon panier <ArrowRight size={18} />
      </Link>
      <Link className="text-link" href="/boutique/">
        Continuer mes découvertes
      </Link>
    </div>
  );
}
