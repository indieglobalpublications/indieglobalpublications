'use client';

import React from 'react';
import Image from 'next/image';

const books = [
  {
    title: 'The Silent Echo',
    author: 'Elena Vance',
    category: 'Fiction',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
    fallback: 'bg-indigo-900',
  },
  {
    title: 'Stellar Horizon',
    author: 'Marcus Chen',
    category: 'Sci-Fi',
    cover: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800',
    fallback: 'bg-emerald-900',
  },
  {
    title: 'The Hidden Key',
    author: 'Sarah Thorne',
    category: 'Mystery',
    cover: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=800',
    fallback: 'bg-slate-900',
  },
  {
    title: 'Quantum Dreams',
    author: 'David Miller',
    category: 'Non-Fiction',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
    fallback: 'bg-purple-900',
  },
];

const Bookshelf = () => {
  return (
    <section className="py-40 bg-parchment relative bg-noise">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="section-tag mb-8">The Portfolio</span>
            <h2 className="text-6xl md:text-8xl font-semibold mb-8 text-navy">
              Bespoke <span className="gold-gradient-text italic">Creations</span>
            </h2>
            <p className="text-2xl text-slate font-light leading-relaxed">
              A curated selection of narratives we've helped architect for a global audience.
            </p>
          </div>
          <button className="btn-outline">View Collection</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {books.map((book) => (
            <div key={book.title} className="group cursor-pointer performance-safe">
              <div className="relative aspect-[2/3] rounded-[2rem] overflow-hidden transition-all duration-700 group-hover:-translate-y-4">
                {/* Book Shadow */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent z-10" />
                
                <div className={`absolute inset-0 ${book.fallback} flex items-center justify-center p-6 text-center`}>
                   <span className="text-[10px] font-bold text-white/10 uppercase tracking-[0.3em]">{book.title}</span>
                </div>

                <Image
                  src={book.cover}
                  alt={book.title}
                  fill
                  className="object-cover z-20 group-hover:scale-105 transition-transform duration-1000"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                
                {/* Minimal Gloss */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-30" />
              </div>
              
              <div className="mt-10">
                <p className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{book.category}</p>
                <h3 className="text-2xl font-semibold text-navy leading-tight mb-2">{book.title}</h3>
                <p className="text-slate font-light italic">by {book.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bookshelf;
