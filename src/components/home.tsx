'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Layers3, Luggage, ShieldCheck, PanelLeftClose, Grip, Sparkles, Plus } from 'lucide-react';
import { currentVariant, money, productHref } from '@/lib/catalog';
import { designDetails } from '@/lib/product-design';
import { AddToCart, FavoriteButton } from './shop-controls';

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
          Votre mini-dressing de voyage prend une nouvelle dimension. Une structure à trois
          compartiments, un intérieur pensé avec soin et l’allure d’un bel objet que l’on emporte.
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
            Trois compartiments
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
          alt="Projection premium Dress’n Trip : module ouvert suspendu, façade fermée et détail des retenues en silicone avec mousse encastrée"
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
          existante. Dress’n Trip part de ce geste et imagine une évolution premium, à la fois
          structurée et soignée.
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
            <p className="eyebrow">Le luxe des détails utiles</p>
            <h2>Chaque détail a sa place.</h2>
            <p>Quatre pistes de conception pour le prochain prototype.</p>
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
              La suspension, la façade, les retenues et les mousses sont des évolutions dessinées,
              encore absentes du prototype photographié.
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
        <span className="eyebrow">L’allure, jusque dans la finition</span>
        <h2>
          Une belle matière.
          <br />
          <em>Une intention précise.</em>
        </h2>
        <p>
          Une enveloppe en cuir vegan envisagée, des bordures cognac, des surpiqûres claires et des
          éléments ton laiton. À l’intérieur, une palette douce laisse toute leur place aux
          vêtements.
        </p>
        <p>
          La composition du revêtement, les mousses et le silicone seront choisis puis testés. Aucun
          niveau de résistance ou de protection n’est encore annoncé.
        </p>
        <Link href="/notre-savoir-faire/" className="text-link">
          Matières & développement
        </Link>
      </div>
      <div className="atelier-material-image">
        <Image
          src="/images/atelier/closed.webp"
          alt="Projection du revêtement extérieur chocolat avec finitions cognac et fermeture ton laiton"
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
              Un cadre rigide clair. Trois compartiments. Une insertion réelle en valise cabine.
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
              Ce premier modèle physique permet d’observer le rangement et l’insertion. Il ne
              comporte pas encore la façade, le revêtement premium, les mousses, les retenues
              silicone ou le système de suspension dessinés pour l’Atelier.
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
          title: 'Une organisation structurée',
          text: 'Trois compartiments dans le prototype actuel.',
        },
        {
          icon: Grip,
          title: 'Un maintien repensé',
          text: 'Retenues silicone et mousses latérales à tester.',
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
  return (
    <section className="section atelier-offer">
      <div className="atelier-offer-visual">
        <Image
          src={currentVariant.image}
          alt={currentVariant.alt}
          width={1100}
          height={1100}
          sizes="(max-width: 760px) 90vw, 45vw"
        />
      </div>
      <div className="atelier-offer-copy">
        <span className="eyebrow">Le prochain chapitre de Dress’n Trip</span>
        <h2>Le Dressing Atelier</h2>
        <p>
          Le concept premium à trois compartiments, dans sa finition projetée chocolat & cognac.
        </p>
        <strong className="atelier-offer-price">{money(currentVariant.price)}</strong>
        <span className="atelier-price-label">Prix annoncé pour le projet</span>
        <div className="atelier-offer-controls">
          <AddToCart variant={currentVariant} />
          <FavoriteButton sku={currentVariant.sku} />
        </div>
        <Link href={productHref()} className="text-link">
          Voir tous les détails
        </Link>
        <p className="atelier-disclosure">
          Simulation uniquement. Aucun paiement, aucune réservation de stock ni expédition.
          Composition et caractéristiques définitives à confirmer.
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
