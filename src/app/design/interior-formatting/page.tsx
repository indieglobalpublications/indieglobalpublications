import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interior Book Formatting | Professional Typesetting',
  description: 'Expert interior formatting for print and digital books. We ensure your manuscript looks professional and provides a perfect reading experience.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/design/interior-formatting',
  },
};

const tiers = [
  {
    tier: 'Digital',
    title: 'E-Book Reflowable',
    description: 'Professional EPUB and Kindle formatting that looks perfect on every device.',
    features: [
      'Reflowable EPUB/MOBI files',
      'Clickable Table of Contents',
      'Optimized image handling',
      'Cross-device testing',
      'Retailer validation',
    ],
    price: '$199',
    priceNote: 'Digital Only',
    href: '/contact',
  },
  {
    tier: 'Universal',
    title: 'Print + Digital Layout',
    description: 'Custom typesetting for print plus reflowable digital formats for a cohesive look.',
    features: [
      'Everything in Digital',
      'Print-ready PDF layout',
      'Custom fonts & flourishes',
      'Drop caps & chapter heads',
      'Bleed & gutter optimization',
    ],
    price: '$449',
    priceNote: 'Print & Digital',
    href: '/contact',
    featured: true,
  },
  {
    tier: 'Artistic',
    title: 'Complex Layout',
    description: 'Bespoke formatting for non-fiction, cookbooks, or image-heavy artistic works.',
    features: [
      'Everything in Universal',
      'Complex tables & sidebars',
      'Integrated illustrations',
      'Fixed-layout EPUB support',
      'Extended revision rounds',
    ],
    price: '$799',
    priceNote: 'Complex Works',
    href: '/contact',
  },
];

const faqs = [
  {
    question: 'What is reflowable vs fixed layout?',
    answer: 'Reflowable layout allows text to adapt to screen size (best for fiction). Fixed layout preserves exact placement of images and text (best for children\'s books or cookbooks).',
  },
  {
    question: 'Can I choose my own fonts?',
    answer: 'Yes, we can use any licensed fonts you provide, or we can recommend a selection of professional book fonts that enhance readability.',
  },
];

export default function InteriorFormattingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Design', href: '/design' }, 
              { label: 'Interior Formatting' }
            ]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Interior <span className="emerald-gradient-text">Formatting</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    The architecture of readability. We meticulously typeset your book to ensure a 
                    distraction-free, professional reading experience across all print and digital platforms.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/igp_layout.png"
                      alt="Interior Book Formatting & Typesetting"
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
