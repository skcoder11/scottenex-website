import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { digitalMarketing } from '@/data/digitalMarketing';

export default function DigitalMarketing() {
  return (
    <>
      <Helmet>
        <title>Digital Marketing Services — Scottenex</title>
        <meta name="description" content="Visibility built to compound, not rent." />
      </Helmet>

      <PageHero 
        eyebrow="DIGITAL MARKETING"
        headline="Visibility built to compound, not rent"
        paragraph="We handle SEO, content strategy, and performance campaigns, working directly alongside our engineering team to ensure technical implementations match search intent."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Digital Marketing' }]}
      />

      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {digitalMarketing.map(dm => (
              <TiltCard key={dm.slug} as={Link} href={`/services/digital-marketing/${dm.slug}/`} className="flex flex-col h-full">
                <div className="mb-6"><TagPill>{dm.name}</TagPill></div>
                <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{dm.headline}</h3>
                <p className="text-[var(--muted-text)] flex-grow">{dm.intro}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
