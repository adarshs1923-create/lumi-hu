import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Users, 
  AlertTriangle,
  CheckCircle2,
  Zap,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Navbar } from '@/components/Navbar';
import { AnimatedCard } from '@/components/AnimatedCard';
import { StatusBadge } from '@/components/StatusBadge';
import { GradientButton } from '@/components/GradientButton';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

// Mock data - PROTOTYPE
const issuesTrend = [
  { name: 'Mon', issues: 12, resolved: 10 },
  { name: 'Tue', issues: 19, resolved: 15 },
  { name: 'Wed', issues: 8, resolved: 12 },
  { name: 'Thu', issues: 15, resolved: 14 },
  { name: 'Fri', issues: 22, resolved: 18 },
  { name: 'Sat', issues: 6, resolved: 8 },
  { name: 'Sun', issues: 4, resolved: 6 },
];

const categoryData = [
  { name: 'Plumbing', value: 35, color: 'hsl(186, 100%, 50%)' },
  { name: 'Electrical', value: 25, color: 'hsl(270, 95%, 65%)' },
  { name: 'Internet', value: 20, color: 'hsl(142, 76%, 50%)' },
  { name: 'HVAC', value: 12, color: 'hsl(38, 92%, 50%)' },
  { name: 'Other', value: 8, color: 'hsl(215, 20%, 65%)' },
];

const locationData = [
  { name: 'Block A', issues: 45 },
  { name: 'Block B', issues: 32 },
  { name: 'Block C', issues: 28 },
  { name: 'Common', issues: 15 },
];

const urgentIssues = [
  {
    id: '1',
    title: 'Gas leak detected in kitchen',
    location: 'Block A - Kitchen',
    reportedBy: 'John Doe',
    time: '5 min ago',
    affectedCount: 15,
  },
  {
    id: '2',
    title: 'Power outage in entire floor',
    location: 'Block B - Floor 4',
    reportedBy: 'Jane Smith',
    time: '12 min ago',
    affectedCount: 24,
  },
  {
    id: '3',
    title: 'Fire alarm malfunction',
    location: 'Block C - Lobby',
    reportedBy: 'System Alert',
    time: '25 min ago',
    affectedCount: 50,
  },
];

const stats = [
  { 
    label: 'Total Issues Today', 
    value: 86, 
    change: '+12%', 
    up: true, 
    icon: MessageSquare 
  },
  { 
    label: 'Average Resolution', 
    value: '1.8h', 
    change: '-23%', 
    up: false, 
    icon: Clock 
  },
  { 
    label: 'Active Users', 
    value: 342, 
    change: '+8%', 
    up: true, 
    icon: Users 
  },
  { 
    label: 'AI Accuracy', 
    value: '97.2%', 
    change: '+2.1%', 
    up: true, 
    icon: Sparkles 
  },
];

const Admin = () => {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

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
                <span className="gradient-text">Admin Dashboard</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground"
              >
                Real-time analytics and issue management
              </motion.p>
            </div>
            <GradientButton onClick={handleRefresh} variant="secondary">
              <motion.div
                animate={refreshing ? { rotate: 360 } : {}}
                transition={{ duration: 1, repeat: refreshing ? Infinity : 0, ease: "linear" }}
              >
                <RefreshCw className="w-5 h-5" />
              </motion.div>
              Refresh Data
            </GradientButton>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <AnimatedCard className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 mt-2 text-sm ${stat.up ? 'text-success' : 'text-destructive'}`}>
                    {stat.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    <span>{stat.change} from yesterday</span>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </div>

          {/* Urgent Issues Alert */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <AnimatedCard className="p-6 border-destructive/50">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-10 h-10 rounded-xl bg-destructive/20 flex items-center justify-center"
                >
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </motion.div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Urgent Issues</h2>
                  <p className="text-sm text-muted-foreground">Requires immediate attention</p>
                </div>
              </div>

              <div className="space-y-3">
                {urgentIssues.map((issue, i) => (
                  <motion.div
                    key={issue.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-destructive/10 border border-destructive/20"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <motion.span
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-destructive"
                        />
                        <span className="font-medium text-foreground">{issue.title}</span>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{issue.location}</span>
                        <span>•</span>
                        <span>{issue.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-destructive">{issue.affectedCount} affected</p>
                        <p className="text-xs text-muted-foreground">Reported by {issue.reportedBy}</p>
                      </div>
                      <GradientButton size="sm">
                        Respond
                      </GradientButton>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>
          </motion.div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Issues Trend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Issues Trend</h3>
                    <p className="text-sm text-muted-foreground">This week's activity</p>
                  </div>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={issuesTrend}>
                      <defs>
                        <linearGradient id="colorIssues" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(186, 100%, 50%)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(186, 100%, 50%)" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(142, 76%, 50%)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(142, 76%, 50%)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 32%, 20%)" />
                      <XAxis dataKey="name" stroke="hsl(215, 20%, 65%)" />
                      <YAxis stroke="hsl(215, 20%, 65%)" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(222, 47%, 8%)', 
                          border: '1px solid hsl(217, 32%, 20%)',
                          borderRadius: '8px'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="issues" 
                        stroke="hsl(186, 100%, 50%)" 
                        fillOpacity={1} 
                        fill="url(#colorIssues)" 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="resolved" 
                        stroke="hsl(142, 76%, 50%)" 
                        fillOpacity={1} 
                        fill="url(#colorResolved)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </AnimatedCard>
            </motion.div>

            {/* Categories Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatedCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Issue Categories</h3>
                    <p className="text-sm text-muted-foreground">Distribution by type</p>
                  </div>
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div className="h-64 flex items-center">
                  <ResponsiveContainer width="50%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(222, 47%, 8%)', 
                          border: '1px solid hsl(217, 32%, 20%)',
                          borderRadius: '8px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-2">
                    {categoryData.map((cat, i) => (
                      <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + i * 0.05 }}
                        className="flex items-center gap-3"
                      >
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="text-sm text-foreground flex-1">{cat.name}</span>
                        <span className="text-sm text-muted-foreground">{cat.value}%</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </AnimatedCard>
            </motion.div>
          </div>

          {/* Location Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <AnimatedCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Issues by Location</h3>
                  <p className="text-sm text-muted-foreground">Campus-wide distribution</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={locationData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 32%, 20%)" />
                    <XAxis type="number" stroke="hsl(215, 20%, 65%)" />
                    <YAxis dataKey="name" type="category" stroke="hsl(215, 20%, 65%)" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(222, 47%, 8%)', 
                        border: '1px solid hsl(217, 32%, 20%)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar 
                      dataKey="issues" 
                      fill="url(#barGradient)"
                      radius={[0, 4, 4, 0]}
                    />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="hsl(186, 100%, 50%)" />
                        <stop offset="100%" stopColor="hsl(270, 95%, 65%)" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </AnimatedCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
