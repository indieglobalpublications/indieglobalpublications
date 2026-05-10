import { Metadata } from 'next';

const BASE_URL = 'https://www.indieglobalpublications.com';

export function getMetadata({
  title,
  description,
  path,
  image = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200&h=630',
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}${path}`,
      languages: {
        'en-US': `${BASE_URL}/us${path === '/' ? '' : path}`,
        'en-GB': `${BASE_URL}/uk${path === '/' ? '' : path}`,
        'x-default': `${BASE_URL}${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${path}`,
      siteName: 'Indie Global Publications',
      images: [{ url: image }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Indie Global Publications',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    sameAs: [
      'https://twitter.com/indieglobalpub',
      'https://www.linkedin.com/company/indieglobalpublications',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@indieglobalpublications.com',
      contactType: 'customer service',
    },
  };
}
