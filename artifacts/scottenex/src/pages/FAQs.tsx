import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';

export default function FAQs() {
  const allFaqs = [
    { "@type": "Question", "name": "Do you work with existing codebases?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, we frequently take over and modernize existing platforms, though we require a technical audit before accepting maintenance responsibility." } },
    { "@type": "Question", "name": "How do you price projects?", "acceptedAnswer": { "@type": "Answer", "text": "We provide fixed-price quotes based on detailed scoping, so there are no surprises. We do not bill hourly." } },
    { "@type": "Question", "name": "Who will be working on my project?", "acceptedAnswer": { "@type": "Answer", "text": "Senior engineers and designers. We do not offshore work to junior teams." } },
    { "@type": "Question", "name": "How long does a typical build take?", "acceptedAnswer": { "@type": "Answer", "text": "Most marketing sites take 4-6 weeks; complex software platforms average 12-16 weeks." } },
    { "@type": "Question", "name": "Do you provide ongoing support?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, we offer growth retainers and SLA-backed support contracts after launch." } },
    { "@type": "Question", "name": "[PLACEHOLDER] Do you outsource the marketing execution?", "acceptedAnswer": { "@type": "Answer", "text": "[PLACEHOLDER] No. All SEO, content, and strategy is executed by our internal team working alongside the developers." } },
    { "@type": "Question", "name": "[PLACEHOLDER] Can we use our own design agency?", "acceptedAnswer": { "@type": "Answer", "text": "[PLACEHOLDER] Yes, we frequently partner with external branding agencies to execute their vision technically." } },
    { "@type": "Question", "name": "[PLACEHOLDER] What stack do you default to?", "acceptedAnswer": { "@type": "Answer", "text": "[PLACEHOLDER] We do not have a default. We choose between React/Next.js, native iOS/Android, and various CMS platforms based entirely on your operational needs." } },
    { "@type": "Question", "name": "[PLACEHOLDER] How are growth retainers measured?", "acceptedAnswer": { "@type": "Answer", "text": "[PLACEHOLDER] On qualified pipeline generated. We do not report strictly on raw traffic or impressions." } },
    { "@type": "Question", "name": "[PLACEHOLDER] Do you build e-commerce?", "acceptedAnswer": { "@type": "Answer", "text": "[PLACEHOLDER] Yes, we handle everything from standard Shopify builds to headless Magento architectures." } }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFaqs
  };

  return (
    <>
      <Helmet>
        <title>FAQs — Scottenex</title>
        <meta name="description" content="Answers to the questions we hear most about our engineering and marketing process." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="FAQS"
        headline="Answers to the questions we hear most"
        paragraph="Clear, direct answers about our pricing, timelines, and how we operate."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]}
      />

      <section className="py-24 bg-[var(--surface)] min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-4">
            {allFaqs.map((faq, i) => (
              <details key={i} className="group border border-[var(--line)] rounded-xl bg-[var(--paper)] overflow-hidden">
                <summary className="font-sans font-semibold p-6 cursor-pointer list-none flex justify-between items-center text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-1)]">
                  {faq.name}
                  <span className="transform group-open:rotate-180 transition-transform duration-300 text-[var(--accent-1)]">↓</span>
                </summary>
                <div className="p-6 pt-0 text-[var(--muted-text)] border-t border-[var(--line)] mt-1 leading-relaxed">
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
