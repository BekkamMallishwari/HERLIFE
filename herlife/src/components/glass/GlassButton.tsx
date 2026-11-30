import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'emergency' | 'glass';
type Size = 'sm' | 'md' | 'lg' | 'xl';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-7 py-3.5 text-base gap-2',
  xl: 'px-8 py-4 text-base gap-2.5',
};

const variantBase: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  emergency: 'btn-emergency',
  glass: 'glass-card border border-petal-blush/40 text-deep-rose font-semibold',
};

export function GlassButton({
  variant = 'primary',
  size = 'md',
  children,
  isLoading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}: GlassButtonProps) {
  return (
    <motion.button
      className={`
        ${variantBase[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || isLoading ? 'opacity-60 cursor-not-allowed' : ''}
        inline-flex items-center justify-center rounded-pill font-body font-semibold
        transition-all select-none
        ${className}
      `}
      whileTap={!disabled && !isLoading ? { scale: 0.97 } : undefined}
      disabled={disabled || isLoading}
      {...(props as Record<string, unknown>)}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </motion.button>
  );
}
