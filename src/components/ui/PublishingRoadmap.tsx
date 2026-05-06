'use client';

import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    title: 'Curation',
    desc: 'We review your manuscript for artistic merit and market potential.',
    icon: '✦'
  },
  {
    title: 'Refinement',
    desc: 'Bespoke editing and structural alignment to perfect your voice.',
    icon: '✧'
  },
  {
    title: 'Architecture',
    desc: 'Interior design and cover art crafted with structural brilliance.',
    icon: '◇'
  },
  {
    title: 'Manifestation',
    desc: 'Global distribution to 40,000+ retailers across 150 countries.',
    icon: '◆'
  }
];

export default function PublishingRoadmap() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / (rect.height + viewportHeight)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="py-60 relative overflow-hidden bg-noise">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-40">
          <span className="section-tag mb-8">The Lifecycle</span>
          <h2 className="text-6xl md:text-8xl font-semibold mb-12">
            The Journey to <span className="gold-gradient-text italic">Permanence</span>
          </h2>
          <p className="text-2xl text-slate font-light max-w-3xl mx-auto">
            From the first spark of an idea to a globally distributed masterpiece. 
            Our process is as rigorous as it is creative.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* SVG Connector Path */}
          <svg className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-10" viewBox="0 0 100 400" preserveAspectRatio="none">
            <path
              d="M50 0 C50 100, 50 100, 50 400"
              fill="none"
              stroke="var(--color-navy)"
              strokeWidth="0.5"
            />
            <path
              d="M50 0 C50 100, 50 100, 50 400"
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="1"
              strokeDasharray="400"
              strokeDashoffset={400 - (scrollProgress * 400)}
            />
          </svg>

          <div className="space-y-40">
            {steps.map((step, i) => (
              <div key={step.title} className={`flex items-center gap-20 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col text-center md:text-left relative`}>
                <div className="flex-1 space-y-6">
                  <span className="text-[10px] font-bold tracking-[0.4em] text-gold uppercase">{step.icon} Step 0{i + 1}</span>
                  <h3 className="text-4xl font-semibold text-navy">{step.title}</h3>
                  <p className="text-xl text-slate font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                
                {/* Visual Node */}
                <div className="relative z-10">
                  <div className={`w-24 h-24 rounded-full border border-navy/5 flex items-center justify-center transition-all duration-700 ${scrollProgress > (i / steps.length) ? 'bg-navy text-white' : 'bg-white text-navy'}`}>
                    <span className="text-2xl font-serif italic">{i + 1}</span>
                  </div>
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
