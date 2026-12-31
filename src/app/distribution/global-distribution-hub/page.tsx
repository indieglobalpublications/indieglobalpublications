import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Global Book Distribution | 40,000+ Retail Partners',
  description: 'Reach a global audience with our distribution hub. We connect you with 40,000+ retailers including Ingram, Amazon, and Baker & Taylor.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/distribution/global-distribution-hub',
  },
};

const retailers = [
  { name: 'Ingram Content Group', reach: 'Global Wholesaler' },
  { name: 'Amazon (KDP & Central)', reach: 'Global Retailer' },
  { name: 'Baker & Taylor', reach: 'US Library & School Market' },
  { name: 'Barnes & Noble', reach: 'US Retailer' },
  { name: 'Apple Books', reach: 'Global Digital' },
  { name: 'Kobo Writing Life', reach: 'Global Digital' },
  { name: 'Gardners Books', reach: 'UK & Europe Wholesaler' },
  { name: 'Bertrams', reach: 'International Wholesaler' },
  { name: 'Libri', reach: 'Germany & EU' },
  { name: 'Wheelers', reach: 'Australia & NZ' },
  { name: 'Nielsen', reach: 'Global Metadata' },
  { name: 'OverDrive', reach: 'Global Library Digital' },
];

export default function DistributionHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Global Retail Partners',
    itemListElement: retailers.map((r, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: r.name,
      description: r.reach,
    })),
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'Distribution' }]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Global <span className="emerald-gradient-text">Distribution</span> Hub
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Your book, everywhere. We bridge the gap between your manuscript and 40,000+ 
                    retailers, wholesalers, and libraries across 150+ countries.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/global_distribution_illustration.png"
                      alt="Global Book Distribution Hub"
                      width={320}
                      height={220}
                      className="w-full max-w-[260px] h-44 object-contain rounded-xl"
                      priority
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Retail Network</h2>
              <p className="text-silver">A selection of our major global distribution partners.</p>
            </AnimatedSection>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {retailers.map((retailer, index) => (
                <AnimatedSection key={retailer.name} delay={index * 50}>
                  <div className="glass-card p-6 text-center h-full flex flex-col justify-center">
                    <h3 className="text-white font-bold mb-2">{retailer.name}</h3>
                    <p className="text-xs text-jade font-medium tracking-widest uppercase">{retailer.reach}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection className="mt-20 glass-card p-10 text-center border-jade/20">
              <h3 className="text-2xl font-bold mb-6">Unrivaled Market Access</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div>
                  <div className="text-4xl font-bold text-white mb-2">150+</div>
                  <p className="text-sm text-silver">Countries covered</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-2">40k+</div>
                  <p className="text-sm text-silver">Retail points</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-2">24/7</div>
                  <p className="text-sm text-silver">Stock availability</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-6">Ready to reach the world?</h2>
              <p className="text-silver mb-10">
                Join hundreds of successful independent authors who trust Indie Global Publications 
                to manage their international distribution and royalty collection.
              </p>
              <a href="/editorial" className="btn-primary">Start Your Distribution Plan</a>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
