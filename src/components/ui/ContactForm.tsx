'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Manuscript Critique',
    vision: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: 'contact-page',
          ...formData,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to submit inquiry.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="relative">
        <div className="glass-card p-12 md:p-20 border-none relative z-10 text-center animate-fade-in">
          <div className="w-20 h-20 bg-jade/10 text-jade rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-4xl font-serif font-bold text-navy mb-6">Inquiry Received</h3>
          <p className="text-xl text-slate font-light leading-relaxed max-w-lg mx-auto mb-10">
            Thank you, <span className="font-semibold text-navy">{formData.name}</span>. We've received your request to start working on your book and will get back to you within 24 hours.
          </p>
          <button 
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', service: 'Manuscript Critique', vision: '' });
            }}
            className="btn-outline px-8 py-3 text-sm font-medium"
          >
            Submit Another Inquiry
          </button>
        </div>
        <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] bg-gold/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 -z-10" />
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="glass-card p-12 md:p-20 border-none relative z-10">
        <div className="mb-12">
          <h3 className="text-3xl font-semibold text-navy mb-4 font-serif">Start Your Project</h3>
          <p className="text-slate font-light">Tell us about your manuscript and we'll help you choose the right path.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-10">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
              {error}
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label htmlFor="form-name" className="text-[10px] font-bold tracking-widest uppercase text-slate">Full Name *</label>
              <input 
                id="form-name"
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe" 
                required
                className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10" 
              />
            </div>
            <div className="space-y-4">
              <label htmlFor="form-email" className="text-[10px] font-bold tracking-widest uppercase text-slate">Email Address *</label>
              <input 
                id="form-email"
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com" 
                required
                className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10" 
              />
            </div>
          </div>
          <div className="space-y-4">
            <label htmlFor="form-service" className="text-[10px] font-bold tracking-widest uppercase text-slate">Service of Interest</label>
            <select 
              id="form-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors text-navy/60"
            >
              <option value="Manuscript Critique">Manuscript Critique</option>
              <option value="Full Editorial Package">Full Editorial Package</option>
              <option value="Cover & Interior Design">Cover & Interior Design</option>
              <option value="Global Distribution">Global Distribution</option>
              <option value="Marketing Suite">Marketing Suite</option>
            </select>
          </div>
          <div className="space-y-4">
            <label htmlFor="form-vision" className="text-[10px] font-bold tracking-widest uppercase text-slate">Your Vision</label>
            <textarea 
              id="form-vision"
              name="vision"
              value={formData.vision}
              onChange={handleChange}
              rows={4} 
              placeholder="Tell us about your book..." 
              className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10 resize-none" 
            />
          </div>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn-primary w-full py-6 text-lg justify-center items-center disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Send Inquiry'}
          </button>
        </form>
      </div>
      <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] bg-gold/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 -z-10" />
    </div>
  );
}
