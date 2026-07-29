import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TagPill } from '@/components/ui/TagPill';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Check } from 'lucide-react';

export default function Pricing() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Do you offer hourly billing?", "acceptedAnswer": { "@type": "Answer", "text": "No. We believe hourly billing misaligns incentives. We scope tightly and provide fixed-price quotes." } },
      { "@type": "Question", "name": "What happens if scope changes during the build?", "acceptedAnswer": { "@type": "Answer", "text": "We issue a formal change order with a fixed cost for the new feature before any work begins." } },
      { "@type": "Question", "name": "Do you require a long-term contract?", "acceptedAnswer": { "@type": "Answer", "text": "Builds are project-based. Growth retainers operate on 6 or 12-month cycles to ensure strategy compounds." } }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Pricing — Scottenex</title>
        <meta name="description" content="Clear scope before we start. View our engagement models." />
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="PRICING"
        headline="Clear scope before we start"
        paragraph="We do not bill hourly. We write detailed technical specifications and provide fixed-price quotes so you know exactly what the investment is before writing a single line of code."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
      >
        <div className="text-sm font-medium text-[var(--muted-text)] mt-4">Last updated: July 2026</div>
      </PageHero>

      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            
            {/* Card 1 */}
            <div className="border border-[var(--line)] rounded-2xl p-8 bg-[var(--paper)] flex flex-col mt-4 lg:mt-8">
              <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-2">Project Based</h3>
              <p className="text-[var(--muted-text)] mb-8 h-12">For defined web, app, or software builds.</p>
              <div className="mb-8">
                <div className="text-sm text-[var(--muted-text)] font-semibold mb-1">Starting from</div>
                <div className="font-sans font-bold text-4xl text-[var(--ink)]">[PLACEHOLDER]</div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Fixed price technical scoping', 'Dedicated engineering pod', 'UI/UX interface design', 'Technical SEO architecture', 'Full QA and testing phase'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[var(--ink)]">
                    <Check size={18} className="text-[var(--accent-1)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <MagneticButton as={Link} href="/contact-us/" variant="outline" className="w-full justify-center">Get Scoped</MagneticButton>
            </div>

            {/* Card 2 - Elevated */}
            <div className="border-2 border-[var(--accent-1)] rounded-2xl p-8 bg-[var(--ink)] text-[var(--inverse)] flex flex-col relative shadow-2xl z-10 lg:-mt-4 lg:mb-[-1rem]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--accent-1)] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Chosen</div>
              <h3 className="font-sans font-bold text-2xl text-[var(--inverse)] mb-2">Growth Retainer</h3>
              <p className="text-[var(--inverse-muted)] mb-8 h-12">Ongoing search, content, and engineering support.</p>
              <div className="mb-8">
                <div className="font-sans font-bold text-4xl text-[var(--inverse)]">[PLACEHOLDER]<span className="text-xl font-normal text-[var(--inverse-muted)]">/mo</span></div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Dedicated growth marketer', 'Monthly technical SEO sprints', 'High-quality content production', 'Ongoing performance optimization', 'SLA-backed engineering support', 'Quarterly strategy reviews'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[var(--inverse)]">
                    <Check size={18} className="text-[var(--accent-1)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <MagneticButton as={Link} href="/contact-us/" className="w-full justify-center bg-[var(--accent-1)] text-white hover:bg-[var(--accent-2)]">Book Consultation</MagneticButton>
            </div>

            {/* Card 3 */}
            <div className="border border-[var(--line)] rounded-2xl p-8 bg-[var(--paper)] flex flex-col mt-4 lg:mt-8">
              <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-2">Enterprise</h3>
              <p className="text-[var(--muted-text)] mb-8 h-12">Complex architecture and staff augmentation.</p>
              <div className="mb-8">
                <div className="text-sm text-[var(--muted-text)] font-semibold mb-1">Scoped to requirements</div>
                <div className="font-sans font-bold text-4xl text-[var(--ink)]">Custom</div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Microservices architecture', 'Compliance (HIPAA, SOC2)', 'Custom SLA response times', 'Dedicated full-time engineering pods', 'Legacy system modernization', 'On-premise deployments'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[var(--ink)]">
                    <Check size={18} className="text-[var(--accent-1)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <MagneticButton as={Link} href="/contact-us/" variant="outline" className="w-full justify-center">Discuss Requirements</MagneticButton>
            </div>

          </div>

          <p className="text-center text-[var(--muted-text)] mt-12 max-w-2xl mx-auto italic">
            Note: Prices shown are placeholders. Every quote is scoped directly to your specific project constraints during a free consultation.
          </p>
        </div>
      </section>

      <section className="bg-[var(--paper)] py-24 border-t border-[var(--line)]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-sans font-bold text-3xl mb-12 text-[var(--ink)] text-center">Pricing FAQs</h2>
          <div className="space-y-4">
            {faqLd.mainEntity.map((faq, i) => (
              <details key={i} className="group border border-[var(--line)] rounded-xl bg-[var(--surface)] overflow-hidden">
                <summary className="font-sans font-semibold p-6 cursor-pointer list-none flex justify-between items-center text-[var(--ink)]">
                  {faq.name}
                  <span className="transform group-open:rotate-180 transition-transform text-[var(--accent-1)]">↓</span>
                </summary>
                <div className="p-6 pt-0 text-[var(--muted-text)] border-t border-[var(--line)] mt-1">
                  {faq.acceptedAnswer.text}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
