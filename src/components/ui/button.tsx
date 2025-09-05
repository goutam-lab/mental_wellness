// src/components/ui/button.tsx
import { clsx } from 'clsx';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'default' | 'outline' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export function Button({ 
  children, 
  variant = 'default', 
  size = 'md', 
  className,
  onClick 
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'rounded-lg font-medium transition-colors',
        {
          'bg-green-700 text-white hover:bg-green-800': variant === 'default',
          'border border-green-700 text-green-700 hover:bg-green-700 hover:text-white': variant === 'outline',
          'bg-green-100 text-green-800 hover:bg-green-200': variant === 'secondary',
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-4 py-2': size === 'md',
          'px-6 py-3 text-lg': size === 'lg',
        },
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}