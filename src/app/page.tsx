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
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36 pb-20 bg-gradient-to-br from-espresso-light via-espresso to-espresso-dark bg-noise z-10">
          {/* Decorative Background Elements */}
          <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-gold/10 blur-[120px] rounded-full animate-float" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-parchment/5 blur-[120px] rounded-full animate-float-delayed" />

          <div className="container mx-auto px-6 z-10">
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col justify-center text-left">
                  <div className="inline-block self-start mb-6">
                    <span className="px-4 py-2 bg-silver/10 border border-silver/20 text-silver font-sans text-xs md:text-sm tracking-wide rounded">
                      Ensuring Worldwide Publication of your Stories
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight text-balance">
                    Publish Your Book Over Renowned Platforms through our Book Publishing Services
                  </h1>
                  <p className="text-silver/80 text-base md:text-lg font-sans font-light mb-8 leading-relaxed">
                    There are hundreds of thousands of writers who have poured their heart and soul into writing a manuscript, but book publishing companies reject them for some odd reasons. We provide solutions for all those aspiring authors at <span className="text-white font-medium">Indie Global Publications</span> to address the multi-faceted 'strange reasons' that are blocking them from actualizing their dreams. Our company of professional book publishers helps aspiring writers make their mark and earn the reputation they deserve.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button className="px-8 py-4 bg-white text-midnight hover:bg-silver hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-sans font-semibold tracking-wider rounded uppercase text-xs md:text-sm shadow-lg">
                      Get a Quote
                    </button>
                    <button className="px-8 py-4 bg-white text-midnight hover:bg-silver hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-sans font-semibold tracking-wider rounded uppercase text-xs md:text-sm shadow-lg">
                      Live Chat
                    </button>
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
        <section className="py-20 border-y border-navy/[0.03]">
          <TrustBar />
        </section>

        {/* Core Services Overview */}
        <section className="py-40 relative">
          <div className="container mx-auto px-6">
            <div className="flex flex-col items-start mb-32 max-w-4xl">
              <span className="section-tag mb-8">Service Excellence</span>
              <h2 className="text-6xl md:text-8xl font-semibold mb-10 leading-tight">
                Refined Publishing <br />
                <span className="brand-gradient-text">for the Modern Author</span>
              </h2>
              <p className="text-2xl text-slate font-light leading-relaxed">
                We provide the structural integrity and creative brilliance 
                required to transform your work into a timeless artifact.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-24 gap-x-16">
              {[
                {
                  title: 'Editorial Rigor',
                  desc: 'Precision formatting and critical editing designed to elevate your narrative to its highest potential.',
                  tag: 'Quality First'
                },
                {
                  title: 'Visionary Design',
                  desc: 'Bespoke cover art and interior layouts that capture the essence of your story with absolute clarity.',
                  tag: 'Award Winning'
                },
                {
                  title: 'Global Influence',
                  desc: 'Unrivaled distribution to 40,000+ retailers, ensuring your voice resonates on a global scale.',
                  tag: 'Unmatched Reach'
                },
                {
                  title: 'Prestige Formatting',
                  desc: 'Exquisite typesetting and interior layouts that ensure your book is as beautiful to read as it is to hold.',
                  tag: 'Interior Artistry'
                },
                {
                  title: 'Metadata & ISBN Setup',
                  desc: 'Complete registration, barcode generation, and search optimization to make your book discoverable instantly.',
                  tag: 'Complete Setup'
                },
                {
                  title: 'Author Marketing',
                  desc: 'Strategic campaign design and premium promotional assets crafted to build your brand and connect with readers.',
                  tag: 'Promotional Suite'
                }
              ].map((service) => (
                <div key={service.title} className="group cursor-default">
                  <span className="text-xs font-bold tracking-widest text-navy uppercase mb-6 block opacity-80">{service.tag}</span>
                  <h3 className="text-3xl font-semibold mb-6 text-navy">{service.title}</h3>
                  <p className="text-xl text-slate font-light leading-relaxed mb-10">
                    {service.desc}
                  </p>
                  <div className="h-[1px] w-full bg-navy/5 group-hover:bg-gold transition-colors duration-700" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-40 bg-navy text-white relative overflow-hidden bg-noise">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1000 500">
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="white" />
              </pattern>
              <rect width="1000" height="500" fill="url(#grid)" />
            </svg>
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col items-center text-center mb-32">
              <span className="section-tag bg-white/5 text-gold border-white/10 mb-8">Unrivaled Scale</span>
              <h2 className="text-6xl md:text-8xl font-semibold mb-12">
                A Presence Without <br />
                <span className="brand-gradient-text italic">Boundaries</span>
              </h2>
              <p className="text-2xl text-white/60 font-light max-w-3xl">
                We connect your manuscript to a network of 40,000+ retail partners across 
                150 countries. Your story doesn't just travel; it resonates.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { label: 'Retail Partners', value: '40K+' },
                { label: 'Countries Served', value: '150+' },
                { label: 'Annual Readers', value: '2M+' },
                { label: 'Distribution Points', value: 'Global' }
              ].map((stat) => (
                <div key={stat.label} className="text-center group">
                  <div className="text-5xl md:text-7xl font-semibold text-gold mb-4 transition-transform group-hover:scale-110 duration-500">{stat.value}</div>
                  <div className="text-xs font-bold tracking-[0.3em] uppercase text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Process */}
        <section className="py-40 bg-white/50 bg-noise border-y border-navy/[0.03]">
          <ProcessSection />
        </section>

        {/* Featured Work / Bookshelf */}
        <section className="py-40">
          <Bookshelf />
        </section>

        {/* Testimonials */}
        <section className="py-40 bg-white border-y border-navy/[0.03] relative overflow-hidden bg-noise">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-32 items-center">
              <div>
                <span className="section-tag mb-12">Author Voices</span>
                <h2 className="text-6xl md:text-8xl font-semibold mb-12 text-navy italic">
                  Trusted by <br />
                  <span className="gold-gradient-text not-italic">the Visionaries</span>
                </h2>
                <p className="text-2xl text-slate font-light leading-relaxed">
                  Join a curated community of authors who have redefined 
                  success through our premium publishing framework.
                </p>
              </div>
              <div className="space-y-24">
                {testimonials.map((t, i) => (
                  <div key={i} className="group">
                    <p className="text-3xl font-light italic leading-relaxed text-navy/90 mb-12 border-l-2 border-gold/30 pl-10">
                      {t.quote}
                    </p>
                    <div className="pl-10">
                      <p className="font-bold text-xl text-navy">{t.author}</p>
                      <p className="text-gold-dark text-xs uppercase tracking-[0.2em] mt-2">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <ServiceFAQ />

        {/* Final CTA */}
        <section className="py-60 text-center relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="text-7xl md:text-9xl font-semibold mb-12 text-navy">
              Ready to <br />
              <span className="gold-gradient-text italic">Make History?</span>
            </h2>
            <p className="text-2xl text-slate max-w-3xl mx-auto mb-20 font-light leading-relaxed">
              Your manuscript is a legacy in waiting. Let’s build it together.
            </p>
            <button className="btn-primary text-lg px-16 py-7">
              Start Your Journey
            </button>
          </div>
        </section>

        {/* Get in Touch Section */}
        <GetInTouchSection />

      </main>
      <Footer />
    </>
  );
}

