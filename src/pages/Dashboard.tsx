import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  MessageSquare,
  Calendar,
  ArrowRight,
  ChevronRight,
  Users
} from 'lucide-react';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Navbar } from '@/components/Navbar';
import { AnimatedCard } from '@/components/AnimatedCard';
import { StatusBadge } from '@/components/StatusBadge';
import { GradientButton } from '@/components/GradientButton';

// Mock data - PROTOTYPE
const mockIssues = [
  {
    id: '1',
    title: 'Water leakage in bathroom',
    category: 'Plumbing',
    location: 'Block A - Room 203',
    status: 'in-progress' as const,
    priority: 'high' as const,
    createdAt: '2 hours ago',
    similarCount: 5,
    updates: [
      { time: '2 hours ago', text: 'Issue reported' },
      { time: '1 hour ago', text: 'Assigned to maintenance team' },
      { time: '30 min ago', text: 'Technician on the way' },
    ],
  },
  {
    id: '2',
    title: 'WiFi connectivity issues',
    category: 'Internet',
    location: 'Block B - Floor 3',
    status: 'pending' as const,
    priority: 'medium' as const,
    createdAt: '5 hours ago',
    similarCount: 12,
    updates: [
      { time: '5 hours ago', text: 'Issue reported' },
      { time: '3 hours ago', text: 'Under review' },
    ],
  },
  {
    id: '3',
    title: 'Broken study lamp',
    category: 'Electrical',
    location: 'Study Room - Ground Floor',
    status: 'resolved' as const,
    priority: 'low' as const,
    createdAt: '1 day ago',
    similarCount: 2,
    updates: [
      { time: '1 day ago', text: 'Issue reported' },
      { time: '12 hours ago', text: 'Parts ordered' },
      { time: '4 hours ago', text: 'Issue resolved' },
    ],
  },
  {
    id: '4',
    title: 'AC not cooling properly',
    category: 'HVAC',
    location: 'Block C - Room 105',
    status: 'urgent' as const,
    priority: 'critical' as const,
    createdAt: '30 min ago',
    similarCount: 8,
    updates: [
      { time: '30 min ago', text: 'Urgent issue reported' },
    ],
  },
];

const stats = [
  { label: 'Total Issues', value: 4, icon: MessageSquare, color: 'text-primary' },
  { label: 'In Progress', value: 1, icon: Clock, color: 'text-warning' },
  { label: 'Resolved', value: 1, icon: CheckCircle2, color: 'text-success' },
  { label: 'Urgent', value: 1, icon: AlertTriangle, color: 'text-destructive' },
];

const Dashboard = () => {
  const [selectedIssue, setSelectedIssue] = useState(mockIssues[0]);
  const [hoveredIssue, setHoveredIssue] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />

      <div className="pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-bold font-display mb-2"
              >
                <span className="gradient-text">My Dashboard</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground"
              >
                Track your reported issues and their progress
              </motion.p>
            </div>
            <Link to="/report">
              <GradientButton>
                <Plus className="w-5 h-5" />
                Report New Issue
              </GradientButton>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <AnimatedCard className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Issues List */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-semibold text-foreground mb-4">Recent Issues</h2>
              {mockIssues.map((issue, i) => (
                <motion.div
                  key={issue.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setHoveredIssue(issue.id)}
                  onMouseLeave={() => setHoveredIssue(null)}
                  onClick={() => setSelectedIssue(issue)}
                  className={`
                    glass-card p-6 cursor-pointer transition-all duration-300
                    ${selectedIssue.id === issue.id ? 'border-primary glow-primary' : ''}
                    ${hoveredIssue === issue.id ? 'border-primary/50' : ''}
                  `}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">{issue.title}</h3>
                        <StatusBadge status={issue.status} />
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>{issue.category}</span>
                        <span>•</span>
                        <span>{issue.location}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {issue.createdAt}
                        </span>
                      </div>
                      {issue.similarCount > 0 && (
                        <Link to="/chat">
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm"
                          >
                            <Users className="w-4 h-4" />
                            {issue.similarCount} others have this issue
                            <ChevronRight className="w-4 h-4" />
                          </motion.div>
                        </Link>
                      )}
                    </div>
                    <StatusBadge priority={issue.priority} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Selected Issue Details */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-semibold text-foreground mb-4">Issue Timeline</h2>
              <AnimatedCard className="p-6">
                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-2">{selectedIssue.title}</h3>
                  <div className="flex gap-2">
                    <StatusBadge status={selectedIssue.status} />
                    <StatusBadge priority={selectedIssue.priority} />
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative">
                  <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-border" />
                  
                  {selectedIssue.updates.map((update, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="relative pl-10 pb-6 last:pb-0"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 + 0.2 }}
                        className={`
                          absolute left-0 w-6 h-6 rounded-full flex items-center justify-center
                          ${i === 0 ? 'bg-primary' : 'bg-muted'}
                        `}
                      >
                        {i === 0 ? (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-2 h-2 rounded-full bg-primary-foreground"
                          />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                        )}
                      </motion.div>
                      <p className="text-xs text-muted-foreground mb-1">{update.time}</p>
                      <p className="text-sm text-foreground">{update.text}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <Link to="/chat">
                    <GradientButton variant="secondary" size="sm" className="w-full">
                      <MessageSquare className="w-4 h-4" />
                      Join Discussion
                    </GradientButton>
                  </Link>
                  <GradientButton variant="outline" size="sm" className="w-full">
                    <Calendar className="w-4 h-4" />
                    Schedule Follow-up
                  </GradientButton>
                </div>
              </AnimatedCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
