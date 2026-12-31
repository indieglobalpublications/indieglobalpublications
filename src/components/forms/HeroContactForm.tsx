'use client';

import { useState } from 'react';

export default function HeroContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: 'hero',
          ...formData,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to submit');
      }

      setIsSubmitted(true);
    } catch (error: any) {
      console.error(error);
      alert(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-md bg-white p-10 rounded shadow-2xl border border-gray-100 text-center py-16 animate-fade-in">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-serif font-bold text-espresso mb-3">Thank You!</h3>
        <p className="text-gray-600 font-sans font-light mb-6">
          Your inquiry has been received. Our team will get in touch with you shortly.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', message: '' });
          }}
          className="text-sm font-semibold text-gold hover:text-gold/80 transition-colors uppercase tracking-wider font-sans"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-white p-6 md:p-8 rounded-lg shadow-2xl border border-gray-100 animate-fade-in relative z-10">
      <h2 className="text-espresso font-serif text-2xl font-bold uppercase tracking-wider mb-4 text-center border-b border-gray-100 pb-3">
        Contact Form
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded text-espresso placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all font-sans"
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded text-espresso placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all font-sans"
          />
        </div>
        <div>
          <input
            type="tel"
            placeholder="Phone"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded text-espresso placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all font-sans"
          />
        </div>
        <div>
          <textarea
            placeholder="Your Message"
            rows={3}
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded text-espresso placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all resize-none font-sans"
          ></textarea>
        </div>
        <span className="text-[11px] text-gray-500 block text-center mt-1 leading-relaxed font-sans">
          By submitting, you consent to receive SMS from us.
        </span>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-espresso hover:bg-espresso-light hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold text-white font-sans font-bold tracking-widest uppercase transition-all duration-300 rounded shadow-md flex items-center justify-center gap-2 text-xs md:text-sm"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Submitting...</span>
            </>
          ) : (
            <span>Submit</span>
          )}
        </button>
      </form>
    </div>
  );
}
