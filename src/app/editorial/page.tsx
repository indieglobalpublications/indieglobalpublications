import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import GlassCard from '@/components/ui/GlassCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editorial Services | Professional Book Editing',
  description: 'Elevate your manuscript with our expert editorial tiers: Critique, Line Editing, Copyediting, and Proofreading.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/editorial',
  },
};

const editorialServices = [
  {
    title: 'Manuscript Critique',
    description: 'High-level structural analysis focused on pacing, plot, character development, and market viability.',
    href: '/editorial/manuscript-critique',
    badge: 'Strategic',
    icon: (
      <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Line Editing',
    description: 'Intensive stylistic editing focusing on voice, flow, and sentence-level clarity to enhance the reading experience.',
    href: '/editorial/line-editing',
    badge: 'Stylistic',
    icon: (
      <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
  },
  {
    title: 'Copyediting',
    description: 'Detailed correction of grammar, syntax, punctuation, and consistency while maintaining your unique voice.',
    href: '/editorial/copyediting',
    badge: 'Technical',
    icon: (
      <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Proofreading',
    description: 'The final quality check for typos, spelling errors, and formatting issues before your book goes to print.',
    href: '/editorial/proofreading',
    badge: 'Final Polish',
    icon: (
      <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
];

export default function EditorialPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Book Editorial Services',
    provider: {
      '@type': 'Organization',
      name: 'Indie Global Publications',
    },
    areaServed: 'Global',
    description: 'Professional editorial services for independent authors, including critique, line editing, copyediting, and proofreading.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Editorial Tiers',
      itemListElement: editorialServices.map((service, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'Editorial' }]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Editorial <span className="brand-gradient-text">Excellence</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Precision-engineered editorial services designed to elevate your manuscript to professional standards. 
                    From structural analysis to the final polish, we ensure your voice resonates globally.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/book_editing_design_illustration.png"
                      alt="Editorial and Manuscript Proofreading Services"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {editorialServices.map((service, index) => (
                <AnimatedSection key={service.title} delay={index * 100}>
                  <GlassCard {...service} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-6">Unsure which tier you need?</h2>
              <p className="text-silver mb-10">
                Our experts can provide a sample edit and recommendation based on your manuscript's current state.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="/contact" className="btn-primary">Request a Sample Edit</a>
                <a href="/faq" className="btn-outline">View Editorial FAQ</a>
              </div>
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
