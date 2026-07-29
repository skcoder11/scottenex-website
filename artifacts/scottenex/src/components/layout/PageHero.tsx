import React from 'react';
import { BreadcrumbBar } from '../ui/BreadcrumbBar';
import { DiagonalPanel } from '../ui/DiagonalPanel';
import { RevealText } from '../ui/RevealText';

interface PageHeroProps {
  eyebrow: string;
  headline: string;
  paragraph?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  className?: string;
}

export function PageHero({ eyebrow, headline, paragraph, breadcrumbs, children, className = '' }: PageHeroProps) {
  return (
    <DiagonalPanel edge="bottom" className={`bg-[var(--paper)] min-h-[40vh] ${className}`}>
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-32">
        <div className="max-w-3xl">
          {breadcrumbs && (
            <div className="mb-12">
              <BreadcrumbBar items={breadcrumbs} />
            </div>
          )}
          
          <div className="eyebrow mb-6">{eyebrow}</div>
          
          <RevealText 
            text={headline}
            as="h1" 
            className="section-headline font-sans font-bold text-[var(--ink)] mb-8" 
          />
          
          {paragraph && (
            <p className="body-text text-xl text-[var(--muted-text)] mb-8">
              {paragraph}
            </p>
          )}

          {children}
        </div>
      </div>
    </DiagonalPanel>
  );
}
