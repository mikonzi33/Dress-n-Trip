'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { findVariant, money, productHref } from '@/lib/catalog';
import { cartSubtotal } from '@/lib/commerce';
import { useShop, useUI } from '@/lib/store';
import { Modal } from './modal';
import { Quantity } from './shop-controls';
import { demoPolicies } from '@/lib/policies';

export function EmptyState({ kind = 'cart' }: { kind?: 'cart' | 'favorites' | 'search' }) {
  const close = useUI((s) => s.closeCart);
  return (
    <div className="empty-state">
      <ShoppingBag size={42} strokeWidth={1} />
      <h2>
        {kind === 'cart'
          ? 'Votre prochaine escapade commence ici.'
          : kind === 'favorites'
            ? 'Un coup de cœur en vue ?'
            : 'Aucun résultat pour le moment.'}
      </h2>
      <p>
        {kind === 'cart'
          ? 'Votre panier attend les essentiels de votre prochain voyage.'
          : kind === 'favorites'
            ? 'Touchez le cœur d’un produit pour le retrouver ici, avec la finition projetée du modèle.'
            : 'Essayez une autre recherche ou retirez quelques filtres.'}
      </p>
      <Link className="button button-green" href="/boutique/" onClick={close}>
        Découvrir la collection <ArrowRight size={17} />
      </Link>
    </div>
  );
}
export function CartLines() {
  const cart = useShop((s) => s.cart);
  const setQuantity = useShop((s) => s.setQuantity);
  const remove = useShop((s) => s.remove);
  const close = useUI((s) => s.closeCart);
  return (
    <div className="cart-lines">
      {cart.map((line) => {
        const v = findVariant(line.sku);
        if (!v) return null;
        return (
          <article className="cart-line" key={v.sku}>
            <Link href={productHref(v)} onClick={close}>
              <Image src={v.image} width={120} height={140} alt={v.alt} className="cart-image" />
            </Link>
            <div className="cart-line-info">
              <Link href={productHref(v)} onClick={close}>
                <strong>{v.name}</strong>
              </Link>
              <p>
                {v.label} · {v.color.name}
              </p>
              <span className="sku">{v.sku}</span>
              <Quantity
                value={line.quantity}
                onChange={(q) => setQuantity(v.sku, q)}
                label={`Quantité ${v.color.name} ${v.label}`}
              />
            </div>
            <div className="cart-line-right">
              <strong>{money(v.price * line.quantity)}</strong>
              <button
                className="icon-button"
                aria-label={`Retirer ${v.color.name} ${v.label} du panier`}
                onClick={() => remove(v.sku)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function CartSummary({ checkoutLink = true }: { checkoutLink?: boolean }) {
  const cart = useShop((s) => s.cart);
  const close = useUI((s) => s.closeCart);
  const subtotal = cartSubtotal(cart);
  return (
    <div className="cart-summary">
      <div>
        <span>Sous-total (TTC, démo)</span>
        <strong>{money(subtotal)}</strong>
      </div>
      <div className="muted">
        <span>{demoPolicies.shippingLabel}</span>
        <span>{money(demoPolicies.shippingCents)}</span>
      </div>
      <div className="summary-total">
        <span>Total de démonstration</span>
        <strong>{money(subtotal)}</strong>
      </div>
      <p className="fine-print">
        {demoPolicies.shippingNote} Prix de base du projet TTC ; conditions commerciales à
        confirmer.
      </p>
      {checkoutLink && (
        <Link className="button button-green" href="/commande/" onClick={close}>
          Continuer en mode démo <ArrowRight size={18} />
        </Link>
      )}
      <p className="secure-note">Aucun paiement réel sur cette boutique.</p>
    </div>
  );
}
export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.closeCart);
  const cart = useShop((s) => s.cart);
  return (
    <Modal open={open} onClose={close} title="Votre panier" drawer>
      {cart.length ? (
        <>
          <p className="drawer-note">Un peu d’organisation, beaucoup d’évasion.</p>
          <CartLines />
          <CartSummary />
          <Link className="text-link centered-link" onClick={close} href="/panier/">
            Voir mon panier
          </Link>
        </>
      ) : (
        <EmptyState />
      )}
    </Modal>
  );
}
export function CartPage() {
  const cart = useShop((s) => s.cart);
  const hydrated = useShop((s) => s.hydrated);
  if (!hydrated)
    return (
      <div className="state-loading" role="status">
        Chargement de votre panier…
      </div>
    );
  return (
    <>
      {cart.length ? (
        <div className="cart-layout">
          <div>
            <CartLines />
            <Link className="text-link" href="/boutique/">
              ← Continuer mes découvertes
            </Link>
          </div>
          <aside className="summary-panel">
            <h2>Votre récapitulatif</h2>
            <CartSummary />
          </aside>
        </div>
      ) : (
        <EmptyState />
      )}
    </>
  );
}
