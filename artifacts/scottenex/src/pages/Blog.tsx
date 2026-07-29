import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { blogPosts } from '@/data/blogPosts';

const CATEGORIES = ['All', 'Web Development', 'Mobile Apps', 'AI and Automation', 'Digital Marketing', 'Company News'];

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredPosts = activeFilter === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeFilter);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": blogPosts.map((post, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "BlogPosting",
        "headline": post.title,
        "url": `https://scottenex.com/blog/${post.slug}/`,
        "datePublished": post.date
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Blog — Scottenex</title>
        <meta name="description" content="Notes on building and growing digital products." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="BLOG"
        headline="Notes on building and growing digital products"
        paragraph="Essays on technical architecture, organic search strategy, and agency operations."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="py-24 bg-[var(--surface)] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-sans font-medium transition-colors border outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-1)] ${activeFilter === cat ? 'bg-[var(--ink)] text-[var(--inverse)] border-[var(--ink)]' : 'bg-transparent text-[var(--ink)] border-[var(--line)] hover:border-gray-400'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            {filteredPosts.map(post => (
              <div key={post.slug} className="break-inside-avoid">
                <TiltCard as={Link} href={`/blog/${post.slug}/`} className="flex flex-col">
                  <div className="mb-6 flex items-center justify-between">
                    <TagPill>{post.category}</TagPill>
                    <span className="text-sm text-[var(--muted-text)] font-medium">{post.readTime} read</span>
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-[var(--ink)] mb-4">{post.title}</h3>
                  <p className="text-[var(--muted-text)] mb-6 text-lg">{post.excerpt}</p>
                  <div className="text-sm text-[var(--muted-text)]">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
