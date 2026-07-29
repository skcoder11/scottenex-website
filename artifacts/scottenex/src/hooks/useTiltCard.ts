import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';

export function useTiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktop) return;

    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'rotationY', { ease: 'power3', duration: 0.5 });
    const yTo = gsap.quickTo(el, 'rotationX', { ease: 'power3', duration: 0.5 });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const multiplier = 8; // Max 8 degrees
      const xRot = ((y / rect.height) - 0.5) * -multiplier;
      const yRot = ((x / rect.width) - 0.5) * multiplier;

      xTo(xRot);
      yTo(yRot);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  return ref;
}
