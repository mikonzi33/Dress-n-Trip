'use client';

import { useState, type CSSProperties } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';

export function ShelfConfigurator({ finish, color }: { finish: string; color: string }) {
  const [upper, setUpper] = useState(33);
  const [lower, setLower] = useState(66);

  return (
    <section className="shelf-configurator" aria-labelledby="personalization-title">
      <div className="shelf-configurator-copy">
        <span className="eyebrow">La répartition, à votre façon</span>
        <h2 id="personalization-title">Personnalisez votre module.</h2>
        <p>
          Une finition qui vous ressemble, deux étagères dont vous choisissez la hauteur. Essayez
          une répartition pour les vêtements que vous aimez emporter.
        </p>
        <div className="shelf-controls">
          <div className="shelf-control">
            <div>
              <label htmlFor="upper-shelf">Hauteur de l’étagère supérieure</label>
              <output
                id="upper-shelf-position"
                htmlFor="upper-shelf"
                aria-label="Position supérieure"
              >
                {upper} %
              </output>
            </div>
            <input
              id="upper-shelf"
              type="range"
              min="20"
              max="45"
              value={upper}
              onChange={(event) => setUpper(Number(event.target.value))}
              aria-describedby="shelf-scale-note"
            />
          </div>
          <div className="shelf-control">
            <div>
              <label htmlFor="lower-shelf">Hauteur de l’étagère inférieure</label>
              <output
                id="lower-shelf-position"
                htmlFor="lower-shelf"
                aria-label="Position inférieure"
              >
                {lower} %
              </output>
            </div>
            <input
              id="lower-shelf"
              type="range"
              min="55"
              max="80"
              value={lower}
              onChange={(event) => setLower(Number(event.target.value))}
              aria-describedby="shelf-scale-note"
            />
          </div>
          <button
            type="button"
            className="shelf-reset"
            onClick={() => {
              setUpper(33);
              setLower(66);
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Réinitialiser la répartition
          </button>
        </div>
        <p id="shelf-scale-note" className="shelf-preview-note">
          Schéma illustratif : positions en proportion de la hauteur intérieure depuis le haut, sans
          dimension ou course de réglage validée.
        </p>
        <p className="shelf-preview-note">
          Aperçu de répartition ; les hauteurs se règlent sur le module. Aucun réglage commandé ou
          mémorisé.
        </p>
      </div>
      <div className="shelf-preview" style={{ '--module-finish': color } as CSSProperties}>
        <div className="shelf-preview-caption">
          <SlidersHorizontal size={18} aria-hidden="true" />
          <span>{finish} · Aperçu de répartition</span>
        </div>
        <div
          className="shelf-module"
          role="img"
          aria-label={`Schéma du module avec deux étagères : supérieure à ${upper} % et inférieure à ${lower} % de la hauteur depuis le haut.`}
        >
          <div className="shelf-guide shelf-guide-left" />
          <div className="shelf-guide shelf-guide-right" />
          <div className="shelf-compartment" style={{ top: 0, height: `${upper}%` }}>
            <span>Hauts & essentiels</span>
          </div>
          <div
            className="shelf-compartment"
            style={{ top: `${upper}%`, height: `${lower - upper}%` }}
          >
            <span>Vos pièces pliées</span>
          </div>
          <div className="shelf-compartment" style={{ top: `${lower}%`, bottom: 0 }}>
            <span>Maille & accessoires</span>
          </div>
          <div className="adjustable-shelf upper" style={{ top: `${upper}%` }}>
            <i />
            <i />
          </div>
          <div className="adjustable-shelf lower" style={{ top: `${lower}%` }}>
            <i />
            <i />
          </div>
        </div>
        <p>Deux étagères réglables · Trois espaces à composer</p>
      </div>
    </section>
  );
}
