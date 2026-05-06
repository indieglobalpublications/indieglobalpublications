'use client';

import React from 'react';

const TrustBar = () => {
  const logos = [
    { name: 'Amazon KDP', icon: 'A' },
    { name: 'IngramSpark', icon: 'I' },
    { name: 'Barnes & Noble', icon: 'B' },
    { name: 'Apple Books', icon: '' },
    { name: 'Google Play', icon: 'G' },
  ];

  return (
    <section className="py-12 bg-parchment border-y border-plum/5 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <p className="text-plum/30 text-xs font-semibold tracking-[0.2em] uppercase mb-8">
          Trusted Distribution Partners
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-700">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-4 group cursor-default performance-safe">
              <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center text-xl font-bold text-navy group-hover:text-gold group-hover:bg-navy transition-all duration-300">
                {logo.icon}
              </div>
              <span className="text-sm font-bold tracking-widest text-navy uppercase">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
