import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Link } from 'wouter';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function Careers() {
  const [selectedRole, setSelectedRole] = useState<{title: string, dept: string} | null>(null);

  const roles = [
    { title: '[PLACEHOLDER] Senior Full Stack Engineer (React/Node)', dept: 'Engineering', location: 'Remote (India/US)', type: 'Full-time' },
    { title: '[PLACEHOLDER] SEO Strategist', dept: 'Marketing', location: 'Ahmedabad, India', type: 'Full-time' },
    { title: '[PLACEHOLDER] Mid-Level Product Designer', dept: 'Design', location: 'Remote (Global)', type: 'Full-time' },
    { title: '[PLACEHOLDER] Technical Project Manager', dept: 'Leadership', location: 'Ahmedabad, India', type: 'Full-time' }
  ];

  return (
    <>
      <Helmet>
        <title>Careers — Scottenex</title>
        <meta name="description" content="Build alongside people who care about the craft." />
      </Helmet>

      <PageHero 
        eyebrow="CAREERS"
        headline="Build alongside people who care about the craft"
        paragraph="We are a team of senior engineers and marketers who value deep focus, transparent scoping, and taking actual ownership of the end result."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />

      <section className="py-24 bg-[var(--paper)]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="eyebrow mb-8">OPEN POSITIONS</div>
          <div className="space-y-4">
            {roles.map((role, i) => (
              <TiltCard key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 gap-6">
                <div>
                  <div className="flex gap-2 mb-3">
                    <TagPill>{role.dept}</TagPill>
                    <TagPill className="bg-transparent border-transparent px-1">{role.location}</TagPill>
                  </div>
                  <h3 className="font-sans font-bold text-xl text-[var(--ink)]">{role.title}</h3>
                </div>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <button 
                      onClick={() => setSelectedRole(role)}
                      className="font-sans font-semibold text-[var(--accent-1)] hover:text-[var(--accent-2)] transition-colors shrink-0 outline-none"
                    >
                      View role →
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl bg-[var(--surface)] border border-[var(--line)]">
                    <DialogHeader>
                      <DialogTitle className="font-sans font-bold text-3xl mb-2">{role.title}</DialogTitle>
                      <div className="flex gap-2 text-sm text-[var(--muted-text)] font-medium pb-6 border-b border-[var(--line)]">
                        <span>{role.dept}</span> • <span>{role.location}</span> • <span>{role.type}</span>
                      </div>
                    </DialogHeader>
                    <div className="prose prose-sm pt-4">
                      <p className="font-medium text-lg">[PLACEHOLDER] We are looking for a senior practitioner to take ownership of complex builds.</p>
                      <h4 className="font-sans font-bold text-lg mt-6 mb-2">What you will do</h4>
                      <ul className="list-disc pl-5 space-y-1 mb-6 text-[var(--muted-text)]">
                        <li>[PLACEHOLDER] Architect and implement scalable solutions.</li>
                        <li>[PLACEHOLDER] Work directly with clients during discovery phases.</li>
                        <li>[PLACEHOLDER] Mentor mid-level team members.</li>
                      </ul>
                      <h4 className="font-sans font-bold text-lg mt-6 mb-2">What you need</h4>
                      <ul className="list-disc pl-5 space-y-1 mb-8 text-[var(--muted-text)]">
                        <li>[PLACEHOLDER] 5+ years of production experience.</li>
                        <li>[PLACEHOLDER] Strong communication skills for async work.</li>
                      </ul>
                      <MagneticButton as={Link} href={`/contact-us/?role=${encodeURIComponent(role.title)}`} className="w-full">
                        Apply for this role
                      </MagneticButton>
                    </div>
                  </DialogContent>
                </Dialog>

              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] text-[var(--inverse)] py-32 inverse-theme">
        <div className="max-w-7xl mx-auto px-6">
          <div className="eyebrow mb-6 text-[var(--inverse-muted)]">LIFE AT SCOTTENEX</div>
          <h2 className="section-headline font-sans font-bold mb-16 text-[var(--inverse)]">How we operate</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-sans font-bold text-2xl mb-4 text-[var(--inverse)]">Senior led, low ego</h3>
              <p className="text-[var(--inverse-muted)]">We hire practitioners, not just managers. You will work alongside people who can deeply evaluate your code or copy and respect the craft behind it.</p>
            </div>
            <div>
              <h3 className="font-sans font-bold text-2xl mb-4 text-[var(--inverse)]">Real ownership on real projects</h3>
              <p className="text-[var(--inverse-muted)]">You won't be siloed onto a single legacy codebase for years. You will own the architecture or strategy for multiple client builds from day one.</p>
            </div>
            <div>
              <h3 className="font-sans font-bold text-2xl mb-4 text-[var(--inverse)]">Remote friendly, async by default</h3>
              <p className="text-[var(--inverse-muted)]">We trust our team to manage their hours. We prefer well-written documentation and PRs over mandatory status meetings.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[var(--surface)]">
        <div className="max-w-3xl mx-auto px-6">
          <TiltCard className="p-12 text-center bg-[var(--paper)]">
            <h2 className="font-sans font-bold text-3xl mb-4 text-[var(--ink)]">Looking for an internship?</h2>
            <p className="body-text text-[var(--muted-text)] mb-8">
              We periodically take on highly motivated interns in our engineering and marketing departments. If you have a strong portfolio of self-directed projects, we want to talk.
            </p>
            <MagneticButton as={Link} href="/contact-us/?subject=Internship" variant="outline">
              Apply for an internship
            </MagneticButton>
          </TiltCard>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
