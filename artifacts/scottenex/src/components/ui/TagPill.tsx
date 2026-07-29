import React from 'react';

export function TagPill({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--muted-text)] ${className}`}>
      {children}
    </span>
  );
}
