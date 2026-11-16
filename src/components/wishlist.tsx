'use client';
import { useShop } from '@/lib/store';
import { findVariant } from '@/lib/catalog';
import { ProductCard } from './product-card';
import { EmptyState } from './cart';
export function Wishlist() {
  const favorites = useShop((s) => s.favorites);
  const hydrated = useShop((s) => s.hydrated);
  if (!hydrated)
    return (
      <p className="state-loading" role="status">
        Chargement de vos favoris…
      </p>
    );
  return favorites.length ? (
    <>
      <p className="wishlist-count">
        {favorites.length} envie{favorites.length > 1 ? 's' : ''} de voyage sauvegardée
        {favorites.length > 1 ? 's' : ''} sur cet appareil.
      </p>
      <div className="wishlist-grid">
        {favorites.map((sku) => {
          const v = findVariant(sku);
          return v ? <ProductCard key={sku} initial={v} fixedColor /> : null;
        })}
      </div>
    </>
  ) : (
    <EmptyState kind="favorites" />
  );
}
