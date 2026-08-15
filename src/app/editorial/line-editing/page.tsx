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
        <section className="page-hero pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Editorial', href: '/editorial' }, 
              { label: 'Line Editing' }
            ]} />
            
            <AnimatedSection>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Line <span className="emerald-gradient-text">Editing</span>
              </h1>
              <p className="text-lg md:text-xl text-silver max-w-3xl leading-relaxed">
                Elevate your prose. We focus on the musicality of your writing, ensuring every sentence 
                resonates with your audience and your unique voice remains the star.
              </p>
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
