import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interior Book Formatting & Typesetting | Indie Global Publications',
  description: 'Precision engineering for your text. We ensure your book looks flawless on every device and in print.',
};

export default function FormattingServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              Interior <br />
              <span className="gold-gradient-text italic">Formatting</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              Precision engineering for your text. We ensure your book looks flawless on every device and in every printed format.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: 'Ebook Reflow', desc: 'Dynamic layouts optimized for Kindle, Apple Books, and Kobo devices.' },
              { title: 'Print Typesetting', desc: 'Elegant typography and spacing for high-quality physical editions.' },
              { title: 'Complex Layouts', desc: 'Expert handling of images, charts, and specialized formatting for non-fiction.' },
              { title: 'Accessibility Compliance', desc: 'Ensuring your content is accessible to all readers through clean digital structure.' }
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
