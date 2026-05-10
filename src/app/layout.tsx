import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.indieglobalpublications.com'),
  title: {
    default: 'Indie Global Publications — Premier Author Services Platform',
    template: '%s | Indie Global Publications',
  },
  description:
    'World-class editorial, design, distribution, and marketing services for independent authors. Reach 40,000+ retailers across 150+ countries.',
  keywords: [
    'author services',
    'book editing',
    'manuscript critique',
    'self publishing',
    'book cover design',
    'global distribution',
    'indie publishing',
    'proofreading',
    'line editing',
    'copyediting',
  ],
  authors: [{ name: 'Indie Global Publications' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.indieglobalpublications.com',
    siteName: 'Indie Global Publications',
    title: 'Indie Global Publications — Premier Author Services Platform',
    description:
      'World-class editorial, design, distribution, and marketing services for independent authors. Reach 40,000+ retailers across 150+ countries.',
    images: [{ url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200&h=630', width: 1200, height: 630, alt: 'Indie Global Publications' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indie Global Publications — Premier Author Services',
    description: 'World-class author services: editing, design, distribution & marketing.',
    images: ['https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200&h=630'],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://www.indieglobalpublications.com',
    languages: {
      'en-US': 'https://www.indieglobalpublications.com/us',
      'en-GB': 'https://www.indieglobalpublications.com/uk',
      'x-default': 'https://www.indieglobalpublications.com',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.png" />
      </head>
      <body className="bg-parchment text-navy font-sans antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
