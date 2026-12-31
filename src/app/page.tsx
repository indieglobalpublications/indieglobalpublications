import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AnimatedSection from '@/components/ui/AnimatedSection';
import TrustBar from '@/components/ui/TrustBar';
import ProcessSection from '@/components/ui/ProcessSection';
import Bookshelf from '@/components/ui/Bookshelf';
import CustomCursor from '@/components/ui/CustomCursor';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import HeroContactForm from '@/components/forms/HeroContactForm';
import GetInTouchSection from '@/components/ui/GetInTouchSection';
import ActionCTA from '@/components/ui/ActionCTA';

export const metadata = {
  title: 'Indie Global Publications | From Manuscript to Masterpiece',
  description: 'Premium formatting, cover design, and global distribution services for independent authors. Your journey to becoming a published author starts here.',
};

export default function Home() {
  const testimonials = [
    {
      quote: "Indie Global transformed my rough draft into a professional bestseller. Their attention to detail is unmatched.",
      author: "Sarah J. Williams",
      role: "Bestselling Novelist"
    },
    {
      quote: "The distribution network they provide gave my book reach I never thought possible. Highly recommended!",
      author: "James Robert",
      role: "Non-Fiction Author"
    }
  ];

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy selection:bg-gold/20 selection:text-navy overflow-hidden">

        {/* Hero Section — 100% viewport fit (8pt grid, 60-30-10) */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20 pb-8 lg:pt-24 lg:pb-10 bg-gradient-to-br from-espresso-light via-espresso to-espresso-dark bg-noise z-10">
          {/* Decorative Background Elements */}
          <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-gold/10 blur-[120px] rounded-full animate-float" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-parchment/5 blur-[120px] rounded-full animate-float-delayed" />

          <div className="container mx-auto px-6 z-10">
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col justify-center text-left">
                  <div className="inline-block self-start mb-4">
                    <span className="px-4 py-1.5 bg-silver/10 border border-gold/30 text-gold font-sans text-xs tracking-wider uppercase rounded-full">
                      Ensuring Worldwide Publication of your Stories
                    </span>
                  </div>
                  <h1 className="type-h1 font-serif font-bold text-white mb-4 text-balance">
                    Publish Your Book Over Renowned Platforms through our Book Publishing Services
                  </h1>
                  <p className="text-silver/85 text-sm md:text-base font-sans font-light mb-6 leading-relaxed max-w-2xl">
                    There are hundreds of thousands of writers who have poured their heart and soul into writing a manuscript, but book publishing companies reject them for some odd reasons. We provide solutions for all those aspiring authors at <span className="text-white font-medium">Indie Global Publications</span> to address the multi-faceted &apos;strange reasons&apos; that are blocking them from actualizing their dreams. Our company of professional book publishers helps aspiring writers make their mark and earn the reputation they deserve.
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <ActionCTA action="popup" className="micro-lift px-7 py-3.5 bg-gold text-navy hover:bg-gold-dark hover:text-white font-sans font-semibold tracking-wider rounded uppercase text-xs md:text-sm shadow-lg">
                      Get a Quote
                    </ActionCTA>
                    <ActionCTA action="chat" className="micro-lift px-7 py-3.5 bg-white text-midnight hover:bg-silver/20 hover:text-white border border-white/20 font-sans font-semibold tracking-wider rounded uppercase text-xs md:text-sm shadow-lg">
                      Live Chat
                    </ActionCTA>
                  </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
                  <HeroContactForm />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="py-8 border-y border-navy/[0.03]">
          <TrustBar />
        </section>

        {/* Core Services Overview */}
        <section className="py-14 relative">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <div className="grid lg:grid-cols-12 gap-8 items-center mb-10">
                <div className="lg:col-span-8 flex flex-col items-start">
                  <span className="section-tag mb-4">Service Excellence</span>
                  <h2 className="type-h2 font-semibold mb-4">
                    Refined Publishing <br />
                    <span className="brand-gradient-text">for the Modern Author</span>
                  </h2>
                  <p className="type-body text-slate font-light max-w-2xl">
                    We provide the structural integrity and creative brilliance 
                    required to transform your work into a timeless artifact.
                  </p>
                </div>
                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <Image 
                    src="/img/igp_layout.png" 
                    alt="Indie Global Publications Layout & Formatting" 
                    width={280} 
                    height={280} 
                    className="w-full max-w-[220px] h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500 rounded-2xl border border-navy/5 bg-white p-2" 
                  />
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Editorial Rigor',
                  desc: 'Precision formatting and critical editing designed to elevate your narrative to its highest potential.',
                  tag: 'Quality First',
                  img: '/img/igp_layout.png'
                },
                {
                  title: 'Visionary Cover Design',
                  desc: 'Bespoke cover art and interior layouts that capture the essence of your story with absolute clarity.',
                  tag: 'Award Winning',
                  img: '/img/igp_cover.png'
                },
                {
                  title: 'Global Distribution',
                  desc: 'Unrivaled distribution to 40,000+ retailers, ensuring your voice resonates on a global scale.',
                  tag: 'Unmatched Reach',
                  img: '/img/igp_distribution.png'
                },
              ].map((service) => (
                <div key={service.title} className="group glass-card p-6 rounded-2xl border border-navy/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="mb-4 overflow-hidden rounded-xl bg-parchment p-3 border border-navy/5">
                      <Image 
                        src={service.img} 
                        alt={service.title} 
                        width={260} 
                        height={160} 
                        className="w-full h-32 object-contain group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <span className="text-[11px] font-bold tracking-widest text-navy uppercase mb-2 block opacity-80">{service.tag}</span>
                    <h3 className="type-h3 font-semibold mb-2 text-navy">{service.title}</h3>
                    <p className="text-sm text-slate font-light leading-relaxed mb-4">
                      {service.desc}
                    </p>
                  </div>
                  <div className="h-[2px] w-full bg-navy/5 group-hover:bg-gold transition-colors duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-14 bg-navy text-white relative overflow-hidden bg-noise">
          {/* Custom Banner Pattern Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
            <Image 
              src="/img/igp_background.png" 
              alt="Indie Global Background Pattern" 
              fill 
              className="object-cover" 
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <AnimatedSection>
              <div className="grid lg:grid-cols-12 gap-8 items-center mb-10">
                <div className="lg:col-span-7 flex flex-col items-start text-left">
                  <span className="section-tag bg-white/5 text-gold border-white/10 mb-4">Unrivaled Scale</span>
                  <h2 className="type-h2 font-semibold mb-4 text-white">
                    A Presence Without <br />
                    <span className="brand-gradient-text italic">Boundaries</span>
                  </h2>
                  <p className="type-body text-white/75 font-light max-w-2xl">
                    We connect your manuscript to a network of 40,000+ retail partners across 
                    150 countries. Your story doesn't just travel; it resonates globally across every major device and store.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center">
                  <Image 
                    src="/img/igp_distribution.png" 
                    alt="Indie Global Publications Distribution Network Graphic" 
                    width={360} 
                    height={360} 
                    className="w-full max-w-[280px] h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rounded-2xl bg-white/10 p-3 border border-white/20 backdrop-blur-sm" 
                  />
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
              {[
                { label: 'Retail Partners', value: '40K+' },
                { label: 'Countries Served', value: '150+' },
                { label: 'Annual Readers', value: '2M+' },
                { label: 'Distribution Points', value: 'Global' }
              ].map((stat) => (
                <div key={stat.label} className="text-center group">
                  <div className="text-4xl md:text-5xl font-semibold text-gold mb-2 transition-transform group-hover:scale-110 duration-500">{stat.value}</div>
                  <div className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Process */}
        <section className="py-2 bg-white/50 bg-noise border-y border-navy/[0.03]">
          <ProcessSection />
        </section>

        {/* Featured Work / Bookshelf */}
        <section className="py-0">
          <Bookshelf />
        </section>

        {/* Testimonials */}
        <section className="py-14 bg-white border-y border-navy/[0.03] relative overflow-hidden bg-noise">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              
              {/* Illustration Column */}
              <div className="lg:col-span-5 flex justify-center">
                <Image 
                  src="/img/author_reviews_illustration.png" 
                  alt="Happy authors review vector illustration" 
                  width={380} 
                  height={380} 
                  className="w-full max-w-[320px] h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" 
                />
              </div>

              {/* Quotes Column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="section-tag mb-4">Author Voices</span>
                  <h2 className="type-h2 font-semibold mb-2 text-navy italic">
                    Trusted by <span className="gold-gradient-text not-italic">the Visionaries</span>
                  </h2>
                </div>
                <div className="space-y-6">
                  {testimonials.map((t, i) => (
                    <div key={i} className="group glass-card p-6 rounded-2xl border border-navy/5 shadow-sm hover:shadow-md transition-all">
                      <div className="flex gap-1 text-gold mb-2">
                        {'★'.repeat(5)}
                      </div>
                      <p className="text-base md:text-lg font-light italic leading-relaxed text-navy/90 mb-4 border-l-2 border-gold/40 pl-4">
                        "{t.quote}"
                      </p>
                      <div className="pl-4">
                        <p className="font-bold text-base text-navy">{t.author}</p>
                        <p className="text-gold-dark text-xs uppercase tracking-[0.2em] mt-0.5">{t.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQs */}
        <ServiceFAQ />

        {/* Final CTA */}
        <section className="py-16 text-center relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <AnimatedSection>
              <h2 className="type-h1 font-semibold mb-4 text-navy">
                Ready to <br />
                <span className="gold-gradient-text italic">Make History?</span>
              </h2>
              <p className="type-body text-slate max-w-2xl mx-auto mb-8 font-light">
                Your manuscript is a legacy in waiting. Let’s build it together.
              </p>
              <ActionCTA action="popup" className="btn-primary micro-lift text-sm px-10 py-4">
                Start Your Journey
              </ActionCTA>
            </AnimatedSection>
          </div>
        </section>

        {/* Get in Touch Section */}
        <GetInTouchSection />

      </main>
      <Footer />
    </>
  );
}

