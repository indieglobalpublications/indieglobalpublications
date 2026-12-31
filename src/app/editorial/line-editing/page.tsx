import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Line Editing Services | Enhancing Prose & Flow',
  description: 'Elevate your writing style with professional line editing. We focus on voice, clarity, and the musicality of your prose.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/editorial/line-editing',
  },
};

const tiers = [
  {
    tier: 'Essential',
    title: 'Style Polish',
    description: 'Refine your voice and clarify your prose at the paragraph and sentence level.',
    features: [
      'Clarity & flow optimization',
      'Word choice enhancement',
      'Tone consistency check',
      'Removal of clichés/jargon',
      'Style sheet creation',
    ],
    price: '$0.025',
    priceNote: 'per word',
    href: '/contact',
  },
  {
    tier: 'Standard',
    title: 'Deep Line Edit',
    description: 'A deep dive into sentence structure and stylistic flow for maximum impact.',
    features: [
      'Everything in Essential',
      'Sentence structure restructuring',
      'Rhythm & pacing optimization',
      'Dialogue refinement',
      'Detailed stylistic feedback',
    ],
    price: '$0.035',
    priceNote: 'per word',
    href: '/contact',
    featured: true,
  },
  {
    tier: 'Elite',
    title: 'Executive Style Edit',
    description: 'Our most comprehensive stylistic edit for high-profile manuscripts.',
    features: [
      'Everything in Standard',
      'Two passes of line editing',
      'Author voice consultation',
      'Final consistency audit',
      'Priority support',
    ],
    price: '$0.05',
    priceNote: 'per word',
    href: '/contact',
  },
];

const faqs = [
  {
    question: 'How is line editing different from copyediting?',
    answer: 'Line editing focuses on the "creative" side of writing—the voice, flow, and style. Copyediting focuses on the "technical" side—grammar, punctuation, and consistency.',
  },
  {
    question: 'Will you change my voice?',
    answer: 'Absolutely not. Our goal is to enhance your unique voice and ensure your intent is communicated as clearly and powerfully as possible.',
  },
];

export default function LineEditingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Editorial', href: '/editorial' }, 
              { label: 'Line Editing' }
            ]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Line <span className="emerald-gradient-text">Editing</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Elevate your prose. We focus on the musicality of your writing, ensuring every sentence 
                    resonates with your audience and your unique voice remains the star.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/book_editing_design_illustration.png"
                      alt="Line Editing Services"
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
