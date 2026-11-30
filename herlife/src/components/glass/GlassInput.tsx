import { InputHTMLAttributes, forwardRef, ReactNode } from 'react';

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  wrapperClassName?: string;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ label, error, hint, leftIcon, rightIcon, wrapperClassName = '', className = '', ...props }, ref) => {
    return (
      <div className={`flex flex-col gap-1.5 ${wrapperClassName}`}>
        {label && (
          <label className="text-sm font-medium text-deep-rose font-body">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3.5 text-muted-mauve pointer-events-none">{leftIcon}</span>
          )}
          <input
            ref={ref}
            className={`
              glass-input w-full px-4 py-3
              text-dark-peony placeholder-soft-pink-rose/70
              font-body text-sm
              focus:outline-none focus:ring-2 focus:ring-peony-red/40 focus:border-peony-red/60
              transition-all duration-200
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${error ? 'border-emergency focus:ring-emergency/30' : ''}
              ${className}
            `}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-3.5 text-muted-mauve pointer-events-none">{rightIcon}</span>
          )}
        </div>
        {error && <p className="text-xs text-emergency font-body">{error}</p>}
        {hint && !error && <p className="text-xs text-text-muted font-body">{hint}</p>}
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';
