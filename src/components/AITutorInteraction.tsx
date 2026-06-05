import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, Brain, Code, FileText, Zap, ChevronRight, MessageSquare } from 'lucide-react';

export const AITutorInteraction: React.FC = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Welcome back, Forge Student. I've analyzed your progress in 'Advanced Fullstack Architect'. Ready to tackle Lesson 4: Distributed Systems?", type: 'text' },
    { role: 'assistant', text: "I've prepared a practical challenge for you based on your previous performance.", type: 'suggestion', action: 'Start Challenge' }
  ]);
  const [input, setInput] = useState('');

  return (
    <div className="h-[calc(100vh-120px)] flex gap-6 max-w-7xl mx-auto">
      {/* Learning Context Sidebar */}
      <aside className="w-80 flex flex-col gap-4">
        <div className="bg-forge-card border border-forge-border p-6 rounded-xl flex-1">
          <h4 className="text-[10px] uppercase font-black text-forge-orange tracking-widest mb-6 flex items-center gap-2">
            <Zap className="w-3 h-3" /> Real-time Context
          </h4>
          
          <div className="space-y-6">
            <ContextItem 
              icon={<Brain className="w-4 h-4" />} 
              label="Learning Path" 
              value="Distributed Architect" 
            />
            <ContextItem 
              icon={<Code className="w-4 h-4" />} 
              label="Active Skill" 
              value="Consensus Algorithms" 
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
                 <Sparkles className="w-6 h-6 animate-pulse" />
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
              <button className="px-4 py-2 bg-forge-orange text-black rounded text-[10px] font-bold uppercase tracking-widest">Explain Core Concept</button>
           </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
           <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-forge-orange text-black font-medium' : 'bg-white/5 border border-white/10 text-white'} p-5 rounded-2xl`}>
                    {msg.type === 'suggestion' ? (
                      <div className="flex items-center gap-4">
                        <p className="text-sm font-serif italic text-forge-text-muted">{msg.text}</p>
                        <button className="bg-forge-orange text-black px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
                          {msg.action}
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    )}
                  </div>
                </motion.div>
              ))}
           </AnimatePresence>
        </div>

        {/* Action Tray */}
        <div className="p-8 pt-0">
           <div className="flex gap-3 mb-4">
              <QuickAction icon={<Code className="w-3 h-3" />} label="Debug Component" />
              <QuickAction icon={<FileText className="w-3 h-3" />} label="Refactor Pattern" />
              <QuickAction icon={<MessageSquare className="w-3 h-3" />} label="Theoretical Deep-dive" />
           </div>

           <div className="relative group">
              <div className="absolute inset-0 bg-forge-orange overflow-hidden blur-[80px] opacity-0 group-focus-within:opacity-10 transition-opacity pointer-events-none" />
              <div className="relative flex items-center bg-black border border-forge-border rounded-xl p-2 pl-6 focus-within:border-forge-orange transition-all ring-offset-black ring-offset-1 focus-within:ring-2 focus-within:ring-forge-orange/20">
                 <input 
                   type="text" 
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   placeholder="Ask your mentor anything about fullstack architecture..."
                   className="flex-1 bg-transparent border-none text-white focus:outline-none text-sm font-mono placeholder:text-forge-text-dim"
                 />
                 <button className="bg-forge-orange text-black h-10 w-10 flex items-center justify-center rounded-lg hover:rotate-12 transition-all">
                    <Send className="w-4 h-4" />
                 </button>
              </div>
           </div>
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

const QuickAction: React.FC<{ icon: React.ReactNode, label: string }> = ({ icon, label }) => (
  <button className="flex items-center gap-2 bg-white/5 border border-white/5 px-4 py-2 text-[9px] font-black uppercase text-forge-text-dim hover:text-white hover:bg-white/10 hover:border-white/20 transition-all rounded-lg">
    {icon} {label}
  </button>
);
