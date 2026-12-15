import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  icon,
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  
  const variantClasses = {
    primary: 'bg-paytm-blue text-white hover:bg-paytm-secondary-blue focus:ring-paytm-blue',
    secondary: 'bg-white dark:bg-dark-bg text-paytm-navy dark:text-dark-text border border-paytm-border dark:border-dark-border hover:bg-paytm-light-bg dark:hover:bg-dark-surface focus:ring-paytm-blue',
    ghost: 'text-paytm-text dark:text-dark-text hover:bg-paytm-light-bg dark:hover:bg-dark-surface focus:ring-paytm-blue',
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};
