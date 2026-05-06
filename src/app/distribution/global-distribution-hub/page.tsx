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
        <section className="page-hero pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'Distribution' }]} />
            
            <AnimatedSection>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Global <span className="emerald-gradient-text">Distribution</span> Hub
              </h1>
              <p className="text-lg md:text-xl text-[#C0C0C0] max-w-3xl mx-auto leading-relaxed">
                Your book, everywhere. We bridge the gap between your manuscript and 40,000+ 
                retailers, wholesalers, and libraries across 150+ countries.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Retail Network</h2>
              <p className="text-[#C0C0C0]">A selection of our major global distribution partners.</p>
            </AnimatedSection>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {retailers.map((retailer, index) => (
                <AnimatedSection key={retailer.name} delay={index * 50}>
                  <div className="glass-card p-6 text-center h-full flex flex-col justify-center">
                    <h3 className="text-white font-bold mb-2">{retailer.name}</h3>
                    <p className="text-xs text-[#00A86B] font-medium tracking-widest uppercase">{retailer.reach}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection className="mt-20 glass-card p-10 text-center border-[#00A86B]/20">
              <h3 className="text-2xl font-bold mb-6">Unrivaled Market Access</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div>
                  <div className="text-4xl font-bold text-white mb-2">150+</div>
                  <p className="text-sm text-[#C0C0C0]">Countries covered</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-2">40k+</div>
                  <p className="text-sm text-[#C0C0C0]">Retail points</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-2">24/7</div>
                  <p className="text-sm text-[#C0C0C0]">Stock availability</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-6">Ready to reach the world?</h2>
              <p className="text-[#C0C0C0] mb-10">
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
