import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useRoute, Link } from 'wouter';
import { BreadcrumbBar } from '@/components/ui/BreadcrumbBar';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { blogPosts } from '@/data/blogPosts';
import NotFound from './not-found';

export default function BlogPost() {
  const [match, params] = useRoute('/blog/:slug');
  
  if (!match || !params?.slug) return <NotFound />;

  const post = blogPosts.find(p => p.slug === params.slug);
  if (!post) return <NotFound />;

  const related = blogPosts
    .filter(p => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  if (related.length < 3) {
    const fill = blogPosts.filter(p => p.slug !== post.slug && !related.find(r => r.slug === p.slug));
    related.push(...fill.slice(0, 3 - related.length));
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "datePublished": post.date,
    "dateModified": post.date,
    "author": [{ "@type": "Organization", "name": "Scottenex Engineering Team" }]
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | Scottenex</title>
        <meta name="description" content={post.excerpt} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article className="bg-[var(--surface)] min-h-screen pt-24 pb-32">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-12">
            <BreadcrumbBar items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog/' },
              { label: post.category }
            ]} />
          </div>

          <div className="mb-8"><TagPill>{post.category}</TagPill></div>
          
          <h1 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-[var(--ink)] mb-8 tracking-tight leading-[1.1]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 py-6 border-y border-[var(--line)] mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--ink)] text-[var(--inverse)] flex items-center justify-center font-bold text-sm">SE</div>
              <div>
                <div className="font-sans font-bold text-[var(--ink)] text-sm">Scottenex Engineering</div>
                <div className="text-xs text-[var(--muted-text)]">Author</div>
              </div>
            </div>
            <div className="w-px h-8 bg-[var(--line)] hidden sm:block"></div>
            <div className="text-sm text-[var(--muted-text)]">
              Published {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
            <div className="w-px h-8 bg-[var(--line)] hidden sm:block"></div>
            <div className="text-sm text-[var(--muted-text)]">
              {post.readTime} read
            </div>
          </div>

          <div className="prose prose-lg prose-headings:font-sans prose-headings:font-bold prose-headings:text-[var(--ink)] prose-p:text-[var(--ink)] prose-a:text-[var(--accent-1)] max-w-none mb-24">
            <p className="text-2xl text-[var(--muted-text)] leading-relaxed mb-12">
              {post.excerpt}
            </p>
            
            <h2>[PLACEHOLDER] The Core Argument</h2>
            <p>
              [PLACEHOLDER] Most projects begin with an assumption that the current stack is inherently the best tool for the job. In reality, the rendering strategy you pick defines the ceiling for performance, the floor for operational costs, and the velocity at which the marketing team can operate without developer intervention.
            </p>
            <p>
              [PLACEHOLDER] We look at three variables before choosing an architecture:
            </p>
            <ul>
              <li><strong>Content Velocity:</strong> How often does the editorial team need to publish without running a build?</li>
              <li><strong>Dynamic Interaction:</strong> Does the page rely on heavy client-side state?</li>
              <li><strong>Search Imperative:</strong> Is ranking the absolute primary goal of the URL?</li>
            </ul>

            <h2>[PLACEHOLDER] Technical Trade-offs</h2>
            <p>
              [PLACEHOLDER] Server-side rendering (SSR) ensures crawlers see fully constructed HTML, avoiding the JavaScript execution tax. However, leaning entirely on SSR can increase Time to First Byte (TTFB) under load. We often balance this with Static Site Generation (SSG) for core marketing pages while reserving SSR for dynamic inventory routes.
            </p>

            <blockquote>
              <p>"[PLACEHOLDER] If the marketing team cannot update the homepage without waiting 15 minutes for a build pipeline to clear, the architecture has failed the business."</p>
            </blockquote>

            <p>
              [PLACEHOLDER] Ultimately, the right decision balances engineering purity with business reality. At Scottenex, we map the codebase directly to the operational tempo of the client's team.
            </p>
          </div>
        </div>

        {/* Related Posts */}
        <div className="max-w-7xl mx-auto px-6 border-t border-[var(--line)] pt-24 mt-24">
          <h3 className="font-sans font-bold text-3xl text-[var(--ink)] mb-12">Keep reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map(r => (
              <TiltCard key={r.slug} as={Link} href={`/blog/${r.slug}/`} className="flex flex-col h-full">
                <div className="mb-4"><TagPill>{r.category}</TagPill></div>
                <h4 className="font-sans font-bold text-xl text-[var(--ink)] mb-3">{r.title}</h4>
                <p className="text-[var(--muted-text)] text-sm line-clamp-3">{r.excerpt}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </article>

      <FinalCTA />
    </>
  );
}
