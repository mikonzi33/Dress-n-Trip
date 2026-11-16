'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Expand, Layers3, Luggage, Info } from 'lucide-react';
import {
  colors,
  money,
  products,
  productHref,
  variantFor,
  type ColorId,
  type Product,
  type FormatId,
} from '@/lib/catalog';
import { AddToCart, ColorPicker, FavoriteButton, Quantity } from './shop-controls';
import { Modal } from './modal';
import { ProductCard } from './product-card';
import { Accordion } from './accordion';
import { productFaq } from '@/lib/product-faq';

export function ProductDetail({ product }: { product: Product }) {
  const params = useSearchParams();
  const router = useRouter();
  const queryColor = params.get('couleur');
  const color = colors.some((c) => c.id === queryColor) ? (queryColor as ColorId) : 'vert-olive';
  const format = product.id;
  const [quantity, setQuantity] = useState(1);
  const [gallery, setGallery] = useState(0);
  const [zoom, setZoom] = useState(false);
  const v = variantFor(format, color);
  const images = [
    { src: v.image, alt: v.alt },
    {
      src: '/images/concept/packed.webp',
      alt: 'Concept olive replié dans une valise — illustration commune aux deux formats',
    },
    {
      src: '/images/concept/hanging.webp',
      alt: 'Concept olive suspendu dans un placard au-dessus de la valise',
    },
    {
      src: '/images/concept/material.webp',
      alt: 'Détail illustratif du tissage et de la fermeture du concept olive',
    },
  ];
  function selectColor(c: ColorId) {
    setGallery(0);
    window.history.replaceState(null, '', `?couleur=${c}`);
  }
  function selectFormat(f: FormatId) {
    const next = variantFor(f, color);
    router.push(productHref(next), { scroll: false });
  }
  return (
    <>
      <div className="product-layout">
        <div className="product-gallery">
          <button
            className="gallery-main"
            onClick={() => setZoom(true)}
            aria-label="Agrandir l’image du produit"
          >
            <Image
              src={images[gallery].src}
              alt={images[gallery].alt}
              width={1000}
              height={1000}
              priority
              sizes="(max-width: 800px) 95vw, 52vw"
            />
            <span className="gallery-badge">Collection en développement</span>
            <span className="zoom-icon">
              <Expand size={19} />
            </span>
          </button>
          <div className="gallery-thumbnails" role="group" aria-label="Vues du concept">
            {images.map((img, index) => (
              <button
                key={img.src}
                className={gallery === index ? 'selected' : ''}
                aria-label={`Voir ${['le coloris sélectionné', 'le concept dans la valise', 'le concept suspendu', 'le détail matière'][index]}`}
                aria-pressed={gallery === index}
                onClick={() => setGallery(index)}
              >
                <Image src={img.src} alt="" width={140} height={140} />
              </button>
            ))}
          </div>
          <p className="concept-caption">
            Visuels de concept générés · Proportions, accessoires et couleurs indicatifs.
            <br />
            Les deux formats partagent la même illustration, sans échelle contractuelle.
          </p>
        </div>
        <div className="product-info">
          <p className="eyebrow">L’essentiel des esprits nomades</p>
          <h1>
            Le Dressing
            <br />
            de voyage
          </h1>
          <p className="product-subtitle">Votre valise devient votre dressing.</p>
          <div className="pdp-price">
            <strong>{money(v.price)}</strong>
            <span>Prix de démonstration</span>
          </div>
          <p className="product-intro">{v.description}</p>
          <div className="pdp-picker">
            <p>
              Coloris : <strong aria-live="polite">{v.color.name}</strong>
            </p>
            <ColorPicker selected={color} onSelect={selectColor} />
          </div>
          <fieldset className="format-picker">
            <legend>Votre format</legend>
            <div>
              {products.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  className={format === p.id ? 'selected' : ''}
                  aria-pressed={format === p.id}
                  onClick={() => selectFormat(p.id)}
                >
                  <Luggage size={22} strokeWidth={1.4} />
                  <span>
                    {p.label}
                    <small>{money(p.price)}</small>
                  </span>
                </button>
              ))}
            </div>
            <p className="fine-print">
              Dimensions définitives et compatibilité bagage à confirmer.
            </p>
          </fieldset>
          <div className="buy-row">
            <Quantity value={quantity} onChange={setQuantity} />
            <AddToCart variant={v} quantity={quantity} />
            <FavoriteButton sku={v.sku} />
          </div>
          <p className="sku">
            Référence : <span data-testid="selected-sku">{v.sku}</span> · Disponible pour simulation
            uniquement
          </p>
          <div className="pdp-demo">
            <Info size={19} />
            <p>
              <strong>Une collection qui prend forme.</strong> Cette commande sera une simulation :
              aucun paiement, aucune expédition. Prix et stock commercial à confirmer.
            </p>
          </div>
          <div className="pdp-benefits">
            <span>
              <Layers3 size={22} />
              Trois compartiments illustrés
            </span>
            <span>
              <Luggage size={22} />
              Un concept pliable et suspendu
            </span>
          </div>
          <Accordion
            items={[
              {
                title: 'Description & utilisation',
                text: 'Un organisateur suspendu pensé pour garder les vêtements regroupés du départ à l’arrivée. On range, on replie dans sa valise, puis on suspend dans une penderie adaptée. Avant tout usage, la charge et la fixation devront être validées sur le produit final.',
              },
              {
                title: 'Matières, dimensions & entretien',
                text: 'Composition textile : à confirmer. Dimensions ouvertes et repliées : à confirmer pour chaque format. Poids, charge maximale et consignes d’entretien : à confirmer après essais. Aucune certification ni propriété imperméable n’est revendiquée.',
              },
              {
                title: 'Livraison & retours',
                text: 'Aucune livraison réelle dans cette démonstration. Le tarif de 0 € est une hypothèse de simulation. Les zones, délais, frais et modalités de retour seront définis avant le lancement commercial.',
              },
            ]}
          />
        </div>
      </div>
      <section className="pdp-faq">
        <span className="eyebrow">Tout simplement</span>
        <h2>Le voyage, sans point d’interrogation.</h2>
        <Accordion items={productFaq} />
        <Link href="/faq/" className="text-link">
          Toutes vos questions <ArrowRight size={17} />
        </Link>
      </section>
      <section className="related-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">D’autres envies d’ailleurs</p>
            <h2>Le même esprit, d’autres nuances.</h2>
          </div>
          <Link className="text-link" href="/boutique/">
            Toute la collection <ArrowRight size={17} />
          </Link>
        </div>
        <div className="related-grid">
          {colors
            .filter((c) => c.id !== color)
            .slice(0, 3)
            .map((c) => (
              <ProductCard key={c.id} initial={variantFor(format, c.id)} />
            ))}
        </div>
      </section>
      <Modal
        open={zoom}
        onClose={() => setZoom(false)}
        title="Le concept en détail"
        className="zoom-modal"
      >
        <Image
          src={images[gallery].src}
          alt={images[gallery].alt}
          width={1200}
          height={1200}
          sizes="90vw"
        />
        <p className="concept-caption">
          Illustration de concept — caractéristiques définitives à confirmer.
        </p>
      </Modal>
    </>
  );
}
