import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { RevealText } from '@/components/ui/RevealText';
import { StatRow } from '@/components/ui/StatRow';
import { MarqueeBar } from '@/components/ui/MarqueeBar';
import { TiltCard } from '@/components/ui/TiltCard';

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>About Us — Scottenex</title>
        <meta name="description" content="People who build products and the visibility behind them. Learn about our one-team approach." />
      </Helmet>

      <PageHero 
        eyebrow="ABOUT SCOTTENEX"
        headline="People who build products and the visibility behind them"
        paragraph="We started Scottenex because we were tired of seeing great digital products fail to launch correctly, or launch perfectly and then vanish because the engineering team and the marketing agency were not talking to each other."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />

      <section className="py-32 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="eyebrow mb-6">OUR STORY</div>
            <RevealText text="Built to eliminate the handoff." as="h2" className="text-4xl font-sans font-bold mb-8 text-[var(--ink)]" />
            <div className="prose text-[var(--muted-text)] body-text">
              <p>
                In 2019, we noticed a pattern. Founders were spending heavily on custom software builds, only to find out post-launch that the platform architecture made organic growth impossible. Or conversely, they would hire an SEO agency that would propose changes the dev team refused to implement.
              </p>
              <p className="mt-4">
                We built Scottenex as a single, accountable team covering both disciplines. We engineer platforms with visibility in mind from the first database schema, and we market products knowing exactly how they are built under the hood.
              </p>
            </div>
          </div>
          <div>
            <TiltCard className="bg-[var(--paper)]">
              <StatRow stats={[
                { value: 2019, label: 'Founded' },
                { value: 120, suffix: '+', label: 'Projects Shipped' },
                { value: 15, suffix: '+', label: 'Industries' },
                { value: 25, suffix: '+', label: 'Team Members' }
              ]} />
            </TiltCard>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] text-[var(--inverse)] py-32 inverse-theme">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-12 border border-[rgba(255,255,255,0.1)] rounded-2xl bg-[rgba(255,255,255,0.03)]">
              <div className="eyebrow mb-6 text-[var(--inverse-muted)]">OUR MISSION</div>
              <h3 className="font-sans font-bold text-3xl mb-6 text-[var(--inverse)]">Build products that work, and ensure they get found.</h3>
              <p className="text-[var(--inverse-muted)] text-lg">
                To provide founders and marketing teams with a single partner capable of both deep technical execution and compounding organic growth, eliminating the friction of multi-agency handoffs.
              </p>
            </div>
            <div className="p-12 border border-[rgba(255,255,255,0.1)] rounded-2xl bg-[rgba(255,255,255,0.03)]">
              <div className="eyebrow mb-6 text-[var(--inverse-muted)]">OUR VISION</div>
              <h3 className="font-sans font-bold text-3xl mb-6 text-[var(--inverse)]">The standard for accountability in digital delivery.</h3>
              <p className="text-[var(--inverse-muted)] text-lg">
                To be the agency recognized for never hiding behind a scope boundary. If we build it, we ensure it performs. If we market it, we ensure the infrastructure supports the campaign.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="eyebrow mb-6">WHY CHOOSE US</div>
          <RevealText text="How we operate differently" as="h2" className="section-headline font-sans font-bold mb-16 text-[var(--ink)]" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'One accountable team', desc: 'No pointing fingers between the dev shop and the marketing agency. We own the outcome.' },
              { title: 'Senior engineers only', desc: 'We do not sell you on senior architects and then offshore the work to junior devs.' },
              { title: 'Transparent timelines', desc: 'We scope aggressively before we start so timelines and budgets remain fixed.' },
              { title: 'Marketing built in', desc: 'Technical SEO and performance tracking are part of our baseline architecture, not an add-on.' }
            ].map((item, i) => (
              <div key={i} className="pt-8 border-t border-[var(--line)]">
                <h3 className="font-sans font-bold text-xl mb-4 text-[var(--ink)]">{item.title}</h3>
                <p className="text-[var(--muted-text)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] pt-16 pb-32">
        <MarqueeBar items={["[PLACEHOLDER] Tech Review", "Top 10 B2B Agencies", "Clutch Leader 2026", "Award Winning Design"]} />
        <div className="max-w-7xl mx-auto px-6 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-8 border border-[rgba(255,255,255,0.1)] rounded-xl flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.1)] mb-6 flex items-center justify-center text-2xl">🏆</div>
                <h4 className="font-sans font-bold text-[var(--inverse)] mb-2">[PLACEHOLDER] Award {2024 + i}</h4>
                <p className="text-[var(--inverse-muted)] text-sm">Recognized for excellence in digital delivery.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
