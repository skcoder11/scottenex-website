import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';

export default function Sitemap() {
  const routes = [
    { title: 'Main', links: [
      { path: '/', label: 'Home' },
      { path: '/about-us/', label: 'About Us' },
      { path: '/portfolio/', label: 'Portfolio' },
      { path: '/industries/', label: 'Industries' },
      { path: '/pricing/', label: 'Pricing' },
      { path: '/contact-us/', label: 'Contact Us' }
    ]},
    { title: 'Services', links: [
      { path: '/services/', label: 'Services Hub' },
      { path: '/services/web-development/', label: 'Web Development' },
      { path: '/services/mobile-app-development/', label: 'Mobile App Development' },
      { path: '/services/software-development/', label: 'Software Development' },
      { path: '/services/database-solutions/', label: 'Database Solutions' },
      { path: '/services/cloud-solutions/', label: 'Cloud Solutions' },
      { path: '/services/ai-solutions/', label: 'AI Solutions' },
      { path: '/services/digital-marketing/', label: 'Digital Marketing' }
    ]},
    { title: 'Company', links: [
      { path: '/team/', label: 'Team' },
      { path: '/careers/', label: 'Careers' },
      { path: '/testimonials/', label: 'Testimonials' },
      { path: '/faqs/', label: 'FAQs' }
    ]},
    { title: 'Resources', links: [
      { path: '/blog/', label: 'Blog' },
      { path: '/privacy-policy/', label: 'Privacy Policy' },
      { path: '/terms-and-conditions/', label: 'Terms and Conditions' },
      { path: '/sitemap/', label: 'Sitemap' }
    ]}
  ];

  return (
    <>
      <Helmet><title>Sitemap — Scottenex</title></Helmet>
      
      <div className="bg-[var(--paper)] pt-24 pb-12 px-6 border-b border-[var(--line)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-sans font-bold text-4xl text-[var(--ink)] mb-4">Sitemap</h1>
          <p className="text-[var(--muted-text)]">Index of all pages on scottenex.com</p>
        </div>
      </div>

      <section className="py-24 bg-[var(--surface)] min-h-[60vh]">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          {routes.map((group, i) => (
            <div key={i}>
              <h2 className="font-sans font-bold text-2xl text-[var(--ink)] mb-6 pb-2 border-b border-[var(--line)]">{group.title}</h2>
              <ul className="space-y-3">
                {group.links.map(link => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-[var(--muted-text)] hover:text-[var(--accent-1)] hover:underline underline-offset-4 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
