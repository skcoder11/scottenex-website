import React from 'react';
import { useMagneticButton } from '@/hooks/useMagneticButton';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  as?: any;
  href?: string;
}

export function MagneticButton({ children, className = '', variant = 'primary', onClick, as: Component = 'button', href, ...rest }: MagneticButtonProps) {
  const ref = useMagneticButton();

  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-full font-sans font-semibold tracking-wide transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-1)]";
  
  const variants = {
    primary: "bg-[var(--ink)] text-[var(--inverse)] hover:bg-gray-800",
    outline: "bg-transparent text-[var(--ink)] border border-[var(--ink)] hover:bg-gray-50"
  };

  return (
    <Component
      ref={ref as any}
      onClick={onClick}
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
