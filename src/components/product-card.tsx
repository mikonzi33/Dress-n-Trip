'use client';
import Image from 'next/image';
import Link from 'next/link';
import { currentVariant, money, productHref, type Variant } from '@/lib/catalog';
import { AddToCart, FavoriteButton } from './shop-controls';

export function ProductCard({
  initial = currentVariant,
  horizontal = false,
}: {
  initial?: Variant;
  horizontal?: boolean;
}) {
  return (
    <article className={`product-card atelier-card ${horizontal ? 'horizontal' : ''}`}>
      <div className="card-image-wrap">
        <Link href={productHref(initial)} aria-label={`${initial.name}, ${initial.color.name}`}>
          <Image
            className="product-image"
            src={initial.image}
            alt={initial.alt}
            width={600}
            height={600}
            sizes="(max-width: 700px) 90vw, 450px"
          />
        </Link>
        <FavoriteButton sku={initial.sku} />
      </div>
      <div className="card-content">
        <span className="eyebrow card-eyebrow">Design en développement</span>
        <Link href={productHref(initial)} className="card-title">
          {initial.name}
        </Link>
        <p className="card-color">
          {initial.color.name} · {initial.color.materialLabel}
        </p>
        <p className="card-description">
          Deux étagères réglables, trois espaces et un blocage intérieur à vis.
        </p>
        <strong className="card-price">{money(initial.price)}</strong>
        <span className="price-note">Base projet TTC · Achat simulé uniquement</span>
        <AddToCart variant={initial} compact />
      </div>
    </article>
  );
}
