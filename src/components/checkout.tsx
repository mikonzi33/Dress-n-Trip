'use client';
import Link from 'next/link';
import Image from 'next/image';
import { demoPolicies } from '@/lib/policies';
import { useRouter } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import { ArrowRight, CheckCircle2, Info, LockKeyhole } from 'lucide-react';
import { findVariant, money } from '@/lib/catalog';
import { cartSubtotal, type CartLine } from '@/lib/commerce';
import { validateDelivery, type Delivery, type DeliveryErrors } from '@/lib/forms';
import { useShop } from '@/lib/store';
import { CartSummary, EmptyState } from './cart';

export const RECEIPT_KEY = 'dress-n-trip-demo-receipt';
type Receipt = { id: string; total: number; items: CartLine[]; createdAt: string };
export function Checkout() {
  const cart = useShop((s) => s.cart);
  const hydrated = useShop((s) => s.hydrated);
  const clear = useShop((s) => s.clear);
  const router = useRouter();
  const [data, setData] = useState<Delivery>({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    postal: '',
    city: '',
    country: 'France',
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<DeliveryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [storageError, setStorageError] = useState('');
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    const next = validateDelivery(data, consent);
    setErrors(next);
    if (Object.keys(next).length) {
      const field = Object.keys(next)[0];
      document.getElementById(`delivery-${field}`)?.focus();
      return;
    }
    setSubmitting(true);
    const latestCart = useShop.getState().cart;
    if (!latestCart.length) {
      setSubmitting(false);
      return;
    }
    const receipt: Receipt = {
      id: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      total: cartSubtotal(latestCart),
      items: latestCart,
      createdAt: new Date().toISOString(),
    };
    try {
      // Deliberately exclude all personal/contact/address fields from the receipt.
      sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt));
      clear();
      router.push('/commande/succes/');
    } catch {
      setStorageError(
        'Votre navigateur ne permet pas de conserver le récapitulatif de cette simulation. Autorisez le stockage de session puis réessayez. Votre panier est conservé.',
      );
      setSubmitting(false);
    }
  }
  if (!hydrated)
    return (
      <div className="state-loading" role="status">
        Préparation de votre simulation…
      </div>
    );
  if (!cart.length) return <EmptyState />;
  const fields: {
    key: keyof Delivery;
    label: string;
    autocomplete: string;
    type?: string;
    full?: boolean;
  }[] = [
    { key: 'firstName', label: 'Prénom', autocomplete: 'given-name' },
    { key: 'lastName', label: 'Nom', autocomplete: 'family-name' },
    { key: 'email', label: 'Adresse e-mail', autocomplete: 'email', type: 'email', full: true },
    { key: 'address', label: 'Adresse', autocomplete: 'street-address', full: true },
    { key: 'postal', label: 'Code postal', autocomplete: 'postal-code' },
    { key: 'city', label: 'Ville', autocomplete: 'address-level2' },
  ];
  return (
    <>
      <div className="checkout-steps" aria-label="Étapes de la simulation">
        <span>
          <CheckCircle2 size={17} />
          Panier
        </span>
        <i />
        <strong>01 · Coordonnées & livraison</strong>
        <i />
        <span>02 · Confirmation démo</span>
      </div>
      <div className="demo-notice checkout-notice">
        <Info size={21} />
        <div>
          <strong>Mode démonstration — aucun paiement effectué</strong>
          <p>
            Utilisez des coordonnées fictives. Aucune donnée personnelle n’est envoyée ou conservée
            après cette simulation. Aucune commande commerciale n’est créée.
          </p>
        </div>
      </div>
      <div className="checkout-layout">
        <form onSubmit={submit} noValidate className="checkout-form">
          <h2>Un avant-goût du départ.</h2>
          <p>Testez le parcours de commande en toute simplicité.</p>
          <div className="form-grid">
            {fields.map((f) => (
              <div className={`field ${f.full ? 'full' : ''}`} key={f.key}>
                <label htmlFor={`delivery-${f.key}`}>
                  {f.label} <span>*</span>
                </label>
                <input
                  id={`delivery-${f.key}`}
                  name={f.key}
                  autoComplete={f.autocomplete}
                  type={f.type || 'text'}
                  inputMode={f.key === 'postal' ? 'numeric' : undefined}
                  required
                  maxLength={f.key === 'postal' ? 5 : f.key === 'email' ? 254 : 160}
                  value={data[f.key]}
                  onChange={(e) => setData({ ...data, [f.key]: e.target.value })}
                  aria-invalid={!!errors[f.key]}
                  aria-describedby={errors[f.key] ? `error-${f.key}` : undefined}
                />
                {errors[f.key] && (
                  <p className="form-error" id={`error-${f.key}`}>
                    {errors[f.key]}
                  </p>
                )}
              </div>
            ))}
            <div className="field full">
              <label htmlFor="delivery-country">Pays de livraison</label>
              <select
                id="delivery-country"
                name="country"
                autoComplete="country-name"
                value={data.country}
                onChange={(e) => setData({ ...data, country: e.target.value })}
              >
                <option>France</option>
              </select>
            </div>
          </div>
          <div className="delivery-choice">
            <span className="radio-visual" />
            <div>
              <strong>Livraison de démonstration</strong>
              <p>{demoPolicies.shippingNote}</p>
            </div>
            <strong>{money(demoPolicies.shippingCents)}</strong>
          </div>
          <label className="checkbox-label checkout-consent">
            <input
              id="delivery-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-describedby={errors.consent ? 'error-consent' : undefined}
            />
            Je comprends qu’il s’agit d’une simulation sans paiement ni livraison et j’ai consulté
            les <Link href="/cgv/">conditions de démonstration</Link>.
          </label>
          {errors.consent && (
            <p className="form-error" id="error-consent">
              {errors.consent}
            </p>
          )}
          {storageError && (
            <p role="alert" className="form-error">
              {storageError}
            </p>
          )}
          <button
            className="button button-green checkout-submit"
            disabled={submitting}
            type="submit"
          >
            {submitting ? 'Création de la simulation…' : 'Confirmer la commande de démonstration'}
            <ArrowRight size={18} />
          </button>
          <p className="fine-print">
            <LockKeyhole size={14} /> Aucune carte bancaire demandée. Aucun débit possible.
          </p>
          <Link href="/commande/annulee/" className="text-link">
            Annuler la simulation
          </Link>
        </form>
        <aside className="summary-panel order-summary">
          <h2>Dans votre valise</h2>
          {cart.map((line) => {
            const v = findVariant(line.sku)!;
            return (
              <div className="order-line" key={line.sku}>
                <Image src={v.image} width={80} height={80} alt={v.alt} />
                <div>
                  <strong>{v.name}</strong>
                  <p>
                    {v.label} · {v.color.name}
                  </p>
                  <span>Quantité : {line.quantity}</span>
                </div>
                <strong>{money(v.price * line.quantity)}</strong>
              </div>
            );
          })}
          <CartSummary checkoutLink={false} />
        </aside>
      </div>
    </>
  );
}
const subscribe = () => () => {};
function getReceipt() {
  try {
    return sessionStorage.getItem(RECEIPT_KEY);
  } catch {
    return null;
  }
}
function parseReceipt(raw: string | null): Receipt | null {
  try {
    const r = JSON.parse(raw || 'null');
    return r &&
      typeof r.id === 'string' &&
      r.id.startsWith('DEMO-') &&
      Number.isFinite(r.total) &&
      Array.isArray(r.items)
      ? r
      : null;
  } catch {
    return null;
  }
}
export function CheckoutSuccess() {
  const raw = useSyncExternalStore(subscribe, getReceipt, () => null);
  const receipt = parseReceipt(raw);
  return (
    <div className="status-page">
      <CheckCircle2 size={58} strokeWidth={1.2} />
      <span className="eyebrow">Le voyage en mode démo</span>
      <h1>{receipt ? 'Votre simulation est terminée.' : 'Aucune simulation à afficher.'}</h1>
      <div className="demo-notice">
        <strong>Mode démonstration — aucun paiement effectué</strong>
      </div>
      <p>
        {receipt
          ? 'Merci d’avoir exploré Dress’n Trip. Ce récapitulatif n’est ni une facture ni une confirmation de commande réelle. Aucun e-mail n’a été envoyé et aucun colis ne sera expédié.'
          : 'Testez le parcours de commande depuis votre panier pour voir votre récapitulatif sur cet onglet.'}
      </p>
      {receipt && (
        <div className="receipt">
          <span>Référence de test</span>
          <strong>{receipt.id}</strong>
          <span>Montant simulé</span>
          <strong>{money(receipt.total)}</strong>
          <span>Articles simulés</span>
          <strong>{receipt.items.reduce((n, l) => n + l.quantity, 0)}</strong>
        </div>
      )}
      <Link href="/boutique/" className="button button-green">
        Continuer l’exploration <ArrowRight size={18} />
      </Link>
    </div>
  );
}
