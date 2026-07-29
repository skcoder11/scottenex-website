import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface RevealTextProps {
  text: string;
  className?: string;
  as?: any;
  delay?: number;
  duration?: number;
  isTwist?: boolean; // For the serif twist line
}

export function RevealText({ text, className = '', as: Component = 'div', delay = 0, duration = 1, isTwist = false }: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Split text by <br/> if any, otherwise just one line
  const lines = text.split('\n');

  useGSAP(() => {
    if (prefersReducedMotion) return;
    if (!containerRef.current) return;

    const targets = gsap.utils.toArray('.reveal-line-inner', containerRef.current);

    gsap.fromTo(targets,
      { yPercent: 110 },
      { 
        yPercent: 0,
        duration: isTwist ? 1.2 : duration,
        delay: delay,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true
        }
      }
    );
  }, [prefersReducedMotion, delay, duration, isTwist]);

  if (prefersReducedMotion) {
    return (
      <Component className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">{line}</span>
        ))}
      </Component>
    );
  }

  return (
    <Component ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden relative">
          <span className="reveal-line-inner block will-change-transform pb-1">
            {line}
          </span>
        </span>
      ))}
    </Component>
  );
}
