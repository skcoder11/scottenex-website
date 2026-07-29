import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useRoute, Link } from 'wouter';
import { BreadcrumbBar } from '@/components/ui/BreadcrumbBar';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { webDevPlatforms } from '@/data/webDevPlatforms';
import { mobileStacks } from '@/data/mobileStacks';
import { frontendTech } from '@/data/frontendTech';
import { backendTech } from '@/data/backendTech';
import { databases } from '@/data/databases';
import { cloud } from '@/data/cloud';
import { aiSolutions } from '@/data/aiSolutions';
import { digitalMarketing } from '@/data/digitalMarketing';
import NotFound from './not-found';

type HubType = 'web-development' | 'mobile-app-development' | 'software-development/frontend' | 'software-development/backend' | 'database-solutions' | 'cloud-solutions' | 'ai-solutions' | 'digital-marketing';

const DATA_MAP = {
  'web-development': { items: webDevPlatforms, label: 'Web Development', hub: '/services/web-development/' },
  'mobile-app-development': { items: mobileStacks, label: 'Mobile Apps', hub: '/services/mobile-app-development/' },
  'software-development/frontend': { items: frontendTech, label: 'Frontend', hub: '/services/software-development/frontend/' },
  'software-development/backend': { items: backendTech, label: 'Backend', hub: '/services/software-development/backend/' },
  'database-solutions': { items: databases, label: 'Databases', hub: '/services/database-solutions/' },
  'cloud-solutions': { items: cloud, label: 'Cloud', hub: '/services/cloud-solutions/' },
  'ai-solutions': { items: aiSolutions, label: 'AI Solutions', hub: '/services/ai-solutions/' },
  'digital-marketing': { items: digitalMarketing, label: 'Digital Marketing', hub: '/services/digital-marketing/' }
};

export default function ServiceLeaf({ type }: { type: HubType }) {
  const [match, params] = useRoute(`/services/${type}/:slug`);
  
  if (!match || !params?.slug) return <NotFound />;

  const { items, label, hub } = DATA_MAP[type];
  const service = items.find(i => i.slug === params.slug);
  
  if (!service) return <NotFound />;

  const related = items.filter(i => i.slug !== service.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${service.name} Services`,
    "description": service.headline,
    "provider": { "@type": "Organization", "name": "Scottenex" }
  };

  return (
    <>
      <Helmet>
        <title>{service.name} Services — Scottenex</title>
        <meta name="description" content={service.headline} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="bg-[var(--surface)] min-h-screen pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <BreadcrumbBar items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services/' },
              { label: label, href: hub },
              { label: service.name }
            ]} />
          </div>

          <div className="flex flex-col lg:flex-row gap-16 mb-24">
            <div className="flex-1">
              <div className="eyebrow mb-6 uppercase">{service.name} EXPERTISE</div>
              <h1 className="font-sans font-bold text-4xl md:text-5xl text-[var(--ink)] mb-8 tracking-tight">
                {service.headline}
              </h1>
              <p className="body-text text-xl text-[var(--muted-text)] mb-10">
                {service.intro}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <MagneticButton as={Link} href="/contact-us/">Discuss Your Project</MagneticButton>
              </div>
            </div>

            <div className="lg:w-[400px] shrink-0">
              <div className="border border-[var(--line)] rounded-xl p-8 bg-[var(--paper)]">
                <h3 className="font-sans font-bold text-[var(--ink)] text-xl mb-6">What is included</h3>
                <ul className="space-y-4">
                  {[
                    `Full ${service.name} architecture setup`,
                    'Performance and security audits',
                    'Custom integrations as needed',
                    'Dedicated project management',
                    'Post-launch support SLA'
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-[var(--muted-text)] text-sm">
                      <span className="text-[var(--accent-1)] mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Process steps */}
          <div className="bg-[var(--ink)] rounded-2xl p-12 text-[var(--inverse)] mb-24 inverse-theme">
            <h2 className="font-sans font-bold text-3xl mb-12">Our Delivery Process</h2>
            <ol className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { title: 'Discovery', desc: 'Technical scoping and requirements gathering.' },
                { title: 'Design & Build', desc: 'Iterative development with regular check-ins.' },
                { title: 'Content & QA', desc: 'Rigorous testing across all devices.' },
                { title: 'Launch & Support', desc: 'Deployment and ongoing optimization.' }
              ].map((step, i) => (
                <li key={i} className="relative">
                  <div className="text-[var(--accent-1)] font-sans font-bold text-4xl mb-4 opacity-50">0{i + 1}</div>
                  <h4 className="font-sans font-bold text-xl mb-2 text-[var(--inverse)]">{step.title}</h4>
                  <p className="text-[var(--inverse-muted)] text-sm">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 border-b border-[var(--line)] pb-24">
            <div>
              <h2 className="font-sans font-bold text-3xl mb-6 text-[var(--ink)]">Who this is for</h2>
              <p className="body-text text-[var(--muted-text)]">
                [PLACEHOLDER] Our {service.name} services are ideal for teams that need a reliable, scalable solution without the overhead of hiring an entire in-house engineering team. We typically partner with founders, CTOs, and marketing directors.
              </p>
            </div>
            <div>
              <h2 className="font-sans font-bold text-3xl mb-6 text-[var(--ink)]">How this fits</h2>
              <p className="body-text text-[var(--muted-text)] mb-6">
                Explore related technologies we frequently pair with {service.name}:
              </p>
              <div className="flex flex-col gap-3">
                {related.map(r => (
                  <Link key={r.slug} href={`${hub}${r.slug}/`} className="text-[var(--accent-1)] font-medium hover:text-[var(--accent-2)] transition-colors">
                    {r.name} Services →
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-sans font-bold text-3xl mb-8 text-[var(--ink)] text-center">Common Questions</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                { q: `Do you offer standalone ${service.name} consulting?`, a: `Yes, we can consult on existing architecture or handle full end-to-end delivery.` },
                { q: 'How do you handle handoffs?', a: 'We provide full documentation and can train your internal team before rolling off.' },
                { q: 'Can you work with our existing stack?', a: 'Absolutely. We will audit the current codebase and integrate smoothly.' }
              ].map((faq, i) => (
                <details key={i} className="group border border-[var(--line)] rounded-xl bg-[var(--surface)] overflow-hidden">
                  <summary className="font-sans font-semibold p-6 cursor-pointer list-none flex justify-between items-center text-[var(--ink)]">
                    {faq.q}
                    <span className="transform group-open:rotate-180 transition-transform text-[var(--accent-1)]">↓</span>
                  </summary>
                  <div className="p-6 pt-0 text-[var(--muted-text)] border-t border-[var(--line)] mt-1">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>
      </section>

      <FinalCTA />
    </>
  );
}
