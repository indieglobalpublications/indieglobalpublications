'use client';

import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Submit',
    description: 'Send us your manuscript. Our experts provide an initial assessment and roadmap.',
  },
  {
    number: '02',
    title: 'Refine',
    description: 'Professional editing, formatting, and custom cover design to make your book shine.',
  },
  {
    number: '03',
    title: 'Publish',
    description: 'We handle the technical setup for Amazon KDP, IngramSpark, and more.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Your book is live! We help you reach global audiences with strategic marketing.',
  },
];

const ProcessSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-parchment">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="section-tag mb-4">Our Methodology</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-plum">
            The <span className="amber-gradient-text">Publishing Journey</span>
          </h2>
          <p className="text-plum/60 max-w-2xl mx-auto">
            From initial concept to global distribution, we demystify every step of the process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber/20 to-transparent -translate-y-12" />
          
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              <div className="glass-card p-8 h-full flex flex-col items-center text-center bg-white/60">
                <div className="w-16 h-16 rounded-2xl bg-amber/10 border border-amber/20 flex items-center justify-center mb-6 group-hover:bg-amber/20 group-hover:border-amber/40 transition-all duration-300">
                  <span className="text-2xl font-bold text-amber">{step.number}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-plum">{step.title}</h3>
                <p className="text-plum/70 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
