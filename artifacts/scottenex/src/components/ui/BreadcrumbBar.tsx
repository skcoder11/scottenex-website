import React from 'react';
import { Link } from 'wouter';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbBar({ items, className = '' }: { items: BreadcrumbItem[], className?: string }) {
  return (
    <nav className={`flex items-center text-sm ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            {item.href && !isLast ? (
              <Link href={item.href} className="text-[var(--muted-text)] hover:text-[var(--ink)] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-[var(--ink)] font-semibold" : "text-[var(--muted-text)]"}>
                {item.label}
              </span>
            )}
            {!isLast && <span className="mx-2 text-[var(--line)]">/</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
