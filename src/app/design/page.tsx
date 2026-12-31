import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import GlassCard from '@/components/ui/GlassCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Design Services | Covers & Interior Formatting',
  description: 'Professional book cover design and interior formatting. We create visually stunning books that stand out on any shelf.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/design',
  },
};

const designServices = [
  {
    title: 'Cover Design',
    description: 'Bespoke cover art and layout designed to capture attention and communicate your book\'s essence instantly.',
    href: '/design/cover-design',
    badge: 'Visual Impact',
    icon: (
      <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Interior Formatting',
    description: 'Professional typesetting and layout for print and digital formats, ensuring a seamless reading experience.',
    href: '/design/interior-formatting',
    badge: 'Readability',
    icon: (
      <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
  },
];

export default function DesignHubPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'Design' }]} />
            
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h1 className="type-h1 font-bold mb-4">
                    Premium <span className="emerald-gradient-text">Design</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    Visual storytelling that starts from the outside in. From iconic covers to meticulous interior 
                    formatting, we ensure your book is as beautiful as the story it tells.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/igp_cover.png"
                      alt="Book Cover and Interior Design Showcase"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {designServices.map((service, index) => (
                <AnimatedSection key={service.title} delay={index * 100}>
                  <GlassCard {...service} />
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
