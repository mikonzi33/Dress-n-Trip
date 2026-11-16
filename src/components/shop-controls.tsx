'use client';
import { Heart, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { colors, type ColorId, type Variant } from '@/lib/catalog';
import { MAX_QUANTITY } from '@/lib/commerce';
import { useShop, useUI } from '@/lib/store';
import { useState } from 'react';

export function FavoriteButton({ sku, className = '' }: { sku: string; className?: string }) {
  const selected = useShop((s) => s.favorites.includes(sku));
  const toggle = useShop((s) => s.favorite);
  return (
    <button
      className={`icon-button favorite ${selected ? 'is-favorite' : ''} ${className}`}
      onClick={() => toggle(sku)}
      aria-label={selected ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      aria-pressed={selected}
    >
      <Heart size={21} fill={selected ? 'currentColor' : 'none'} />
    </button>
  );
}
export function ColorPicker({
  selected,
  onSelect,
  small = false,
}: {
  selected: ColorId;
  onSelect: (color: ColorId) => void;
  small?: boolean;
}) {
  return (
    <div
      className={`swatches ${small ? 'small' : ''}`}
      role="group"
      aria-label="Choisir un coloris"
    >
      {colors.map((color) => (
        <button
          key={color.id}
          title={color.name}
          className={`swatch ${selected === color.id ? 'selected' : ''}`}
          style={{ '--swatch': color.hex } as React.CSSProperties}
          aria-label={color.name}
          aria-pressed={selected === color.id}
          onClick={() => onSelect(color.id)}
        >
          <span />
        </button>
      ))}
    </div>
  );
}
export function Quantity({
  value,
  onChange,
  label = 'Quantité',
}: {
  value: number;
  onChange: (n: number) => void;
  label?: string;
}) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label={`Diminuer ${label.toLowerCase()}`}
      >
        <Minus size={15} />
      </button>
      <output aria-label={label} aria-live="polite">
        {value}
      </output>
      <button
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label={`Augmenter ${label.toLowerCase()}`}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
export function AddToCart({
  variant,
  quantity = 1,
  compact = false,
}: {
  variant: Variant;
  quantity?: number;
  compact?: boolean;
}) {
  const add = useShop((s) => s.add);
  const open = useUI((s) => s.openCart);
  const [added, setAdded] = useState(false);
  return (
    <button
      className={`button button-green ${compact ? 'button-compact' : ''}`}
      onClick={() => {
        add(variant.sku, quantity);
        setAdded(true);
        open();
        setTimeout(() => setAdded(false), 1800);
      }}
    >
      <span>{added ? <Check size={18} /> : <ShoppingBag size={18} />}</span>
      {added ? 'Ajouté au panier' : 'Ajouter au panier'}
    </button>
  );
}
