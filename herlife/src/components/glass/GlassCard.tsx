import { ReactNode, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

type Variant = 'light' | 'dark' | 'blush' | 'wine';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  variant?: Variant;
  padding?: string;
  children: ReactNode;
  noBorder?: boolean;
  hover?: boolean;
}

const variantClasses: Record<Variant, string> = {
  light: 'glass-card',
  dark: 'glass-card-dark',
  blush: 'glass-card',
  wine: 'glass-card-dark',
};

const variantStyles: Record<Variant, React.CSSProperties> = {
  light: {},
  dark: {},
  blush: { background: 'rgba(252,212,230,0.55)', borderColor: 'rgba(248,168,204,0.4)' },
  wine: { background: 'rgba(109,29,50,0.75)', borderColor: 'rgba(176,16,80,0.4)' },
};

export function GlassCard({
  variant = 'light',
  padding = 'p-5',
  children,
  className = '',
  noBorder = false,
  hover = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={`${variantClasses[variant]} ${padding} ${hover ? 'cursor-pointer' : ''} ${noBorder ? '!border-0' : ''} ${className}`}
      style={variantStyles[variant]}
      whileHover={hover ? { y: -2, boxShadow: '0 12px 40px rgba(74,8,24,0.16)' } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
