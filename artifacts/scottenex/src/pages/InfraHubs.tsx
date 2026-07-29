import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { databases } from '@/data/databases';
import { cloud } from '@/data/cloud';

export function DatabaseSolutions() {
  return (
    <>
      <Helmet><title>Database Solutions — Scottenex</title></Helmet>
      <PageHero 
        eyebrow="DATABASE SOLUTIONS"
        headline="Data infrastructure that matches how your product actually reads and writes"
        paragraph="We map schema and storage decisions to your performance and scale needs."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Databases' }]}
      />
      <section className="py-24 bg-[var(--surface)]"><div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {databases.map(db => (
          <TiltCard key={db.slug} as={Link} href={`/services/database-solutions/${db.slug}/`} className="flex flex-col h-full">
            <div className="mb-6"><TagPill>{db.name}</TagPill></div>
            <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{db.headline}</h3>
            <p className="text-[var(--muted-text)] flex-grow">{db.intro}</p>
          </TiltCard>
        ))}
      </div></section>
      <FinalCTA showViewWork />
    </>
  );
}

export function CloudSolutions() {
  return (
    <>
      <Helmet><title>Cloud Solutions — Scottenex</title></Helmet>
      <PageHero 
        eyebrow="CLOUD SOLUTIONS"
        headline="Infrastructure planned before it is needed, not after it breaks"
        paragraph="Secure, managed environments across AWS, GCP, and Azure."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Cloud' }]}
      />
      <section className="py-24 bg-[var(--surface)]"><div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {cloud.map(c => (
          <TiltCard key={c.slug} as={Link} href={`/services/cloud-solutions/${c.slug}/`} className="flex flex-col h-full">
            <div className="mb-6"><TagPill>{c.name}</TagPill></div>
            <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{c.headline}</h3>
            <p className="text-[var(--muted-text)] flex-grow">{c.intro}</p>
          </TiltCard>
        ))}
      </div></section>
      <FinalCTA showViewWork />
    </>
  );
}
