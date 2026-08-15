'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Book Writing',
    href: '/services/critique',
    children: [
      { label: 'Fiction Writing', href: '/services/critique' },
      { label: 'Novel Writing', href: '/services/critique' },
      { label: 'Fantasy Stories', href: '/services/critique' },
      { label: "Children's Books", href: '/services/critique' },
      { label: 'Comics & Graphic Novels', href: '/services/critique' },
      { label: 'Non-Fiction Writing', href: '/services/editorial' },
      { label: 'Business & Corporate Books', href: '/services/editorial' },
      { label: 'Ebook Production', href: '/services/editorial' },
      { label: 'Autobiographies & Biographies', href: '/services/editorial' },
      { label: 'Memoirs Development', href: '/services/editorial' },
    ],
  },
  {
    label: 'Editing & Production',
    href: '/services/editorial',
    children: [
      { label: 'Master Book Editing', href: '/services/editorial' },
      { label: 'Developmental Editing', href: '/services/editorial' },
      { label: 'Line Editing Options', href: '/services/editorial' },
      { label: 'Meticulous Proofreading', href: '/services/editorial' },
      { label: 'Interior Layout Formatting', href: '/services/formatting' },
      { label: 'Book Cover Design', href: '/services/design' },
      { label: 'Custom Illustrations', href: '/services/design' },
      { label: 'Premium Book Printing', href: '/services/formatting' },
      { label: 'Audiobook Production', href: '/services/editorial' },
    ],
  },
  {
    label: 'Publishing Channels',
    href: '/services/distribution',
    children: [
      { label: 'Self-Publishing Management', href: '/services/distribution' },
      { label: 'Global Publications Layout', href: '/services/distribution' },
      { label: 'Amazon KDP Setup', href: '/services/distribution' },
      { label: 'IngramSpark Distribution', href: '/services/distribution' },
      { label: 'Apple Books Store', href: '/services/distribution' },
      { label: 'Barnes & Noble Press', href: '/services/distribution' },
      { label: 'Google Play Books', href: '/services/distribution' },
      { label: 'Copyright Cataloging', href: '/services/metadata' },
    ],
  },
  {
    label: 'Marketing & Growth',
    href: '/services/marketing',
    children: [
      { label: 'Book Launch Marketing', href: '/services/marketing' },
      { label: 'Author Portfolio Websites', href: '/services/marketing' },
      { label: 'Web Design & Development', href: '/services/marketing' },
      { label: 'Social Media Marketing', href: '/services/marketing' },
      { label: 'Organic Discovery SEO', href: '/services/marketing' },
      { label: 'PR Distribution & Copywriting', href: '/services/marketing' },
    ],
  },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (label: string, hasChildren: boolean) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (hasChildren) {
      setActiveDropdown(label);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 250); // 250ms buffer delay for easy selection
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-parchment shadow-md border-b border-navy/10 transition-all duration-300"
    >
      <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-24 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center group shrink-0" aria-label="Indie Global Publications home">
            <Image
              src="/logo.png"
              alt="Indie Global Publications Logo"
              width={180}
              height={60}
              className="h-16 md:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1 xl:gap-2 mx-2" role="list">
            {navLinks.map((link) => {
              const hasChildren = (link.children?.length ?? 0) > 0;
              const isOpen = activeDropdown === link.label;

              return (
                <li key={link.label} className="relative py-2"
                  onMouseEnter={() => handleMouseEnter(link.label, hasChildren)}
                  onMouseLeave={handleMouseLeave}>
                  <Link
                    href={link.href}
                    className="px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-bold tracking-wider uppercase transition-all duration-300 text-navy/85 hover:text-gold whitespace-nowrap inline-flex items-center gap-1"
                    aria-haspopup={hasChildren}
                    aria-expanded={isOpen}>
                    {link.label}
                    {hasChildren && (
                      <span className={`text-[9px] transition-transform duration-200 ${isOpen ? 'rotate-180 text-gold' : 'text-navy/40'}`}>
                        ▼
                      </span>
                    )}
                  </Link>

                  {/* Dropdown */}
                  {hasChildren && (
                    <div
                      className={`absolute top-full left-0 pt-2 w-64 z-50 transition-all duration-300 transform origin-top-left ${isOpen
                          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                        }`}
                      role="menu"
                      onMouseEnter={() => handleMouseEnter(link.label, hasChildren)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="rounded-2xl border border-navy/10 py-3 !bg-white shadow-2xl shadow-navy/20 z-50">
                        {link.children!.map((child) => (
                          <Link key={child.href} href={child.href}
                            className="flex items-center gap-3 px-5 py-2.5 text-xs font-bold text-navy hover:text-gold hover:bg-navy/5 transition-all duration-150 uppercase tracking-widest"
                            role="menuitem"
                            onClick={() => setActiveDropdown(null)}>
                            <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Link href="/editorial" className="btn-primary text-[10px] px-6 py-3.5 whitespace-nowrap">
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="lg:hidden p-2 rounded-lg text-navy hover:bg-navy/5 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}>
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-current rounded-full transition-transform duration-300 origin-left ${mobileOpen ? 'rotate-45 translate-y-[3px] translate-x-[4px]' : ''}`} />
              <span className={`h-0.5 w-full bg-current rounded-full transition-all duration-300 ${mobileOpen ? 'w-0 opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-current rounded-full transition-transform duration-300 origin-left ${mobileOpen ? '-rotate-45 -translate-y-[3px] translate-x-[4px]' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden py-6 border-t border-navy/5 animate-fade-in max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-navy/5 last:border-0 py-2">
                <Link href={link.href}
                  className="block px-4 py-2 text-sm font-bold uppercase tracking-wider text-navy hover:text-gold transition-colors"
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
                {link.children && link.children.length > 0 && (
                  <div className="pl-6 mt-1 space-y-1 bg-navy/[0.02] py-2 rounded-lg">
                    {link.children.map((child) => (
                      <Link key={child.href} href={child.href}
                        className="block px-4 py-2 text-xs font-bold uppercase tracking-widest text-navy/70 hover:text-gold transition-colors"
                        onClick={() => setMobileOpen(false)}>
                        • {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="px-4 pt-6 pb-2 flex flex-col gap-2">
              <Link href="/editorial" className="btn-primary text-center text-xs tracking-widest uppercase font-bold py-4" onClick={() => setMobileOpen(false)}>
                Start Your Journey
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
