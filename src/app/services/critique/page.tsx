import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import ContactForm from '@/components/ui/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Manuscript Critique Services | Structural Book Analysis | Indie Global Publications',
  description: 'A professional high-level evaluation of your manuscript\'s strengths, weaknesses, and market potential.',
};

export default function CritiqueServicePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 max-w-4xl">
            <span className="section-tag mb-8">Service Deep-Dive</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              Manuscript <br />
              <span className="gold-gradient-text italic">Critique</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              A professional high-level evaluation of your manuscript's strengths, weaknesses, and market potential.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-20 mb-40">
            {[
              { title: 'Structural Analysis', desc: 'Evaluating the core architecture of your story, from pacing to plot points.' },
              { title: 'Character Arc Review', desc: 'Ensuring your protagonists and antagonists have depth, growth, and compelling motivations.' },
              { title: 'Market Positioning', desc: 'Analyzing how your work fits within current industry trends and reader expectations.' },
              { title: 'Actionable Roadmap', desc: 'A clear, step-by-step guide on how to proceed with your revisions.' }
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
