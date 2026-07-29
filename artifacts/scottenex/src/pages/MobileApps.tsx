import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useRoute, Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { mobileStacks } from '@/data/mobileStacks';

export default function MobileApps() {
  return (
    <>
      <Helmet>
        <title>Mobile App Development Services — Scottenex</title>
        <meta name="description" content="Apps built for the platform your users are actually on." />
      </Helmet>

      <PageHero 
        eyebrow="MOBILE APP DEVELOPMENT"
        headline="Apps built for the platform your users are actually on"
        paragraph="From fast-to-market cross platform builds to high-fidelity native applications, we build mobile products that feel responsive and reliable."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Mobile Apps' }]}
      />

      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mobileStacks.map(stack => (
              <TiltCard key={stack.slug} as={Link} href={`/services/mobile-app-development/${stack.slug}/`} className="flex flex-col h-full">
                <div className="mb-6"><TagPill>{stack.name}</TagPill></div>
                <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{stack.headline}</h3>
                <p className="text-[var(--muted-text)] flex-grow">{stack.intro}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] text-[var(--inverse)] py-24 inverse-theme">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="font-sans font-bold text-xl mb-4 text-[var(--inverse)]">One codebase, two platforms</h4>
            <p className="text-[var(--inverse-muted)] text-sm">Where appropriate, we use React Native or Flutter to halve development time.</p>
          </div>
          <div>
            <h4 className="font-sans font-bold text-xl mb-4 text-[var(--inverse)]">Built for app store review</h4>
            <p className="text-[var(--inverse-muted)] text-sm">We handle the submission process and ensure compliance with store guidelines.</p>
          </div>
          <div>
            <h4 className="font-sans font-bold text-xl mb-4 text-[var(--inverse)]">Analytics from day one</h4>
            <p className="text-[var(--inverse-muted)] text-sm">Crash reporting and user journey tracking instrumented before launch.</p>
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
