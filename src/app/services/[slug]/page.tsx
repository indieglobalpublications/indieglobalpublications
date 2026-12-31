import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SERVICES_CATALOG, getServiceBySlug, getServiceVisual } from '@/lib/servicesCatalog';
import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';

export function generateStaticParams() {
  return SERVICES_CATALOG.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return {
      title: 'Service Not Found | Indie Global Publications',
    };
  }

  const visual = getServiceVisual(service);

  return {
    title: `${service.title} | ${service.category} | Indie Global Publications`,
    description: service.description,
    keywords: [
      service.title,
      service.category,
      'Indie Global Publications',
      'self publishing services',
      'book publishing',
    ],
    openGraph: {
      title: `${service.title} | Indie Global Publications`,
      description: service.description,
      url: `https://www.indieglobalpublications.com/services/${service.slug}`,
      images: [{ url: visual.src, alt: visual.alt }],
    },
    alternates: {
      canonical: `https://www.indieglobalpublications.com/services/${service.slug}`,
    },
  };
}

export default function DynamicServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const visual = getServiceVisual(service);
  const words = service.title.split(' ');
  const lastWord = words.length > 1 ? words.pop() : '';
  const mainTitle = words.join(' ');

  return (
    <ServiceDetailLayout
      badge={service.category}
      category={service.category}
      title={mainTitle}
      highlight={lastWord}
      description={service.description}
      features={service.features}
      imageSrc={visual.src}
      imageAlt={visual.alt}
      seoParagraphs={service.seoParagraphs}
    />
  );
}
