'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Plane,
  X,
} from 'lucide-react';
import { hydrateShop, useShop, useUI } from '@/lib/store';
import { currentVariant, money, productHref } from '@/lib/catalog';
import { CartDrawer } from './cart';
import { Modal } from './modal';
import { Newsletter } from './simple-forms';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${light ? 'logo-light' : ''}`}
      aria-label="Dress’n Trip — Accueil"
    >
      <span className="logo-icon">
        <Image src="/images/brand/dress-n-trip-logo.png" alt="" width={1280} height={1280} />
      </span>
      <span className="logo-type">
        <span>Dress’n Trip</span>
        <span className="logo-flight">
          <i />
          <Plane size={16} fill="currentColor" />
        </span>
      </span>
    </Link>
  );
}
const links = [
  { href: '/', label: 'Accueil' },
  { href: '/boutique/', label: 'Nos produits' },
  { href: '/notre-savoir-faire/', label: 'Notre savoir-faire' },
  { href: '/conseils-voyage/', label: 'Conseils voyage' },
];

export function SiteHeader() {
  const path = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const cart = useShop((s) => s.cart);
  const favorites = useShop((s) => s.favorites);
  const openCart = useUI((s) => s.openCart);
  const closeMenus = () => {
    setMenu(false);
    setSearch(false);
  };
  return (
    <>
      <div className="announcement">
        <span>Pensé pour simplifier chaque départ.</span>
        <span className="announcement-right">
          Atelier · Projet en développement <span>·</span> France / EUR
        </span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-button mobile-menu-button"
            onClick={() => setMenu(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu />
          </button>
          <Logo />
          <nav className="desktop-nav" aria-label="Navigation principale">
            {links.map((link) =>
              link.href === '/boutique/' ? (
                <div className="nav-dropdown" key={link.href}>
                  <Link
                    href={link.href}
                    className={
                      path.startsWith('/boutique') || path.startsWith('/produit') ? 'active' : ''
                    }
                  >
                    Nos produits <ChevronDown size={13} />
                  </Link>
                  <div className="dropdown-panel">
                    <span className="eyebrow">Le Dressing Atelier</span>
                    <Link href="/boutique/">
                      Tous les produits <ChevronRight size={16} />
                    </Link>
                    <Link href={productHref()}>
                      Le modèle Atelier <span>{money(currentVariant.price)}</span>
                    </Link>
                    <Link href="/#prototype">Le prototype physique</Link>
                    <small>Prix annoncé · Simulation uniquement</small>
                  </div>
                </div>
              ) : (
                <Link
                  href={link.href}
                  key={link.href}
                  className={path === link.href ? 'active' : ''}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <div className="header-actions">
            <button
              className="header-search"
              onClick={() => setSearch(true)}
              aria-label="Rechercher un produit"
            >
              <Search size={19} />
              <span>Un essentiel pour votre voyage ?</span>
            </button>
            <Link
              href="/favoris/"
              className="icon-button badge-button"
              aria-label={`Mes favoris, ${favorites.length} article${favorites.length > 1 ? 's' : ''}`}
            >
              <Heart size={23} />
              {favorites.length > 0 && <span className="count-badge">{favorites.length}</span>}
            </Link>
            <button
              className="icon-button badge-button"
              onClick={openCart}
              aria-label={`Ouvrir le panier, ${cart.reduce((n, l) => n + l.quantity, 0)} articles`}
            >
              <ShoppingBag size={23} />
              <span className="count-badge">{cart.reduce((n, l) => n + l.quantity, 0)}</span>
            </button>
          </div>
        </div>
      </header>
      <Modal
        open={menu}
        onClose={() => setMenu(false)}
        title="À vous l’évasion"
        drawer
        className="mobile-nav-modal"
      >
        <nav aria-label="Navigation mobile">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenus}>
              {link.label}
              <ChevronRight size={19} />
            </Link>
          ))}
          <Link href="/notre-histoire/" onClick={closeMenus}>
            Notre histoire <ChevronRight size={19} />
          </Link>
          <Link href="/favoris/" onClick={closeMenus}>
            Mes favoris ({favorites.length}) <Heart size={19} />
          </Link>
          <Link href="/contact/" onClick={closeMenus}>
            Nous contacter <ChevronRight size={19} />
          </Link>
        </nav>
        <p className="fine-print">Boutique de démonstration. Aucun paiement réel.</p>
      </Modal>
      <Modal open={search} onClose={() => setSearch(false)} title="Que cherchez-vous ?">
        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/boutique/?q=${encodeURIComponent(query.trim())}`);
            setSearch(false);
          }}
        >
          <label htmlFor="global-search">Le nouveau modèle, ses détails, son histoire…</label>
          <div className="search-field">
            <Search size={20} />
            <input
              id="global-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Essayez « Atelier » ou « silicone »"
              maxLength={100}
            />
            <button type="submit" className="icon-button" aria-label="Lancer la recherche">
              <ChevronRight />
            </button>
          </div>
          <p className="fine-print">
            Découvrez le concept premium Atelier et les photographies du prototype actuel.
          </p>
        </form>
        <Link className="text-link" href="/boutique/" onClick={() => setSearch(false)}>
          Explorer toute la collection
        </Link>
      </Modal>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-newsletter">
        <div>
          <span className="eyebrow">Le goût du départ</span>
          <h2>Un peu d’évasion dans votre boîte mail.</h2>
          <p>Les nouvelles de la collection et nos idées pour voyager mieux.</p>
        </div>
        <Newsletter />
      </div>
      <div className="footer-main">
        <div className="footer-brand">
          <Logo light />
          <p>
            On ne défait plus sa valise,
            <br />
            on l’installe.
          </p>
          <span className="footer-demo">Boutique de démonstration</span>
        </div>
        <div>
          <h3>La collection</h3>
          <Link href="/boutique/">Tous les produits</Link>
          <Link href={productHref()}>Le Dressing Atelier</Link>
          <Link href="/#prototype">Le prototype actuel</Link>
          <Link href="/favoris/">Mes favoris</Link>
        </div>
        <div>
          <h3>L’esprit Dress’n Trip</h3>
          <Link href="/notre-histoire/">Notre histoire</Link>
          <Link href="/notre-savoir-faire/">Matières & savoir-faire</Link>
          <Link href="/conseils-voyage/">Conseils voyage</Link>
        </div>
        <div>
          <h3>À votre écoute</h3>
          <Link href="/contact/">Nous contacter</Link>
          <Link href="/faq/">Questions fréquentes</Link>
          <Link href="/livraison-retours/">Livraison & retours</Link>
          <Link href="/panier/">Mon panier</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dress’n Trip. Une invitation à voyager autrement.</span>
        <div>
          <Link href="/mentions-legales/">Mentions légales</Link>
          <Link href="/confidentialite/">Confidentialité</Link>
          <Link href="/cgv/">CGV</Link>
        </div>
        <span>France · Français · EUR €</span>
      </div>
    </footer>
  );
}
export function ShopRuntime() {
  const message = useUI((s) => s.message);
  useEffect(() => {
    void hydrateShop();
  }, []);
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => useUI.setState({ message: '' }), 5000);
    return () => clearTimeout(t);
  }, [message]);
  return (
    <>
      <CartDrawer />
      <div className={`toast ${message ? 'visible' : ''}`} role="status">
        {message && (
          <>
            <span>{message}</span>
            <button
              className="icon-button"
              onClick={() => useUI.setState({ message: '' })}
              aria-label="Fermer la notification"
            >
              <X size={16} />
            </button>
          </>
        )}
      </div>
    </>
  );
}
