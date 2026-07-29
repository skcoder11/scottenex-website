import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useRoute, Link } from 'wouter';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { TiltCard } from '@/components/ui/TiltCard';
import { TagPill } from '@/components/ui/TagPill';
import { portfolioCategories } from '@/data/portfolioCategories';
import NotFound from './not-found';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PortfolioCategory() {
  const [match, params] = useRoute('/portfolio/:category');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  if (!match || !params?.category) return <NotFound />;

  const category = portfolioCategories.find(c => c.slug === params.category);
  if (!category) return <NotFound />;

  // Seed 4-6 placeholder projects
  const projects = Array.from({ length: 5 }).map((_, i) => ({
    id: i,
    title: `[PLACEHOLDER] Project Alpha ${i + 1}`,
    client: `[PLACEHOLDER] Client ${i + 1}`,
    tags: [category.name.split(' ')[0], 'Tech'],
    desc: `[PLACEHOLDER] We architected and built a scalable platform handling over 50,000 concurrent users during peak operational hours. The integration of modern frontend tooling alongside a robust microservices backend reduced total latency by 40%.`
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": category.name,
    "itemListElement": projects.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "CreativeWork",
        "name": p.title
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>{category.name} — Scottenex</title>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PageHero 
        eyebrow="PORTFOLIO"
        headline={category.headline}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Portfolio', href: '/portfolio/' }, { label: category.name }]}
      />

      <section className="py-24 bg-[var(--surface)] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            {projects.map((project, i) => (
              <div key={i} className="break-inside-avoid">
                <TiltCard 
                  onClick={() => setSelectedProject(i)}
                  className="aspect-square md:aspect-auto md:min-h-[400px] flex flex-col justify-end p-8 relative overflow-hidden group cursor-pointer"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-gray-${(i % 3 + 1) * 100} to-gray-${(i % 3 + 2) * 100} z-0`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => (
                        <TagPill key={tag} className="bg-black/30 border-white/20 text-white backdrop-blur-sm">{tag}</TagPill>
                      ))}
                    </div>
                    <h3 className="font-sans font-bold text-3xl text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300">{project.client}</p>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-[var(--surface)] w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-gray-200 relative">
                 <div className="absolute inset-0 flex items-center justify-center text-4xl text-gray-400 font-sans font-bold opacity-30 px-8 text-center leading-tight">
                   {projects[selectedProject].title}
                 </div>
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 bg-white/10 hover:bg-black/5 rounded-full flex items-center justify-center transition-colors border border-black/10 md:border-transparent z-10 text-[var(--ink)]">
                  <X size={24} />
                </button>
                <div className="flex gap-2 mb-6">
                  {projects[selectedProject].tags.map(t => <TagPill key={t}>{t}</TagPill>)}
                </div>
                <h2 className="font-sans font-bold text-3xl text-[var(--ink)] mb-2">{projects[selectedProject].title}</h2>
                <div className="text-[var(--muted-text)] mb-8">{projects[selectedProject].client}</div>
                <p className="body-text text-[var(--ink)] mb-8">{projects[selectedProject].desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <FinalCTA showViewWork={false} />
    </>
  );
}
