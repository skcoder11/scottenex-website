import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { MarqueeBar } from '@/components/ui/MarqueeBar';

export default function Testimonials() {
  const testimonials = [
    {
      text: "[PLACEHOLDER] We had gone through three agencies before Scottenex. None of them could handle the inventory scale required. Scottenex delivered the platform in 12 weeks, and the technical SEO structure they built into the Next.js frontend increased our organic traffic by 150% within six months.",
      name: "[PLACEHOLDER Name]",
      role: "CTO",
      company: "[PLACEHOLDER Enterprise Retailer]",
      highlight: "Increased traffic by 150%"
    },
    {
      text: "[PLACEHOLDER] They do not operate like a typical vendor. They push back on feature requests that don't serve the business goal. The React Native app they built for us has maintained a 99.9% crash-free rate across 50k monthly active users.",
      name: "[PLACEHOLDER Name]",
      role: "Product Lead",
      company: "[PLACEHOLDER Logistics Startup]",
      highlight: "99.9% crash-free rate"
    },
    {
      text: "[PLACEHOLDER] Having the engineering team and the marketing team in one room is a massive advantage. We didn't have to translate SEO requirements to a dev shop; the site was built natively to rank, and it did.",
      name: "[PLACEHOLDER Name]",
      role: "VP Marketing",
      company: "[PLACEHOLDER B2B SaaS]",
      highlight: "Built natively to rank"
    },
    {
      text: "[PLACEHOLDER] The migration from our legacy monolithic stack to a modern Laravel backend was terrifying, but they scoped it so tightly we didn't experience a single hour of unplanned downtime.",
      name: "[PLACEHOLDER Name]",
      role: "Founder",
      company: "[PLACEHOLDER Publishing Network]",
      highlight: "Zero unplanned downtime"
    },
    {
      text: "[PLACEHOLDER] We hired them for a short term AI automation project. They mapped our workflow, built the LangChain integration in 4 weeks, and automated 40% of our tier 1 support tickets. Incredible ROI.",
      name: "[PLACEHOLDER Name]",
      role: "VP Operations",
      company: "[PLACEHOLDER Financial Services]",
      highlight: "Automated 40% of tickets"
    },
    {
      text: "[PLACEHOLDER] Their digital marketing team operates strictly on pipeline metrics. They don't report on vanity impressions; they report on qualified leads generated through search. Highly recommend.",
      name: "[PLACEHOLDER Name]",
      role: "Director of Demand Gen",
      company: "[PLACEHOLDER Healthcare Tech]",
      highlight: "Reporting on pipeline, not impressions"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Testimonials — Scottenex</title>
        <meta name="description" content="What it is like to work with us." />
      </Helmet>

      <PageHero 
        eyebrow="TESTIMONIALS"
        headline="What it is like to work with us"
        paragraph="We measure our success by client retention and operational outcomes. Here is what founders and technical leaders say about our delivery."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Testimonials' }]}
      />

      <MarqueeBar items={[
        "[PLACEHOLDER Company A]",
        "[PLACEHOLDER Company B]",
        "[PLACEHOLDER Company C]",
        "[PLACEHOLDER Company D]",
        "[PLACEHOLDER Company E]",
        "[PLACEHOLDER Company F]"
      ]} />

      <section className="py-24 bg-[var(--surface)] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((t, i) => (
              <div key={i} className="break-inside-avoid">
                <div className="border border-[var(--line)] rounded-xl p-8 bg-[var(--paper)]">
                  <div className="text-[var(--accent-1)] font-sans font-bold text-sm mb-6 uppercase tracking-wider">{t.highlight}</div>
                  <p className="text-[var(--ink)] text-lg leading-relaxed mb-8 font-medium">"{t.text}"</p>
                  <div className="flex items-center gap-4 border-t border-[var(--line)] pt-6">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-400">
                      {t.name.split(' ').map(n => n[0]).join('').substring(0,2)}
                    </div>
                    <div>
                      <div className="font-sans font-bold text-[var(--ink)]">{t.name}</div>
                      <div className="text-sm text-[var(--muted-text)]">{t.role}, {t.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA showViewWork />
    </>
  );
}
