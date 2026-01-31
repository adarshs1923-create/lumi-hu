import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Zap, 
  Users, 
  Shield, 
  MessageSquare, 
  BarChart3, 
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { ParticleBackground } from '@/components/ParticleBackground';
import { FloatingCard } from '@/components/FloatingCard';
import { GradientButton } from '@/components/GradientButton';
import { Navbar } from '@/components/Navbar';
import { AnimatedCard } from '@/components/AnimatedCard';

const features = [
  {
    icon: Brain,
    title: 'AI Auto-Categorization',
    description: 'Smart AI automatically categorizes and prioritizes issues in real-time.',
  },
  {
    icon: Users,
    title: 'Similar Issue Detection',
    description: 'Connect with students facing the same problems instantly.',
  },
  {
    icon: Zap,
    title: 'Instant Resolution',
    description: 'Get faster responses with AI-powered routing and suggestions.',
  },
  {
    icon: Shield,
    title: 'Smart Escalation',
    description: 'Critical issues are automatically flagged and escalated.',
  },
  {
    icon: MessageSquare,
    title: 'Community Chat',
    description: 'Discuss issues with others and share solutions together.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track trends, patterns, and resolution metrics in real-time.',
  },
];

const stats = [
  { value: '99%', label: 'Issue Resolution Rate' },
  { value: '< 2hrs', label: 'Average Response Time' },
  { value: '10K+', label: 'Issues Resolved' },
  { value: '4.9★', label: 'Student Satisfaction' },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <ParticleBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-primary" />
              </motion.div>
              <span className="text-sm text-muted-foreground">Powered by Advanced AI</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold font-display mb-6"
            >
              <span className="text-foreground">AI-Powered</span>
              <br />
              <span className="gradient-text">Hostel Issue Management</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
            >
              Transform your campus experience with intelligent issue tracking, 
              AI-powered categorization, and seamless communication between students and administrators.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/report">
                <GradientButton size="lg">
                  <Zap className="w-5 h-5" />
                  Report an Issue
                  <ArrowRight className="w-5 h-5" />
                </GradientButton>
              </Link>
              <Link to="/dashboard">
                <GradientButton size="lg" variant="secondary">
                  View Dashboard
                </GradientButton>
              </Link>
            </motion.div>
          </div>

          {/* Floating Feature Cards */}
          <div className="relative mt-24 h-80 hidden lg:block">
            <FloatingCard
              icon={Brain}
              title="AI Analysis"
              description="Real-time categorization"
              delay={0}
              className="absolute left-0 top-0"
            />
            <FloatingCard
              icon={Clock}
              title="Fast Resolution"
              description="Under 2 hours average"
              delay={0.2}
              className="absolute left-1/4 top-20"
            />
            <FloatingCard
              icon={Users}
              title="Community"
              description="Connect with others"
              delay={0.4}
              className="absolute right-1/4 top-10"
            />
            <FloatingCard
              icon={CheckCircle2}
              title="99% Success"
              description="Resolution rate"
              delay={0.6}
              className="absolute right-0 top-0"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 text-center"
              >
                <motion.div
                  className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              <span className="gradient-text">Intelligent Features</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the future of issue management with cutting-edge AI technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <AnimatedCard key={feature.title} delay={i * 0.1} className="p-6">
                <motion.div 
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <feature.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center relative overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
            
            <div className="relative z-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-8"
              >
                <Zap className="w-10 h-10 text-primary-foreground" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                Ready to Transform Your Campus?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of students and administrators already using IssuePulse 
                to create a better living experience.
              </p>
              <Link to="/report">
                <GradientButton size="lg">
                  Get Started Now
                  <ArrowRight className="w-5 h-5" />
                </GradientButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            className="flex items-center justify-center gap-2 mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-display gradient-text">IssuePulse</span>
          </motion.div>
          <p className="text-muted-foreground text-sm">
            © 2024 IssuePulse. Built for the future of campus management.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
