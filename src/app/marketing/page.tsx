import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import GlassCard from '@/components/ui/GlassCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Author Marketing & Promotion | Reach Your Audience',
  description: 'Global marketing strategies for independent authors. We help you find your readers and build your brand.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/marketing',
  },
};

export default function MarketingHubPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'Marketing' }]} />
            
            <AnimatedSection>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Strategic <span className="emerald-gradient-text">Marketing</span>
              </h1>
              <p className="text-lg md:text-xl text-silver max-w-3xl leading-relaxed">
                Finding your audience shouldn't be a mystery. We provide the tools and strategy 
                to launch your book with impact and sustain global sales.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <AnimatedSection>
                <GlassCard
                  title="Author Marketing"
                  description="Complete launch and promotion suites tailored to your genre and audience."
                  href="/marketing/author-marketing"
                  badge="Global Reach"
                  icon={
                    <svg className="w-6 h-6 text-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                    </svg>
                  }
                />
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
