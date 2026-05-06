import Link from 'next/link';

interface GlassCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

export default function GlassCard({ title, description, href, icon, badge }: GlassCardProps) {
  return (
    <Link href={href} className="glass-card block p-8 group relative overflow-hidden" aria-label={`Learn more about ${title}`}>
      {/* Emerald glow on hover */}
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle, rgba(0,168,107,0.15) 0%, transparent 70%)' }} />

      <div className="relative z-10">
        {badge && <span className="service-badge mb-4 inline-block">{badge}</span>}
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
          style={{ background: 'rgba(0,168,107,0.15)', border: '1px solid rgba(0,168,107,0.25)' }}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00A86B] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-[#C0C0C0] text-sm leading-relaxed mb-4">{description}</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A86B] group-hover:gap-3 transition-all duration-300">
          Learn More
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
