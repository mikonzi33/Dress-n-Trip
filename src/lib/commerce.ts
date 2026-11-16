import { findVariant } from './catalog';
export const MAX_QUANTITY = 20;
export type CartLine = { sku: string; quantity: number };
export const quantityInRange = (n: number) =>
  Number.isFinite(n) ? Math.min(MAX_QUANTITY, Math.max(1, Math.floor(n))) : 1;
export function addLine(cart: CartLine[], sku: string, quantity = 1): CartLine[] {
  if (!findVariant(sku)) return cart;
  const existing = cart.find((line) => line.sku === sku);
  return existing
    ? cart.map((line) =>
        line.sku === sku
          ? { ...line, quantity: quantityInRange(line.quantity + quantityInRange(quantity)) }
          : line,
      )
    : [...cart, { sku, quantity: quantityInRange(quantity) }];
}
export const cartSubtotal = (cart: CartLine[]) =>
  cart.reduce(
    (total, line) => total + (findVariant(line.sku)?.price ?? 0) * quantityInRange(line.quantity),
    0,
  );
export function sanitizeCart(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  return value.reduce<CartLine[]>((cart, line) => {
    if (
      !line ||
      typeof line !== 'object' ||
      typeof line.sku !== 'string' ||
      !Number.isInteger(line.quantity) ||
      line.quantity < 1
    )
      return cart;
    return addLine(cart, line.sku, line.quantity);
  }, []);
}
export function sanitizeFavorites(value: unknown): string[] {
  return Array.isArray(value)
    ? [...new Set(value.filter((s): s is string => typeof s === 'string' && !!findVariant(s)))]
    : [];
}
export const toggleFavorite = (favorites: string[], sku: string) =>
  !findVariant(sku)
    ? favorites
    : favorites.includes(sku)
      ? favorites.filter((s) => s !== sku)
      : [...favorites, sku];
