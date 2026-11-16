'use client';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Feather,
  Layers3,
  Luggage,
  MoveRight,
  Sparkles,
  Timer,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { colors, money, productHref, variantFor, type ColorId } from '@/lib/catalog';
import { ProductCard } from './product-card';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        src="/images/concept/hero.webp"
        alt="Illustration du concept : un dressing olive rangé dans une valise sur un lit et suspendu dans un placard"
        fill
        sizes="100vw"
        priority
        className="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">L’organisation prend le large</p>
        <h1 id="hero-title">
          Voyagez léger,
          <br />
          restez organisé.
        </h1>
        <p className="hero-description">
          De la valise au placard, sans tout déballer.
          <br />
          Votre dressing vous suit, où que vous alliez.
        </p>
        <div className="hero-steps">
          <span>
            <Luggage />
            <span>
              On range
              <br />
              dans la valise
            </span>
          </span>
          <MoveRight size={17} />
          <span>
            <Layers3 />
            <span>
              On suspend
              <br />à l’arrivée
            </span>
          </span>
          <MoveRight size={17} />
          <span>
            <Sparkles />
            <span>
              On profite
              <br />
              du voyage
            </span>
          </span>
        </div>
        <Link href="/boutique/" className="button button-lime">
          Découvrir nos produits <ArrowRight size={20} />
        </Link>
        <span className="hero-caption">Visuel de concept · Collection en développement</span>
      </div>
      <div className="hero-side-note">Moins déballer. Plus profiter.</div>
    </section>
  );
}
export function HomeFavorites() {
  return (
    <section className="section featured-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Vos prochains essentiels</p>
          <h2>Nos coups de cœur</h2>
          <p>Un peu d’ordre dans la valise. Plus de liberté dans le voyage.</p>
        </div>
        <Link className="text-link" href="/boutique/">
          Voir la collection <ArrowRight size={17} />
        </Link>
      </div>
      <div className="featured-grid">
        <ProductCard initial={variantFor('cabine', 'vert-olive')} horizontal />
        <ProductCard initial={variantFor('grand', 'beige')} horizontal />
        <ProductCard initial={variantFor('cabine', 'bleu-marine')} horizontal />
      </div>
      <p className="concept-caption">
        La collection est présentée en démonstration. Visuels de concept et prix provisoires.
      </p>
    </section>
  );
}
export function ColorCollection() {
  const [color, setColor] = useState<ColorId>('vert-olive');
  const variant = variantFor('cabine', color);
  return (
    <section className="color-section section" aria-labelledby="colors-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">À chaque voyage, sa nuance</p>
          <h2 id="colors-title">Un dressing. Cinq façons de partir.</h2>
          <p>Choisissez le coloris qui vous accompagnera dans toutes vos échappées.</p>
        </div>
        <span className="collection-note">
          5 coloris · 2 formats
          <br />
          Une même idée du voyage
        </span>
      </div>
      <div className="color-lineup">
        {colors.map((c) => (
          <button
            key={c.id}
            className={`color-tile ${color === c.id ? 'selected' : ''}`}
            onClick={() => setColor(c.id)}
            aria-pressed={color === c.id}
          >
            <span className="color-product">
              <Image
                src={`/images/catalog/${c.id}.webp`}
                alt={`Concept du dressing suspendu ${c.name.toLowerCase()}`}
                width={400}
                height={400}
                sizes="(max-width: 600px) 44vw, 19vw"
              />
            </span>
            <span className="color-label">
              <i style={{ backgroundColor: c.hex }} />
              {c.name}
              {color === c.id && <Check size={14} />}
            </span>
          </button>
        ))}
      </div>
      <div className="color-selection" aria-live="polite">
        <p>
          <span className="selection-dot" style={{ backgroundColor: variant.color.hex }} />
          <strong>{variant.color.name}</strong>
          <span className="muted">Format cabine · {money(variant.price)}*</span>
        </p>
        <Link href={productHref(variant)} className="text-link">
          Découvrir ce coloris <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function QualitySection() {
  return (
    <section className="quality-section">
      <div className="section quality-grid">
        <div className="quality-image">
          <Image
            src="/images/concept/material.webp"
            alt="Détail illustratif du tissage olive et d’une fermeture éclair du concept"
            width={800}
            height={570}
            sizes="(max-width: 760px) 90vw, 45vw"
          />
          <span>Détail du concept</span>
        </div>
        <div className="quality-copy">
          <p className="eyebrow">Le sens du détail</p>
          <h2>
            Bien pensé.
            <br />
            Simplement essentiel.
          </h2>
          <p>
            Des compartiments accessibles, une silhouette qui se replie et l’envie de vous
            simplifier le quotidien. Chaque détail part d’une idée : garder vos affaires ensemble,
            du départ à l’arrivée.
          </p>
          <div className="quality-values">
            <span>
              <Layers3 size={23} />
              <span>
                La praticité
                <br />
                comme point de départ
              </span>
            </span>
            <span>
              <ShieldCheck size={23} />
              <span>
                Des choix matière
                <br />
                en cours de validation
              </span>
            </span>
          </div>
          <Link className="text-link" href="/notre-savoir-faire/">
            Découvrir notre savoir-faire <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Benefits() {
  const benefits = [
    { icon: Luggage, title: 'De la valise au placard', detail: 'Un concept, deux usages.' },
    { icon: Layers3, title: 'Organisation facile', detail: 'Vos essentiels à portée de main.' },
    { icon: ShieldCheck, title: 'Pensé pour durer', detail: 'Matières en cours de validation.' },
    { icon: Feather, title: 'L’esprit léger', detail: 'Poids final à confirmer.' },
    { icon: Timer, title: 'Un geste simple', detail: 'Installation à tester sur prototype.' },
  ];
  return (
    <section className="benefit-section section" aria-label="Les intentions de conception">
      <div className="benefit-strip">
        {benefits.map((b) => (
          <div key={b.title}>
            <b.icon size={29} strokeWidth={1.3} />
            <span>
              <strong>{b.title}</strong>
              <small>{b.detail}</small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
export function BrandStory() {
  return (
    <section className="section story-section">
      <div className="story-mark">
        <Sparkles size={28} strokeWidth={1} />
        <span className="eyebrow">L’esprit Dress’n Trip</span>
        <h2>
          Le voyage commence
          <br />
          l’esprit libre.
        </h2>
      </div>
      <div className="story-copy">
        <p>
          Une idée simple : passer de la valise au placard en un geste. Pour les départs improvisés,
          les week-ends attendus et les horizons nouveaux.
        </p>
        <p>
          Dress’n Trip imagine des essentiels de rangement pratiques, avec une conviction : les
          bonnes idées laissent plus de place à ce qui compte.
        </p>
        <Link href="/notre-histoire/" className="text-link">
          Notre histoire, notre intention <ArrowRight size={18} />
        </Link>
      </div>
      <div className="honesty-note">
        <span className="eyebrow">Construisons la suite</span>
        <h3>
          Vos retours
          <br />
          après le lancement.
        </h3>
        <p>
          La collection est encore en développement. Les premiers avis auront leur place ici, une
          fois le produit réellement essayé.
        </p>
        <Link href="/contact/" className="text-link">
          Parlons du concept <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
