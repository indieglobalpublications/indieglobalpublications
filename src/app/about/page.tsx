import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Our Team | Indie Global Publications',
  description: 'Meet the experts behind Indie Global Publications. Decades of combined experience in editorial, design, and global book distribution.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/about',
  },
};

const team = [
  {
    name: 'Alexandra Sterling',
    role: 'Editorial Director',
    bio: 'Former senior editor at Big Five publishers with 20+ years of experience in developmental editing.',
    expertise: 'Structural Analysis, Voice Enhancement',
  },
  {
    name: 'Marcus Vane',
    role: 'Head of Design',
    bio: 'Award-winning book cover designer known for iconic minimalist aesthetics and market-driven artwork.',
    expertise: 'Visual Strategy, Typography',
  },
  {
    name: 'Sarah Chen',
    role: 'Global Distribution Lead',
    bio: 'Expert in international supply chains and digital rights management, previously at Ingram Content Group.',
    expertise: 'Retail Reach, Rights Management',
  },
];

export default function AboutPage() {
  const personSchemas = team.map((member) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    affiliation: {
      '@type': 'Organization',
      name: 'Indie Global Publications',
    },
  }));

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
            <AnimatedSection>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 text-left">
                  <h1 className="type-h1 font-bold mb-4">
                    Our <span className="brand-gradient-text">Expertise</span>
                  </h1>
                  <p className="type-body text-silver max-w-2xl">
                    We are a global team of publishing veterans dedicated to bringing professional-grade 
                    services to the independent author community.
                  </p>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                    <Image
                      src="/img/author_reviews_illustration.png"
                      alt="Indie Global Publications Team & Authors"
                      width={320}
                      height={220}
                      className="w-full max-w-[260px] h-44 object-contain rounded-xl"
                      priority
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-20 bg-midnight-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {team.map((member, index) => (
                <AnimatedSection key={member.name} delay={index * 100}>
                  <div className="glass-card p-8 h-full flex flex-col">
                    <div className="w-16 h-16 rounded-full bg-emerald-DEFAULT/10 border border-emerald-DEFAULT/20 flex items-center justify-center mb-6">
                      <span className="text-2xl font-serif text-emerald-DEFAULT">{member.name[0]}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-sm text-jade font-medium tracking-widest uppercase mb-4">{member.role}</p>
                    <p className="text-silver text-sm leading-relaxed mb-6 flex-1">{member.bio}</p>
                    <div className="pt-6 border-t border-white/5">
                      <p className="text-xs text-silver/50 uppercase tracking-tighter mb-1">Key Expertise</p>
                      <p className="text-xs font-semibold text-white">{member.expertise}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-silver text-lg leading-relaxed italic">
                "To democratize professional publishing by providing independent authors with the same 
                calibre of editorial, design, and distribution excellence previously reserved for 
                major house contracts."
              </p>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      {personSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
