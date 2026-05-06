import Link from 'next/link';

const silos = [
  {
    title: 'Editorial',
    links: [
      { label: 'Manuscript Critique', href: '/editorial/manuscript-critique' },
      { label: 'Line Editing', href: '/editorial/line-editing' },
      { label: 'Copyediting', href: '/editorial/copyediting' },
      { label: 'Proofreading', href: '/editorial/proofreading' },
    ],
  },
  {
    title: 'Design',
    links: [
      { label: 'Cover Design', href: '/design/cover-design' },
      { label: 'Interior Formatting', href: '/design/interior-formatting' },
    ],
  },
  {
    title: 'Distribution',
    links: [
      { label: 'Global Distribution Hub', href: '/distribution/global-distribution-hub' },
    ],
  },
  {
    title: 'Marketing',
    links: [
      { label: 'Author Marketing', href: '/marketing/author-marketing' },
    ],
  },
];

const locales = [
  { label: 'United States', href: '/us' },
  { label: 'United Kingdom', href: '/uk' },
];

export default function Footer() {
  return (
    <footer className="bg-navy py-20 relative overflow-hidden bg-noise">
      <div className="absolute inset-0 bg-gold/[0.02] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-20">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-4 mb-8 group" aria-label="Indie Global Publications">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[360deg]"
                style={{ background: 'var(--color-white)', color: 'var(--color-navy)' }}>
                <span className="font-bold text-base font-serif italic">I</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm tracking-tight text-white">Indie Global</span>
                <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mt-1">Publications</span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-xs">
              A premium publishing house dedicated to the art of global storytelling. 
              We empower authors through architectural integrity and creative brilliance.
            </p>
            <div className="flex items-center gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a key={social} href="#" aria-label={`Follow on ${social}`}
                  className="text-white/20 hover:text-gold transition-colors duration-300">
                  <span className="text-[10px] font-bold tracking-widest uppercase">{social}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Silo link columns */}
          {silos.map((silo) => (
            <div key={silo.title} className="lg:col-span-1">
              <h3 className="text-white font-bold text-[10px] tracking-[0.2em] uppercase mb-8">{silo.title}</h3>
              <ul className="space-y-4" role="list">
                {silo.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className="text-white/40 text-xs hover:text-white transition-colors duration-300 tracking-wide">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-white/20">
          <p>© {new Date().getFullYear()} Indie Global Publications</p>
          <div className="flex items-center gap-10">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
