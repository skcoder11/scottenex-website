import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MarqueeBar } from '@/components/ui/MarqueeBar';
import { DiagonalPanel } from '@/components/ui/DiagonalPanel';
import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { StatRow } from '@/components/ui/StatRow';
import { CompareDiagram } from '@/components/ui/CompareDiagram';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { TabExplorer } from '@/components/ui/TabExplorer';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { Link } from 'wouter';

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Scottenex",
    "url": "https://scottenex.com",
    "logo": "https://scottenex.com/logo.png",
    "image": "https://scottenex.com/logo.png",
    "description": "Scottenex designs and builds websites, apps, and software platforms, then keeps them visible with search and performance marketing.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ahmedabad",
      "addressCountry": "IN"
    }
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Do you work with existing codebases?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, we frequently take over and modernize existing platforms." } },
      { "@type": "Question", "name": "How do you price projects?", "acceptedAnswer": { "@type": "Answer", "text": "We provide fixed-price quotes based on detailed scoping, so there are no surprises." } },
      { "@type": "Question", "name": "Who will be working on my project?", "acceptedAnswer": { "@type": "Answer", "text": "Senior engineers and designers. We do not offshore work to junior teams." } },
      { "@type": "Question", "name": "How long does a typical build take?", "acceptedAnswer": { "@type": "Answer", "text": "Most marketing sites take 4-6 weeks; complex software platforms average 12-16 weeks." } },
      { "@type": "Question", "name": "Do you provide ongoing support?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, we offer growth retainers and SLA-backed support contracts after launch." } }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Scottenex — Software Development and Digital Marketing Agency</title>
        <meta name="description" content="Scottenex designs and builds websites, apps, and software platforms, then keeps them visible with search and performance marketing that compounds over time." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <MarqueeBar items={["Book a Free Consultation", "Featured in [PLACEHOLDER]", "120+ projects shipped", "Start your next project"]} />

      <DiagonalPanel edge="bottom" className="bg-[var(--paper)] min-h-[90vh] flex flex-col justify-center pb-24">
        <div className="max-w-7xl mx-auto px-6 w-full pt-12">
          <div className="eyebrow mb-8">SOFTWARE AND DIGITAL MARKETING STUDIO</div>
          <h1 className="hero-headline text-[var(--ink)] mb-8 max-w-5xl">
            <RevealText text="Most agencies hand you off between design and delivery." />
            <RevealText text="We do not." isTwist className="font-serif italic text-[var(--accent-1)] mt-2" />
          </h1>
          <p className="body-text text-xl text-[var(--muted-text)] mb-12 max-w-2xl">
            Scottenex partners with founders and marketing teams to plan, build, and grow websites, apps, and software platforms, then keeps them visible with search and performance marketing that compounds over time.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
            <MagneticButton as={Link} href="/contact-us/" className="w-full sm:w-auto">Book a Free Consultation</MagneticButton>
            <MagneticButton as={Link} href="/portfolio/" variant="outline" className="w-full sm:w-auto">View Our Work</MagneticButton>
          </div>
          
          <StatRow stats={[
            { value: 120, suffix: '+', label: 'Projects shipped' },
            { value: 40, suffix: '+', label: 'Technologies covered' },
            { value: 98, suffix: '%', label: 'Client retention' }
          ]} />
        </div>
      </DiagonalPanel>

      <section className="bg-[var(--surface)] py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="eyebrow mb-6 text-[var(--muted-text)]">WHY ONE TEAM</div>
          <RevealText text="The usual way costs you the handoff." as="h2" className="section-headline font-sans font-bold mb-16 text-[var(--ink)]" />
          
          <CompareDiagram className="mb-12" />
          
          <p className="body-text text-lg text-[var(--muted-text)] max-w-3xl">
            Handoffs kill momentum. When the design agency hands off to the dev shop, nuances are lost. When the dev shop hands off to the marketing vendor, the technical foundation doesn't support the SEO strategy. We eliminated the handoffs.
          </p>
        </div>
      </section>

      <section className="bg-[var(--ink)] text-[var(--inverse)] py-32 inverse-theme">
        <div className="max-w-7xl mx-auto px-6">
          <div className="eyebrow mb-6 text-[var(--inverse-muted)]">OUR SERVICES</div>
          <RevealText text="Everything a growing business needs, in one place" as="h2" className="section-headline font-sans font-bold mb-16 text-[var(--inverse)] max-w-4xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TiltCard as={Link} href="/services/web-development/" className="bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]">
              <TagPill className="mb-6 bg-transparent border-[rgba(255,255,255,0.2)] text-[var(--inverse-muted)]">Build</TagPill>
              <h3 className="font-sans font-bold text-2xl mb-4">Web Development</h3>
              <p className="text-[var(--inverse-muted)]">Marketing sites, ecommerce, and custom web platforms.</p>
            </TiltCard>
            
            <TiltCard as={Link} href="/services/mobile-app-development/" className="bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]">
              <TagPill className="mb-6 bg-transparent border-[rgba(255,255,255,0.2)] text-[var(--inverse-muted)]">Apps</TagPill>
              <h3 className="font-sans font-bold text-2xl mb-4">Mobile Apps</h3>
              <p className="text-[var(--inverse-muted)]">Native and cross platform apps for iOS and Android.</p>
            </TiltCard>

            <TiltCard as={Link} href="/services/software-development/" className="bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]">
              <TagPill className="mb-6 bg-transparent border-[rgba(255,255,255,0.2)] text-[var(--inverse-muted)]">Software</TagPill>
              <h3 className="font-sans font-bold text-2xl mb-4">Software Development</h3>
              <p className="text-[var(--inverse-muted)]">Custom frontend and backend engineering.</p>
            </TiltCard>

            <TiltCard as={Link} href="/services/ai-solutions/" className="bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]">
              <TagPill className="mb-6 bg-transparent border-[rgba(255,255,255,0.2)] text-[var(--inverse-muted)]">AI</TagPill>
              <h3 className="font-sans font-bold text-2xl mb-4">AI Solutions</h3>
              <p className="text-[var(--inverse-muted)]">Automation, agentic systems, and applied machine learning.</p>
            </TiltCard>

            <TiltCard as={Link} href="/services/cloud-solutions/" className="bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]">
              <TagPill className="mb-6 bg-transparent border-[rgba(255,255,255,0.2)] text-[var(--inverse-muted)]">Cloud</TagPill>
              <h3 className="font-sans font-bold text-2xl mb-4">Cloud and Database</h3>
              <p className="text-[var(--inverse-muted)]">Schema design, migration, and managed hosting.</p>
            </TiltCard>

            <TiltCard as={Link} href="/services/digital-marketing/" className="bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]">
              <TagPill className="mb-6 bg-transparent border-[rgba(255,255,255,0.2)] text-[var(--inverse-muted)]">Marketing</TagPill>
              <h3 className="font-sans font-bold text-2xl mb-4">Digital Marketing</h3>
              <p className="text-[var(--inverse-muted)]">Search, content, and paid programs built for visibility.</p>
            </TiltCard>
          </div>
        </div>
      </section>

      <section className="bg-[var(--paper)] py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="eyebrow mb-6">HOW WE BUILD</div>
          <RevealText text="Four steps, one accountable team." as="h2" className="section-headline font-sans font-bold mb-16 text-[var(--ink)]" />
          
          <TabExplorer tabs={[
            { id: 'discover', label: 'Discover', description: 'We start by scoping the problem, not just the code. We define the business outcome, the technical constraints, and the content strategy before a single line is written.', outcome: 'A fixed-price quote and a detailed technical spec.' },
            { id: 'design', label: 'Design', description: 'Our designers and engineers work together to map the interface. We do not design features that cannot be built reliably or perform well in search.', outcome: 'High-fidelity prototypes ready for development.' },
            { id: 'build', label: 'Build', description: 'We build in sprints, shipping functional software early. SEO technical requirements are baked into the architecture, not audited as an afterthought.', outcome: 'A tested, production-ready product.' },
            { id: 'grow', label: 'Grow', description: 'Post-launch, our marketing team takes over to drive visibility. We build content, earn authority, and manage paid campaigns measured on pipeline, not clicks.', outcome: 'Compounding search visibility and lead generation.' },
          ]} />
        </div>
      </section>

      <section className="bg-[var(--surface)] py-32 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="eyebrow mb-6">FEATURED WORK</div>
              <RevealText text="Recent projects across web, app, and platform builds" as="h2" className="section-headline font-sans font-bold text-[var(--ink)] max-w-2xl" />
            </div>
            <Link href="/portfolio/" className="font-sans font-semibold text-[var(--accent-1)] hover:text-[var(--accent-2)] transition-colors shrink-0">View all case studies →</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TiltCard as={Link} href="/portfolio/software-development/" className="md:col-span-2 md:aspect-[2.5/1] flex flex-col justify-end p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 z-0"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <div className="relative z-20">
                <div className="flex gap-2 mb-4">
                  <TagPill className="bg-black/30 border-white/20 text-white backdrop-blur-sm">Software</TagPill>
                  <TagPill className="bg-black/30 border-white/20 text-white backdrop-blur-sm">Retail</TagPill>
                </div>
                <h3 className="font-sans font-bold text-3xl md:text-4xl text-white mb-2 group-hover:text-[var(--accent-2)] transition-colors">Retail commerce platform</h3>
                <p className="text-gray-200 text-lg">Headless Magento build supporting 40,000 SKUs</p>
              </div>
            </TiltCard>

            <TiltCard as={Link} href="/portfolio/app-development/" className="aspect-square flex flex-col justify-end p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 z-0"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <div className="relative z-20">
                <div className="flex gap-2 mb-4">
                  <TagPill className="bg-black/30 border-white/20 text-white backdrop-blur-sm">Mobile</TagPill>
                  <TagPill className="bg-black/30 border-white/20 text-white backdrop-blur-sm">Logistics</TagPill>
                </div>
                <h3 className="font-sans font-bold text-2xl text-white mb-2 group-hover:text-[var(--accent-2)] transition-colors">Service booking app</h3>
                <p className="text-gray-200">React Native build for field operations</p>
              </div>
            </TiltCard>

            <TiltCard as={Link} href="/portfolio/ai-solutions/" className="aspect-square flex flex-col justify-end p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 z-0"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <div className="relative z-20">
                <div className="flex gap-2 mb-4">
                  <TagPill className="bg-black/30 border-white/20 text-white backdrop-blur-sm">AI</TagPill>
                  <TagPill className="bg-black/30 border-white/20 text-white backdrop-blur-sm">Support</TagPill>
                </div>
                <h3 className="font-sans font-bold text-2xl text-white mb-2 group-hover:text-[var(--accent-2)] transition-colors">Support automation assistant</h3>
                <p className="text-gray-200">LangChain integration resolving 40% of tier 1 tickets</p>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      <section className="bg-[var(--paper)] py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="eyebrow mb-6">WHAT OUR CLIENTS SAY</div>
          <RevealText text="Long term partnerships built on reliable delivery" as="h2" className="section-headline font-sans font-bold mb-16 text-[var(--ink)] max-w-3xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <TiltCard key={i} className="flex flex-col h-full bg-[var(--surface)]">
                <div className="text-[var(--accent-1)] mb-6 font-serif text-6xl leading-none opacity-50">"</div>
                <p className="body-text text-[var(--ink)] mb-8 flex-grow">
                  "[PLACEHOLDER] They delivered our marketplace platform on time, handling both the complex payment integration and the vendor dashboard smoothly. Their organic growth strategy then scaled our traffic by 200% over the first year."
                </p>
                <div>
                  <div className="font-sans font-bold text-[var(--ink)]">[PLACEHOLDER Name]</div>
                  <div className="text-sm text-[var(--muted-text)]">Founder, [PLACEHOLDER Company]</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-32 border-t border-[var(--line)]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="eyebrow mb-6 text-center">FREQUENTLY ASKED QUESTIONS</div>
          <h2 className="section-headline font-sans font-bold mb-16 text-center text-[var(--ink)]">Clear answers</h2>
          
          <div className="space-y-4">
            {faqLd.mainEntity.map((faq, i) => (
              <details key={i} className="group border border-[var(--line)] rounded-xl bg-[var(--surface)] overflow-hidden">
                <summary className="font-sans font-semibold text-lg p-6 cursor-pointer list-none flex justify-between items-center text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-1)]">
                  {faq.name}
                  <span className="transform group-open:rotate-180 transition-transform duration-300 text-[var(--accent-1)]">↓</span>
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
