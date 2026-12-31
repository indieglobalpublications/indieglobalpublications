'use client';

import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';

export default function ContactPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-24 pb-12 bg-noise">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <header className="mb-8">
                <span className="section-tag mb-4">Get in Touch</span>
                <h1 className="type-h1 font-semibold mb-4">
                  Let&apos;s Begin Your <br />
                  <span className="brand-gradient-text italic">Legacy</span>
                </h1>
                <p className="type-body text-slate font-light">
                  Your manuscript is a legacy in waiting. Reach out to our team to start your journey 
                  toward a globally published masterpiece.
                </p>
              </header>

              <div className="mb-8 rounded-2xl bg-white p-4 border border-navy/10 shadow-sm max-w-sm">
                <Image
                  src="/img/igp_hero.png"
                  alt="Indie Global Publications Consultation"
                  width={360}
                  height={200}
                  className="w-full h-40 object-contain rounded-xl"
                />
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-gold mb-1">Inquiries</h3>
                  <p className="text-lg font-light text-navy">info@indieglobalpublications.com</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-gold mb-1">Location</h3>
                  <p className="text-lg font-light text-navy">London — New York — Global</p>
                </div>
                <div className="pt-2">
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
