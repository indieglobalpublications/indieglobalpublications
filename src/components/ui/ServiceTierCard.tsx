import Link from 'next/link';

interface ServiceTierCardProps {
  tier: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  priceNote?: string;
  href: string;
  featured?: boolean;
}

export default function ServiceTierCard({
  tier,
  title,
  description,
  features,
  price,
  priceNote,
  href,
  featured = false,
}: ServiceTierCardProps) {
  return (
    <div
      className={`glass-card p-8 relative overflow-hidden flex flex-col h-full ${
        featured ? 'border-jade/40 ring-1 ring-jade/20' : ''
      }`}
    >
      {featured && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-jade to-jade-light" />
      )}

      {featured && (
        <span className="service-badge mb-4 self-start">Most Popular</span>
      )}

      <span className="text-xs font-semibold tracking-widest uppercase text-silver/60 mb-2">{tier}</span>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-silver text-sm leading-relaxed mb-6">{description}</p>

      <ul className="space-y-3 mb-8 flex-1" role="list">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-silver">
            <svg className="w-5 h-5 text-jade flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mb-6">
        <span className="text-3xl font-bold text-white">{price}</span>
        {priceNote && <span className="text-sm text-silver ml-2">{priceNote}</span>}
      </div>

      <Link
        href={href}
        className={featured ? 'btn-primary text-center justify-center' : 'btn-outline text-center justify-center'}
        aria-label={`Get started with ${title}`}
      >
        Get Started
      </Link>
    </div>
  );
}
