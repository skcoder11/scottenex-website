import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';

export default function Industries() {
  const industries = [
    { id: 'ecommerce', name: 'Ecommerce and Retail', desc: 'Complex catalogs, headless builds, and transaction architectures that scale gracefully during high-volume events.' },
    { id: 'real-estate', name: 'Real Estate', desc: 'Property portals, CRM integrations, and map-based search interfaces built for fast filtering and high SEO visibility.' },
    { id: 'healthcare', name: 'Healthcare', desc: 'Secure patient portals and compliance-ready data layers structured to meet strict regulatory and privacy requirements.' },
    { id: 'fintech', name: 'Fintech', desc: 'Secure ledger systems, API integrations, and robust identity layers for financial applications.' },
    { id: 'luxury', name: 'Jewellery and Luxury Brands', desc: 'High-fidelity design execution with custom motion graphics matched to exact brand standards.' },
    { id: 'saas', name: 'Startups and SaaS', desc: 'Rapid MVP development, marketing site infrastructure, and scalable user dashboard architectures.' }
  ];

  return (
    <>
      <Helmet>
        <title>Industries — Scottenex</title>
        <meta name="description" content="Built with the constraints of your industry in mind." />
      </Helmet>

      <PageHero 
        eyebrow="INDUSTRIES"
        headline="Built with the constraints of your industry in mind"
        paragraph="Every domain has its own requirements for compliance, performance, and user expectations. We architect differently for a financial ledger than we do for a luxury commerce site."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
      />

      <section className="py-24 bg-[var(--surface)] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {industries.map((ind, i) => (
              <div key={ind.id} id={ind.id} className="break-inside-avoid scroll-mt-32">
                <TiltCard className="p-8 h-full bg-[var(--paper)]">
                  <div className="text-[var(--accent-1)] font-sans font-bold text-5xl mb-6 opacity-30">0{i + 1}</div>
                  <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{ind.name}</h3>
                  <p className="text-[var(--muted-text)] leading-relaxed">{ind.desc}</p>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
