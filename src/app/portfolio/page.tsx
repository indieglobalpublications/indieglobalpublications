'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import Image from 'next/image';

export default function PortfolioPage() {
  const works = [
    { title: 'Pack Rivers', category: 'Fiction / Novel', author: 'Bianca Griso', cover: '/img/1.jpg' },
    { title: 'The Thoughts of a Beautiful Soul', category: 'Inspirational Poetry', author: 'Le\'Treon S. Clea', cover: '/img/2.jpg' },
    { title: 'My 365 Days', category: 'Historical Memoir', author: 'John Quintrell', cover: '/img/3.jpg' },
    { title: 'Nemesis', category: 'Action Thriller', author: 'John Miles', cover: '/img/4.jpg' },
    { title: '100 Names of God', category: 'Daily Devotional', author: 'Christopher D. Hudson', cover: '/img/5.jpg' },
    { title: 'The Silent Echo', category: 'Mystery / Suspense', author: 'Elena Vance', cover: '/img/6.jpg' },
    { title: 'Stellar Horizon', category: 'Sci-Fi / Space', author: 'Marcus Chen', cover: '/img/7.jpg' },
  ];

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6">
          <header className="mb-32 text-center max-w-4xl mx-auto">
            <span className="section-tag mb-8">Featured Work</span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-semibold mb-10 leading-tight">
              A Collection of <br />
              <span className="brand-gradient-text italic">Masterpieces</span>
            </h1>
            <p className="text-2xl text-slate font-light leading-relaxed">
              Explore a curated selection of books we've helped bring to life. 
              Each project is a testament to our commitment to excellence.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-40">
            {works.map((work, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[2/3] rounded-[2rem] overflow-hidden mb-8 glass-card border-none">
                  <Image
                    src={work.cover}
                    alt={work.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-10 text-center backdrop-blur-sm">
                    <div>
                      <p className="text-gold text-xs font-bold tracking-widest uppercase mb-4">{work.category}</p>
                      <h3 className="text-3xl font-semibold text-white mb-4 leading-tight">{work.title}</h3>
                      <p className="text-white/60 font-light italic">by {work.author}</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-navy">{work.title}</h3>
                    <p className="text-slate font-light">{work.category} — {work.author}</p>
                  </div>
                  <span className="text-gold font-bold text-sm tracking-widest uppercase pb-1 border-b border-gold/30">View Case</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
