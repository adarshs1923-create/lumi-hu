import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Send, 
  Upload, 
  X, 
  Image as ImageIcon, 
  FileText,
  CheckCircle2,
  Sparkles,
  MapPin,
  Tag,
  AlertTriangle
} from 'lucide-react';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Navbar } from '@/components/Navbar';
import { GradientButton } from '@/components/GradientButton';
import { AILoader } from '@/components/AILoader';
import { AnimatedCard } from '@/components/AnimatedCard';
import { toast } from 'sonner';

const categories = [
  'Plumbing', 'Electrical', 'Internet', 'Furniture', 'Cleanliness', 'Security', 'HVAC', 'Other'
];

const locations = [
  'Block A', 'Block B', 'Block C', 'Common Area', 'Cafeteria', 'Study Room', 'Laundry', 'Gym'
];

const ReportIssue = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'form' | 'analyzing' | 'success'>('form');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    priority: '',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{category?: string; priority?: string} | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...newFiles]);
      toast.success(`${newFiles.length} file(s) added`);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
      toast.success(`${newFiles.length} file(s) added`);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const analyzeWithAI = async () => {
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock AI suggestions based on keywords
    const desc = formData.description.toLowerCase();
    let category = 'Other';
    let priority = 'medium';
    
    if (desc.includes('water') || desc.includes('leak') || desc.includes('pipe')) {
      category = 'Plumbing';
      priority = 'high';
    } else if (desc.includes('light') || desc.includes('power') || desc.includes('electric')) {
      category = 'Electrical';
      priority = 'high';
    } else if (desc.includes('wifi') || desc.includes('internet') || desc.includes('network')) {
      category = 'Internet';
      priority = 'medium';
    } else if (desc.includes('dirty') || desc.includes('clean') || desc.includes('garbage')) {
      category = 'Cleanliness';
      priority = 'low';
    }
    
    setAiSuggestions({ category, priority });
    setFormData(prev => ({ ...prev, category, priority }));
  };

  const handleDescriptionChange = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, description: e.target.value });
    
    // Trigger AI analysis after user stops typing
    if (e.target.value.length > 20 && !aiSuggestions) {
      setTimeout(analyzeWithAI, 500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('analyzing');
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setStep('success');
    toast.success('Issue reported successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />

      <div className="pt-28 pb-12 px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Header */}
                <div className="text-center mb-12">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold font-display mb-4"
                  >
                    <span className="gradient-text">Report an Issue</span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-muted-foreground text-lg"
                  >
                    Describe your issue and let AI help categorize it
                  </motion.p>
                </div>

                {/* Form */}
                <AnimatedCard className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Issue Title
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                        placeholder="Brief summary of the issue"
                        required
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Description
                        {aiSuggestions && (
                          <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="ml-2 text-primary"
                          >
                            <Sparkles className="w-4 h-4 inline mr-1" />
                            AI is analyzing...
                          </motion.span>
                        )}
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={handleDescriptionChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground resize-none"
                        placeholder="Describe the issue in detail..."
                        required
                      />
                    </div>

                    {/* AI Suggestions */}
                    <AnimatePresence>
                      {aiSuggestions && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-4 rounded-lg bg-primary/10 border border-primary/20"
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <span className="font-medium text-primary">AI Suggestions</span>
                          </div>
                          <div className="flex gap-4 flex-wrap">
                            <div className="flex items-center gap-2">
                              <Tag className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">Category:</span>
                              <span className="text-sm font-medium text-foreground">{aiSuggestions.category}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">Priority:</span>
                              <span className="text-sm font-medium text-foreground capitalize">{aiSuggestions.priority}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Category & Location */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-2">
                          <Tag className="w-4 h-4 inline mr-1" />
                          Category
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                          required
                        >
                          <option value="">Select category</option>
                          {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-2">
                          <MapPin className="w-4 h-4 inline mr-1" />
                          Location
                        </label>
                        <select
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                          required
                        >
                          <option value="">Select location</option>
                          {locations.map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        <ImageIcon className="w-4 h-4 inline mr-1" />
                        Attachments
                      </label>
                      <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`
                          relative border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer
                          ${dragActive 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border hover:border-primary/50'
                          }
                        `}
                      >
                        <input
                          type="file"
                          multiple
                          onChange={handleFileInput}
                          accept="image/*,.pdf,.doc,.docx"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-muted-foreground">
                          Drag & drop files here, or click to select
                        </p>
                        <p className="text-sm text-muted-foreground/60 mt-2">
                          Images, PDFs, Documents (Max 10MB each)
                        </p>
                      </div>

                      {/* File List */}
                      {files.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 space-y-2"
                        >
                          {files.map((file, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="flex items-center justify-between p-3 bg-muted rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                {file.type.startsWith('image/') ? (
                                  <ImageIcon className="w-5 h-5 text-primary" />
                                ) : (
                                  <FileText className="w-5 h-5 text-primary" />
                                )}
                                <span className="text-sm text-foreground truncate max-w-[200px]">
                                  {file.name}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {(file.size / 1024).toFixed(1)} KB
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    {/* Submit */}
                    <GradientButton size="lg" className="w-full">
                      <Send className="w-5 h-5" />
                      Submit Issue
                    </GradientButton>
                  </form>
                </AnimatedCard>
              </motion.div>
            )}

            {step === 'analyzing' && (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <AILoader size="lg" text="AI is processing your issue..." />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-8 space-y-2 text-center"
                >
                  <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-muted-foreground"
                  >
                    Analyzing image content...
                  </motion.p>
                  <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="text-muted-foreground"
                  >
                    Detecting similar issues...
                  </motion.p>
                  <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="text-muted-foreground"
                  >
                    Assigning priority level...
                  </motion.p>
                </motion.div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-8"
                >
                  <CheckCircle2 className="w-12 h-12 text-success" />
                </motion.div>
                <h2 className="text-3xl font-bold font-display mb-4 gradient-text">
                  Issue Reported Successfully!
                </h2>
                <p className="text-muted-foreground mb-8">
                  Your issue has been submitted and assigned to the maintenance team.
                  You'll receive updates as it progresses.
                </p>
                <div className="flex gap-4 justify-center">
                  <GradientButton onClick={() => navigate('/dashboard')}>
                    View Dashboard
                  </GradientButton>
                  <GradientButton 
                    variant="secondary"
                    onClick={() => navigate('/chat')}
                  >
                    Chat with Others
                  </GradientButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
