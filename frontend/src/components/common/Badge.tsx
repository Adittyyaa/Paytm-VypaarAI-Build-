import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', size = 'sm' }) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full';
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };
  
  const variantClasses = {
    success: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    error: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',
    info: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    neutral: 'bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300',
  };
  
  return (
    <span className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
};
