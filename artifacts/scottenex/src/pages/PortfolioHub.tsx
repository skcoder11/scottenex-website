import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { portfolioCategories } from '@/data/portfolioCategories';

export default function PortfolioHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": portfolioCategories.map((cat, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Thing",
        "name": cat.name,
        "url": `https://scottenex.com/portfolio/${cat.slug}/`
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Portfolio — Scottenex</title>
        <meta name="description" content="Projects across web, app, and platform builds." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="PORTFOLIO"
        headline="Projects across web, app, and platform builds"
        paragraph="A selection of recent work covering enterprise architecture, frontend experiences, and compounding growth campaigns."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]}
      />

      <section className="py-24 bg-[var(--surface)] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioCategories.map(cat => (
            <TiltCard key={cat.slug} as={Link} href={`/portfolio/${cat.slug}/`} className="flex flex-col h-full bg-[var(--paper)]">
              <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{cat.name}</h3>
              <p className="text-[var(--muted-text)] flex-grow">{cat.headline}</p>
              <div className="mt-8 text-[var(--accent-1)] font-sans font-semibold text-sm">View Projects →</div>
            </TiltCard>
          ))}
        </div>
      </section>

      <FinalCTA showViewWork={false} />
    </>
  );
}
