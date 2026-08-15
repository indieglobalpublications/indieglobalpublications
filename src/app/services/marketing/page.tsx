import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Author Marketing & Branding Services | Indie Global Publications',
  description: 'We help you build an author brand that resonates. Visual identity, launch strategy, and social media promotion tools.',
};

export default function MarketingServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              Author <br />
              <span className="gold-gradient-text italic">Marketing</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              We help you build an author brand that resonates. From visual identity to launch strategy, we prepare you for the spotlight.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: 'Brand Identity', desc: 'Crafting a unique visual and verbal voice that sets you apart as a professional author.' },
              { title: 'Social Media Kit', desc: 'Bespoke graphics and templates for Instagram, Twitter, and TikTok to fuel your promotion.' },
              { title: 'Launch Strategy', desc: 'A data-driven roadmap to ensure your book makes the biggest impact possible upon release.' },
              { title: 'Web Presence', desc: 'Designing minimalist, high-conversion author websites that act as your digital home.' }
            ].map(item => (
              <div key={item.title} className="glass-card p-12 hover:border-gold/30 transition-all performance-safe">
                <h3 className="text-3xl font-semibold mb-6 text-navy">{item.title}</h3>
                <p className="text-lg text-slate font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto py-40">
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
