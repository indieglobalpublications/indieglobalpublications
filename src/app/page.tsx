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
import ChatWidget from '@/components/ui/ChatWidget';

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
      <ChatWidget />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy selection:bg-gold/20 selection:text-navy overflow-hidden">

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-gradient-to-br from-espresso-light via-espresso to-espresso-dark bg-noise z-10">
          {/* Decorative Background Elements */}
          <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-gold/10 blur-[120px] rounded-full animate-float" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-parchment/5 blur-[120px] rounded-full animate-float-delayed" />

          <div className="container mx-auto px-6 z-10">
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col justify-center text-left pt-6">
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
        <section className="py-12 border-y border-navy/[0.03]">
          <TrustBar />
        </section>

        {/* Core Services Overview */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
              <div className="lg:col-span-8 flex flex-col items-start">
                <span className="section-tag mb-8">Service Excellence</span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-semibold mb-8 leading-tight">
                  Refined Publishing <br />
                  <span className="brand-gradient-text">for the Modern Author</span>
                </h2>
                <p className="text-2xl text-slate font-light leading-relaxed">
                  We provide the structural integrity and creative brilliance 
                  required to transform your work into a timeless artifact.
                </p>
              </div>
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <Image 
                  src="/img/igp_layout.png" 
                  alt="Indie Global Publications Layout & Formatting" 
                  width={380} 
                  height={380} 
                  className="w-full max-w-xs h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500 rounded-2xl border border-navy/5 bg-white p-2" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 gap-x-12">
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
                <div key={service.title} className="group glass-card p-8 rounded-3xl border border-navy/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="mb-6 overflow-hidden rounded-2xl bg-parchment p-4 border border-navy/5">
                      <Image 
                        src={service.img} 
                        alt={service.title} 
                        width={300} 
                        height={200} 
                        className="w-full h-44 object-contain group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-navy uppercase mb-4 block opacity-80">{service.tag}</span>
                    <h3 className="text-2xl font-semibold mb-4 text-navy">{service.title}</h3>
                    <p className="text-slate font-light leading-relaxed mb-6">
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
        <section className="py-20 bg-navy text-white relative overflow-hidden bg-noise">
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
            <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <span className="section-tag bg-white/5 text-gold border-white/10 mb-8">Unrivaled Scale</span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-semibold mb-8">
                  A Presence Without <br />
                  <span className="brand-gradient-text italic">Boundaries</span>
                </h2>
                <p className="text-xl md:text-2xl text-white/70 font-light max-w-2xl leading-relaxed">
                  We connect your manuscript to a network of 40,000+ retail partners across 
                  150 countries. Your story doesn't just travel; it resonates globally across every major device and store.
                </p>
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <Image 
                  src="/img/igp_distribution.png" 
                  alt="Indie Global Publications Distribution Network Graphic" 
                  width={480} 
                  height={480} 
                  className="w-full max-w-sm h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rounded-3xl bg-white/10 p-4 border border-white/20 backdrop-blur-sm" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-8 border-t border-white/10">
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
        <section className="py-4 bg-white/50 bg-noise border-y border-navy/[0.03]">
          <ProcessSection />
        </section>

        {/* Featured Work / Bookshelf */}
        <section className="py-0">
          <Bookshelf />
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white border-y border-navy/[0.03] relative overflow-hidden bg-noise">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              
              {/* Illustration Column */}
              <div className="lg:col-span-5 flex justify-center">
                <Image 
                  src="/img/author_reviews_illustration.png" 
                  alt="Happy authors review vector illustration" 
                  width={500} 
                  height={500} 
                  className="w-full max-w-md h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" 
                />
              </div>

              {/* Quotes Column */}
              <div className="lg:col-span-7 space-y-12">
                <div>
                  <span className="section-tag mb-6">Author Voices</span>
                  <h2 className="text-4xl sm:text-5xl font-semibold mb-6 text-navy italic">
                    Trusted by <span className="gold-gradient-text not-italic">the Visionaries</span>
                  </h2>
                </div>
                <div className="space-y-12">
                  {testimonials.map((t, i) => (
                    <div key={i} className="group glass-card p-8 rounded-2xl border border-navy/5 shadow-sm hover:shadow-md transition-all">
                      <div className="flex gap-1 text-gold mb-4">
                        {'★'.repeat(5)}
                      </div>
                      <p className="text-xl font-light italic leading-relaxed text-navy/90 mb-6 border-l-2 border-gold/40 pl-6">
                        "{t.quote}"
                      </p>
                      <div className="pl-6">
                        <p className="font-bold text-lg text-navy">{t.author}</p>
                        <p className="text-gold-dark text-xs uppercase tracking-[0.2em] mt-1">{t.role}</p>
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
        <section className="py-28 text-center relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-12 text-navy">
              Ready to <br />
              <span className="gold-gradient-text italic">Make History?</span>
            </h2>
            <p className="text-2xl text-slate max-w-3xl mx-auto mb-12 font-light leading-relaxed">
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

