import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Global Book Distribution Services | Indie Global Publications',
  description: 'Reach readers in over 150 countries through our massive retail network including Amazon, Barnes & Noble, and libraries.',
};

export default function DistributionServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              Global <br />
              <span className="gold-gradient-text italic">Distribution</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              We eliminate the borders of publishing. Reach readers in over 150 countries through our massive retail network.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: '40,000+ Retailers', desc: 'Direct access to Amazon, Barnes & Noble, Indigo, and local retailers worldwide.' },
              { title: 'Global Library Hub', desc: 'Your book in libraries from London to New York via OverDrive and Libby.' },
              { title: 'Print on Demand', desc: 'Global fulfillment ensuring readers receive fresh copies in days, not weeks.' },
              { title: 'Rights Management', desc: 'Expert guidance on ISBNs, copyright, and international royalty structures.' }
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
