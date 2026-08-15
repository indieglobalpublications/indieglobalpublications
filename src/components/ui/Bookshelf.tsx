'use client';

import React, { useRef } from 'react';
import Image from 'next/image';

const books = [
  {
    title: 'Pack Rivers',
    author: 'Bianca Griso',
    category: 'Fiction / Novel',
    cover: '/img/1.jpg',
    gradient: 'from-[#0B1E26] via-[#17303A] to-[#0A1A22]',
    accentColor: 'silver',
    borderColor: 'border-silver/20',
    textColor: 'text-silver',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    )
  },
  {
    title: 'The Thoughts of a Beautiful Soul',
    author: 'Le\'Treon S. Clea',
    category: 'Inspirational Poetry',
    cover: '/img/2.jpg',
    gradient: 'from-[#181125] via-[#241D35] to-[#100B1B]',
    accentColor: 'gold',
    borderColor: 'border-gold/20',
    textColor: 'text-gold',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    title: 'My 365 Days',
    author: 'John Quintrell',
    category: 'Historical Memoir',
    cover: '/img/3.jpg',
    gradient: 'from-[#2E3628] via-[#434F3A] to-[#1E241A]',
    accentColor: 'white',
    borderColor: 'border-white/10',
    textColor: 'text-white/80',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: 'Nemesis',
    author: 'John Miles',
    category: 'Action Thriller',
    cover: '/img/4.jpg',
    gradient: 'from-[#4A150F] via-[#330F0A] to-[#1C0805]',
    accentColor: 'gold',
    borderColor: 'border-gold/20',
    textColor: 'text-gold',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: '100 Names of God',
    author: 'Christopher D. Hudson',
    category: 'Daily Devotional',
    cover: '/img/5.jpg',
    gradient: 'from-[#1E2E4A] via-[#2F4468] to-[#141F32]',
    accentColor: 'gold',
    borderColor: 'border-gold/20',
    textColor: 'text-gold',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
  {
    title: 'The Silent Echo',
    author: 'Elena Vance',
    category: 'Mystery / Suspense',
    cover: '/img/6.jpg',
    gradient: 'from-[#3D0A24] via-[#541235] to-[#250516]',
    accentColor: 'silver',
    borderColor: 'border-silver/20',
    textColor: 'text-silver',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
      </svg>
    )
  },
  {
    title: 'Stellar Horizon',
    author: 'Marcus Chen',
    category: 'Sci-Fi / Space',
    cover: '/img/7.jpg',
    gradient: 'from-[#0F1026] via-[#1D1E42] to-[#0A0A19]',
    accentColor: 'white',
    borderColor: 'border-white/10',
    textColor: 'text-white/80',
    ornament: (
      <svg className="w-10 h-10 opacity-30 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export default function Bookshelf() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = 320; // Width of card + gap
      const scrollOffset = direction === 'left' ? -cardWidth : cardWidth;
      container.scrollBy({
        left: scrollOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-32 bg-gradient-to-b from-espresso-dark to-espresso relative overflow-hidden bg-noise text-white">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-silver/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-20 max-w-4xl mx-auto">
          <span className="px-4 py-2 bg-silver/10 border border-silver/20 text-silver font-sans text-xs md:text-sm tracking-wide rounded mb-6">
            The Portfolio
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
            Our Recent Collections
          </h2>
          <p className="text-lg md:text-xl text-silver/80 font-sans font-light leading-relaxed text-balance">
            Our recent work done by our unique talent pool with various skillsets has made us specialize in several genres for catering to ghostwriting purposes of the clients belonging to various industries.
          </p>
        </div>

        {/* Carousel / Slider Container */}
        <div className="relative group/slider px-4 md:px-12">
          
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-black/45 border border-white/10 hover:border-gold hover:bg-black/75 rounded-full flex items-center justify-center text-white transition-all duration-300 opacity-80 hover:opacity-100 shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-black/45 border border-white/10 hover:border-gold hover:bg-black/75 rounded-full flex items-center justify-center text-white transition-all duration-300 opacity-80 hover:opacity-100 shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Book Rack scrollable area */}
          <div 
            ref={scrollContainerRef}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="flex gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-10 scrollbar-none"
          >
            {books.map((book) => (
              <div 
                key={book.title} 
                className="w-[280px] shrink-0 snap-center group cursor-pointer performance-safe transition-all duration-300"
              >
                {/* Book Model Container */}
                <div className="relative aspect-[2/3] w-full rounded-r-xl overflow-hidden bg-espresso border-y border-r border-white/10 transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)] shadow-xl">
                  
                  {/* Book Cover Image */}
                  <Image
                    src={book.cover}
                    alt={book.title}
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                  
                  {/* Spine shadow overlay */}
                  <div className="absolute top-0 left-0 bottom-0 w-4 bg-gradient-to-r from-black/40 to-transparent z-20 pointer-events-none" />
                  
                  {/* Hover Overlay displaying Title, Category, Author */}
                  <div className="absolute inset-0 bg-navy/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10 backdrop-blur-sm text-center">
                    
                    {/* Top Section: Category & Ornament */}
                    <div className="text-center space-y-3 mt-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold block">
                        {book.category}
                      </span>
                      <div className="text-gold">
                        {book.ornament}
                      </div>
                    </div>

                    {/* Middle Section: Elegant Title */}
                    <div className="text-center px-1 my-auto">
                      <h3 className="font-serif text-lg md:text-xl font-bold uppercase leading-snug tracking-wide text-white">
                        {book.title}
                      </h3>
                    </div>

                    {/* Bottom Section: Author Tag */}
                    <div className="text-center">
                      <div className="w-8 h-[1px] bg-white/20 mx-auto mb-3" />
                      <p className="text-[11px] font-sans font-medium uppercase tracking-[0.15em] text-white/70">
                        by {book.author}
                      </p>
                    </div>

                  </div>

                  {/* High Gloss overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 opacity-60 pointer-events-none z-20" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
