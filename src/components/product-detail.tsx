'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Expand, Layers3, Info, PanelLeftClose, Grip } from 'lucide-react';
import { announcedPrice, currentVariant, money, type Product } from '@/lib/catalog';
import { gallery, imageLabels } from '@/lib/product-design';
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
            <span className="gallery-badge">{imageLabels[image.kind].badge}</span>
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
          <p className="concept-caption">{imageLabels[image.kind].caption}</p>
        </div>
        <div className="product-info">
          <p className="eyebrow">Dress’n Trip · Concept premium</p>
          <h1>{product.name}</h1>
          <p className="product-subtitle">La hauteur s’ajuste. Le rangement prend sa place.</p>
          <div className="pdp-price">
            <strong>{money(v.price)}</strong>
            <span>Prix annoncé pour le projet</span>
          </div>
          <p className="product-intro">{product.description}</p>
          <div className="atelier-configuration">
            <span className="finish-sample" />
            <div>
              <strong>{v.color.name}</strong>
              <span>Plastique mat envisagé · Teinte ou peinture à valider</span>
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
              Deux étagères réglables
            </span>
            <span>
              <PanelLeftClose />
              Blocage intérieur à vis
            </span>
            <span>
              <Grip />
              Plastique envisagé · Objectif de légèreté
            </span>
          </div>
          <Accordion
            items={[
              {
                title: 'Le concept Atelier, en détail',
                text: 'Un cadre fin avec exactement deux étagères réglables indépendamment en hauteur, fixées par des vis intérieures. Le prochain modèle explore un corps et des tablettes en plastique, une façade à clips avec joint, une suspension et des mousses encastrées devant et derrière les fixations. Des bandes souples légèrement adhérentes sur les tablettes et le fond visent à limiter les micro-déplacements des vêtements. Ces ajouts restent à développer.',
              },
              {
                title: 'Ce que montre le prototype actuel',
                text: 'Les photographies montrent le module clair chargé de vêtements, hors valise puis en valise cabine. L’équipe confirme que ses deux étagères se déplacent déjà vers le haut et le bas et se fixent par un blocage intérieur à vis. Le dessin fourni sert de référence de forme. Façade, suspension, silicone et mousses sont des ajouts projetés.',
              },
              {
                title: 'Matières, dimensions & essais',
                text: 'La légèreté et l’étanchéité sont des objectifs, sans poids final ni performance mesurée. Polymère, épaisseurs, finition, silicone ou autre élastomère, mousse, dimensions et charge restent à valider. Les essais devront vérifier le maintien, la collecte de peluches, les traces ou résidus sur les tissus et la tenue du joint. Aucun mouvement nul, caractère imperméable ou résultat de performance n’est garanti.',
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
        <p className="concept-caption">{imageLabels[image.kind].caption}</p>
      </Modal>
    </>
  );
}
