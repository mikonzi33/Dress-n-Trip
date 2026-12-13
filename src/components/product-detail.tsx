'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense, useState, type CSSProperties } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Expand, Layers3, Info, PanelLeftClose, Grip } from 'lucide-react';
import {
  announcedPrice,
  colors,
  currentVariant,
  money,
  variantFor,
  type ColorId,
  type Product,
} from '@/lib/catalog';
import { gallery, imageLabels } from '@/lib/product-design';
import { AddToCart, FavoriteButton, Quantity } from './shop-controls';
import { Modal } from './modal';
import { Accordion } from './accordion';
import { productFaq } from '@/lib/product-faq';
import { ShelfConfigurator } from './shelf-configurator';

export function ProductDetail({ product }: { product: Product }) {
  return (
    <Suspense
      fallback={
        <div className="product-configuration-loading" aria-busy="true">
          <p className="eyebrow">Dress’n Trip · Concept en développement</p>
          <h1>{product.name}</h1>
          <p>Prix annoncé pour le projet : {money(currentVariant.price)}.</p>
          <p>Chargement des finitions et de la personnalisation…</p>
        </div>
      }
    >
      <ProductConfiguration product={product} />
    </Suspense>
  );
}

function ProductConfiguration({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const color = colors.find((finish) => finish.id === searchParams.get('couleur')) ?? colors[0];
  const v = variantFor(product.id, color.id);
  const images = gallery.map((view) =>
    view.id === 'open' ? { ...view, src: v.image, alt: v.alt } : view,
  );
  const image = images[selected];

  function selectFinish(id: ColorId) {
    setSelected(0);
    const query = new URLSearchParams(searchParams.toString());
    query.set('couleur', id);
    router.replace(`${pathname}?${query.toString()}`, { scroll: false });
  }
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
            {images.map((img, index) => (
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
            <span className="finish-sample" style={{ background: v.color.hex }} />
            <div>
              <strong>{v.color.name}</strong>
              <span>{v.color.materialLabel} · Finition projetée</span>
            </div>
            <span>À l’étude</span>
          </div>
          <fieldset className="finish-selector">
            <legend>Choisissez votre finition</legend>
            <div className="finish-options">
              {colors.map((finish) => (
                <button
                  type="button"
                  key={finish.id}
                  aria-label={`${finish.name} · ${finish.material === 'vegan' ? 'Cuir vegan' : 'Plastique mat'}`}
                  aria-pressed={finish.id === v.color.id}
                  className={finish.id === v.color.id ? 'selected' : ''}
                  style={{ '--finish-color': finish.hex } as CSSProperties}
                  onClick={() => selectFinish(finish.id)}
                >
                  <span className="finish-option-swatch" aria-hidden="true" />
                  <span>
                    <strong>{finish.name}</strong>
                    <small>{finish.material === 'vegan' ? 'Cuir vegan' : 'Plastique mat'}</small>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <p className="atelier-variant-note">
            Quatre finitions de conception à essayer dans cette démonstration. La structure reste
            envisagée en plastique ; les versions en cuir vegan ajoutent un habillage extérieur.
            Matières, poids et prix définitifs de chaque finition restent à valider.
          </p>
          <p className="hardware-material">
            <strong>Plastique peint argenté — aspect métallisé.</strong> Les pièces d’aspect
            métallique sont prévues en plastique peint, sans métal massif annoncé.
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
                text: 'Un cadre fin avec exactement deux étagères réglables indépendamment en hauteur, fixées par des vis intérieures. Le corps et les tablettes sont envisagés en plastique, avec un habillage extérieur en cuir vegan en option. Les pièces d’aspect métallique sont prévues en plastique peint argenté. Façade à clips avec joint, suspension, mousses devant et derrière les fixations et bandes souples agrippantes restent des équipements à développer.',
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
                text: `Prix annoncé pour le projet : ${announcedPrice}. Toutes les finitions utilisent ce montant dans la simulation ; les tarifs définitifs des versions en cuir vegan restent à confirmer. Aucun paiement ni livraison. Le tarif de livraison de 0 € est une hypothèse de calcul. Fiscalité, stocks et conditions de vente réels seront précisés avant lancement.`,
              },
            ]}
          />
        </div>
      </div>
      <ShelfConfigurator finish={v.color.name} color={v.color.hex} />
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
