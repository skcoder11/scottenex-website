import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { CompareDiagram } from '@/components/ui/CompareDiagram';
import { aiSolutions } from '@/data/aiSolutions';

export default function AISolutions() {
  return (
    <>
      <Helmet>
        <title>AI Solutions — Scottenex</title>
        <meta name="description" content="Automation and applied AI built into how you already work." />
      </Helmet>

      <PageHero 
        eyebrow="AI SOLUTIONS"
        headline="Automation and applied AI built into how you already work"
        paragraph="We build agentic systems and automate workflows to remove operational bottlenecks, connecting large language models to your existing data safely."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'AI Solutions' }]}
      />

      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-24">
            <h2 className="font-sans font-bold text-3xl mb-12 text-[var(--ink)]">Integration, not just experimentation</h2>
            <CompareDiagram />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiSolutions.map(ai => (
              <TiltCard key={ai.slug} as={Link} href={`/services/ai-solutions/${ai.slug}/`} className="flex flex-col h-full">
                <div className="mb-6"><TagPill>{ai.name}</TagPill></div>
                <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{ai.headline}</h3>
                <p className="text-[var(--muted-text)] flex-grow">{ai.intro}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
