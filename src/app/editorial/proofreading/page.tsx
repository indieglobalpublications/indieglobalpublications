import Image from 'next/image';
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
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Editorial', href: '/editorial' }, 
              { label: 'Proofreading' }
            ]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Proof<span className="emerald-gradient-text">reading</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Zero errors. That is our standard. Our meticulous proofreaders provide the final 
                    layer of security, ensuring your book is polished to perfection and ready for the world.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/book_editing_design_illustration.png"
                      alt="Meticulous Proofreading Services"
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
