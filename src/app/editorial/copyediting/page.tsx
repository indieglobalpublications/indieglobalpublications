import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Copyediting Services | Technical Precision',
  description: 'Ensure technical perfection. Our copyediting focuses on grammar, punctuation, syntax, and consistency throughout your manuscript.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/editorial/copyediting',
  },
};

const tiers = [
  {
    tier: 'Standard',
    title: 'Technical Edit',
    description: 'A thorough technical review to ensure your manuscript is error-free and consistent.',
    features: [
      'Grammar & punctuation',
      'Spelling & syntax check',
      'Fact-checking (basic)',
      'Internal consistency check',
      'Style guide compliance',
    ],
    price: '$0.015',
    priceNote: 'per word',
    href: '/contact',
  },
  {
    tier: 'Premium',
    title: 'Advanced Copyedit',
    description: 'A deep technical edit including extensive fact-checking and consistency auditing.',
    features: [
      'Everything in Standard',
      'Advanced fact-checking',
      'Extensive consistency audit',
      'Style sheet development',
      'Query-heavy feedback',
    ],
    price: '$0.022',
    priceNote: 'per word',
    href: '/contact',
    featured: true,
  },
];

const faqs = [
  {
    question: 'Which style guides do you use?',
    answer: 'We typically use the Chicago Manual of Style (CMOS) for fiction and APA or MLA for non-fiction, but we can adapt to any specific house style guide you require.',
  },
  {
    question: 'Do you check for plagiarism?',
    answer: 'Basic plagiarism checks are included in our Premium tier. We also offer more extensive academic integrity reports upon request.',
  },
];

export default function CopyeditingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Editorial', href: '/editorial' }, 
              { label: 'Copyediting' }
            ]} />
            
            <AnimatedSection>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Copy<span className="emerald-gradient-text">editing</span>
              </h1>
              <p className="text-lg md:text-xl text-silver max-w-3xl leading-relaxed">
                Precision is our priority. We handle the technical heavy lifting, ensuring your manuscript 
                is grammatically flawless and internally consistent from first page to last.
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
