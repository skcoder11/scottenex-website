import React from 'react';

interface MarqueeBarProps {
  items: string[];
}

export function MarqueeBar({ items }: MarqueeBarProps) {
  const content = items.join(' | ');

  return (
    <div className="w-full overflow-hidden bg-[var(--ink)] text-[var(--inverse)] py-2 text-sm font-medium tracking-wide">
      <div className="flex w-[200%] animate-[marquee_20s_linear_infinite] hover:[animation-play-state:paused]">
        <div className="w-1/2 flex justify-around items-center shrink-0">
          {items.map((item, i) => (
            <React.Fragment key={`a-${i}`}>
              <span className="px-4">{item}</span>
              {i < items.length - 1 && <span className="text-[var(--inverse-muted)]">|</span>}
            </React.Fragment>
          ))}
          <span className="text-[var(--inverse-muted)] px-4">|</span>
        </div>
        <div className="w-1/2 flex justify-around items-center shrink-0">
          {items.map((item, i) => (
            <React.Fragment key={`b-${i}`}>
              <span className="px-4">{item}</span>
              {i < items.length - 1 && <span className="text-[var(--inverse-muted)]">|</span>}
            </React.Fragment>
          ))}
          <span className="text-[var(--inverse-muted)] px-4">|</span>
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
