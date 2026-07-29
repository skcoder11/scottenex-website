import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { teamMembers } from '@/data/team';

const DEPARTMENTS = ['All', 'Leadership', 'Engineering', 'Design', 'Marketing', 'Client Success'];

export default function TeamGrid() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTeam = activeFilter === 'All' 
    ? teamMembers 
    : teamMembers.filter(member => member.department === activeFilter);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": teamMembers.map((member, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Person",
        "name": member.name,
        "jobTitle": member.role,
        "url": `https://scottenex.com/team/${member.slug}`
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Our Team — Scottenex</title>
        <meta name="description" content="The engineers, designers, and marketers behind Scottenex's work." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="OUR TEAM"
        headline="The people behind the work"
        paragraph="A diverse team of senior engineers, product designers, and growth marketers united by a shared standard of craft."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Team' }]}
      />

      <section className="py-24 bg-[var(--surface)] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-16 border-b border-[var(--line)] pb-4">
            {DEPARTMENTS.map(dept => (
              <button
                key={dept}
                onClick={() => setActiveFilter(dept)}
                className={`pb-4 -mb-[17px] font-sans font-medium text-sm transition-colors border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[var(--accent-1)] ${activeFilter === dept ? 'border-[var(--accent-1)] text-[var(--ink)]' : 'border-transparent text-[var(--muted-text)] hover:text-[var(--ink)]'}`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTeam.map(member => (
              <Link 
                key={member.slug} 
                href={`/team/${member.slug}/`}
                className="group block relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-300"
              >
                {/* Placeholder Image Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10 transition-opacity duration-300 group-hover:to-black/90"></div>
                
                {/* Initials fallback */}
                <div className="absolute inset-0 flex items-center justify-center text-6xl font-sans font-bold text-black/10 z-0 mix-blend-overlay">
                  {member.initials}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform transition-transform duration-300 group-hover:-translate-y-2">
                  <div className="font-sans font-bold text-xl text-white mb-1">{member.name}</div>
                  <div className="text-gray-300 text-sm font-medium">{member.role}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
