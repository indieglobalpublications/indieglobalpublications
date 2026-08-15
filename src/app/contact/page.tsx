'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';

export default function ContactPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-32 mb-40">
            <div>
              <header className="mb-20">
                <span className="section-tag mb-8">Get in Touch</span>
                <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
                  Let's Begin Your <br />
                  <span className="brand-gradient-text italic">Legacy</span>
                </h1>
                <p className="text-2xl text-slate font-light leading-relaxed">
                  Your manuscript is a legacy in waiting. Reach out to our team to start your journey 
                  toward a globally published masterpiece.
                </p>
              </header>

              <div className="space-y-12">
                <div>
                  <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-gold mb-4">Inquiries</h3>
                  <p className="text-2xl font-light text-navy">info@indieglobalpublications.com</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-gold mb-4">Location</h3>
                  <p className="text-2xl font-light text-navy">London — New York — Global</p>
                </div>
                <div className="pt-10">
                  <div className="flex gap-8">
                    <a href="https://x.com/Indieglobal19" target="_blank" rel="noopener noreferrer" className="text-xs font-bold tracking-widest uppercase text-navy/40 hover:text-gold transition-colors">
                      Twitter
                    </a>
                    <a href="https://www.instagram.com/indieglobalpublications?igsh=MXRxZ2hvandma2pxNw==" target="_blank" rel="noopener noreferrer" className="text-xs font-bold tracking-widest uppercase text-navy/40 hover:text-gold transition-colors">
                      Instagram
                    </a>
                    <a href="https://www.facebook.com/share/1FVXigAf9q/" target="_blank" rel="noopener noreferrer" className="text-xs font-bold tracking-widest uppercase text-navy/40 hover:text-gold transition-colors">
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
