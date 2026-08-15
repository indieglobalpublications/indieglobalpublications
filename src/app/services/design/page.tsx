import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bespoke Cover Design Services | Indie Global Publications',
  description: 'We create visual narratives that command attention. Custom book cover design tailored to your genre.',
};

export default function DesignServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              Bespoke <br />
              <span className="gold-gradient-text italic">Cover Design</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              We create visual narratives that command attention. Our covers don't just protect your book; they sell your story.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: 'Custom Art Direction', desc: 'Unique visual concepts tailored to your genre and author brand.' },
              { title: 'Typography Design', desc: 'Hand-picked typefaces that set the mood and ensure readability across all formats.' },
              { title: '3D Mockups', desc: 'High-quality promotional renders for your website and social media marketing.' },
              { title: 'Full Jacket Design', desc: 'Complete front, back, and spine design for hardcover and paperback editions.' }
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
