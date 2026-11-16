import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
export default function NotFound() {
  return (
    <div className="section status-page">
      <Compass size={60} strokeWidth={1} />
      <span className="eyebrow">Erreur 404 · Petit détour</span>
      <h1>Cette page a pris le large.</h1>
      <p>Le chemin demandé n’existe pas. Reprenons la route vers la collection.</p>
      <Link className="button button-green" href="/boutique/">
        Retrouver la collection <ArrowRight size={18} />
      </Link>
    </div>
  );
}
