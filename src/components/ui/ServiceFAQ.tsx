'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "How long does the publishing process typically take?",
    answer: "The timeline varies based on the services required, but most manuscripts move from curation to global distribution within 4–6 months. This ensures we maintain the highest editorial and design standards."
  },
  {
    question: "Do I retain the rights to my work?",
    answer: "Absolutely. You retain 100% of the rights to your intellectual property. We are a service provider, not a traditional publisher that takes your rights."
  },
  {
    question: "What is your distribution reach?",
    answer: "We distribute to over 40,000 retail partners worldwide, including Amazon, IngramSpark, Barnes & Noble, and independent bookstores across 150 countries."
  },
  {
    question: "Can you help with marketing and promotion?",
    answer: "While our core focus is on production and distribution, we provide strategic guidance on author branding and can connect you with specialized marketing partners."
  }
];

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceFAQProps {
  items?: FAQItem[];
}

export default function ServiceFAQ({ items = faqs }: ServiceFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-14 bg-parchment relative overflow-hidden bg-noise">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/3">
            <span className="section-tag mb-4">Clarity</span>
            <h2 className="type-h2 font-semibold mb-4 text-balance">
              Common <br className="hidden sm:inline" />
              <span className="gold-gradient-text italic">Inquiries</span>
            </h2>
            <p className="type-body text-slate font-light mb-6">
              Everything you need to know about partnering with Indie Global for your publishing journey.
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-popup-form'))}
              className="btn-outline micro-lift px-6 py-3 text-xs"
            >
              Ask a Question
            </button>
          </div>

          <div className="lg:w-2/3 space-y-4">
            {items.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden transition-all duration-500">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full text-left p-5 md:p-6 flex justify-between items-center group"
                >
                  <span className={`text-lg font-semibold transition-colors duration-300 ${openIndex === i ? 'text-gold' : 'text-navy'}`}>
                    {faq.question}
                  </span>
                  <span className={`text-2xl font-light transition-transform duration-500 ${openIndex === i ? 'rotate-45 text-gold' : 'text-navy/20 group-hover:text-gold'}`}>
                    +
                  </span>
                </button>
                <div 
                  className={`px-8 md:px-12 transition-all duration-500 ease-in-out ${openIndex === i ? 'max-h-96 pb-12 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-xl text-slate font-light leading-relaxed border-t border-navy/5 pt-8">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
