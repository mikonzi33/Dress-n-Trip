import type { Metadata } from 'next';
export const origin =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://dress-n-trip-atelier.efeyilman18.chatgpt.site';
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  noIndex = false,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Dress’n Trip`,
      description,
      url: path,
      type: 'website',
      locale: 'fr_FR',
      images: [
        {
          url: '/images/concept/hero.webp',
          width: 1600,
          height: 900,
          alt: 'Le dressing de voyage Dress’n Trip — illustration du concept',
        },
      ],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
