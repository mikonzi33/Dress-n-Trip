/** Current project model. Future sizes and finishes are not commercial variants. */
export const colors = [{ id: 'ivoire-taupe', name: 'Ivoire & taupe', hex: '#c4b29a' }] as const;
export type ColorId = (typeof colors)[number]['id'];
export type FormatId = 'atelier';
export const products = [
  {
    id: 'atelier' as const,
    slug: 'dressing-de-voyage-atelier',
    name: 'Le Dressing Atelier',
    label: 'Concept premium',
    price: 3499,
    code: 'AT',
    description:
      'Deux étagères réglables en hauteur, trois espaces à organiser et un blocage intérieur à vis. Une évolution à corps et étagères en plastique envisagés, avec la légèreté comme objectif de conception.',
  },
];
export type Product = (typeof products)[number];
export const productAliases = ['dressing-de-voyage-cabine', 'dressing-de-voyage-grand-format'];
export const resolveProduct = (slug: string) =>
  products.find((p) => p.slug === slug) ??
  (productAliases.includes(slug) ? products[0] : undefined);
export function variantFor(format: FormatId, color: ColorId) {
  const product = products.find((p) => p.id === format);
  const shade = colors.find((c) => c.id === color);
  if (!product || !shade) throw new Error('Modèle de démonstration inconnu.');
  return {
    ...product,
    color: shade,
    sku: 'DNT-AT-01',
    image: '/images/atelier/open.webp',
    alt: 'Projection du Dressing Atelier en plastique ivoire et taupe : deux étagères réglables, vis de blocage intérieures et façade ouverte',
    stock: 'demo' as const,
  };
}
export type Variant = ReturnType<typeof variantFor>;
export const variants = products.flatMap((p) => colors.map((c) => variantFor(p.id, c.id)));
export const currentVariant = variants[0];
export const findVariant = (sku: string) => variants.find((v) => v.sku === sku);
export const productHref = (v: Variant = currentVariant) => `/produit/${v.slug}/`;
export const money = (cents: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(cents / 100);
export const announcedPrice = money(currentVariant.price);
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
        `${v.name} ${v.label} ${v.color.name} mini dressing rigide amovible trois compartiments deux étagères réglables hauteur vis plastique léger cabine silicone mousse suspension ${v.sku}`,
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
