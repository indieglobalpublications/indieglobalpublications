import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ISBN & Metadata Registration Services | Indie Global Publications',
  description: 'The technical backbone of your book. We handle the registrations, barcodes, and metadata data optimization for global discoverability.',
};

export default function MetadataServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              ISBN & <br />
              <span className="gold-gradient-text italic">Metadata</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              The technical backbone of your book. We handle the registrations and data optimization needed for global discoverability.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: 'ISBN Registration', desc: 'Secure unique identifiers for every format of your book (Print, Ebook, Audio).' },
              { title: 'Barcode Generation', desc: 'High-resolution barcodes compliant with global retail standards.' },
              { title: 'BISAC Optimization', desc: 'Strategic categorization to ensure your book appears in the right store sections.' },
              { title: 'Copyright Guidance', desc: 'Assistance in navigating the legal requirements to protect your intellectual property.' }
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
