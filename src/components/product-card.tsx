'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { money, productHref, variantFor, type Variant } from '@/lib/catalog';
import { AddToCart, ColorPicker, FavoriteButton } from './shop-controls';

export function ProductCard({
  initial,
  horizontal = false,
  fixedColor = false,
}: {
  initial: Variant;
  horizontal?: boolean;
  fixedColor?: boolean;
}) {
  const [color, setColor] = useState(initial.color.id);
  const variant = variantFor(initial.id, color);
  return (
    <article className={`product-card ${horizontal ? 'horizontal' : ''}`}>
      <div className="card-image-wrap">
        <Link
          href={productHref(variant)}
          aria-label={`${variant.name}, ${variant.label}, ${variant.color.name}`}
        >
          <Image
            className="product-image"
            src={variant.image}
            alt={variant.alt}
            width={600}
            height={600}
            sizes={
              horizontal
                ? '(max-width: 700px) 40vw, 200px'
                : '(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw'
            }
          />
        </Link>
        <FavoriteButton sku={variant.sku} />
      </div>
      <div className="card-content">
        <span className="eyebrow card-eyebrow">{variant.label}</span>
        <Link href={productHref(variant)} className="card-title">
          {variant.name}
        </Link>
        <p className="card-color">{variant.color.name} · Organisateur suspendu</p>
        <strong className="card-price">{money(variant.price)}</strong>
        {!fixedColor && <ColorPicker selected={color} onSelect={setColor} small />}
        <AddToCart variant={variant} compact />
        <span className="price-note">Prix de démonstration</span>
      </div>
    </article>
  );
}
