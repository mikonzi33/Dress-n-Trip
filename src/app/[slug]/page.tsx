import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Layers3, Mail, MapPin, Sparkles } from 'lucide-react';
import { infoPages, articles } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, PageIntro } from '@/components/page-layout';
import { Accordion } from '@/components/accordion';
import { productFaq } from '@/lib/product-faq';
import { ContactForm } from '@/components/simple-forms';

const special = ['conseils-voyage', 'contact', 'faq'];
const titles: Record<string, string> = {
  'conseils-voyage': 'Les petits rituels des grands départs.',
  contact: 'On fait un bout de chemin ?',
  faq: 'Vous vous posez la question ?',
};
export function generateStaticParams() {
  return [...Object.keys(infoPages), ...special].map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = Object.hasOwn(infoPages, slug) ? infoPages[slug] : undefined;
  return pageMetadata(
    p?.title.replace('\n', ' ') || titles[slug] || 'Dress’n Trip',
    p?.intro ||
      'Conseils, réponses et informations sur le concept Dress’n Trip. Une boutique de démonstration transparente.',
    `/${slug}/`,
  );
}
export default async function InfoRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(infoPages, slug) && !special.includes(slug)) notFound();
  if (slug === 'contact')
    return (
      <div className="section page-section">
        <Breadcrumbs current="Contact" />
        <PageIntro
          eyebrow="À votre écoute"
          title={titles[slug]}
          text="Une question sur le dressing de voyage ou une idée à partager ? Testez notre formulaire."
        />
        <div className="contact-layout">
          <aside>
            <Mail size={35} strokeWidth={1.3} />
            <h2>Le dialogue commence ici.</h2>
            <p>
              La boutique est encore en développement. Le formulaire vous permet de tester le
              parcours ; le service d’envoi sera connecté avant le lancement.
            </p>
            <div className="contact-detail">
              <MapPin size={19} />
              <span>
                Collection pensée pour les voyages.
                <br />
                Pays de démonstration : France.
              </span>
            </div>
            <Link href="/faq/" className="text-link">
              Consulter les questions fréquentes <ArrowRight size={17} />
            </Link>
          </aside>
          <ContactForm />
        </div>
      </div>
    );
  if (slug === 'faq')
    return (
      <div className="section page-section narrow-page">
        <Breadcrumbs current="Questions fréquentes" />
        <PageIntro
          eyebrow="On vous répond"
          title={titles[slug]}
          text="Le concept, les formats et le fonctionnement de cette démonstration, en toute clarté."
        />
        <Accordion
          items={[
            ...productFaq,
            {
              title: 'Quels coloris sont présentés ?',
              text: 'Le concept est décliné en vert olive, beige, anthracite, bleu marine et terracotta, pour chacun des deux formats. Les teintes et les images sont indicatives et seront confirmées sur le produit final.',
            },
            {
              title: 'Mon panier et mes favoris sont-ils sauvegardés ?',
              text: 'Oui, dans le stockage local de votre navigateur si celui-ci est autorisé. Ils sont propres à cet appareil. Aucun compte client ni synchronisation entre appareils n’est configuré.',
            },
            {
              title: 'La newsletter et le contact envoient-ils des messages ?',
              text: 'Non. Ces formulaires valident les champs et affichent un résultat de démonstration. Aucune inscription externe ni aucun envoi d’e-mail n’est effectué.',
            },
            {
              title: 'Quand le produit sera-t-il lancé ?',
              text: 'Aucune date n’est confirmée. La composition, les dimensions, les essais, les prix, les stocks et les services commerciaux doivent encore être validés avant lancement.',
            },
          ]}
        />
        <div className="info-cta">
          <h2>Une autre question ?</h2>
          <Link className="button button-green" href="/contact/">
            Parlons du concept <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  if (slug === 'conseils-voyage')
    return (
      <div className="section page-section">
        <Breadcrumbs current="Conseils voyage" />
        <PageIntro
          eyebrow="Le carnet de voyage"
          title={titles[slug]}
          text="Des idées simples pour préparer sa valise, trouver ses repères et laisser plus de place à l’essentiel."
        />
        <div className="tips-hero">
          <Image
            src="/images/concept/packed.webp"
            width={800}
            height={700}
            alt="Illustration du concept : vêtements regroupés dans un organisateur à l’intérieur d’une valise"
          />
          <div>
            <Sparkles size={30} strokeWidth={1} />
            <h2>
              Bien préparer.
              <br />
              Mieux profiter.
            </h2>
            <p>Trois petits rituels à adapter à votre façon de voyager.</p>
            <nav aria-label="Articles">
              {articles.map((a) => (
                <a key={a.id} href={`#${a.id}`}>
                  <span>{a.number}</span>
                  {a.tag}
                  <ArrowRight size={18} />
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="travel-articles">
          {articles.map((a) => (
            <article id={a.id} key={a.id}>
              <div className="article-number">{a.number}</div>
              <div>
                <span className="eyebrow">{a.tag}</span>
                <h2>{a.title}</h2>
                <p>{a.text}</p>
                <p>{a.extra}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="info-cta">
          <h2>Et si votre dressing faisait partie du voyage ?</h2>
          <Link href="/boutique/" className="button button-green">
            Découvrir la collection <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  const p = infoPages[slug];
  const editorial = ['notre-histoire', 'notre-savoir-faire'].includes(slug);
  return (
    <div
      className={`section page-section ${editorial ? 'editorial-page' : 'narrow-page legal-page'}`}
    >
      <Breadcrumbs
        current={
          editorial
            ? slug === 'notre-histoire'
              ? 'Notre histoire'
              : 'Notre savoir-faire'
            : p.title
        }
      />
      <PageIntro eyebrow={p.eyebrow} title={p.title} text={p.intro} />
      {p.provisional && (
        <div className="demo-notice">
          <strong>Document provisoire — TODO avant lancement commercial.</strong>
          <p>Cette page décrit la démonstration et signale les informations encore à fournir.</p>
        </div>
      )}
      {editorial && (
        <div className="editorial-image">
          <Image
            src={
              slug === 'notre-histoire'
                ? '/images/concept/hero.webp'
                : '/images/concept/material.webp'
            }
            width={1600}
            height={800}
            sizes="90vw"
            alt={
              slug === 'notre-histoire'
                ? 'Le concept Dress’n Trip, de la valise au placard'
                : 'Détail illustratif des matières du concept'
            }
            priority
          />
          <span>Illustration de concept · Caractéristiques en cours de validation</span>
        </div>
      )}
      <div className="prose-sections">
        {p.sections.map((s, index) => (
          <section key={s.title}>
            <div className="prose-section-index">{String(index + 1).padStart(2, '0')}</div>
            <div>
              <h2>{s.title}</h2>
              {s.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="info-cta">
        <Layers3 size={28} strokeWidth={1.2} />
        <h2>
          {editorial
            ? 'Une idée simple, à découvrir en cinq nuances.'
            : 'Besoin d’un autre repère ?'}
        </h2>
        <Link href={editorial ? '/boutique/' : '/faq/'} className="button button-green">
          {editorial ? 'Explorer la collection' : 'Consulter la FAQ'}
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
