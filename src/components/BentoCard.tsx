import React, { type ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  glow?: 'lime' | 'purple' | 'blue' | 'none';
}

export const BentoCard: React.FC<BentoCardProps> = ({ children, className, glow = 'none' }) => {
  return (
    <div 
      className={cn(
        "bg-card border border-white/5 rounded-3xl p-6 relative overflow-hidden transition-all duration-300 hover:border-opacity-50",
        glow === 'lime' && "hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10",
        glow === 'purple' && "hover:border-accent-secondary/50 hover:shadow-lg hover:shadow-accent-secondary/10",
        glow === 'blue' && "hover:border-accent-tertiary/50 hover:shadow-lg hover:shadow-accent-tertiary/10",
        className
      )}
    >
      {children}
    </div>
  );
};
