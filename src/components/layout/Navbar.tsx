'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Manuscript Critique', href: '/services/critique' },
      { label: 'Editing & Proofreading', href: '/services/editorial' },
      { label: 'Cover Design', href: '/services/design' },
      { label: 'Interior Formatting', href: '/services/formatting' },
      { label: 'ISBN & Barcodes', href: '/services/metadata' },
      { label: 'Global Distribution', href: '/services/distribution' },
      { label: 'Author Marketing', href: '/services/marketing' },
    ],
  },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/70 backdrop-blur-2xl border-b border-navy/5 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10" aria-label="Main navigation">
        <div className="flex items-center justify-between h-20 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group" aria-label="Indie Global Publications home">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[360deg]"
              style={{ background: 'var(--color-navy)' }}>
              <span className="text-white font-bold text-base font-serif italic">I</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-sm tracking-tight text-navy">Indie Global</span>
              <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mt-1">Publications</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-4" role="list">
            {navLinks.map((link) => (
              <li key={link.label} className="relative"
                onMouseEnter={() => link.children.length > 0 && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}>
                <Link
                  href={link.href}
                  className={`px-4 py-2 text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                    scrolled ? 'text-navy/60 hover:text-navy' : 'text-navy/40 hover:text-navy'
                  }`}
                  aria-haspopup={link.children && link.children.length > 0}
                  aria-expanded={activeDropdown === link.label}>
                  {link.label}
                </Link>

                {/* Dropdown */}
                {link.children && link.children.length > 0 && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-2xl border border-navy/5 py-4 z-50 bg-white/95 backdrop-blur-2xl shadow-2xl shadow-navy/5"
                    role="menu">
                    {link.children.map((child) => (
                      <Link key={child.href} href={child.href}
                        className="flex items-center gap-3 px-6 py-3 text-xs font-bold text-navy/40 hover:text-navy hover:bg-navy/[0.02] transition-all duration-150 uppercase tracking-widest"
                        role="menuitem">
                        <span className="w-1 h-1 rounded-full bg-gold" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/editorial" className="btn-primary text-[10px] px-8 py-4">
              Get Started
            </Link>
          </div>


          {/* Mobile toggle */}
          <button className="lg:hidden p-2 rounded-lg text-[#C0C0C0] hover:text-white hover:bg-white/5 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}>
            <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t border-white/10">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link href={link.href}
                  className="block px-4 py-3 text-sm font-semibold text-white hover:text-[#00A86B] transition-colors"
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
                {link.children.map((child) => (
                  <Link key={child.href} href={child.href}
                    className="block px-8 py-2 text-sm text-[#C0C0C0] hover:text-white transition-colors"
                    onClick={() => setMobileOpen(false)}>
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="px-4 pt-4 pb-2 flex flex-col gap-2">
              <Link href="/editorial" className="btn-primary text-center text-sm" onClick={() => setMobileOpen(false)}>
                Start Your Journey
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
