'use client';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="section status-page">
      <RefreshCw size={50} strokeWidth={1.2} />
      <span className="eyebrow">Un petit contretemps</span>
      <h1>Reprenons le voyage.</h1>
      <p>La page n’a pas pu s’afficher. Vous pouvez réessayer ou revenir à l’accueil.</p>
      <button className="button button-green" onClick={reset}>
        Réessayer
      </button>
      <Link className="text-link" href="/">
        Revenir à l’accueil
      </Link>
    </div>
  );
}
