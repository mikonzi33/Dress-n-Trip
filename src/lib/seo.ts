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
          url: '/images/atelier/overview.webp',
          width: 1800,
          height: 1200,
          alt: 'Dress’n Trip Atelier — projection du design premium',
        },
      ],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
