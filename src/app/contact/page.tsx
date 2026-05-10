'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';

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
                <h1 className="text-7xl md:text-9xl font-semibold mb-10 leading-tight">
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
                  <p className="text-2xl font-light text-navy">hello@indieglobal.pub</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-gold mb-4">Location</h3>
                  <p className="text-2xl font-light text-navy">London — New York — Global</p>
                </div>
                <div className="pt-10">
                  <div className="flex gap-8">
                    {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                      <a key={social} href="#" className="text-xs font-bold tracking-widest uppercase text-navy/40 hover:text-gold transition-colors">
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="glass-card p-12 md:p-20 border-none relative z-10">
                <form className="space-y-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Your Vision</label>
                    <textarea rows={4} placeholder="Tell us about your manuscript..." className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10 resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full py-6 text-lg">Send Inquiry</button>
                </form>
              </div>
              <div className="absolute top-1/2 right-0 w-[120%] h-[120%] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 -z-10" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
