import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GradientButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'outline';
}

export const GradientButton = ({ 
  children, 
  onClick, 
  className = '', 
  size = 'md',
  variant = 'primary' 
}: GradientButtonProps) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-primary-foreground',
    secondary: 'bg-muted text-foreground border border-border',
    outline: 'bg-transparent border border-primary text-primary',
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative font-semibold rounded-lg overflow-hidden
        transition-all duration-300
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      <motion.span
        className="absolute inset-0 opacity-0"
        style={{ background: 'var(--gradient-primary)' }}
        whileHover={{ opacity: variant === 'outline' ? 0.1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 opacity-0"
          style={{ boxShadow: 'var(--glow-primary)' }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
};
