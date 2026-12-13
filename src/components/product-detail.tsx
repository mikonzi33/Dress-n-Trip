'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Expand, Layers3, Info, PanelLeftClose, Grip } from 'lucide-react';
import { announcedPrice, currentVariant, money, type Product } from '@/lib/catalog';
import { gallery } from '@/lib/product-design';
import { AddToCart, FavoriteButton, Quantity } from './shop-controls';
import { Modal } from './modal';
import { Accordion } from './accordion';
import { productFaq } from '@/lib/product-faq';

export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const image = gallery[selected];
  const v = currentVariant;
  return (
    <>
      <div className="product-layout atelier-product-layout">
        <div className="product-gallery">
          <button
            className="gallery-main"
            onClick={() => setZoom(true)}
            aria-label="Agrandir l’image du produit"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={1100}
              height={1100}
              sizes="(max-width:800px)95vw,52vw"
              priority
            />
            <span className="gallery-badge">
              {image.kind === 'prototype'
                ? 'Photo du prototype actuel'
                : 'Rendu du concept Atelier'}
            </span>
            <span className="zoom-icon">
              <Expand size={19} />
            </span>
          </button>
          <div className="gallery-thumbnails" role="group" aria-label="Vues du projet">
            {gallery.map((img, index) => (
              <button
                key={img.id}
                className={selected === index ? 'selected' : ''}
                aria-label={`Voir ${img.label}`}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <Image src={img.src} alt="" width={140} height={140} />
              </button>
            ))}
          </div>
          <p className="concept-caption">
            {image.kind === 'prototype'
              ? 'Photographie fournie du prototype physique actuel. La version Atelier et ses ajouts ne sont pas encore fabriqués.'
              : 'Projection de design générée : forme, finitions et équipements à valider sur un prochain prototype.'}
          </p>
        </div>
        <div className="product-info">
          <p className="eyebrow">Dress’n Trip · Concept premium</p>
          <h1>{product.name}</h1>
          <p className="product-subtitle">L’esprit d’un dressing, l’allure d’un bel objet.</p>
          <div className="pdp-price">
            <strong>{money(v.price)}</strong>
            <span>Prix annoncé pour le projet</span>
          </div>
          <p className="product-intro">{product.description}</p>
          <div className="atelier-configuration">
            <span className="finish-sample" />
            <div>
              <strong>Chocolat & cognac</strong>
              <span>Finition projetée en revêtement vegan</span>
            </div>
            <span>À l’étude</span>
          </div>
          <p className="atelier-variant-note">
            Modèle Atelier en développement. D’autres coloris et deux formats sont envisagés ; ils
            ne constituent pas encore des variantes disponibles.
          </p>
          <div className="buy-row">
            <Quantity value={quantity} onChange={setQuantity} />
            <AddToCart variant={v} quantity={quantity} />
            <FavoriteButton sku={v.sku} />
          </div>
          <p className="sku">
            Référence de simulation : <span data-testid="selected-sku">{v.sku}</span>
          </p>
          <div className="pdp-demo">
            <Info size={20} />
            <p>
              <strong>Un projet à découvrir, un parcours à tester.</strong> Aucun paiement ni achat
              réel. Le tarif annoncé est affiché pour la simulation ; les caractéristiques et la
              disponibilité commerciales restent à confirmer.
            </p>
          </div>
          <div className="atelier-product-features">
            <span>
              <Layers3 />
              Trois compartiments
            </span>
            <span>
              <PanelLeftClose />
              Façade ouvrante prévue
            </span>
            <span>
              <Grip />
              Silicone & mousses à tester
            </span>
          </div>
          <Accordion
            items={[
              {
                title: 'Le concept Atelier, en détail',
                text: 'Une évolution du module rigide : façade ouvrante, extérieur en cuir vegan envisagé, deux points de suspension renforcés, retenues silicone dans chaque compartiment et coussinets de mousse encastrés dans les parois latérales. Les rendus présentent une intention de conception, pas un produit fabriqué.',
              },
              {
                title: 'Ce que montre le prototype actuel',
                text: 'Les photographies montrent un cadre rigide clair à trois compartiments, chargé de vêtements puis inséré dans une valise cabine. Il ne présente pas les équipements premium de la projection Atelier. Il ne comporte notamment aucun système de suspension.',
              },
              {
                title: 'Matières, dimensions & essais',
                text: 'Composition du revêtement vegan, silicone, mousse, poids, dimensions, charge de suspension et entretien : à confirmer. Maintien des vêtements, réduction des plis et protection contre les liquides devront être évalués. Aucun résultat de performance ou certification n’est revendiqué.',
              },
              {
                title: 'Prix, livraison & démonstration',
                text: `Prix annoncé pour le projet : ${announcedPrice}. Le panier et la commande servent à une simulation sans paiement ni livraison. Le tarif de livraison de 0 € est uniquement une hypothèse de calcul. Fiscalité, stocks et conditions de vente réels seront précisés avant lancement.`,
              },
            ]}
          />
        </div>
      </div>
      <section className="pdp-faq">
        <span className="eyebrow">Un projet en toute clarté</span>
        <h2>Du prototype à l’Atelier.</h2>
        <Accordion items={productFaq} />
        <Link href="/notre-savoir-faire/" className="text-link">
          Matières & développement
        </Link>
      </section>
      <Modal
        open={zoom}
        onClose={() => setZoom(false)}
        title="Le concept en détail"
        className="zoom-modal"
      >
        <Image src={image.src} alt={image.alt} width={1200} height={1200} sizes="90vw" />
        <p className="concept-caption">
          {image.kind === 'prototype'
            ? 'Photo du prototype physique actuel.'
            : 'Rendu du concept premium en développement.'}
        </p>
      </Modal>
    </>
  );
}
