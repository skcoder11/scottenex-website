import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TabExplorer } from '@/components/ui/TabExplorer';

export default function ServicesHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Software Development & Digital Marketing Services",
    "provider": {
      "@type": "Organization",
      "name": "Scottenex"
    }
  };

  return (
    <>
      <Helmet>
        <title>Services — Scottenex</title>
        <meta name="description" content="Seven service lines, one accountable team. Web, mobile, software, database, cloud, AI, and digital marketing." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="OUR SERVICES"
        headline="Seven service lines, one accountable team"
        paragraph="We provide end-to-end digital delivery. From the first database migration to the ongoing search marketing campaign, every discipline works together."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      <section className="py-32 bg-[var(--surface)] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6">
          <TabExplorer tabs={[
            { id: 'web', label: 'Web Development', description: 'Marketing sites, ecommerce, and custom web platforms.', outcome: 'WordPress, Wix, Webflow, Shopify, Framer, Magento, WooCommerce' },
            { id: 'mobile', label: 'Mobile Apps', description: 'Native and cross platform apps for iOS and Android.', outcome: 'React Native, Flutter, Dart, Swift, Java, Kotlin' },
            { id: 'software', label: 'Software Development', description: 'Custom frontend and backend engineering.', outcome: 'HTML, CSS, TypeScript, React, Next.js, Angular, Tailwind, Bootstrap, Laravel, Django/Flask/FastAPI, Node.js, Spring Boot' },
            { id: 'database', label: 'Database Solutions', description: 'Schema design, migration, and managed data stores.', outcome: 'MySQL, PostgreSQL, MongoDB, Firebase, Redis, MariaDB' },
            { id: 'cloud', label: 'Cloud Solutions', description: 'Architecture and managed hosting across major clouds.', outcome: 'AWS, Microsoft Azure, Google Cloud Platform, DigitalOcean' },
            { id: 'ai', label: 'AI Solutions', description: 'Automation, agentic systems, and applied machine learning.', outcome: 'AI workflow automation, agentic AI, generative AI, data science, machine learning, LangChain, blockchain' },
            { id: 'marketing', label: 'Digital Marketing', description: 'Search, content, and paid programs built for visibility in classic and AI search.', outcome: 'SEO, AIO, GEO, AEO, content marketing, social media marketing, PPC management' }
          ]} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
