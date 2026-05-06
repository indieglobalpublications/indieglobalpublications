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
      className={`glass-card p-8 relative overflow-hidden flex flex-col ${
        featured ? 'border-[#00A86B]/40 ring-1 ring-[#00A86B]/20' : ''
      }`}
    >
      {featured && (
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #00A86B, #00d488)' }} />
      )}

      {featured && (
        <span className="service-badge mb-4 self-start">Most Popular</span>
      )}

      <span className="text-xs font-semibold tracking-widest uppercase text-[#C0C0C0]/60 mb-2">{tier}</span>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-[#C0C0C0] text-sm leading-relaxed mb-6">{description}</p>

      <ul className="space-y-3 mb-8 flex-1" role="list">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-[#C0C0C0]">
            <svg className="w-5 h-5 text-[#00A86B] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mb-6">
        <span className="text-3xl font-bold text-white">{price}</span>
        {priceNote && <span className="text-sm text-[#C0C0C0] ml-2">{priceNote}</span>}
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
