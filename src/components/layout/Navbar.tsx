'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavGroup {
  title: string;
  href: string;
  items: NavSubItem[];
}

interface NavLink {
  label: string;
  href: string;
  groups?: NavGroup[];
}

const serviceGroups: NavGroup[] = [
  {
    title: 'Book Writing',
    href: '/services/fiction-writing',
    items: [
      { label: 'Fiction Writing', href: '/services/fiction-writing' },
      { label: 'Novel Writing', href: '/services/novel-writing' },
      { label: 'Fantasy Stories', href: '/services/fantasy-stories' },
      { label: "Children's Books", href: '/services/childrens-books' },
      { label: 'Comics & Graphic Novels', href: '/services/comics-graphic-novels' },
      { label: 'Non-Fiction Writing', href: '/services/non-fiction-writing' },
      { label: 'Business & Corporate Books', href: '/services/business-corporate-books' },
      { label: 'Ebook Production', href: '/services/ebook-production' },
      { label: 'Autobiographies & Biographies', href: '/services/autobiographies-biographies' },
      { label: 'Memoirs Development', href: '/services/memoirs-development' },
    ],
  },
  {
    title: 'Editing & Production',
    href: '/services/master-book-editing',
    items: [
      { label: 'Master Book Editing', href: '/services/master-book-editing' },
      { label: 'Developmental Editing', href: '/services/developmental-editing' },
      { label: 'Line Editing Options', href: '/services/line-editing-options' },
      { label: 'Meticulous Proofreading', href: '/services/meticulous-proofreading' },
      { label: 'Interior Layout Formatting', href: '/services/interior-layout-formatting' },
      { label: 'Book Cover Design', href: '/services/book-cover-design' },
      { label: 'Custom Illustrations', href: '/services/custom-illustrations' },
      { label: 'Premium Book Printing', href: '/services/premium-book-printing' },
      { label: 'Audiobook Production', href: '/services/audiobook-production' },
    ],
  },
  {
    title: 'Publishing Channels',
    href: '/services/self-publishing-management',
    items: [
      { label: 'Self-Publishing Management', href: '/services/self-publishing-management' },
      { label: 'Global Publications Layout', href: '/services/global-publications-layout' },
      { label: 'Amazon KDP Setup', href: '/services/amazon-kdp-setup' },
      { label: 'IngramSpark Distribution', href: '/services/ingramspark-distribution' },
      { label: 'Apple Books Store', href: '/services/apple-books-store' },
      { label: 'Barnes & Noble Press', href: '/services/barnes-noble-press' },
      { label: 'Google Play Books', href: '/services/google-play-books' },
      { label: 'Copyright Cataloging', href: '/services/copyright-cataloging' },
    ],
  },
  {
    title: 'Marketing & Growth',
    href: '/services/book-launch-marketing',
    items: [
      { label: 'Book Launch Marketing', href: '/services/book-launch-marketing' },
      { label: 'Author Portfolio Websites', href: '/services/author-portfolio-websites' },
      { label: 'Web Design & Development', href: '/services/web-design-development' },
      { label: 'Social Media Marketing', href: '/services/social-media-marketing' },
      { label: 'Organic Discovery SEO', href: '/services/organic-discovery-seo' },
      { label: 'PR Distribution & Copywriting', href: '/services/pr-distribution-copywriting' },
    ],
  },
];

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    groups: serviceGroups,
  },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolling(true);
      } else {
        setIsScrolling(false);
      }

      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 220);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const shouldHide = isScrolling && !mobileOpen && !activeDropdown;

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
      className={`fixed top-0 left-0 right-0 z-50 bg-parchment shadow-md border-b border-navy/10 transition-all duration-300 ${
        shouldHide ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-20 py-3">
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
          <ul className="hidden lg:flex items-center gap-2 xl:gap-4 mx-4" role="list">
            {navLinks.map((link) => {
              const hasChildren = (link.groups?.length ?? 0) > 0;
              const isOpen = activeDropdown === link.label;

              return (
                <li key={link.label} className="relative py-2"
                  onMouseEnter={() => handleMouseEnter(link.label, hasChildren)}
                  onMouseLeave={handleMouseLeave}>
                  <Link
                    href={link.href}
                    className="px-3 xl:px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 text-navy/85 hover:text-gold whitespace-nowrap inline-flex items-center gap-1.5"
                    aria-haspopup={hasChildren}
                    aria-expanded={isOpen}>
                    {link.label}
                    {hasChildren && (
                      <span className={`text-[9px] transition-transform duration-200 ${isOpen ? 'rotate-180 text-gold' : 'text-navy/40'}`}>
                        ▼
                      </span>
                    )}
                  </Link>

                  {/* Mega-menu Dropdown */}
                  {hasChildren && (
                    <div
                      className={`fixed top-20 left-1/2 -translate-x-1/2 pt-3 w-[920px] max-w-[94vw] z-50 transition-all duration-300 transform origin-top ${isOpen
                          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                        }`}
                      role="menu"
                      onMouseEnter={() => handleMouseEnter(link.label, hasChildren)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="rounded-2xl border border-navy/10 p-6 !bg-white shadow-2xl shadow-navy/20 z-50">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                          {link.groups!.map((group) => (
                            <div key={group.title} className="space-y-2">
                              <Link
                                href={group.href}
                                onClick={() => setActiveDropdown(null)}
                                className="flex items-center justify-between pb-2 border-b border-navy/10 text-xs font-bold uppercase tracking-widest text-navy hover:text-gold transition-colors"
                              >
                                <span>{group.title}</span>
                                <span className="text-gold text-[10px]">→</span>
                              </Link>
                              <ul className="space-y-1 pt-1" role="list">
                                {group.items.map((item) => (
                                  <li key={item.label}>
                                    <Link
                                      href={item.href}
                                      className="flex items-center gap-2 py-1.5 text-[11px] font-medium text-navy/80 hover:text-gold hover:translate-x-1 transition-all duration-150"
                                      role="menuitem"
                                      onClick={() => setActiveDropdown(null)}
                                    >
                                      <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
                                      <span>{item.label}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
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
                {link.groups && link.groups.length > 0 && (
                  <div className="pl-4 mt-2 space-y-4 bg-navy/[0.02] py-3 px-3 rounded-lg">
                    {link.groups.map((group) => (
                      <div key={group.title}>
                        <Link
                          href={group.href}
                          className="block px-2 py-1 text-xs font-bold uppercase tracking-widest text-gold-dark hover:text-gold transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {group.title}
                        </Link>
                        <div className="mt-1 space-y-1 pl-2 border-l border-gold/30">
                          {group.items.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="block px-2 py-1 text-xs font-medium text-navy/75 hover:text-gold transition-colors"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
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
