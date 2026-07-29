import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useRoute, Link } from 'wouter';
import { BreadcrumbBar } from '@/components/ui/BreadcrumbBar';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { Linkedin } from 'lucide-react';
import { teamMembers } from '@/data/team';
import NotFound from './not-found';

export default function TeamMember() {
  const [match, params] = useRoute('/team/:slug');
  
  if (!match || !params?.slug) return <NotFound />;
  
  const member = teamMembers.find(m => m.slug === params.slug);
  if (!member) return <NotFound />;

  const relatedMembers = teamMembers
    .filter(m => m.department === member.department && m.slug !== member.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": member.name,
    "jobTitle": member.role,
    "worksFor": {
      "@type": "Organization",
      "name": "Scottenex"
    }
  };

  return (
    <>
      <Helmet>
        <title>{member.name} — {member.role} | Scottenex</title>
        <meta name="description" content={`${member.name} is a ${member.role} at Scottenex.`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="bg-[var(--surface)] min-h-screen pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <BreadcrumbBar items={[
              { label: 'Home', href: '/' },
              { label: 'Team', href: '/team/' },
              { label: member.name }
            ]} />
          </div>

          <div className="flex flex-col-reverse md:flex-row gap-16 lg:gap-24 mb-32">
            {/* Left Col */}
            <div className="w-full md:w-[55%] pt-8">
              <div className="eyebrow mb-4">{member.role}</div>
              <h1 className="font-sans font-bold text-5xl md:text-6xl text-[var(--ink)] mb-8 tracking-tight">
                {member.name}
              </h1>
              
              <div className="h-px w-full bg-[var(--line)] mb-8"></div>
              
              <div className="flex items-center gap-4 mb-12">
                <a href="#" className="w-10 h-10 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>

              <div className="prose body-text text-[var(--muted-text)]">
                <p>
                  [PLACEHOLDER] {member.name} brings over a decade of experience to Scottenex, specializing in high-performance digital delivery. Their work ensures that our clients receive platforms built for scale.
                </p>
                <p className="mt-6">
                  [PLACEHOLDER] Prior to joining Scottenex, they led teams across multiple successful startups and enterprise transformations. They believe deeply in the one-team approach, eliminating silos between engineering and growth.
                </p>
              </div>
            </div>

            {/* Right Col */}
            <div className="w-full md:w-[45%]">
              <div className="aspect-[4/5] bg-gradient-to-br from-gray-100 to-gray-300 relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 flex items-center justify-center text-9xl font-sans font-bold text-black/10 mix-blend-overlay">
                  {member.initials}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Members */}
        {relatedMembers.length > 0 && (
          <div className="max-w-7xl mx-auto px-6 border-t border-[var(--line)] pt-24">
            <h2 className="font-sans font-bold text-2xl text-[var(--ink)] mb-12">More from {member.department}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedMembers.map(m => (
                <TiltCard key={m.slug} as={Link} href={`/team/${m.slug}/`} className="flex items-center gap-4 p-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 shrink-0 flex items-center justify-center text-sm font-bold text-black/20">
                    {m.initials}
                  </div>
                  <div>
                    <div className="font-sans font-bold text-[var(--ink)]">{m.name}</div>
                    <div className="text-sm text-[var(--muted-text)]">{m.role}</div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        )}
      </section>

      <FinalCTA />
    </>
  );
}
