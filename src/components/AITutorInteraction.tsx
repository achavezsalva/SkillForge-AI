import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, Brain, Code, FileText, Zap, ChevronRight, MessageSquare, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
  type?: 'text' | 'suggestion';
  action?: string;
}

interface AITutorInteractionProps {
  courseContext?: string;
}

export const AITutorInteraction: React.FC<AITutorInteractionProps> = ({ courseContext = 'General Fullstack Development' }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: `Welcome back, Forge Student. I'm your mentor for ${courseContext}. How can I assist your journey today?`, type: 'text' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, courseContext }),
      });

      const data = await response.json();
      
      if (data.error) throw new Error(data.error);

      setMessages(prev => [...prev, { role: 'assistant', text: data.content, type: 'text' }]);
    } catch (error) {
      console.error('Error calling AI Tutor:', error);
      setMessages(prev => [...prev, { role: 'assistant', text: "I encountered a synchronization error with the Forge core. Please try again later.", type: 'text' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex gap-6 max-w-7xl mx-auto">
      {/* Learning Context Sidebar */}
      <aside className="w-80 hidden lg:flex flex-col gap-4">
        <div className="bg-forge-card border border-forge-border p-6 rounded-xl flex-1">
          <h4 className="text-[10px] uppercase font-black text-forge-orange tracking-widest mb-6 flex items-center gap-2">
            <Zap className="w-3 h-3" /> Real-time Context
          </h4>
          
          <div className="space-y-6">
            <ContextItem 
              icon={<Brain className="w-4 h-4" />} 
              label="Learning Path" 
              value={courseContext} 
            />
            <ContextItem 
              icon={<Code className="w-4 h-4" />} 
              label="Active Skill" 
              value="Distributed Architect" 
            />
            <ContextItem 
              icon={<Sparkles className="w-4 h-4" />} 
              label="AI Mode" 
              value="Deep Thinking" 
            />
          </div>

          <div className="mt-12 bg-white/5 border border-white/10 p-4 rounded-lg">
             <p className="text-[10px] font-black text-white uppercase tracking-widest mb-2">Knowledge Graph</p>
             <div className="h-32 flex items-end gap-1 px-2">
                {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                  <div key={i} className="flex-1 bg-forge-orange/30 rounded-t-sm" style={{ height: `${h}%` }}>
                    {h > 80 && <div className="w-full h-2 bg-forge-orange animate-pulse" />}
                  </div>
                ))}
             </div>
          </div>
        </div>
      </aside>

      {/* Immersive Chat Canvas */}
      <main className="flex-1 flex flex-col bg-forge-card border border-forge-border rounded-xl overflow-hidden relative">
        {/* Dynamic Header */}
        <div className="px-8 py-4 border-b border-forge-border flex justify-between items-center bg-forge-nav/50 backdrop-blur-md">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-forge-orange/10 border border-forge-orange/20 flex items-center justify-center text-forge-orange shadow-[0_0_15px_rgba(242,125,38,0.1)]">
                 <Sparkles className="w-6 h-6" />
              </div>
              <div>
                 <h3 className="text-white font-bold text-sm tracking-tight capitalize">AI Forge Mentor</h3>
                 <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" /> Synchronized
                 </span>
              </div>
           </div>
           <div className="flex gap-2">
              <button className="px-4 py-2 border border-forge-border rounded text-[10px] font-bold text-forge-text-dim hover:text-white transition-all uppercase tracking-widest">Resources</button>
           </div>
        </div>

        {/* Message Feed */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
           <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-forge-orange text-black font-medium' : 'bg-white/5 border border-white/10 text-white'} p-5 rounded-2xl`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 text-forge-text-dim p-4 rounded-2xl flex items-center gap-3">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-xs font-medium italic">Processing neural patterns...</span>
                  </div>
                </motion.div>
              )}
           </AnimatePresence>
        </div>

        {/* Action Tray */}
        <div className="p-8 pt-0">
           <div className="flex gap-3 mb-4 overflow-x-auto pb-2 scrollbar-hide">
              <QuickAction 
                icon={<Code className="w-3 h-3" />} 
                label="Explain this code" 
                onClick={() => handleSendMessage("Can you explain the current code architecture?")}
              />
              <QuickAction 
                icon={<FileText className="w-3 h-3" />} 
                label="Refactor Pattern" 
                onClick={() => handleSendMessage("How can I refactor this using industry best practices?")}
              />
              <QuickAction 
                icon={<MessageSquare className="w-3 h-3" />} 
                label="Summary" 
                onClick={() => handleSendMessage("Give me a summary of my current learning path.")}
              />
           </div>

           <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="relative group"
           >
              <div className="absolute inset-0 bg-forge-orange overflow-hidden blur-[80px] opacity-0 group-focus-within:opacity-10 transition-opacity pointer-events-none" />
              <div className="relative flex items-center bg-black border border-forge-border rounded-xl p-2 pl-6 focus-within:border-forge-orange transition-all ring-offset-black ring-offset-1 focus-within:ring-2 focus-within:ring-forge-orange/20">
                 <input 
                   type="text" 
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   placeholder="Ask your mentor anything about fullstack architecture..."
                   className="flex-1 bg-transparent border-none text-white focus:outline-none text-sm font-mono placeholder:text-forge-text-dim"
                 />
                 <button 
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-forge-orange text-black h-10 w-10 flex items-center justify-center rounded-lg hover:rotate-12 transition-all disabled:opacity-50 disabled:rotate-0"
                 >
                    <Send className="w-4 h-4" />
                 </button>
              </div>
           </form>
        </div>
      </main>
    </div>
  );
};

const ContextItem: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-2 text-forge-text-dim">
      {icon}
      <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <p className="text-sm font-bold text-white pl-6">{value}</p>
  </div>
);

const QuickAction: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex items-center shrink-0 gap-2 bg-white/5 border border-white/5 px-4 py-2 text-[9px] font-black uppercase text-forge-text-dim hover:text-white hover:bg-white/10 hover:border-white/20 transition-all rounded-lg"
  >
    {icon} {label}
  </button>
);
