import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Manuscript Critique Services | Structural Book Analysis',
  description: 'Get high-level structural feedback on your book manuscript. Focus on pacing, plot, character development, and market viability.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/editorial/manuscript-critique',
  },
};

const tiers = [
  {
    tier: 'Basic',
    title: 'Developmental Overview',
    description: 'A comprehensive evaluation of your manuscript structure and core story elements.',
    features: [
      'High-level structural report',
      'Plot hole identification',
      'Character arc analysis',
      'Market viability assessment',
      '10-day turnaround',
    ],
    price: '$499',
    priceNote: 'up to 50k words',
    href: '/contact',
  },
  {
    tier: 'Pro',
    title: 'Full Critique & Roadmap',
    description: 'In-depth analysis with a detailed editorial letter and actionable revision roadmap.',
    features: [
      'Everything in Basic',
      'Detailed editorial letter (10+ pages)',
      'Chapter-by-chapter feedback',
      'Pacing & tone evaluation',
      'Follow-up Q&A session',
    ],
    price: '$899',
    priceNote: 'up to 80k words',
    href: '/contact',
    featured: true,
  },
  {
    tier: 'Premium',
    title: 'Critique & Mentor',
    description: 'A deep-dive critique paired with 1-on-1 coaching sessions for intensive revision.',
    features: [
      'Everything in Pro',
      '3 x 1-hour coaching calls',
      'Direct email support (30 days)',
      'Revision plan validation',
      'Priority scheduling',
    ],
    price: '$1,499',
    priceNote: 'up to 100k words',
    href: '/contact',
  },
];

const faqs = [
  {
    question: 'What is a manuscript critique?',
    answer: 'A manuscript critique (also called a structural edit or developmental edit) provides high-level feedback on the big-picture elements of your book, such as plot, pacing, character development, and theme, rather than focusing on grammar or spelling.',
  },
  {
    question: 'When should I get a critique?',
    answer: 'The best time for a critique is after you have completed a full draft but before you move into sentence-level editing. It helps ensure the foundation of your story is strong.',
  },
  {
    question: 'How long does it take?',
    answer: 'Depending on the tier selected and word count, critiques typically take 10-21 business days. Priority scheduling is available in the Premium tier.',
  },
];

export default function ManuscriptCritiquePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Editorial', href: '/editorial' }, 
              { label: 'Manuscript Critique' }
            ]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Manuscript <span className="emerald-gradient-text">Critique</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Transform your draft into a masterpiece. Our structural analysis identifies core strengths and weaknesses, 
                    giving you a clear roadmap to a publishable manuscript.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/igp_hero.png"
                      alt="Manuscript Critique & Structural Analysis"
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {tiers.map((tier, index) => (
                <AnimatedSection key={tier.title} delay={index * 100} className="h-full">
                  <ServiceTierCard {...tier} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <ServiceFAQ items={faqs} />
      </main>
      <Footer />
    </>
  );
}
