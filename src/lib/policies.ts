import { announcedPrice } from './catalog';

/** Public project assumptions, not an active commercial offer. */
export const demoPolicies = {
  priceLabel: 'Prix de base annoncé TTC',
  priceNote: `Le prix de base du projet est de ${announcedPrice} TTC. Ce montant sert à la simulation ; les tarifs définitifs des finitions vegan restent à confirmer.`,
  shippingCents: 0,
  shippingLabel: 'Livraison simulée',
  shippingNote:
    '0 € pour cette simulation uniquement. Les frais client et les délais réels restent à définir ; aucune expédition n’est effectuée.',
  returnsNote:
    'Les conditions, frais et modalités de retour restent à définir avant la vente. La provision du projet ne constitue pas une politique de retour.',
} as const;
