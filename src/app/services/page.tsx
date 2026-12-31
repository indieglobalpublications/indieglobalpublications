import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import GlassCard from '@/components/ui/GlassCard';
import { SERVICES_CATALOG } from '@/lib/servicesCatalog';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | Indie Global Publications',
  description: 'Explore our comprehensive suite of publishing services including book writing, editing, design, distribution, and marketing.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/services',
  },
};

const mainServices = [
  {
    title: 'Editorial & Proofreading',
    description: 'Elevate your manuscript with our expert editorial tiers: Critique, Line Editing, Copyediting, and Proofreading.',
    href: '/editorial',
    badge: 'Core Service',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Cover & Interior Design',
    description: 'Award-winning book cover design and precision interior formatting that capture the essence of your story.',
    href: '/design',
    badge: 'Creative',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Global Distribution',
    description: 'Unrivaled distribution to 40,000+ retailers, ensuring your voice resonates on a global scale.',
    href: '/distribution/global-distribution-hub',
    badge: 'Scale',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Author Marketing',
    description: 'Strategic marketing campaigns designed to build your author platform and maximize your book\'s reach.',
    href: '/marketing/author-marketing',
    badge: 'Growth',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
  },
];

const CATEGORIES = [
  'Book Writing',
  'Editing & Production',
  'Publishing Channels',
  'Marketing & Growth',
] as const;

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 text-left">
                  <h1 className="type-h1 font-bold mb-4">
                    Publishing <span className="brand-gradient-text">Excellence</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    A bespoke publishing partner for authors who value quality over compromise. 
                    Explore our core pillars and 33 specialized services below.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/igp_hero.png"
                      alt="Indie Global Publications Publishing Services"
                      width={340}
                      height={220}
                      className="w-full max-w-[280px] h-44 object-contain rounded-xl"
                      priority
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-12 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mainServices.map((service, index) => (
                <AnimatedSection key={service.title} delay={index * 80}>
                  <GlassCard {...service} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* All 33 Services Directory */}
        <section className="py-14 bg-parchment border-t border-navy/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-10">
                <span className="section-tag mb-3">Full Capabilities</span>
                <h2 className="type-h2 font-semibold text-navy">
                  Every Service, <span className="gold-gradient-text italic">Tailored to Your Book</span>
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CATEGORIES.map((category) => {
                const items = SERVICES_CATALOG.filter((s) => s.category === category);
                return (
                  <div key={category} className="glass-card p-6 rounded-2xl border border-navy/5 bg-white">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-navy pb-3 mb-4 border-b border-navy/10">
                      {category}
                    </h3>
                    <ul className="space-y-2" role="list">
                      {items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/services/${item.slug}`}
                            className="flex items-center gap-2 py-1 text-sm text-slate hover:text-gold transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                            <span>{item.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
