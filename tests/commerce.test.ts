import { describe, expect, it, beforeEach, vi } from 'vitest';
import {
  colors,
  products,
  variants,
  currentVariant,
  variantFor,
  filterCatalog,
  productHref,
  findVariant,
} from '../src/lib/catalog';
import {
  addLine,
  cartSubtotal,
  MAX_QUANTITY,
  sanitizeCart,
  sanitizeFavorites,
  toggleFavorite,
} from '../src/lib/commerce';
import { validateDelivery } from '../src/lib/forms';
import { STORAGE_KEY, hydrateShop, useShop } from '../src/lib/store';

const CURRENT_SKU = 'DNT-AT-01';
const DARK_CAFE_SKU = 'DNT-AT-CF';

describe('current Atelier catalogue', () => {
  it('offers four distinct demo finishes on one model at the announced project price', () => {
    expect(products).toHaveLength(1);
    expect(colors).toHaveLength(4);
    expect(variants).toHaveLength(4);
    expect(variants.map((variant) => variant.sku)).toEqual([
      CURRENT_SKU,
      'DNT-AT-KH',
      DARK_CAFE_SKU,
      'DNT-AT-CL',
    ]);
    expect(new Set(variants.map((variant) => variant.sku)).size).toBe(4);
    expect(variants.every((variant) => variant.price === 3499 && variant.stock === 'demo')).toBe(
      true,
    );
    expect(currentVariant.sku).toBe(CURRENT_SKU);
    expect(currentVariant.color.material).toBe('plastic');
    expect(variantFor('atelier', 'ivoire-taupe')).toMatchObject({
      sku: CURRENT_SKU,
      price: 3499,
      slug: 'dressing-de-voyage-atelier',
      color: { id: 'ivoire-taupe', name: 'Ivoire & taupe' },
    });
    expect(variantFor('atelier', 'vegan-cafe')).toMatchObject({
      sku: DARK_CAFE_SKU,
      price: 3499,
      image: '/images/atelier/vegan-cafe.webp',
      color: { name: 'Café foncé', material: 'vegan', materialLabel: 'Habillage en cuir vegan' },
    });
  });

  it('keeps the default URL canonical and preserves non-default finishes in product links', () => {
    expect(productHref(variants[0])).toBe('/produit/dressing-de-voyage-atelier/');
    expect(productHref(variantFor('atelier', 'vegan-cafe'))).toBe(
      '/produit/dressing-de-voyage-atelier/?couleur=vegan-cafe',
    );
    expect(findVariant('DNT-S-01')).toBeUndefined();
    expect(findVariant('DNT-L-05')).toBeUndefined();
  });
});

describe('cart calculations and validation', () => {
  it('merges the same finish while keeping different finishes as separate cart lines', () => {
    const cart = addLine(addLine(addLine([], CURRENT_SKU, 2), CURRENT_SKU), DARK_CAFE_SKU, 2);
    expect(cart).toEqual([
      { sku: CURRENT_SKU, quantity: 3 },
      { sku: DARK_CAFE_SKU, quantity: 2 },
    ]);
    expect(cartSubtotal(cart)).toBe(17495);
  });

  it('uses the 34.99 EUR canonical price in integer cents', () => {
    expect(cartSubtotal(addLine([], CURRENT_SKU, 2))).toBe(6998);
    expect(cartSubtotal(addLine([], CURRENT_SKU, 3))).toBe(10497);
    expect(addLine([], CURRENT_SKU, 999)[0].quantity).toBe(MAX_QUANTITY);
    expect(addLine([], CURRENT_SKU, NaN)[0].quantity).toBe(1);
  });

  it('rejects retired, invalid or malformed persisted lines and ignores a forged price', () => {
    const cart = sanitizeCart([
      { sku: CURRENT_SKU, quantity: 2, price: 1 },
      { sku: 'DNT-S-01', quantity: 3 },
      { sku: 'DNT-L-04', quantity: 1 },
      { sku: 'fake', quantity: 3 },
      { sku: CURRENT_SKU, quantity: -1 },
      null,
    ]);
    expect(cart).toEqual([{ sku: CURRENT_SKU, quantity: 2 }]);
    expect(cartSubtotal(cart)).toBe(6998);
    expect(sanitizeCart('bad')).toEqual([]);
    expect(addLine([], 'DNT-S-01')).toEqual([]);
  });

  it('normalizes duplicate persisted lines and caps their combined quantity', () => {
    expect(
      sanitizeCart([
        { sku: CURRENT_SKU, quantity: 2 },
        { sku: CURRENT_SKU, quantity: 3 },
      ]),
    ).toEqual([{ sku: CURRENT_SKU, quantity: 5 }]);
    expect(
      sanitizeCart([
        { sku: CURRENT_SKU, quantity: 15 },
        { sku: CURRENT_SKU, quantity: 15 },
      ]),
    ).toEqual([{ sku: CURRENT_SKU, quantity: MAX_QUANTITY }]);
  });
});

describe('catalogue search and filters', () => {
  const base = { search: '', color: '', format: '', category: '', sort: 'selection' };

  it('finds the current model using case-insensitive French words', () => {
    expect(filterCatalog({ ...base, search: 'ATELIER ivoire' })).toHaveLength(1);
    expect(filterCatalog({ ...base, search: 'taupe' })).toHaveLength(1);
    expect(filterCatalog({ ...base, search: 'CAFE FONCE' }).map((variant) => variant.sku)).toEqual([
      DARK_CAFE_SKU,
    ]);
    expect(filterCatalog({ ...base, search: 'cuir vegan' })).toHaveLength(3);
    expect(filterCatalog({ ...base, search: 'plastique peint argenté' })).toHaveLength(4);
  });

  it('combines model, color, category and sorting without inventing extra variants', () => {
    expect(
      filterCatalog({
        ...base,
        format: 'atelier',
        color: 'ivoire-taupe',
        category: 'dressing',
        sort: 'prix-desc',
      }).map((variant) => variant.sku),
    ).toEqual([CURRENT_SKU]);
    expect(filterCatalog({ ...base, sort: 'prix-asc' })[0].price).toBe(3499);
    expect(filterCatalog({ ...base, sort: 'prix-desc' })[0].price).toBe(3499);
  });

  it('returns an empty state for retired choices, proposed accessories and no match', () => {
    expect(filterCatalog({ ...base, format: 'grand' })).toEqual([]);
    expect(filterCatalog({ ...base, color: 'terracotta' })).toEqual([]);
    expect(filterCatalog({ ...base, color: 'chocolat-cognac' })).toEqual([]);
    expect(filterCatalog({ ...base, category: 'accessoires' })).toEqual([]);
    expect(filterCatalog({ ...base, search: 'inexistant' })).toEqual([]);
    expect(filterCatalog(base)).toHaveLength(4);
  });
});

describe('favorites', () => {
  it('toggles the current configuration and removes unknown or retired SKUs', () => {
    expect(toggleFavorite([], CURRENT_SKU)).toEqual([CURRENT_SKU]);
    expect(toggleFavorite([CURRENT_SKU], DARK_CAFE_SKU)).toEqual([CURRENT_SKU, DARK_CAFE_SKU]);
    expect(toggleFavorite([CURRENT_SKU, DARK_CAFE_SKU], DARK_CAFE_SKU)).toEqual([CURRENT_SKU]);
    expect(toggleFavorite([CURRENT_SKU], CURRENT_SKU)).toEqual([]);
    expect(toggleFavorite([], 'DNT-S-01')).toEqual([]);
    expect(sanitizeFavorites(['fake', 'DNT-L-05', CURRENT_SKU, CURRENT_SKU])).toEqual([
      CURRENT_SKU,
    ]);
  });
});

describe('actual store persistence and hydration', () => {
  let storage: Map<string, string>;
  beforeEach(() => {
    storage = new Map();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    });
    useShop.setState({ cart: [], favorites: [], hydrated: false, selectionNeedsReview: false });
  });

  it('persists the current cart and favorites through refresh without storing prices', async () => {
    useShop.getState().add(CURRENT_SKU, 2);
    useShop.getState().add(DARK_CAFE_SKU);
    useShop.getState().favorite(DARK_CAFE_SKU);
    const saved = storage.get(STORAGE_KEY)!;
    expect(JSON.parse(saved).state.cart).toEqual([
      { sku: CURRENT_SKU, quantity: 2 },
      { sku: DARK_CAFE_SKU, quantity: 1 },
    ]);
    expect(saved).not.toContain('"price"');
    useShop.setState({ cart: [], favorites: [], hydrated: false });
    storage.set(STORAGE_KEY, saved);
    await hydrateShop();
    expect(useShop.getState().cart).toEqual([
      { sku: CURRENT_SKU, quantity: 2 },
      { sku: DARK_CAFE_SKU, quantity: 1 },
    ]);
    expect(useShop.getState().favorites).toEqual([DARK_CAFE_SKU]);
    expect(cartSubtotal(useShop.getState().cart)).toBe(10497);
    expect(useShop.getState().hydrated).toBe(true);
    expect(useShop.getState().selectionNeedsReview).toBe(false);
  });

  it('retires old product selections instead of silently turning them into the new design', async () => {
    storage.set(
      STORAGE_KEY,
      JSON.stringify({
        state: {
          cart: [
            { sku: 'DNT-S-01', quantity: 2 },
            { sku: 'DNT-L-05', quantity: 1 },
          ],
          favorites: ['DNT-S-02', 'DNT-L-04'],
        },
        version: 0,
      }),
    );
    await hydrateShop();
    expect(useShop.getState().hydrated).toBe(true);
    expect(useShop.getState().cart).toEqual([]);
    expect(useShop.getState().favorites).toEqual([]);
    expect(useShop.getState().selectionNeedsReview).toBe(true);
  });

  it('preserves valid current selections when retiring mixed legacy data', async () => {
    storage.set(
      STORAGE_KEY,
      JSON.stringify({
        state: {
          cart: [
            { sku: 'DNT-L-03', quantity: 4 },
            { sku: CURRENT_SKU, quantity: 2 },
          ],
          favorites: ['DNT-S-05', CURRENT_SKU],
        },
        version: 0,
      }),
    );
    await hydrateShop();
    expect(useShop.getState().cart).toEqual([{ sku: CURRENT_SKU, quantity: 2 }]);
    expect(useShop.getState().favorites).toEqual([CURRENT_SKU]);
    expect(cartSubtotal(useShop.getState().cart)).toBe(6998);
    expect(useShop.getState().selectionNeedsReview).toBe(true);
  });

  it('updates quantities, removes items, and clears the cart', () => {
    useShop.getState().add(CURRENT_SKU);
    useShop.getState().setQuantity(CURRENT_SKU, 4);
    expect(cartSubtotal(useShop.getState().cart)).toBe(13996);
    useShop.getState().remove(CURRENT_SKU);
    expect(useShop.getState().cart).toEqual([]);
    useShop.getState().add(CURRENT_SKU);
    useShop.getState().clear();
    expect(useShop.getState().cart).toEqual([]);
  });

  it('recovers from malformed JSON and unavailable storage', async () => {
    storage.set(STORAGE_KEY, '{bad');
    await hydrateShop();
    expect(useShop.getState().hydrated).toBe(true);
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw Error('disabled');
      },
      setItem: () => {
        throw Error('disabled');
      },
    });
    useShop.getState().add(CURRENT_SKU);
    expect(useShop.getState().cart).toHaveLength(1);
  });
});

describe('delivery form validation', () => {
  const valid = {
    firstName: 'Camille',
    lastName: 'Test',
    email: 'test@example.com',
    address: '12 rue Exemple',
    postal: '75001',
    city: 'Paris',
    country: 'France',
  };
  it('accepts a valid demo form with explicit consent', () =>
    expect(validateDelivery(valid, true)).toEqual({}));
  it('rejects malformed e-mail, postcode and missing consent', () => {
    expect(validateDelivery({ ...valid, email: 'bad', postal: 'abc' }, false)).toHaveProperty(
      'email',
    );
    expect(validateDelivery(valid, false)).toHaveProperty('consent');
  });
});
