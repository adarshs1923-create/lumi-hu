import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Users, 
  ArrowLeft,
  Sparkles,
  Pin,
  Bell,
  MoreVertical
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Navbar } from '@/components/Navbar';
import { GradientButton } from '@/components/GradientButton';
import { AnimatedCard } from '@/components/AnimatedCard';

// Mock data - PROTOTYPE
const issueGroups = [
  {
    id: '1',
    issue: 'WiFi connectivity issues',
    affectedCount: 23,
    location: 'Block B',
    isActive: true,
    unread: 5,
  },
  {
    id: '2',
    issue: 'Water pressure problems',
    affectedCount: 12,
    location: 'Block A',
    isActive: false,
    unread: 0,
  },
  {
    id: '3',
    issue: 'AC not cooling properly',
    affectedCount: 8,
    location: 'Block C',
    isActive: false,
    unread: 2,
  },
];

const mockMessages = [
  {
    id: '1',
    sender: 'John Doe',
    avatar: 'JD',
    message: 'Has anyone else noticed the WiFi dropping constantly in the evening?',
    time: '10:30 AM',
    isMe: false,
  },
  {
    id: '2',
    sender: 'Jane Smith',
    avatar: 'JS',
    message: 'Yes! It\'s been happening for the past 3 days. Especially around 8-10 PM.',
    time: '10:32 AM',
    isMe: false,
  },
  {
    id: '3',
    sender: 'You',
    avatar: 'ME',
    message: 'Same issue here in room 305. I\'ve reported it through the app.',
    time: '10:35 AM',
    isMe: true,
  },
  {
    id: '4',
    sender: 'Admin',
    avatar: 'AD',
    message: '📢 Update: Our IT team has identified the issue. It\'s related to a router on floor 3. We\'re working on fixing it. Expected resolution: 2 hours.',
    time: '10:40 AM',
    isMe: false,
    isAdmin: true,
  },
  {
    id: '5',
    sender: 'AI Assistant',
    avatar: '🤖',
    message: '💡 AI Insight: Based on 23 similar reports, this issue is affecting Block B, primarily floors 2-4. The pattern suggests peak congestion during evening hours.',
    time: '10:41 AM',
    isMe: false,
    isAI: true,
  },
  {
    id: '6',
    sender: 'Mike Johnson',
    avatar: 'MJ',
    message: 'Thanks for the update! Good to know it\'s being worked on.',
    time: '10:45 AM',
    isMe: false,
  },
];

const Chat = () => {
  const [selectedGroup, setSelectedGroup] = useState(issueGroups[0]);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'You',
      avatar: 'ME',
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const aiResponse = {
      id: (Date.now() + 1).toString(),
      sender: 'AI Assistant',
      avatar: '🤖',
      message: '🔍 I\'m analyzing your message for any patterns or similar issues reported. If this is a new concern, I\'ll help categorize it for faster resolution.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: false,
      isAI: true,
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiResponse]);
  };

  return (
    <div className="min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />

      <div className="pt-24 pb-6 px-6 h-screen flex flex-col">
        <div className="max-w-7xl mx-auto flex-1 flex gap-6 overflow-hidden">
          {/* Sidebar - Issue Groups */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-80 hidden lg:block"
          >
            <div className="glass-card h-full flex flex-col">
              <div className="p-4 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground">Similar Issues</h2>
                <p className="text-sm text-muted-foreground">Chat with others experiencing the same problems</p>
              </div>
              
              <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {issueGroups.map((group) => (
                  <motion.button
                    key={group.id}
                    onClick={() => setSelectedGroup(group)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      w-full p-4 rounded-lg text-left transition-all
                      ${selectedGroup.id === group.id 
                        ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50' 
                        : 'bg-muted hover:bg-muted/80'
                      }
                    `}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm mb-1">{group.issue}</p>
                        <p className="text-xs text-muted-foreground">{group.location}</p>
                      </div>
                      {group.unread > 0 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center"
                        >
                          {group.unread}
                        </motion.span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Users className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{group.affectedCount} people affected</span>
                      {group.isActive && (
                        <motion.span
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-success ml-auto"
                        />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Chat Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col"
          >
            <AnimatedCard className="flex-1 flex flex-col overflow-hidden">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Link to="/dashboard" className="lg:hidden">
                    <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                  </Link>
                  <div>
                    <h3 className="font-semibold text-foreground">{selectedGroup.issue}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Users className="w-3 h-3" />
                      {selectedGroup.affectedCount} people in this chat
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-success"
                      />
                      Active
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Pin className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex gap-3 max-w-[80%] ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                        {/* Avatar */}
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className={`
                            w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium shrink-0
                            ${msg.isAdmin 
                              ? 'bg-gradient-to-br from-warning to-destructive text-primary-foreground' 
                              : msg.isAI 
                                ? 'bg-gradient-to-br from-primary to-secondary text-2xl' 
                                : msg.isMe 
                                  ? 'bg-gradient-to-br from-primary to-secondary text-primary-foreground' 
                                  : 'bg-muted text-muted-foreground'
                            }
                          `}
                        >
                          {msg.isAI ? msg.avatar : msg.avatar}
                        </motion.div>

                        {/* Message Bubble */}
                        <div
                          className={`
                            rounded-2xl p-4
                            ${msg.isMe 
                              ? 'bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-tr-none' 
                              : msg.isAdmin 
                                ? 'bg-warning/20 border border-warning/30 rounded-tl-none' 
                                : msg.isAI 
                                  ? 'bg-primary/10 border border-primary/30 rounded-tl-none' 
                                  : 'bg-muted rounded-tl-none'
                            }
                          `}
                        >
                          {!msg.isMe && (
                            <p className={`text-xs font-medium mb-1 ${msg.isAdmin ? 'text-warning' : msg.isAI ? 'text-primary' : 'text-muted-foreground'}`}>
                              {msg.sender}
                              {msg.isAI && <Sparkles className="w-3 h-3 inline ml-1" />}
                            </p>
                          )}
                          <p className={`text-sm ${msg.isMe ? 'text-primary-foreground' : 'text-foreground'}`}>
                            {msg.message}
                          </p>
                          <p className={`text-xs mt-2 ${msg.isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
                        🤖
                      </div>
                      <div className="bg-muted rounded-2xl rounded-tl-none px-4 py-3">
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.span
                              key={i}
                              className="w-2 h-2 rounded-full bg-muted-foreground"
                              animate={{ y: [0, -5, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                delay: i * 0.1,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-all text-foreground"
                  />
                  <GradientButton onClick={handleSend}>
                    <Send className="w-5 h-5" />
                  </GradientButton>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
