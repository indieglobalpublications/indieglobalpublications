import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editing & Proofreading Services | Indie Global Publications',
  description: 'Elevate your writing style with our expert editorial tiers: critique, line editing, copyediting, and proofreading.',
};

export default function EditorialServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              Editing & <br />
              <span className="gold-gradient-text italic">Proofreading</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              We provide a critical, empathetic eye to your manuscript, ensuring every word serves your vision and meets the highest industry standards.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: 'Line Editing', desc: 'Detailed focus on the creative use of language, ensuring clarity and impact at every line.' },
              { title: 'Copyediting', desc: 'Technical refinement including grammar, punctuation, and consistency throughout the work.' },
              { title: 'Proofreading', desc: 'The final polish. Eliminating errors and ensuring absolute perfection before publication.' },
              { title: 'Developmental Editing', desc: 'A deep dive into your story’s soul, focusing on big-picture elements like theme and arc.' }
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
