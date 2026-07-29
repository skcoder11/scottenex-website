import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { Code2, Server } from 'lucide-react';

export default function SoftwareDev() {
  return (
    <>
      <Helmet>
        <title>Software Development Services — Scottenex</title>
        <meta name="description" content="Custom frontend and backend engineering. Interfaces and systems built to feel instant." />
      </Helmet>

      <PageHero 
        eyebrow="SOFTWARE DEVELOPMENT"
        headline="Interfaces and systems built to feel instant"
        paragraph="We build custom software that scales gracefully. Our engineering team handles complex business logic and turns it into responsive, secure applications."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Software' }]}
      />

      <section className="py-32 bg-[var(--surface)] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TiltCard as={Link} href="/services/software-development/frontend/" className="p-12 flex flex-col items-start border-2 hover:border-[var(--accent-1)] transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-[var(--paper)] flex items-center justify-center text-[var(--ink)] mb-8 border border-[var(--line)]">
                <Code2 size={32} />
              </div>
              <h2 className="font-sans font-bold text-3xl mb-4 text-[var(--ink)]">Frontend Development</h2>
              <p className="text-[var(--muted-text)] text-lg">Interfaces built with React, Next.js, and modern CSS. Fast, accessible, and ready for scale.</p>
            </TiltCard>

            <TiltCard as={Link} href="/services/software-development/backend/" className="p-12 flex flex-col items-start border-2 hover:border-[var(--accent-1)] transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-[var(--paper)] flex items-center justify-center text-[var(--ink)] mb-8 border border-[var(--line)]">
                <Server size={32} />
              </div>
              <h2 className="font-sans font-bold text-3xl mb-4 text-[var(--ink)]">Backend Development</h2>
              <p className="text-[var(--muted-text)] text-lg">Robust APIs and data layers built with Node.js, Python, PHP, and Java. Secure and performant.</p>
            </TiltCard>
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
