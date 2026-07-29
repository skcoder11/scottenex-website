import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { MagneticButton } from '@/components/ui/MagneticButton';

export default function NotFound() {
  return (
    <>
      <Helmet><title>Page Not Found — Scottenex</title></Helmet>
      
      <section className="bg-[var(--paper)] min-h-[70vh] flex items-center justify-center py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-[var(--accent-1)] font-sans font-bold text-8xl mb-6 opacity-30">404</div>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-[var(--ink)] mb-6">We couldn't find that page.</h1>
          <p className="body-text text-xl text-[var(--muted-text)] mb-12 max-w-lg mx-auto">
            The link you followed might be broken, or the page may have been moved.
          </p>
          <MagneticButton as={Link} href="/">
            Return Home
          </MagneticButton>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
