'use client';

import React from 'react';

export default function TrustBar() {
  return (
    <section className="py-10 bg-white border-y border-navy/5 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <p className="text-navy/40 text-xs font-semibold tracking-[0.2em] uppercase mb-8">
          Trusted Distribution Partners
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-20 opacity-85 hover:opacity-100 transition-opacity duration-300">
          
          {/* Alibris */}
          <div className="flex items-center gap-2 group cursor-pointer" title="Alibris">
            <span className="text-2xl md:text-3xl font-serif font-bold text-neutral-800 tracking-tight">
              alibris
            </span>
            <svg className="w-7 h-7 text-neutral-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              <line x1="6" y1="9" x2="10" y2="9" />
              <line x1="6" y1="12" x2="10" y2="12" />
              <line x1="6" y1="15" x2="10" y2="15" />
              <line x1="14" y1="9" x2="18" y2="9" />
              <line x1="14" y1="12" x2="18" y2="12" />
              <line x1="14" y1="15" x2="18" y2="15" />
            </svg>
          </div>

          {/* Amazon Books */}
          <div className="flex items-center gap-1 group cursor-pointer" title="Amazon Books">
            <div className="flex flex-col items-start leading-none">
              <div className="flex items-baseline">
                <span className="text-2xl md:text-3xl font-sans font-black tracking-tighter text-black">
                  amazon
                </span>
                <span className="text-2xl md:text-3xl font-sans font-light tracking-tight text-neutral-600 ml-1">
                  books
                </span>
              </div>
              {/* Amazon Arrow Smile */}
              <svg className="w-16 h-3 text-[#FF9900] -mt-1 ml-1" viewBox="0 0 100 20" fill="none">
                <path d="M5 5 Q 50 22 90 6" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                <path d="M82 3 L95 7 L88 15 Z" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Google Books */}
          <div className="flex items-center group cursor-pointer" title="Google Books">
            <span className="text-2xl md:text-3xl font-bold tracking-tight">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </span>
            <span className="text-xs font-semibold text-[#4285F4] ml-1 self-end mb-1">
              Books
            </span>
          </div>

          {/* Ingram */}
          <div className="flex items-center group cursor-pointer" title="Ingram">
            <span className="text-2xl md:text-3xl font-extrabold tracking-wider text-[#004B87] uppercase font-sans">
              INGRAM<span className="text-[10px] align-top text-[#004B87] ml-0.5">®</span>
            </span>
          </div>

          {/* Barnes & Noble */}
          <div className="flex flex-col text-left group cursor-pointer leading-none" title="Barnes & Noble">
            <span className="text-base md:text-lg font-serif font-black tracking-widest text-[#004B23] uppercase">
              BARNES
            </span>
            <div className="flex items-center -mt-1">
              <span className="text-sm md:text-base font-serif italic text-[#C59B27] font-bold mr-0.5">
                &amp;
              </span>
              <span className="text-base md:text-lg font-serif font-black tracking-widest text-[#004B23] uppercase">
                NOBLE
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

