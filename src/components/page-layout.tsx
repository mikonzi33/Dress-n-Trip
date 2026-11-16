import Link from 'next/link';
import type { ReactNode } from 'react';
export function Breadcrumbs({ current, product = false }: { current: string; product?: boolean }) {
  return (
    <nav className="breadcrumbs" aria-label="Fil d’Ariane">
      <Link href="/">Accueil</Link>
      <span aria-hidden="true">/</span>
      {product && (
        <>
          <Link href="/boutique/">La collection</Link>
          <span aria-hidden="true">/</span>
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
export function PageIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  );
}
export function PageFrame({
  title,
  eyebrow,
  description,
  children,
}: {
  title: string;
  eyebrow: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="section page-section">
      <Breadcrumbs current={title} />
      <PageIntro title={title} eyebrow={eyebrow} text={description} />
      {children}
    </div>
  );
}
