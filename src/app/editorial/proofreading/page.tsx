import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proofreading Services | Final Quality Check',
  description: 'The final polish before publication. We catch remaining typos, spelling errors, and formatting issues to ensure a professional finish.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/editorial/proofreading',
  },
};

const tiers = [
  {
    tier: 'Final Pass',
    title: 'Standard Proofread',
    description: 'A meticulous final check for typos and minor errors before your book goes to print.',
    features: [
      'Typos & spelling check',
      'Punctuation review',
      'Grammar double-check',
      'Basic formatting check',
      'Quick turnaround',
    ],
    price: '$0.008',
    priceNote: 'per word',
    href: '/contact',
    featured: true,
  },
  {
    tier: 'Total Polish',
    title: 'Comprehensive Proofread',
    description: 'Our most detailed final review, ensuring zero errors across text and layout.',
    features: [
      'Everything in Standard',
      'Layout & typesetting audit',
      'Cross-reference validation',
      'Final consistency check',
      'Certificate of excellence',
    ],
    price: '$0.012',
    priceNote: 'per word',
    href: '/contact',
  },
];

const faqs = [
  {
    question: 'Is proofreading the same as editing?',
    answer: 'No. Proofreading is the absolute final stage of the editorial process. It is meant to catch minor errors that may have slipped through previous rounds of editing. It is not for major stylistic or structural changes.',
  },
  {
    question: 'What formats do you proofread?',
    answer: 'We can proofread in MS Word (Track Changes), PDF (for layout checks), or directly within your typesetting software if required.',
  },
];

export default function ProofreadingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Editorial', href: '/editorial' }, 
              { label: 'Proofreading' }
            ]} />
            
            <AnimatedSection>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Proof<span className="emerald-gradient-text">reading</span>
              </h1>
              <p className="text-lg md:text-xl text-silver max-w-3xl leading-relaxed">
                Zero errors. That is our standard. Our meticulous proofreaders provide the final 
                layer of security, ensuring your book is polished to perfection and ready for the world.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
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
