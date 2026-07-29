import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';

export function useMagneticButton() {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktop) return;

    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { ease: 'power3', duration: 0.5 });
    const yTo = gsap.quickTo(el, 'y', { ease: 'power3', duration: 0.5 });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(Math.pow(e.clientX - cx, 2) + Math.pow(e.clientY - cy, 2));
      
      if (distance < 80) { // 80px radius
        const dx = (e.clientX - cx) * 0.2; // Translate up to ~16px but usually smaller
        const dy = (e.clientY - cy) * 0.2;
        
        // Clamp to max 8px
        xTo(Math.max(-8, Math.min(8, dx)));
        yTo(Math.max(-8, Math.min(8, dy)));
      } else {
        xTo(0);
        yTo(0);
      }
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  return ref;
}
