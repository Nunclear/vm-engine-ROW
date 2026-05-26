import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-slate-700/50 text-slate-200',
  success: 'bg-emerald-600/30 text-emerald-300',
  warning: 'bg-amber-600/30 text-amber-300',
  error: 'bg-red-600/30 text-red-300',
  info: 'bg-cyan-600/30 text-cyan-300'
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', children, className, ...props }, ref) => (
    <span
      ref={ref}
      className={`
        inline-flex items-center px-2.5 py-1 rounded-lg
        text-xs font-medium
        ${variantStyles[variant]}
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </span>
  )
);

Badge.displayName = 'Badge';
