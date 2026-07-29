import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { webDevPlatforms } from '@/data/webDevPlatforms';

export default function WebDev() {
  return (
    <>
      <Helmet>
        <title>Web Development Services — Scottenex</title>
        <meta name="description" content="Websites built on the right platform, not just a familiar one." />
      </Helmet>

      <PageHero 
        eyebrow="WEB DEVELOPMENT"
        headline="Websites built on the right platform, not just a familiar one"
        paragraph="We don't force every project into one CMS. We evaluate your team's capability, your content velocity, and your performance requirements, then build on the platform that fits."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Web Development' }]}
      />

      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webDevPlatforms.map(platform => (
              <TiltCard key={platform.slug} as={Link} href={`/services/web-development/${platform.slug}/`} className="flex flex-col h-full">
                <div className="mb-6"><TagPill>{platform.name}</TagPill></div>
                <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{platform.headline}</h3>
                <p className="text-[var(--muted-text)] flex-grow">{platform.intro}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] text-[var(--inverse)] py-24 inverse-theme">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="font-sans font-bold text-xl mb-4 text-[var(--inverse)]">Two to five week timelines</h4>
            <p className="text-[var(--inverse-muted)] text-sm">Aggressive scoping means we launch fast without missing features.</p>
          </div>
          <div>
            <h4 className="font-sans font-bold text-xl mb-4 text-[var(--inverse)]">SEO built in from day one</h4>
            <p className="text-[var(--inverse-muted)] text-sm">Technical structure and schema markup are handled during the build.</p>
          </div>
          <div>
            <h4 className="font-sans font-bold text-xl mb-4 text-[var(--inverse)]">Content you can edit yourself</h4>
            <p className="text-[var(--inverse-muted)] text-sm">No dev tickets needed for day-to-day marketing updates.</p>
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
