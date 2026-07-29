import React from 'react';
import { useTiltCard } from '@/hooks/useTiltCard';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: any;
  href?: string;
}

export function TiltCard({ children, className = '', onClick, as: Component = 'div', href, ...rest }: TiltCardProps) {
  const ref = useTiltCard();

  return (
    <Component
      ref={ref as any}
      onClick={onClick}
      href={href}
      className={`block bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 transition-colors hover:border-gray-300 [transform-style:preserve-3d] ${onClick || href ? 'cursor-pointer' : ''} ${className}`}
      style={{ perspective: 1000 }}
      {...rest}
    >
      <div className="[transform:translateZ(30px)]">
        {children}
      </div>
    </Component>
  );
}
