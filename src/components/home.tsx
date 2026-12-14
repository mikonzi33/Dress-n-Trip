'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Layers3, Luggage, ShieldCheck, PanelLeftClose, Grip, Sparkles, Plus } from 'lucide-react';
import { currentVariant, variants, money, productHref } from '@/lib/catalog';
import { designDetails } from '@/lib/product-design';
import { AddToCart, FavoriteButton } from './shop-controls';
import { demoPolicies } from '@/lib/policies';

export function Hero() {
  return (
    <section className="atelier-hero" aria-labelledby="hero-title">
      <div className="atelier-hero-copy">
        <span className="eyebrow">Dress’n Trip · L’Atelier du voyage</span>
        <h1 id="hero-title">
          On ne défait plus sa valise,
          <br />
          <em>on l’installe.</em>
        </h1>
        <p>
          Deux étagères qui montent et descendent, trois espaces à composer. Le module de voyage
          évolue vers une structure en plastique, mate ou habillée de cuir vegan, avec la légèreté
          comme priorité.
        </p>
        <div className="atelier-hero-actions">
          <Link href={productHref()} className="button button-green">
            Découvrir le Dressing Atelier
          </Link>
          <a className="text-link" href="#design">
            Explorer les détails
          </a>
        </div>
        <div className="atelier-hero-proof">
          <span>
            <Layers3 size={20} />
            Deux étagères réglables
          </span>
          <span>
            <Luggage size={20} />
            Un module amovible
          </span>
        </div>
        <p className="atelier-disclosure">
          Projection de design premium. Le prototype physique actuel est présenté plus bas. Le
          produit final et ses performances restent en développement.
        </p>
      </div>
      <div className="atelier-hero-art">
        <Image
          src="/images/atelier/overview.webp"
          alt="Projection Dress’n Trip en plastique ivoire et taupe : deux étagères réglables, schéma haut-bas et détail du blocage intérieur à vis"
          width={1800}
          height={1200}
          sizes="(max-width: 900px) 100vw, 65vw"
          priority
        />
        <div className="atelier-art-caption">
          <span>Le Dressing Atelier</span>
          <span>Concept en développement</span>
        </div>
      </div>
    </section>
  );
}
export function HomeFavorites() {
  return (
    <section className="section atelier-intro">
      <div>
        <span className="eyebrow">Une idée simple, plus aboutie</span>
        <h2>
          Un accessoire.
          <br />
          <em>Votre valise reste la vôtre.</em>
        </h2>
      </div>
      <div>
        <p>
          Préparer ses vêtements, les regrouper dans un même module, l’insérer dans sa valise
          existante. Les deux étagères se règlent en hauteur, puis se fixent avec les vis
          intérieures. Le rangement s’adapte à ce que l’on emporte.
        </p>
        <p>
          Du premier prototype aux détails de la version Atelier, découvrez un projet qui se
          construit concrètement.
        </p>
        <Link className="text-link" href="/notre-histoire/">
          L’histoire du projet
        </Link>
      </div>
    </section>
  );
}
const icons = { door: PanelLeftClose, grip: Grip, layers: Layers3, hanger: Luggage };
export function DesignExplorer() {
  const [selected, setSelected] = useState(0);
  const detail = designDetails[selected];
  return (
    <section id="design" className="atelier-design">
      <div className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Le réglage au cœur du projet</p>
            <h2>À chaque voyage, sa répartition.</h2>
            <p>Déplacer les étagères. Choisir la hauteur. Bloquer avec les vis intérieures.</p>
          </div>
          <span className="atelier-section-note">
            Design projeté
            <br />
            Essais à venir
          </span>
        </div>
        <div className="atelier-design-grid">
          <div className="atelier-detail-image">
            <Image
              key={detail.image.src}
              src={detail.image.src}
              alt={detail.image.alt}
              width={1100}
              height={1100}
              sizes="(max-width: 800px) 90vw, 45vw"
            />
            <span>Rendu de concept</span>
          </div>
          <div
            className="atelier-detail-list"
            role="group"
            aria-label="Explorer les détails du concept"
          >
            {designDetails.map((item, index) => {
              const Icon = icons[item.icon];
              return (
                <button
                  key={item.id}
                  className={selected === index ? 'selected' : ''}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                >
                  <Icon size={24} strokeWidth={1.4} />
                  <span>
                    <strong>{item.title}</strong>
                    {selected === index && <span className="detail-description">{item.text}</span>}
                  </span>
                  <Plus size={18} />
                </button>
              );
            })}
            <p className="atelier-disclosure">
              Clips, joint, bandes de contact, mousses et suspension sont des évolutions dessinées.
              Étanchéité, réduction des mouvements et absence de peluches restent à tester.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function QualitySection() {
  return (
    <section className="section atelier-material">
      <div className="atelier-material-copy">
        <span className="eyebrow">Moins de matière, plus de justesse</span>
        <h2>
          Un cadre fin.
          <br />
          <em>Un objectif de légèreté.</em>
        </h2>
        <p>
          Un corps et deux étagères en plastique sont envisagés, en finition mate ivoire et taupe ou
          avec un habillage fin en cuir vegan : kaki, café foncé ou café clair. Les pièces d’aspect
          métallisé sont prévues en plastique peint argenté.
        </p>
        <p>
          Des mousses encadrent les fixations dans le dessin. Des bandes souples légèrement
          adhérentes sont envisagées au contact des vêtements, avec l’objectif de limiter les
          micro-déplacements sans retenir les fibres. Poids, matières et résultats restent à tester.
        </p>
        <Link href="/notre-savoir-faire/" className="text-link">
          Matières & développement
        </Link>
      </div>
      <div className="atelier-material-image">
        <Image
          src="/images/atelier/mechanism.webp"
          alt="Détail projeté du support de tablette en plastique avec sa molette de blocage intérieure"
          width={800}
          height={1000}
          sizes="(max-width: 760px) 90vw, 40vw"
        />
        <span>Finitions projetées · Rendu de concept</span>
      </div>
    </section>
  );
}
export function PrototypeJourney() {
  return (
    <section id="prototype" className="atelier-prototype">
      <div className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Le projet, en vrai</p>
            <h2>Tout commence par un prototype.</h2>
            <p>
              Un cadre rigide clair, deux étagères réglables et un blocage à vis intérieur confirmé
              par l’équipe. Une insertion réelle en valise cabine.
            </p>
          </div>
          <span className="photo-tag">Photographies du prototype actuel</span>
        </div>
        <div className="prototype-grid">
          <figure>
            <Image
              src="/images/prototype/module.webp"
              alt="Photo réelle du module clair à trois compartiments, chargé de vêtements et sorti de la valise"
              width={819}
              height={783}
              sizes="(max-width: 700px) 90vw, 42vw"
            />
            <figcaption>Le module chargé, hors de la valise.</figcaption>
          </figure>
          <figure>
            <Image
              src="/images/prototype/valise.webp"
              alt="Photo réelle du même module rigide inséré dans une valise cabine bordeaux"
              width={619}
              height={837}
              sizes="(max-width: 700px) 90vw, 42vw"
            />
            <figcaption>Le prototype inséré dans une valise existante.</figcaption>
          </figure>
          <div className="prototype-context">
            <h3>Un point de départ concret.</h3>
            <p>
              Le prototype possède déjà le principe de réglage haut-bas et de fixation intérieure à
              vis. Il ne comporte pas encore la façade, les mousses, les retenues silicone ou le
              système de suspension dessinés pour l’Atelier.
            </p>
            <p>
              Dimensions finales, poids, compatibilité avec d’autres bagages, tenue des vêtements et
              protection contre les liquides : les prochains essais devront les préciser.
            </p>
            <Link href="/notre-savoir-faire/" className="text-link">
              Voir les prochaines étapes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Benefits() {
  return (
    <section className="section atelier-benefits" aria-label="Les intentions de conception">
      {[
        {
          icon: Layers3,
          title: 'Deux étagères réglables',
          text: 'Trois espaces, une hauteur choisie pour chaque étagère.',
        },
        {
          icon: Grip,
          title: 'Un blocage à vis intérieur',
          text: 'Les étagères se fixent après le réglage de leur hauteur.',
        },
        {
          icon: ShieldCheck,
          title: 'Un projet transparent',
          text: 'Des photos réelles, un design projeté et des essais à venir.',
        },
      ].map((item) => (
        <div key={item.title}>
          <item.icon size={29} strokeWidth={1.25} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </section>
  );
}
export function AtelierOffer() {
  const [selectedFinish, setSelectedFinish] = useState(variants[1]);
  return (
    <section id="finitions" className="section atelier-offer" aria-labelledby="finishes-title">
      <div className="atelier-offer-visual">
        <Image
          src={selectedFinish.image}
          alt={selectedFinish.alt}
          width={1100}
          height={1100}
          sizes="(max-width: 760px) 90vw, 45vw"
        />
      </div>
      <div className="atelier-offer-copy">
        <span className="eyebrow">Quatre finitions, votre façon de voyager</span>
        <h2 id="finishes-title">Le même module. Votre signature.</h2>
        <p>
          Plastique mat ou habillage en cuir vegan : composez l’allure de votre Atelier, puis
          essayez la hauteur des deux étagères dans l’espace de personnalisation.
        </p>
        <div className="home-finish-options" role="group" aria-label="Les finitions de l’Atelier">
          {variants.map((variant) => (
            <button
              key={variant.sku}
              type="button"
              aria-pressed={variant.sku === selectedFinish.sku}
              onClick={() => setSelectedFinish(variant)}
            >
              <span style={{ background: variant.color.hex }} aria-hidden="true" />
              {variant.color.name}
            </button>
          ))}
        </div>
        <p className="home-selected-finish" aria-live="polite">
          <strong>{selectedFinish.color.name}</strong> · {selectedFinish.color.materialLabel}
        </p>
        <strong className="atelier-offer-price">{money(currentVariant.price)}</strong>
        <span className="atelier-price-label">{demoPolicies.priceLabel}</span>
        <div className="atelier-offer-controls">
          <AddToCart variant={selectedFinish} />
          <FavoriteButton sku={selectedFinish.sku} />
        </div>
        <Link href={productHref(selectedFinish)} className="text-link">
          Personnaliser ce modèle
        </Link>
        <p className="atelier-disclosure">
          Simulation uniquement. Aucun paiement, aucune réservation de stock ni expédition.
          Composition, poids et prix définitifs des finitions vegan à confirmer. Montant affiché
          commun aux configurations de démonstration.
        </p>
      </div>
    </section>
  );
}
export function BrandStory() {
  return (
    <section className="atelier-closing section">
      <Sparkles size={30} strokeWidth={1.1} />
      <p className="eyebrow">Le voyage commence dans les détails</p>
      <h2>
        Plus de soin dans le départ.
        <br />
        <em>Plus de place pour le voyage.</em>
      </h2>
      <Link href="/contact/" className="text-link">
        Partagez vos idées avec nous
      </Link>
      <p>
        Les avis de voyageurs auront leur place après de véritables essais. Pour le moment, nous
        vous présentons le projet tel qu’il évolue.
      </p>
    </section>
  );
}
