import React from 'react';
import { Link } from 'wouter';
import { ChevronMark } from '../ui/ChevronMark';
import { DiagonalPanel } from '../ui/DiagonalPanel';
import { Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <DiagonalPanel edge="top" className="bg-[var(--ink)] text-[var(--inverse)]">
      <footer className="max-w-7xl mx-auto px-6 pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <ChevronMark className="w-8 h-8" />
              <span className="font-sans font-bold text-2xl tracking-tight">
                <span className="text-[var(--inverse)]">Scotte</span>
                <span className="text-[var(--accent-1)]">nex</span>
              </span>
            </Link>
            <p className="text-[var(--inverse-muted)] mb-8 text-lg pr-4">
              Building digital products and the marketing engine behind them.
            </p>
            <div className="space-y-2">
              <a href="mailto:info@scottenex.com" className="block text-[var(--inverse)] font-medium hover:text-[var(--accent-1)] transition-colors">info@scottenex.com</a>
              <a href="tel:[PLACEHOLDER]" className="block text-[var(--inverse)] font-medium hover:text-[var(--accent-1)] transition-colors">[PLACEHOLDER phone]</a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-sans font-bold text-lg mb-6 text-[var(--inverse)]">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Home</Link></li>
              <li><Link href="/about-us/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">About Us</Link></li>
              <li><Link href="/team/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Team</Link></li>
              <li><Link href="/careers/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Careers</Link></li>
              <li><Link href="/contact-us/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-sans font-bold text-lg mb-6 text-[var(--inverse)]">Services</h4>
            <ul className="space-y-4">
              <li><Link href="/services/web-development/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Web Development</Link></li>
              <li><Link href="/services/mobile-app-development/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Mobile Apps</Link></li>
              <li><Link href="/services/software-development/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Software Development</Link></li>
              <li><Link href="/services/database-solutions/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Database Solutions</Link></li>
              <li><Link href="/services/cloud-solutions/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Cloud Solutions</Link></li>
              <li><Link href="/services/ai-solutions/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">AI Solutions</Link></li>
              <li><Link href="/services/digital-marketing/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Digital Marketing</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-sans font-bold text-lg mb-6 text-[var(--inverse)]">Resources</h4>
            <ul className="space-y-4 mb-8">
              <li><Link href="/portfolio/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Portfolio</Link></li>
              <li><Link href="/blog/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Blog</Link></li>
              <li><Link href="/testimonials/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Testimonials</Link></li>
              <li><Link href="/pricing/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Pricing</Link></li>
              <li><Link href="/faqs/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">FAQs</Link></li>
            </ul>

            <h4 className="font-sans font-bold text-lg mb-4 text-[var(--inverse)]">Newsletter</h4>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-2 w-full text-[var(--inverse)] outline-none focus:border-[var(--accent-1)] transition-colors"
                required
              />
              <button type="submit" className="bg-[var(--accent-1)] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[var(--accent-2)] transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-[rgba(255,255,255,0.1)] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[var(--inverse-muted)] text-sm">
            © 2026 Scottenex. All rights reserved.
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <Link href="/privacy-policy/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Terms and Conditions</Link>
            <Link href="/sitemap/" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors">Sitemap</Link>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href="#" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" className="text-[var(--inverse-muted)] hover:text-[var(--inverse)] transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
          </div>
        </div>
      </footer>
    </DiagonalPanel>
  );
}
