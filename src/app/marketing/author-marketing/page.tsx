import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ServiceTierCard from '@/components/ui/ServiceTierCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Author Marketing Services | Book Launch & Promotion',
  description: 'Professional book marketing and promotion services. From ARC management to social media campaigns, we help you find your readers.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/marketing/author-marketing',
  },
};

const tiers = [
  {
    tier: 'Launch',
    title: 'Awareness Package',
    description: 'A foundational marketing setup for new authors looking to build initial buzz.',
    features: [
      'Metadata optimization',
      'ARC management setup',
      'Press release template',
      'Social media starter pack',
      'Retailer page optimization',
    ],
    price: '$799',
    priceNote: 'One-time setup',
    href: '/contact',
  },
  {
    tier: 'Growth',
    title: 'Promotion Suite',
    description: 'An active promotion campaign focused on driving initial sales and reviews.',
    features: [
      'Everything in Launch',
      'Paid ad campaign setup',
      'Book blog tour management',
      'Newsletter feature placement',
      'Reviewer outreach (50+)',
    ],
    price: '$1,499',
    priceNote: 'Per campaign',
    href: '/contact',
    featured: true,
  },
  {
    tier: 'Authority',
    title: 'Omnichannel Strategy',
    description: 'Our most comprehensive marketing strategy for high-profile launches.',
    features: [
      'Everything in Growth',
      'Podcast interview booking',
      'Influencer outreach',
      'Video trailer production',
      'Full launch management',
    ],
    price: '$2,999',
    priceNote: 'The Works',
    href: '/contact',
  },
];

export default function MarketingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[
              { label: 'Home', href: '/' }, 
              { label: 'Marketing', href: '/marketing' }, 
              { label: 'Author Marketing' }
            ]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Author <span className="emerald-gradient-text">Marketing</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Connect with your readers. We build and execute data-driven marketing strategies 
                    designed to turn browsers into buyers and authors into household names.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/author_reviews_illustration.png"
                      alt="Author Marketing & Book Launch Strategy"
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
      </main>
      <Footer />
    </>
  );
}
