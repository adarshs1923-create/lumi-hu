import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { ParticleBackground } from '@/components/ParticleBackground';
import { GradientButton } from '@/components/GradientButton';
import { toast } from 'sonner';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate authentication
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success(isLogin ? 'Welcome back!' : 'Account created successfully!');
    setLoading(false);
    navigate('/dashboard');
  };

  const inputVariants = {
    focused: { scale: 1.02, borderColor: 'hsl(186, 100%, 50%)' },
    unfocused: { scale: 1, borderColor: 'hsl(217, 32%, 20%)' },
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <ParticleBackground />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <Link to="/">
          <motion.div 
            className="flex items-center justify-center gap-2 mb-8"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Zap className="w-6 h-6 text-primary-foreground" />
            </motion.div>
            <span className="text-2xl font-bold font-display gradient-text">IssuePulse</span>
          </motion.div>
        </Link>

        {/* Card */}
        <div className="glass-card p-8 rounded-2xl">
          {/* Toggle */}
          <div className="flex gap-4 mb-8">
            {['Login', 'Sign Up'].map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setIsLogin(tab === 'Login')}
                className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                  (tab === 'Login' ? isLogin : !isLogin)
                    ? 'bg-gradient-to-r from-primary to-secondary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {tab}
              </motion.button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Full Name
                  </label>
                  <motion.div
                    className="relative"
                    variants={inputVariants}
                    animate={focusedField === 'name' ? 'focused' : 'unfocused'}
                  >
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-12 pr-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                      placeholder="John Doe"
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Email Address
              </label>
              <motion.div
                className="relative"
                variants={inputVariants}
                animate={focusedField === 'email' ? 'focused' : 'unfocused'}
              >
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pl-12 pr-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                  placeholder="you@example.com"
                />
              </motion.div>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Password
              </label>
              <motion.div
                className="relative"
                variants={inputVariants}
                animate={focusedField === 'password' ? 'focused' : 'unfocused'}
              >
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pl-12 pr-12 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </motion.div>
            </div>

            <GradientButton 
              size="lg" 
              className="w-full"
            >
              {loading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </GradientButton>
          </form>

          {/* Demo Credentials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20"
          >
            <p className="text-sm text-center text-muted-foreground">
              <span className="text-primary font-medium">Demo Mode:</span> Enter any credentials to continue
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
