import React from 'react';
import { MagneticButton } from '../ui/MagneticButton';
import { ChevronMark } from '../ui/ChevronMark';
import { Link } from 'wouter';

interface FinalCTAProps {
  showViewWork?: boolean;
}

export function FinalCTA({ showViewWork = false }: FinalCTAProps) {
  return (
    <section className="bg-[var(--ink)] text-[var(--inverse)] py-32 px-6 text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <ChevronMark className="w-12 h-12 mb-8" />
        
        <h2 className="section-headline font-sans font-bold mb-6">
          Ready to build something that lasts?
        </h2>
        
        <p className="body-text text-[var(--inverse-muted)] text-xl mb-12 max-w-2xl mx-auto">
          Book a free consultation to scope your project with an engineer, not a salesperson.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton as={Link} href="/contact-us/" className="bg-[var(--accent-1)] text-white hover:bg-[var(--accent-2)] w-full sm:w-auto">
            Book a Free Consultation
          </MagneticButton>
          
          {showViewWork && (
            <MagneticButton as={Link} href="/portfolio/" variant="outline" className="border-[rgba(255,255,255,0.2)] text-[var(--inverse)] hover:bg-[rgba(255,255,255,0.05)] w-full sm:w-auto">
              View Our Work
            </MagneticButton>
          )}
        </div>
      </div>
    </section>
  );
}
