import { describe, expect, it, beforeEach, vi } from 'vitest';
import {
  colors,
  products,
  variants,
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

describe('current Atelier catalogue', () => {
  it('only offers the actual current concept configuration at the updated price', () => {
    expect(products).toHaveLength(1);
    expect(colors).toHaveLength(1);
    expect(variants).toHaveLength(1);
    expect(variantFor('atelier', 'ivoire-taupe')).toMatchObject({
      sku: CURRENT_SKU,
      price: 3499,
      slug: 'dressing-de-voyage-atelier',
      color: { id: 'ivoire-taupe', name: 'Ivoire & taupe' },
    });
  });

  it('links to the current product without an obsolete color query', () => {
    expect(productHref(variants[0])).toBe('/produit/dressing-de-voyage-atelier/');
    expect(findVariant('DNT-S-01')).toBeUndefined();
    expect(findVariant('DNT-L-05')).toBeUndefined();
  });
});

describe('cart calculations and validation', () => {
  it('merges repeated additions of the current SKU without duplicate lines', () => {
    const cart = addLine(addLine([], CURRENT_SKU, 2), CURRENT_SKU);
    expect(cart).toEqual([{ sku: CURRENT_SKU, quantity: 3 }]);
    expect(cartSubtotal(cart)).toBe(10497);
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
    expect(filterCatalog(base)).toHaveLength(1);
  });
});

describe('favorites', () => {
  it('toggles the current configuration and removes unknown or retired SKUs', () => {
    expect(toggleFavorite([], CURRENT_SKU)).toEqual([CURRENT_SKU]);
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
    useShop.getState().favorite(CURRENT_SKU);
    const saved = storage.get(STORAGE_KEY)!;
    expect(JSON.parse(saved).state.cart).toEqual([{ sku: CURRENT_SKU, quantity: 2 }]);
    expect(saved).not.toContain('"price"');
    useShop.setState({ cart: [], favorites: [], hydrated: false });
    storage.set(STORAGE_KEY, saved);
    await hydrateShop();
    expect(useShop.getState().cart).toEqual([{ sku: CURRENT_SKU, quantity: 2 }]);
    expect(useShop.getState().favorites).toEqual([CURRENT_SKU]);
    expect(cartSubtotal(useShop.getState().cart)).toBe(6998);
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
