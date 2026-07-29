import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { GitCommit, Settings, Megaphone, CheckCircle2 } from 'lucide-react';

export function CompareDiagram({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(() => {
    if (prefersReducedMotion) return;
    if (!containerRef.current) return;

    gsap.from('.compare-item-left', {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true }
    });

    gsap.from('.compare-item-right', {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.8,
      delay: 0.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true }
    });
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className={`grid grid-cols-1 md:grid-cols-2 gap-0 border border-[var(--line)] rounded-xl overflow-hidden ${className}`}>
      {/* Left */}
      <div className="p-8 md:p-12 bg-gray-50 border-b md:border-b-0 md:border-r border-[var(--line)]">
        <h3 className="text-xl font-sans font-semibold text-[var(--muted-text)] mb-8">The usual way</h3>
        <dl className="space-y-6 relative">
          <div className="absolute left-6 top-6 bottom-6 w-px bg-gray-200" />
          {[
            { label: 'Design agency', icon: Settings },
            { label: 'Dev shop', icon: GitCommit },
            { label: 'Marketing vendor', icon: Megaphone },
          ].map((item, i) => (
            <div key={i} className="compare-item-left flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                <item.icon size={20} />
              </div>
              <dt className="text-gray-500 font-medium">{item.label}</dt>
            </div>
          ))}
        </dl>
        <div className="compare-item-left mt-8 pt-8 border-t border-gray-200">
          <div className="text-3xl font-sans font-bold text-gray-400 mb-1">3 handoffs</div>
          <div className="text-sm text-gray-500">before launch</div>
        </div>
      </div>

      {/* Right */}
      <div className="p-8 md:p-12 bg-[var(--surface)]">
        <h3 className="text-xl font-sans font-semibold text-[var(--ink)] mb-8">The Scottenex way</h3>
        <dl className="space-y-6 relative">
          <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-[var(--accent-1)]" />
          {[
            { label: 'Design', icon: CheckCircle2 },
            { label: 'Build', icon: CheckCircle2 },
            { label: 'Grow', icon: CheckCircle2 },
          ].map((item, i) => (
            <div key={i} className="compare-item-right flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-full bg-[var(--accent-1)] flex items-center justify-center text-white shadow-md">
                <item.icon size={20} />
              </div>
              <dt className="text-[var(--ink)] font-semibold">{item.label}</dt>
            </div>
          ))}
        </dl>
        <div className="compare-item-right mt-8 pt-8 border-t border-[var(--line)]">
          <div className="text-3xl font-sans font-bold text-[var(--accent-1)] mb-1">1 accountable team</div>
          <div className="text-sm text-[var(--muted-text)]">end to end</div>
        </div>
      </div>
    </div>
  );
}
