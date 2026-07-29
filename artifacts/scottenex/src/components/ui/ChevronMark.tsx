import React from 'react';

export function ChevronMark({ className = '' }: { className?: string }) {
  return (
    <svg 
      className={`w-7 h-7 ${className}`} 
      viewBox="0 0 28 28" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M6 14L14 6L22 14" stroke="url(#accent-gradient)" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter"/>
      <path d="M6 22L14 14L22 22" stroke="url(#accent-gradient)" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter"/>
      <defs>
        <linearGradient id="accent-gradient" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--accent-1)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
