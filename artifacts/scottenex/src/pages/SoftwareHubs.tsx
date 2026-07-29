import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { frontendTech } from '@/data/frontendTech';
import { backendTech } from '@/data/backendTech';

export function FrontendHub() {
  return (
    <>
      <Helmet>
        <title>Frontend Development — Scottenex</title>
      </Helmet>
      <PageHero 
        eyebrow="FRONTEND DEVELOPMENT"
        headline="Interfaces built to feel instant"
        paragraph="We construct accessible, performant frontend applications using typed, maintainable codebases."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Software', href: '/services/software-development/' }, { label: 'Frontend' }]}
      />
      <section className="py-24 bg-[var(--surface)]"><div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {frontendTech.map(tech => (
          <TiltCard key={tech.slug} as={Link} href={`/services/software-development/frontend/${tech.slug}/`} className="flex flex-col h-full">
            <div className="mb-6"><TagPill>{tech.name}</TagPill></div>
            <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{tech.headline}</h3>
            <p className="text-[var(--muted-text)] flex-grow">{tech.intro}</p>
          </TiltCard>
        ))}
      </div></section>
      <FinalCTA showViewWork />
    </>
  );
}

export function BackendHub() {
  return (
    <>
      <Helmet>
        <title>Backend Development — Scottenex</title>
      </Helmet>
      <PageHero 
        eyebrow="BACKEND DEVELOPMENT"
        headline="Systems built to stay up and stay fast"
        paragraph="Secure, scalable APIs and infrastructure."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Software', href: '/services/software-development/' }, { label: 'Backend' }]}
      />
      <section className="py-24 bg-[var(--surface)]"><div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {backendTech.map(tech => (
          <TiltCard key={tech.slug} as={Link} href={`/services/software-development/backend/${tech.slug}/`} className="flex flex-col h-full">
            <div className="mb-6"><TagPill>{tech.name}</TagPill></div>
            <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{tech.headline}</h3>
            <p className="text-[var(--muted-text)] flex-grow">{tech.intro}</p>
          </TiltCard>
        ))}
      </div></section>
      <FinalCTA showViewWork />
    </>
  );
}
