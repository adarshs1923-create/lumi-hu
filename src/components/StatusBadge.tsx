import { motion } from 'framer-motion';

type Status = 'pending' | 'in-progress' | 'resolved' | 'urgent';
type Priority = 'low' | 'medium' | 'high' | 'critical';

interface StatusBadgeProps {
  status?: Status;
  priority?: Priority;
  className?: string;
}

const statusConfig = {
  pending: { 
    bg: 'bg-warning/20', 
    text: 'text-warning', 
    glow: 'shadow-[0_0_10px_hsl(38,92%,50%,0.3)]',
    label: 'Pending' 
  },
  'in-progress': { 
    bg: 'bg-primary/20', 
    text: 'text-primary', 
    glow: 'shadow-[0_0_10px_hsl(186,100%,50%,0.3)]',
    label: 'In Progress' 
  },
  resolved: { 
    bg: 'bg-success/20', 
    text: 'text-success', 
    glow: 'shadow-[0_0_10px_hsl(142,76%,50%,0.3)]',
    label: 'Resolved' 
  },
  urgent: { 
    bg: 'bg-destructive/20', 
    text: 'text-destructive', 
    glow: 'shadow-[0_0_10px_hsl(0,84%,60%,0.3)]',
    label: 'Urgent' 
  },
};

const priorityConfig = {
  low: { 
    bg: 'bg-muted', 
    text: 'text-muted-foreground', 
    glow: '',
    label: 'Low' 
  },
  medium: { 
    bg: 'bg-warning/20', 
    text: 'text-warning', 
    glow: '',
    label: 'Medium' 
  },
  high: { 
    bg: 'bg-destructive/20', 
    text: 'text-destructive', 
    glow: '',
    label: 'High' 
  },
  critical: { 
    bg: 'bg-destructive/30', 
    text: 'text-destructive', 
    glow: 'shadow-[0_0_10px_hsl(0,84%,60%,0.5)]',
    label: 'Critical' 
  },
};

export const StatusBadge = ({ status, priority, className = '' }: StatusBadgeProps) => {
  const config = status ? statusConfig[status] : priority ? priorityConfig[priority] : null;
  
  if (!config) return null;

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
        ${config.bg} ${config.text} ${config.glow} ${className}
      `}
    >
      {(status === 'urgent' || priority === 'critical') && (
        <motion.span
          className="w-2 h-2 rounded-full bg-current mr-2"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
      {config.label}
    </motion.span>
  );
};
