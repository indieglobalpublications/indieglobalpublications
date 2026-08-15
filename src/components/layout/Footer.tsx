import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5 font-sans relative overflow-hidden bg-noise">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 z-10 relative">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand Logo & Tagline */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="flex items-center mb-6 group" aria-label="Indie Global Publications">
              <Image 
                src="/logo.png" 
                alt="Indie Global Publications Logo" 
                width={180} 
                height={60} 
                className="h-16 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              Indie Global Publications: Where Every Aspiring Author's Dream Takes Flight.
            </p>
            {/* Trustpilot Widget mock */}
            <div className="flex items-center gap-2 border border-white/10 px-4 py-2 rounded-lg bg-white/5 mb-8">
              <span className="text-jade text-2xl font-bold">★</span>
              <span className="text-white font-sans font-bold tracking-tight text-base">Trustpilot</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/indieglobalpublications?igsh=MXRxZ2hvandma2pxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 hover:bg-gold/10 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1FVXigAf9q/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Facebook"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 hover:bg-gold/10 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href="https://x.com/Indieglobal19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on X (Twitter)"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 hover:bg-gold/10 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-base mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-3" role="list">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-base mb-6 tracking-wide">Services</h3>
            <ul className="space-y-3" role="list">
              <li>
                <Link href="/services/critique" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Manuscript Critique
                </Link>
              </li>
              <li>
                <Link href="/services/editorial" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Editing & Proofreading
                </Link>
              </li>
              <li>
                <Link href="/services/design" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Cover Design
                </Link>
              </li>
              <li>
                <Link href="/services/formatting" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Interior Formatting
                </Link>
              </li>
              <li>
                <Link href="/services/metadata" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  ISBN & Barcodes
                </Link>
              </li>
              <li>
                <Link href="/services/distribution" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Global Distribution
                </Link>
              </li>
              <li>
                <Link href="/services/marketing" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm block">
                  Author Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-base mb-6 tracking-wide">Get in Touch</h3>
            <div className="space-y-4">
              
              {/* Address */}
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <svg className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>7901 4th St N STE 24234, St. Petersburg, FL 33702</span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+13214476655" className="hover:text-white transition-colors">
                  +1 (321) 447-6655
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@indieglobalpublications.com" className="hover:text-white transition-colors">
                  info@indieglobalpublications.com
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Copyright and Legal Links */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm font-light">
          <div>
            Copyright © 2026 <span className="text-gray-400 hover:text-white transition-colors duration-300 font-normal">Indie Global Publications</span>. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/terms-and-condition" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
