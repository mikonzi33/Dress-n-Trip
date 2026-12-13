'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { colors, filterCatalog, type CatalogFilters } from '@/lib/catalog';
import { ProductCard } from './product-card';

const empty: CatalogFilters = {
  search: '',
  color: '',
  format: '',
  category: '',
  sort: 'selection',
};
export function Catalog() {
  const params = useSearchParams();
  const query = params.get('q') || '';
  return <CatalogResults key={query} initialQuery={query} />;
}
function CatalogResults({ initialQuery }: { initialQuery: string }) {
  const [filters, setFilters] = useState<CatalogFilters>({ ...empty, search: initialQuery });
  const [showFilters, setShowFilters] = useState(false);
  const effective = { ...filters, search: filters.search };
  const results = filterCatalog(effective);
  const update = (key: keyof CatalogFilters, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));
  const active = !!(filters.search || filters.color || filters.format || filters.category);
  return (
    <div className="catalog">
      <div className="catalog-toolbar">
        <div className="search-field catalog-search">
          <Search size={19} />
          <label htmlFor="catalog-search" className="sr-only">
            Rechercher dans la collection
          </label>
          <input
            id="catalog-search"
            placeholder="Kaki, cuir vegan, réglable…"
            value={filters.search}
            maxLength={100}
            onChange={(e) => update('search', e.target.value)}
          />
          {filters.search && (
            <button
              className="icon-button"
              onClick={() => update('search', '')}
              aria-label="Effacer la recherche"
            >
              <X size={17} />
            </button>
          )}
        </div>
        <button
          className="filter-toggle button button-outline"
          aria-expanded={showFilters}
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={17} />
          Filtres
        </button>
        <div className="sort-control">
          <label htmlFor="catalog-sort">Trier par</label>
          <select
            id="catalog-sort"
            value={filters.sort}
            onChange={(e) => update('sort', e.target.value)}
          >
            <option value="selection">Notre sélection</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
          </select>
        </div>
      </div>
      <div className="catalog-layout">
        <aside
          className={`catalog-filters ${showFilters ? 'show' : ''}`}
          aria-label="Filtrer la collection"
        >
          <div className="filter-title">
            <h2>Affiner votre sélection</h2>
            <SlidersHorizontal size={17} />
          </div>
          <div className="field">
            <label htmlFor="category">Catégorie</label>
            <select
              id="category"
              value={filters.category}
              onChange={(e) => update('category', e.target.value)}
            >
              <option value="">Toute la collection</option>
              <option value="dressing">Dressing de voyage</option>
              <option value="accessoires">Accessoires — à l’étude</option>
            </select>
          </div>
          <fieldset>
            <legend>Votre format</legend>
            {[
              { id: '', name: 'Tous les formats' },
              { id: 'atelier', name: 'Modèle Atelier' },
            ].map((f) => (
              <label className="filter-choice" key={f.id}>
                <input
                  type="radio"
                  name="format"
                  value={f.id}
                  checked={filters.format === f.id}
                  onChange={() => update('format', f.id)}
                />
                {f.name}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Finition projetée</legend>
            <label className="filter-choice">
              <input
                type="radio"
                name="color"
                checked={!filters.color}
                onChange={() => update('color', '')}
              />
              Tous les coloris
            </label>
            {colors.map((c) => (
              <label className="filter-choice" key={c.id}>
                <input
                  type="radio"
                  name="color"
                  checked={filters.color === c.id}
                  onChange={() => update('color', c.id)}
                />
                <i className="filter-color" style={{ background: c.hex }} />
                {c.name}
              </label>
            ))}
          </fieldset>
          <button className="text-link" onClick={() => setFilters(empty)}>
            Réinitialiser les filtres <X size={14} />
          </button>
          <div className="catalog-note">
            <span className="eyebrow">En toute transparence</span>
            <p>
              Un même module, quatre finitions projetées. Habillage vegan en option et pièces
              d’aspect métal en plastique peint argenté. Disponibilité, poids et tarifs définitifs
              restent à confirmer.
            </p>
          </div>
        </aside>
        <div>
          <div className="results-header">
            <p role="status" aria-live="polite">
              {results.length} finition{results.length > 1 ? 's' : ''}
              {active ? ' pour votre sélection' : ' à découvrir'}
            </p>
            {active && (
              <button className="text-link" onClick={() => setFilters(empty)}>
                Tout effacer
              </button>
            )}
          </div>
          {results.length ? (
            <div className="catalog-grid">
              {results.map((v) => (
                <ProductCard initial={v} key={v.sku} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={36} strokeWidth={1} />
              <h2>Aucune escapade de ce côté…</h2>
              <p>
                {filters.category === 'accessoires'
                  ? 'Les accessoires sont encore à l’étude. Découvrez nos dressings de voyage.'
                  : 'Essayez un autre mot ou élargissez vos filtres.'}
              </p>
              <button className="button button-green" onClick={() => setFilters(empty)}>
                Voir toute la collection
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
