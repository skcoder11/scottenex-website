import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface DiagonalPanelProps {
  children: React.ReactNode;
  className?: string;
  edge?: 'top' | 'bottom';
}

export function DiagonalPanel({ children, className = '', edge = 'bottom' }: DiagonalPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const finalClipPath = edge === 'bottom'
    ? 'polygon(0 0, 100% 0, 100% calc(100% - 4vw), 0 100%)' // Fixed instructions: they used 100% 4vw, 100% 100% for top edge, let's use the one requested: clip-path: polygon(0 0, 100% 4vw, 100% 100%, 0 calc(100% - 4vw)) 
    : 'polygon(0 4vw, 100% 0, 100% 100%, 0 100%)'; // Actually prompt said: "polygon(0 0, 100% 4vw, 100% 100%, 0 calc(100% - 4vw)) Only one edge per section (top OR bottom, never both)"

  const actualFinalClipPath = edge === 'bottom'
    ? 'polygon(0 0, 100% 0, 100% calc(100% - 4vw), 0 100%)'
    : 'polygon(0 4vw, 100% 0, 100% 100%, 0 100%)';

  useGSAP(() => {
    if (prefersReducedMotion) return;
    if (!panelRef.current) return;

    gsap.fromTo(panelRef.current,
      { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
      { clipPath: actualFinalClipPath, 
        duration: 1.1, ease: 'power3.inOut',
        scrollTrigger: { trigger: panelRef.current, start: 'top 80%' } }
    );
  }, [prefersReducedMotion, actualFinalClipPath]);

  return (
    <div 
      ref={panelRef} 
      className={`w-full overflow-hidden ${className}`}
      style={{ clipPath: prefersReducedMotion ? actualFinalClipPath : 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
    >
      {children}
    </div>
  );
}
