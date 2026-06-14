'use client';

import { useState } from 'react';

export default function GetInTouchSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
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
          formType: 'get-in-touch',
          ...formData,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to submit message.');
      }

      setIsSubmitted(true);
    } catch (error: any) {
      console.error(error);
      alert(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#FCFBFA] border-t border-gray-100 text-midnight relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5.5xl font-serif font-bold text-espresso mb-12 tracking-tight">
              Get in touch
            </h2>
            
            <div className="space-y-6 max-w-md font-sans">
              {/* Phone */}
              <div className="flex items-center gap-4 py-4 border-b border-gray-200/80">
                <div className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href="tel:+13214476655" className="text-base font-medium text-gray-700 hover:text-black transition-colors">
                  +1 (321) 447-6655
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 py-4 border-b border-gray-200/80">
                <div className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-base font-medium text-gray-700 hover:text-black transition-colors">info@indieglobalpublications.com</span>
              </div>

              {/* Address US */}
              <div className="flex items-center gap-4 py-4 border-b border-gray-200/80">
                <div className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-base font-medium text-gray-700">7901 4th St N STE 24234, St. Petersburg, FL 33702 USA</span>
              </div>

              {/* Address UK */}
              <div className="flex items-center gap-4 py-4 border-b border-gray-200/80">
                <div className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-base font-medium text-gray-700">St Albans Ave, Manchester, UK</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full bg-white p-8 md:p-12 rounded-xl shadow-xl shadow-gray-100/50 border border-gray-100">
            {isSubmitted ? (
              <div className="text-center py-12 animate-fade-in font-sans">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold text-espresso mb-3">Message Sent!</h3>
                <p className="text-gray-600 font-sans font-light mb-6 max-w-md mx-auto">
                  Thank you for reaching out. A representative from Indie Global Publications will be in touch with you shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' });
                  }}
                  className="text-sm font-bold text-gold hover:text-gold/80 uppercase tracking-widest transition-colors font-sans"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 font-sans">
                
                {/* 2-Column Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-espresso tracking-wider mb-1">First Name*</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="e.g. John"
                      className="w-full bg-transparent border-b border-gray-200 py-2.5 text-base text-gray-900 focus:outline-none focus:border-gold transition-colors placeholder-gray-300"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-espresso tracking-wider mb-1">Last Name*</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="e.g. Doe"
                      className="w-full bg-transparent border-b border-gray-200 py-2.5 text-base text-gray-900 focus:outline-none focus:border-gold transition-colors placeholder-gray-300"
                    />
                  </div>
                </div>

                {/* 2-Column Row 2: Email & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-espresso tracking-wider mb-1">Email*</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-transparent border-b border-gray-200 py-2.5 text-base text-gray-900 focus:outline-none focus:border-gold transition-colors placeholder-gray-300"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-espresso tracking-wider mb-1">Phone*</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +1 123 456 7890"
                      className="w-full bg-transparent border-b border-gray-200 py-2.5 text-base text-gray-900 focus:outline-none focus:border-gold transition-colors placeholder-gray-300"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col">
                  <label className="text-xs font-bold text-espresso tracking-wider mb-1">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Publishing Consultation"
                    className="w-full bg-transparent border-b border-gray-200 py-2.5 text-base text-gray-900 focus:outline-none focus:border-gold transition-colors placeholder-gray-300"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label className="text-xs font-bold text-espresso tracking-wider mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your manuscript and vision..."
                    className="w-full bg-transparent border-b border-gray-200 py-2.5 text-base text-gray-900 focus:outline-none focus:border-gold transition-colors resize-none placeholder-gray-300"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-10 py-4 bg-espresso hover:bg-espresso-light hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold text-white font-sans font-bold tracking-widest uppercase transition-all duration-300 rounded shadow-md flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send message</span>
                    )}
                  </button>
                </div>

                <span className="text-[11px] text-gray-500 block leading-relaxed mt-4 border-t border-gray-100 pt-4">
                  By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. You can reply STOP to opt-out of further messaging.
                </span>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
