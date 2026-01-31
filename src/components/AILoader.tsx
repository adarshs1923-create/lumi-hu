import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';

interface AILoaderProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AILoader = ({ text = 'AI is analyzing...', size = 'md' }: AILoaderProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center gap-4"
    >
      <div className="relative">
        <motion.div
          className={`${sizeClasses[size]} rounded-full bg-gradient-to-r from-primary to-secondary`}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ filter: 'blur(10px)' }}
        />
        <motion.div
          className={`absolute inset-0 ${sizeClasses[size]} rounded-full bg-card flex items-center justify-center`}
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Brain className="w-1/2 h-1/2 text-primary" />
        </motion.div>
        
        {/* Orbiting dots */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.3,
            }}
            style={{
              top: '50%',
              left: '50%',
              transformOrigin: '0 -24px',
            }}
          />
        ))}
      </div>
      
      <motion.p
        className={`${textSizes[size]} text-muted-foreground font-medium`}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {text}
      </motion.p>
    </motion.div>
  );
};
