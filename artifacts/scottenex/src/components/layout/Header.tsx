import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronMark } from '../ui/ChevronMark';
import { MagneticButton } from '../ui/MagneticButton';
import { Menu, X } from 'lucide-react';

const SERVICE_LINKS = [
  { href: '/services/web-development/', label: 'Web Development', desc: 'Marketing sites, ecommerce, and custom web platforms.' },
  { href: '/services/mobile-app-development/', label: 'Mobile Apps', desc: 'Native and cross platform apps for iOS and Android.' },
  { href: '/services/software-development/', label: 'Software Development', desc: 'Custom frontend and backend engineering.' },
  { href: '/services/database-solutions/', label: 'Database Solutions', desc: 'Schema design, migration, and managed data stores.' },
  { href: '/services/cloud-solutions/', label: 'Cloud Solutions', desc: 'Architecture and managed hosting across major clouds.' },
  { href: '/services/ai-solutions/', label: 'AI Solutions', desc: 'Automation, agentic systems, and applied machine learning.' },
  { href: '/services/digital-marketing/', label: 'Digital Marketing', desc: 'Search, content, and paid programs built for visibility.' },
];

export function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[var(--paper)] border-b border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-1)] rounded-sm">
            <ChevronMark className="w-8 h-8" />
            <span className="font-sans font-bold text-2xl tracking-tight">
              <span className="text-[var(--ink)]">Scotte</span>
              <span className="text-[var(--accent-1)]">nex</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location === '/' ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>Home</Link>
            <Link href="/about-us/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location.startsWith('/about-us') ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>About Us</Link>
            
            <div className="group relative py-8">
              <Link href="/services/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location.startsWith('/services') ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>Services</Link>
              
              {/* Mega Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-screen max-w-4xl bg-[var(--surface)] border border-[var(--line)] shadow-xl rounded-xl p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-4">
                {SERVICE_LINKS.map(link => (
                  <Link key={link.href} href={link.href} className="block p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-[var(--line)] group/item">
                    <div className="font-sans font-semibold text-[var(--ink)] mb-1 group-hover/item:text-[var(--accent-1)] transition-colors">{link.label}</div>
                    <div className="text-sm text-[var(--muted-text)]">{link.desc}</div>
                  </Link>
                ))}
                <div className="col-span-2 mt-4 pt-4 border-t border-[var(--line)] flex justify-end">
                  <Link href="/services/" className="text-sm font-sans font-semibold text-[var(--accent-1)] hover:text-[var(--accent-2)] transition-colors">View all services →</Link>
                </div>
              </div>
            </div>

            <Link href="/portfolio/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location.startsWith('/portfolio') ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>Portfolio</Link>
            <Link href="/blog/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location.startsWith('/blog') ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>Blog</Link>
            <Link href="/careers/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location.startsWith('/careers') ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>Careers</Link>
            <Link href="/contact-us/" className={`text-sm font-sans font-semibold transition-colors hover:text-[var(--accent-1)] ${location.startsWith('/contact-us') ? 'text-[var(--accent-1)]' : 'text-[var(--ink)]'}`}>Contact Us</Link>
          </nav>

          <div className="hidden lg:block">
            <Link href="/pricing/" className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[var(--ink)] text-[var(--inverse)] font-sans font-semibold text-sm transition-colors hover:bg-gray-800">
              Get a Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-[var(--ink)]"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[60] bg-[var(--ink)] text-[var(--inverse)] transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex items-center justify-between p-6">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <ChevronMark className="w-8 h-8" />
            <span className="font-sans font-bold text-2xl tracking-tight">
              <span className="text-[var(--inverse)]">Scotte</span>
              <span className="text-[var(--accent-1)]">nex</span>
            </span>
          </Link>
          <button 
            className="p-2 text-[var(--inverse)]"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>
        <nav className="p-6 flex flex-col gap-6 overflow-y-auto h-[calc(100vh-80px)] pb-24">
          {[
            { href: '/', label: 'Home' },
            { href: '/about-us/', label: 'About Us' },
            { href: '/services/', label: 'Services' },
            { href: '/portfolio/', label: 'Portfolio' },
            { href: '/blog/', label: 'Blog' },
            { href: '/careers/', label: 'Careers' },
            { href: '/pricing/', label: 'Pricing' },
            { href: '/contact-us/', label: 'Contact Us' },
          ].map((link, i) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="text-3xl font-sans font-bold text-[var(--inverse)]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 pt-8 border-t border-gray-800">
            <Link 
              href="/pricing/" 
              className="inline-flex items-center justify-center w-full px-6 py-4 rounded-full bg-[var(--accent-1)] text-white font-sans font-bold text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get a Quote
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
