import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SiloNavProps {
  items: BreadcrumbItem[];
}

export default function SiloNav({ items }: SiloNavProps) {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href && { item: `https://www.indieglobalpublications.com${item.href}` }),
    })),
  };

  return (
    <>
      <nav className="silo-breadcrumb flex flex-wrap items-center gap-2 mb-8" aria-label="Breadcrumb">
        {items.map((item, index) => (
          <span key={item.label} className="inline-flex items-center gap-2">
            {index > 0 && (
              <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            {item.href ? (
              <Link href={item.href} className="text-white/70 hover:text-gold transition-colors duration-200 text-sm">
                {item.label}
              </Link>
            ) : (
              <span className="text-white font-medium text-sm">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}
