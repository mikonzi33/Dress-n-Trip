import { describe, expect, it, beforeEach, vi } from 'vitest';
import { colors, products, variants, variantFor, filterCatalog } from '../src/lib/catalog';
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

describe('normalized product variants', () => {
  it('provides ten stable, unique format × color SKUs', () => {
    expect(variants).toHaveLength(10);
    expect(new Set(variants.map((v) => v.sku)).size).toBe(10);
    for (const p of products)
      for (const c of colors) {
        const v = variantFor(p.id, c.id);
        expect(v.price).toBe(p.price);
        expect(v.color.id).toBe(c.id);
        expect(v.image).toContain(c.id);
        expect(v.stock).toBe('demo');
      }
  });
  it('maps both format and color selections to the right price and SKU', () => {
    expect(variantFor('cabine', 'terracotta')).toMatchObject({ sku: 'DNT-S-05', price: 2490 });
    expect(variantFor('grand', 'bleu-marine')).toMatchObject({ sku: 'DNT-L-04', price: 3490 });
  });
});
describe('cart calculations and validation', () => {
  it('merges identical SKUs and keeps different formats/colors separate', () => {
    let cart = addLine([], 'DNT-S-01', 2);
    cart = addLine(cart, 'DNT-S-01', 1);
    cart = addLine(cart, 'DNT-L-01', 1);
    cart = addLine(cart, 'DNT-S-02', 1);
    expect(cart).toHaveLength(3);
    expect(cart[0].quantity).toBe(3);
    expect(cartSubtotal(cart)).toBe(13450);
  });
  it('uses canonical integer cents and clamps excessive quantities', () => {
    expect(cartSubtotal(addLine([], 'DNT-S-01', 3))).toBe(7470);
    expect(addLine([], 'DNT-S-01', 999)[0].quantity).toBe(MAX_QUANTITY);
    expect(addLine([], 'DNT-S-01', NaN)[0].quantity).toBe(1);
  });
  it('rejects invalid persisted lines and cannot use a forged price', () => {
    const cart = sanitizeCart([
      { sku: 'DNT-S-01', quantity: 2, price: 1 },
      { sku: 'fake', quantity: 3 },
      { sku: 'DNT-S-02', quantity: -1 },
      null,
    ]);
    expect(cart).toEqual([{ sku: 'DNT-S-01', quantity: 2 }]);
    expect(cartSubtotal(cart)).toBe(4980);
    expect(sanitizeCart('bad')).toEqual([]);
  });
  it('normalizes duplicate persisted lines', () => {
    expect(
      sanitizeCart([
        { sku: 'DNT-S-01', quantity: 2 },
        { sku: 'DNT-S-01', quantity: 3 },
      ]),
    ).toEqual([{ sku: 'DNT-S-01', quantity: 5 }]);
  });
});
describe('catalog filters work together', () => {
  const base = { search: '', color: '', format: '', category: '', sort: 'selection' };
  it('searches French words without accent or case sensitivity', () => {
    expect(filterCatalog({ ...base, search: 'BEIGE cabine' })).toHaveLength(1);
    expect(filterCatalog({ ...base, search: 'bleu' })).toHaveLength(2);
  });
  it('combines format, color, category and sort', () => {
    expect(
      filterCatalog({ ...base, format: 'grand', color: 'terracotta', category: 'dressing' })[0].sku,
    ).toBe('DNT-L-05');
    expect(filterCatalog({ ...base, sort: 'prix-desc' })[0].price).toBe(3490);
    expect(filterCatalog({ ...base, sort: 'prix-asc' })[0].price).toBe(2490);
  });
  it('returns clear empty results for proposed accessories and no match', () => {
    expect(filterCatalog({ ...base, category: 'accessoires' })).toEqual([]);
    expect(filterCatalog({ ...base, search: 'inexistant' })).toEqual([]);
    expect(filterCatalog(base)).toHaveLength(10);
  });
});
describe('favorites', () => {
  it('toggles a specific variant without changing other choices', () => {
    expect(toggleFavorite(['DNT-S-01'], 'DNT-S-02')).toEqual(['DNT-S-01', 'DNT-S-02']);
    expect(toggleFavorite(['DNT-S-01'], 'DNT-S-01')).toEqual([]);
    expect(sanitizeFavorites(['fake', 'DNT-S-01', 'DNT-S-01'])).toEqual(['DNT-S-01']);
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
    useShop.setState({ cart: [], favorites: [], hydrated: false });
  });
  it('persists cart and favorites and rehydrates them after a refresh', async () => {
    useShop.getState().add('DNT-L-04', 2);
    useShop.getState().favorite('DNT-S-05');
    const saved = storage.get(STORAGE_KEY)!;
    useShop.setState({ cart: [], favorites: [], hydrated: false });
    storage.set(STORAGE_KEY, saved);
    await hydrateShop();
    expect(useShop.getState().cart).toEqual([{ sku: 'DNT-L-04', quantity: 2 }]);
    expect(useShop.getState().favorites).toEqual(['DNT-S-05']);
    expect(useShop.getState().hydrated).toBe(true);
  });
  it('updates quantities, removes items, and clears the cart', () => {
    useShop.getState().add('DNT-S-01');
    useShop.getState().add('DNT-L-02');
    useShop.getState().setQuantity('DNT-S-01', 4);
    expect(cartSubtotal(useShop.getState().cart)).toBe(13450);
    useShop.getState().remove('DNT-S-01');
    expect(useShop.getState().cart).toHaveLength(1);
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
    useShop.getState().add('DNT-S-01');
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
