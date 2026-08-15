import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import CoverUploadForm from '@/components/forms/CoverUploadForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Cover Design Services | Iconic & Bespoke Artwork',
  description: 'Iconic book cover design tailored to your genre. We create bespoke artwork that captures attention and drives sales.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/design/cover-design',
  },
};

const tiers = [
  {
    tier: 'Essential',
    title: 'E-Book Only',
    description: 'High-impact digital cover design optimized for Amazon Kindle, Apple Books, and more.',
    features: [
      'Bespoke digital cover art',
      'Optimized for retailers',
      '3D mockups included',
      'Two revision rounds',
      '7-day turnaround',
    ],
    price: '$299',
    priceNote: 'Digital Only',
    href: '#contact',
  },
  {
    tier: 'Professional',
    title: 'Full Wrap (Print + Digital)',
    description: 'A complete print-ready wrap (front, back, spine) plus digital optimized assets.',
    features: [
      'Everything in Essential',
      'Full print-ready PDF wrap',
      'IngramSpark & KDP specs',
      'Custom back cover blurb layout',
      'Social media asset pack',
    ],
    price: '$599',
    priceNote: 'Print & Digital',
    href: '#contact',
    featured: true,
  },
  {
    tier: 'Executive',
    title: 'Premium Brand Package',
    description: 'Complete visual identity for your book, including custom illustration or photography.',
    features: [
      'Everything in Professional',
      'Custom illustration/photography',
      'Hardcover & dust jacket specs',
      'Audiobook cover (ACX)',
      'A+ Content marketing assets',
    ],
    price: '$999',
    priceNote: 'The Works',
    href: '#contact',
  },
];

const faqs = [
  {
    question: 'Do I own the rights to my cover?',
    answer: 'Yes, upon final payment, all commercial rights to the cover design are transferred to you. We only retain the right to showcase the work in our portfolio.',
  },
  {
    question: 'Can I provide my own images?',
    answer: 'Absolutely. If you have specific high-resolution (300dpi) imagery or illustrations you want us to use, you can submit them via our specification form.',
  },
];

export default function CoverDesignPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Design', href: '/design' }, 
              { label: 'Cover Design' }
            ]} />
            
            <AnimatedSection>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Cover <span className="emerald-gradient-text">Design</span>
              </h1>
              <p className="text-lg md:text-xl text-silver max-w-3xl leading-relaxed">
                They say don't judge a book by its cover, but everyone does. We ensure yours makes 
                an unforgettable first impression, blending artistic excellence with market strategy.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
              {tiers.map((tier, index) => (
                <AnimatedSection key={tier.title} delay={index * 100} className="h-full">
                  <ServiceTierCard {...tier} />
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection>
              <div id="contact" className="pt-20 border-t border-white/5">
                <CoverUploadForm />
              </div>
            </AnimatedSection>
          </div>
        </section>

        <ServiceFAQ items={faqs} />
      </main>
      <Footer />
    </>
  );
}
