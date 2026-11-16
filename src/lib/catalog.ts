export const colors = [
  { id: 'vert-olive', name: 'Vert olive', hex: '#74795B' },
  { id: 'beige', name: 'Beige', hex: '#DDC7AC' },
  { id: 'anthracite', name: 'Anthracite', hex: '#424444' },
  { id: 'bleu-marine', name: 'Bleu marine', hex: '#263D58' },
  { id: 'terracotta', name: 'Terracotta', hex: '#A85B42' },
] as const;
export type ColorId = (typeof colors)[number]['id'];
export type FormatId = 'cabine' | 'grand';
export const products = [
  {
    id: 'cabine' as const,
    slug: 'dressing-de-voyage-cabine',
    name: 'Le Dressing de voyage',
    label: 'Format cabine',
    price: 2490,
    code: 'S',
    description:
      'L’essentiel pour vos petites escapades. Un dressing à ranger dans la valise, puis à suspendre à l’arrivée.',
  },
  {
    id: 'grand' as const,
    slug: 'dressing-de-voyage-grand-format',
    name: 'Le Dressing de voyage',
    label: 'Grand format',
    price: 3490,
    code: 'L',
    description:
      'Plus de place pour vos envies d’ailleurs. Le même concept nomade, dans un format pensé pour les grandes valises.',
  },
];
export type Product = (typeof products)[number];
export function variantFor(format: FormatId, color: ColorId) {
  const product = products.find((p) => p.id === format)!;
  const index = colors.findIndex((c) => c.id === color);
  const shade = colors[index];
  return {
    ...product,
    color: shade,
    sku: `DNT-${product.code}-${String(index + 1).padStart(2, '0')}`,
    image: `/images/catalog/${color}.webp`,
    alt: `Illustration du concept Dress’n Trip ${shade.name.toLowerCase()}, trois compartiments suspendus — ${product.label.toLowerCase()}`,
    stock: 'demo' as const,
  };
}
export type Variant = ReturnType<typeof variantFor>;
export const variants = products.flatMap((p) => colors.map((c) => variantFor(p.id, c.id)));
export const findVariant = (sku: string) => variants.find((v) => v.sku === sku);
export const productHref = (v: Variant) => `/produit/${v.slug}/?couleur=${v.color.id}`;
export const money = (cents: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(cents / 100);
export const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
export type CatalogFilters = {
  search: string;
  color: string;
  format: string;
  category: string;
  sort: string;
};
export function filterCatalog(filters: CatalogFilters) {
  const words = normalize(filters.search).split(/\s+/).filter(Boolean);
  return variants
    .filter((v) => {
      const haystack = normalize(
        `${v.name} ${v.label} ${v.color.name} organisateur suspendu dressing de voyage ${v.sku}`,
      );
      return (
        words.every((word) => haystack.includes(word)) &&
        (!filters.color || v.color.id === filters.color) &&
        (!filters.format || v.id === filters.format) &&
        filters.category !== 'accessoires'
      );
    })
    .sort((a, b) =>
      filters.sort === 'prix-asc'
        ? a.price - b.price
        : filters.sort === 'prix-desc'
          ? b.price - a.price
          : 0,
    );
}
