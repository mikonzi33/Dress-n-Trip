import { notFound } from 'next/navigation';
import {
  products,
  productAliases,
  resolveProduct,
  currentVariant,
  announcedPrice,
} from '@/lib/catalog';
import { origin, pageMetadata } from '@/lib/seo';
import { ProductDetail } from '@/components/product-detail';
import { Breadcrumbs } from '@/components/page-layout';
export function generateStaticParams() {
  return [...products.map((p) => p.slug), ...productAliases].map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = resolveProduct(slug);
  return p
    ? pageMetadata(
        `${p.name} — Concept premium`,
        `${p.description} Prix annoncé : ${announcedPrice}. Photographies du prototype et projection Atelier distinctes.`,
        `/produit/${p.slug}/`,
      )
    : {};
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = resolveProduct(slug);
  if (!product) notFound();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} (concept en développement)`,
    description: `${product.description} Aucun achat réel dans cette démonstration.`,
    image: `${origin}${currentVariant.image}`,
    url: `${origin}/produit/${product.slug}/`,
    brand: { '@type': 'Brand', name: 'Dress’n Trip' },
  };
  return (
    <div className="section page-section product-page">
      <Breadcrumbs product current={product.name} />
      {slug !== product.slug && (
        <p className="legacy-product-note">
          Le projet a évolué. Retrouvez ici le nouveau Dressing Atelier, présenté au prix annoncé de{' '}
          {announcedPrice}.
        </p>
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <ProductDetail product={product} />
    </div>
  );
}
