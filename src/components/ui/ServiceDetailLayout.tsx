import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ActionCTA from '@/components/ui/ActionCTA';
import ContactForm from '@/components/ui/ContactForm';
import type { ServiceFeature } from '@/lib/servicesCatalog';

interface ServiceDetailLayoutProps {
  badge?: string;
  title: string;
  highlight?: string;
  description: string;
  features: ServiceFeature[];
  category?: string;
  imageSrc?: string;
  imageAlt?: string;
  seoParagraphs?: string[];
}

export default function ServiceDetailLayout({
  badge = 'Service Deep-Dive',
  title,
  highlight,
  description,
  features,
  category,
  imageSrc = '/img/book_editing_design_illustration.png',
  imageAlt,
  seoParagraphs,
}: ServiceDetailLayoutProps) {
  const fullTitle = highlight ? `${title} ${highlight}` : title;

  const defaultSeoParagraphs = [
    `At Indie Global Publications, our ${fullTitle.toLowerCase()} service is engineered for independent authors who refuse to compromise on craft, presentation, or global reach. Every project is paired with dedicated publishing specialists who follow Chicago Manual of Style benchmarks, industry-standard retail specifications, and transparent milestone reviews.`,
    `Whether you are preparing your debut manuscript or scaling an established author backlist, you retain 100% of your intellectual property, copyright, and net royalties. Our workflow bridges creative excellence with commercial discoverability across 40,000+ retailers in 150+ countries.`,
  ];

  const paragraphs = seoParagraphs && seoParagraphs.length > 0 ? seoParagraphs : defaultSeoParagraphs;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: fullTitle,
    serviceType: category || 'Book Publishing Services',
    description,
    provider: {
      '@type': 'Organization',
      name: 'Indie Global Publications',
      url: 'https://www.indieglobalpublications.com',
    },
    areaServed: 'Worldwide',
  };

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-24 pb-12 bg-noise">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate/70">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
            {category && (
              <>
                <span>/</span>
                <span className="text-navy/60">{category}</span>
              </>
            )}
          </nav>

          {/* Hero Header with Visual — aligned at 100% screen */}
          <AnimatedSection>
            <header className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="section-tag mb-4">{badge}</span>
                <h1 className="type-h1 font-semibold mb-4 text-navy">
                  {title}{' '}
                  {highlight && <span className="gold-gradient-text italic">{highlight}</span>}
                </h1>
                <p className="type-body text-slate font-light max-w-2xl mb-6">
                  {description}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <ActionCTA
                    action="popup"
                    className="micro-lift px-7 py-3.5 bg-navy text-white hover:bg-navy-light font-sans font-semibold tracking-wider rounded uppercase text-xs shadow-md"
                  >
                    Request a Quote
                  </ActionCTA>
                  <ActionCTA
                    action="chat"
                    className="micro-lift px-7 py-3.5 bg-white text-navy border border-navy/15 hover:border-gold font-sans font-semibold tracking-wider rounded uppercase text-xs shadow-sm"
                  >
                    Live Chat
                  </ActionCTA>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm rounded-2xl bg-white p-4 border border-navy/10 shadow-xl">
                  <Image
                    src={imageSrc}
                    alt={imageAlt || `${fullTitle} — Indie Global Publications`}
                    width={420}
                    height={320}
                    className="w-full h-56 md:h-64 object-contain rounded-xl"
                    priority
                  />
                </div>
              </div>
            </header>
          </AnimatedSection>

          {/* 4-Card Feature Grid */}
          <AnimatedSection delay={80}>
            <div className="grid md:grid-cols-2 gap-6 mb-14">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="glass-card p-6 rounded-2xl border border-navy/5 hover:border-gold/30 transition-all performance-safe"
                >
                  <h2 className="type-h3 font-semibold mb-2 text-navy">{item.title}</h2>
                  <p className="text-sm md:text-base text-slate font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* SEO & Editorial Overview Section */}
          <AnimatedSection delay={120}>
            <section className="mb-14 rounded-2xl bg-white border border-navy/10 p-6 md:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <span className="type-label text-gold-dark">Why Indie Global Publications</span>
                  <h2 className="type-h2 font-semibold text-navy">
                    How Our {fullTitle} <span className="gold-gradient-text italic">Elevates Your Book</span>
                  </h2>
                  {paragraphs.map((p, idx) => (
                    <p key={idx} className="type-body text-slate font-light">
                      {p}
                    </p>
                  ))}
                </div>
                <div className="lg:col-span-4 bg-parchment rounded-xl p-6 border border-navy/5 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-navy mb-2">Included Standards</h3>
                  {[
                    '100% Author Rights & Royalties',
                    'Dedicated Publishing Consultant',
                    'Global Retail & Print Compliance',
                    'Transparent Milestone Reviews',
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-2.5 text-sm text-navy/85">
                      <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </AnimatedSection>

          {/* Compact Contact Section */}
          <AnimatedSection delay={150}>
            <div className="max-w-3xl mx-auto py-8">
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
