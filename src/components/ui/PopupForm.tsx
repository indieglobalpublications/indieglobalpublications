'use client';

import { useState, useEffect } from 'react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  about: string;
}

const SERVICES = [
  'Manuscript Editing',
  'Book Cover Design',
  'Global Distribution',
  'Author Marketing',
  'Full Publishing Package',
  'Not sure yet — need guidance',
];

export default function PopupForm() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    about: '',
  });

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1400);
    const handleOpen = () => {
      setSubmitted(false);
      setVisible(true);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('open-popup-form', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('open-popup-form', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const close = () => setVisible(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return;
    setLoading(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'popup',
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: `Service: ${form.service || 'Not specified'}\nAbout: ${form.about || 'N/A'}`,
        }),
      });
    } catch {
      // Fallback gracefully if mail server is not configured
    }
    setLoading(false);
    setSubmitted(true);
    setTimeout(close, 3200);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex justify-center overflow-y-auto p-3 sm:p-6"
      style={{ background: 'rgba(10,17,40,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className="my-auto"
        style={{
          background: '#FCFBFA',
          border: '1px solid #e5ddd0',
          borderRadius: '16px',
          maxWidth: '500px',
          width: '100%',
          boxShadow: '0 24px 64px rgba(10,17,40,0.22), 0 4px 16px rgba(10,17,40,0.08)',
          animation: 'slideUp .3s cubic-bezier(.22,1,.36,1) both',
          overflow: 'hidden',
        }}
      >
        {/* Top accent stripe */}
        <div style={{ height: '3px', background: 'linear-gradient(90deg, #0A1128 0%, #D4AF37 50%, #0A1128 100%)' }} />

        {submitted ? (
          /* ── Confirmation ── */
          <div style={{ padding: '48px 36px', textAlign: 'center' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '50%',
              background: '#f0f7f2', border: '1px solid #c6e0cc',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2d7a47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-heading)', fontSize: '1.6rem',
              color: '#0A1128', marginBottom: '10px', fontWeight: 600,
            }}>
              We&apos;ll be in touch, {form.name.split(' ')[0]}.
            </h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '320px', margin: '0 auto' }}>
              One of our publishing specialists will reach out within one business day to discuss your project.
            </p>
          </div>
        ) : (
          /* ── Form ── */
          <div>
            {/* Consultant card */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '14px 22px',
              borderBottom: '1px solid #ede8e0',
              background: '#faf7f2',
            }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, #0A1128 0%, #1C2541 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#D4AF37', fontFamily: 'var(--font-heading)',
                fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.03em',
              }}>
                IGP
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0A1128', marginBottom: '2px' }}>
                  Sarah Connell — Senior Publishing Consultant
                </p>
                <p style={{ fontSize: '0.78rem', color: '#9ca3af', lineHeight: 1.4 }}>
                  Indie Global Publications &nbsp;·&nbsp; Usually replies within a few hours
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Close"
                style={{
                  marginLeft: 'auto', background: 'none', border: 'none',
                  cursor: 'pointer', color: '#9ca3af', padding: '4px',
                  borderRadius: '6px', lineHeight: 1, fontSize: '1.1rem',
                  transition: 'color .15s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#374151')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '24px' }}>
              <h2 style={{
                fontFamily: 'var(--font-heading)', fontSize: '1.55rem',
                color: '#0A1128', fontWeight: 600, lineHeight: 1.2, marginBottom: '16px',
              }}>
                Let&apos;s talk about your book
              </h2>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pf-name" style={labelStyle}>Your name</label>
                    <input
                      id="pf-name" name="name" type="text" required
                      value={form.name} onChange={handleChange}
                      placeholder="e.g. Michael Torres"
                      style={inputStyle}
                      onFocus={(e) => applyFocus(e.currentTarget)}
                      onBlur={(e) => removeFocus(e.currentTarget)}
                    />
                  </div>
                  <div>
                    <label htmlFor="pf-phone" style={labelStyle}>Phone number</label>
                    <input
                      id="pf-phone" name="phone" type="tel" required
                      value={form.phone} onChange={handleChange}
                      placeholder="+1 (555) 234-5678"
                      style={inputStyle}
                      onFocus={(e) => applyFocus(e.currentTarget)}
                      onBlur={(e) => removeFocus(e.currentTarget)}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="pf-email" style={labelStyle}>Email address</label>
                  <input
                    id="pf-email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="you@email.com"
                    style={inputStyle}
                    onFocus={(e) => applyFocus(e.currentTarget)}
                    onBlur={(e) => removeFocus(e.currentTarget)}
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="pf-service" style={labelStyle}>What kind of help are you looking for?</label>
                  <select
                    id="pf-service" name="service"
                    value={form.service} onChange={handleChange}
                    style={{ ...inputStyle, color: form.service ? '#0A1128' : '#9ca3af', cursor: 'pointer' }}
                    onFocus={(e) => applyFocus(e.currentTarget)}
                    onBlur={(e) => removeFocus(e.currentTarget)}
                  >
                    <option value="" disabled>Choose a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s} style={{ color: '#0A1128' }}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* About */}
                <div>
                  <label htmlFor="pf-about" style={labelStyle}>
                    A bit about your book{' '}
                    <span style={{ color: '#9ca3af', fontWeight: 400 }}>(optional)</span>
                  </label>
                  <textarea
                    id="pf-about" name="about" rows={2}
                    value={form.about} onChange={handleChange}
                    placeholder="Genre, where you are in the writing process, any specific goals..."
                    style={{ ...inputStyle, resize: 'none', lineHeight: 1.5 }}
                    onFocus={(e) => applyFocus(e.currentTarget)}
                    onBlur={(e) => removeFocus(e.currentTarget)}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading || !form.name || !form.email || !form.phone}
                  className="active:scale-[0.98]"
                  style={{
                    width: '100%', padding: '12px 20px',
                    background: form.name && form.email && form.phone ? '#0A1128' : '#e5e7eb',
                    color: form.name && form.email && form.phone ? '#FCFBFA' : '#9ca3af',
                    border: 'none', borderRadius: '10px',
                    fontSize: '0.9rem', fontWeight: 600,
                    cursor: form.name && form.email && form.phone ? 'pointer' : 'not-allowed',
                    transition: 'background .2s, transform .15s, box-shadow .2s',
                    letterSpacing: '0.01em',
                    marginTop: '4px',
                  }}
                  onMouseEnter={(e) => {
                    if (form.name && form.email && form.phone) {
                      e.currentTarget.style.background = '#1C2541';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(10, 17, 40, 0.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (form.name && form.email && form.phone) {
                      e.currentTarget.style.background = '#0A1128';
                      e.currentTarget.style.boxShadow = 'none';
                    }
                  }}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <span style={{
                        width: '15px', height: '15px', borderRadius: '50%',
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#fff',
                        animation: 'spin .7s linear infinite',
                        display: 'inline-block',
                      }} />
                      Sending your details...
                    </span>
                  ) : (
                    'Request a free consultation'
                  )}
                </button>

                {/* Trust line */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px 14px', paddingTop: '2px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: '#9ca3af' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#6b7280' }}>
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Your info stays private
                  </span>
                  <span style={{ width: '1px', height: '12px', background: '#e5e7eb' }} />
                  <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>No spam, ever</span>
                  <span style={{ width: '1px', height: '12px', background: '#e5e7eb' }} />
                  <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Cancel anytime</span>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(18px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

/* ── Shared styles ── */
const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 500,
  color: '#374151',
  marginBottom: '6px',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 13px',
  border: '1.5px solid #d1cfc9',
  borderRadius: '9px',
  fontSize: '0.875rem',
  color: '#0A1128',
  background: '#fff',
  outline: 'none',
  transition: 'border-color .15s',
  fontFamily: 'var(--font-body)',
};

function applyFocus(el: HTMLElement) {
  (el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).style.borderColor = '#D4AF37';
}
function removeFocus(el: HTMLElement) {
  (el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).style.borderColor = '#d1cfc9';
}
