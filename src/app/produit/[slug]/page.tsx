import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { products } from '@/lib/catalog';
import { origin, pageMetadata } from '@/lib/seo';
import { ProductDetail } from '@/components/product-detail';
import { Breadcrumbs } from '@/components/page-layout';
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return p
    ? pageMetadata(
        `${p.name} — ${p.label}`,
        `${p.description} Concept en développement, caractéristiques et prix provisoires.`,
        `/produit/${p.slug}/`,
      )
    : {};
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  // A concept Product with no Offer, availability, reviews, or unverified commercial claims.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} — ${product.label} (concept)`,
    description: `${product.description} Illustration de concept, aucune vente réelle.`,
    image: `${origin}/images/catalog/vert-olive.webp`,
    url: `${origin}/produit/${product.slug}/`,
    brand: { '@type': 'Brand', name: 'Dress’n Trip' },
  };
  return (
    <div className="section page-section product-page">
      <Breadcrumbs product current={product.label} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Suspense fallback={<p className="state-loading">Préparation de votre dressing…</p>}>
        <ProductDetail product={product} key={product.id} />
      </Suspense>
    </div>
  );
}
