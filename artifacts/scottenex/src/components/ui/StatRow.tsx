import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export function StatRow({ stats, className = '' }: { stats: Stat[], className?: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(() => {
    if (prefersReducedMotion) return;
    if (!rowRef.current) return;

    const targets = gsap.utils.toArray('.stat-number', rowRef.current);
    
    targets.forEach((target: any) => {
      const endValue = parseFloat(target.dataset.value);
      gsap.fromTo(target, 
        { textContent: 0 },
        { 
          textContent: endValue,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: target,
            start: 'top 90%',
            once: true
          }
        }
      );
    });
  }, [prefersReducedMotion]);

  return (
    <div ref={rowRef} className={`grid grid-cols-2 md:grid-cols-${stats.length} gap-8 ${className}`}>
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col">
          <div className="font-sans font-bold text-[clamp(2.2rem,5vw,3.5rem)] leading-none mb-2">
            {stat.prefix}
            <span className="stat-number" data-value={stat.value}>
              {prefersReducedMotion ? stat.value : '0'}
            </span>
            {stat.suffix}
          </div>
          <div className="text-[var(--muted-text)] text-sm font-medium">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
