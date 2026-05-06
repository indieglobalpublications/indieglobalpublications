'use client';

import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 40000, suffix: '+', label: 'Retail Partners' },
  { value: 150, suffix: '+', label: 'Countries Reached' },
  { value: 500, suffix: '+', label: 'Authors Served' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted = count >= 1000 ? `${(count / 1000).toFixed(count >= target ? 0 : 0).replace(/\.0$/, '')}k` : count.toString();
  const display = count >= 1000 ? `${Math.floor(count / 1000)},${String(count % 1000).padStart(3, '0')}` : count.toString();

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-white">
      {display}
      <span className="text-[#00A86B]">{suffix}</span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="relative py-20 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a132a 0%, #101D42 50%, #0a132a 100%)' }}>
      {/* Decorative emerald line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16" style={{ background: 'linear-gradient(180deg, transparent, #00A86B)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <div className="mt-2 text-sm font-medium text-[#C0C0C0] tracking-wide">{stat.label}</div>
              <div className="mt-3 mx-auto w-8 h-0.5 rounded-full bg-[#00A86B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
