import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-semibold text-slate-200">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`
          w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2
          text-white placeholder-slate-500
          transition-all duration-200
          focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-red-600 ring-2 ring-red-600/30' : ''}
          ${className || ''}
        `}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
);

Input.displayName = 'Input';
