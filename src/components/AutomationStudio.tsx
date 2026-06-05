import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, Zap, Share2, Play, MousePointer2, Plus, Bot, Layers, 
  CheckCircle2, Settings2, Activity, Terminal, ArrowRight, 
  Trash2, Save, X, Database, Mail, Globe, MessageSquare
} from 'lucide-react';

interface WorkflowNode {
  id: string;
  type: 'TRIGGER' | 'AGENT' | 'ACTION';
  label: string;
  icon: React.ReactNode;
  status: 'IDLE' | 'RUNNING' | 'SUCCESS' | 'ERROR';
  config: Record<string, string>;
  x: number;
  y: number;
}

interface Connection {
  id: string;
  fromId: string;
  toId: string;
}

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'ERROR' | 'WARNING';
}

export const AutomationStudio: React.FC = () => {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { 
      id: 'n1', 
      type: 'TRIGGER', 
      label: 'On Stripe Payment', 
      icon: <Zap className="w-4 h-4" />, 
      status: 'IDLE', 
      config: { event: 'payment.succeeded' },
      x: 100, y: 150 
    },
    { 
      id: 'n2', 
      type: 'AGENT', 
      label: 'AI Content Analyzer', 
      icon: <Bot className="w-4 h-4" />, 
      status: 'IDLE', 
      config: { model: 'gemini-3.1-pro-preview', prompt: 'Summarize purchase...' },
      x: 400, y: 250 
    },
    { 
      id: 'n3', 
      type: 'ACTION', 
      label: 'Send Slack Alert', 
      icon: <MessageSquare className="w-4 h-4" />, 
      status: 'IDLE', 
      config: { channel: '#billing' },
      x: 700, y: 100 
    },
  ]);

  const [connections, setConnections] = useState<Connection[]>([
    { id: 'c1', fromId: 'n1', toId: 'n2' },
    { id: 'c2', fromId: 'n2', toId: 'n3' },
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [connectingFromId, setConnectingFromId] = useState<string | null>(null);

  const addLog = (message: string, type: LogEntry['type'] = 'INFO') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    };
    setLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  const handlePortClick = (nodeId: string, side: 'left' | 'right') => {
    if (side === 'right') {
      setConnectingFromId(nodeId);
      addLog(`Connecting from ${nodes.find(n => n.id === nodeId)?.label}...`, 'INFO');
    } else if (connectingFromId && connectingFromId !== nodeId) {
      // Connect to left port of target
      const newConn: Connection = {
        id: `c-${Date.now()}`,
        fromId: connectingFromId,
        toId: nodeId
      };
      setConnections(prev => [...prev, newConn]);
      setConnectingFromId(null);
      addLog(`Created connection between nodes.`, 'SUCCESS');
    }
  };

  const deleteConnection = (id: string) => {
    setConnections(prev => prev.filter(c => c.id !== id));
    addLog('Removed connection', 'WARNING');
  };

  const runSimulation = async () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setLogs([]);
    addLog('🚀 Initializing automation workflow...', 'INFO');

    for (const node of nodes) {
      setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'RUNNING' } : n));
      addLog(`Executing: ${node.label}...`, 'INFO');
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'SUCCESS' } : n));
      addLog(`Completed: ${node.label}`, 'SUCCESS');
    }

    addLog('✅ Workflow completed successfully.', 'SUCCESS');
    setIsSimulating(false);
    
    // Reset statuses after a delay
    setTimeout(() => {
      setNodes(prev => prev.map(n => ({ ...n, status: 'IDLE' })));
    }, 5000);
  };

  const addNode = (type: WorkflowNode['type'], label: string, icon: React.ReactNode) => {
    const newNode: WorkflowNode = {
      id: `n-${Date.now()}`,
      type,
      label,
      icon,
      status: 'IDLE',
      config: {},
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100
    };
    setNodes(prev => [...prev, newNode]);
    addLog(`Added node: ${label}`, 'INFO');
  };

  const deleteNode = (id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setConnections(prev => prev.filter(c => c.fromId !== id && c.toId !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
    addLog('Removed node from canvas', 'WARNING');
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-forge-orange/10 rounded-lg border border-forge-orange/20">
              <Cpu className="w-8 h-8 text-forge-orange" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">AI Automation Studio</h1>
              <p className="text-forge-text-muted mt-1 font-medium italic">Architecting machine-speed efficiency.</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={runSimulation}
            disabled={isSimulating}
            className={`flex items-center gap-2 px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-forge-orange/10 ${isSimulating ? 'bg-forge-text-dim text-black' : 'bg-forge-orange text-black hover:scale-105 active:scale-95'}`}
          >
            <Play className={`w-4 h-4 ${isSimulating ? 'animate-pulse' : ''}`} /> {isSimulating ? 'Running...' : 'Simulate Run'}
          </button>
          <button className="bg-[#111] border border-forge-border text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Deploy
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar: Components Library */}
        <aside className="col-span-12 lg:col-span-3 space-y-6">
           <div className="bg-forge-card border border-forge-border p-6 rounded-lg sticky top-8">
              <div className="flex items-center gap-2 mb-6">
                <Layers className="w-4 h-4 text-forge-orange" />
                <h4 className="text-[10px] uppercase font-black text-white tracking-widest">Node Library</h4>
              </div>
              
              <div className="space-y-8">
                <div>
                  <label className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest mb-3 block">Triggers</label>
                  <div className="space-y-2">
                    <LibraryItem icon={<Zap className="w-4 h-4" />} label="Event Trigger" onClick={() => addNode('TRIGGER', 'New Event', <Zap className="w-4 h-4" />)} color="text-emerald-500" />
                    <LibraryItem icon={<Globe className="w-4 h-4" />} label="Webhook URL" onClick={() => addNode('TRIGGER', 'Webhook', <Globe className="w-4 h-4" />)} color="text-emerald-500" />
                    <LibraryItem icon={<Mail className="w-4 h-4" />} label="Email Received" onClick={() => addNode('TRIGGER', 'On Email', <Mail className="w-4 h-4" />)} color="text-emerald-500" />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest mb-3 block">AI Agents</label>
                  <div className="space-y-2">
                    <LibraryItem icon={<Bot className="w-4 h-4" />} label="Gemini Analysis" onClick={() => addNode('AGENT', 'AI Logic', <Bot className="w-4 h-4" />)} color="text-forge-orange" />
                    <LibraryItem icon={<Activity className="w-4 h-4" />} label="Pattern Matcher" onClick={() => addNode('AGENT', 'AI Classifier', <Activity className="w-4 h-4" />)} color="text-forge-orange" />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest mb-3 block">Actions</label>
                  <div className="space-y-2">
                    <LibraryItem icon={<Database className="w-4 h-4" />} label="Write to Database" onClick={() => addNode('ACTION', 'DB Insert', <Database className="w-4 h-4" />)} color="text-blue-500" />
                    <LibraryItem icon={<Share2 className="w-4 h-4" />} label="Relay Notification" onClick={() => addNode('ACTION', 'Relay', <Share2 className="w-4 h-4" />)} color="text-blue-500" />
                  </div>
                </div>
              </div>
           </div>
        </aside>

        {/* Canvas Area */}
        <section className="col-span-12 lg:col-span-9 space-y-6">
           <div className="bg-forge-nav border-2 border-forge-border rounded-xl h-[600px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:30px_30px] opacity-30"></div>
              
              {/* Connection Lines Layer */}
              <svg className="absolute inset-0 pointer-events-none z-0 overflow-visible w-full h-full">
                <defs>
                   <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff7e00" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#ff7e00" stopOpacity="0.8" />
                   </linearGradient>
                </defs>
                {connections.map(conn => {
                  const fromNode = nodes.find(n => n.id === conn.fromId);
                  const toNode = nodes.find(n => n.id === conn.toId);
                  if (!fromNode || !toNode) return null;

                  // Precise node coordinate calculations: 
                  // Right port of fromNode is at standard width of 220px, height center of 110px.
                  const startX = fromNode.x + 220;
                  const startY = fromNode.y + 55;
                  const endX = toNode.x;
                  const endY = toNode.y + 55;

                  const dx = Math.abs(endX - startX) * 0.5;
                  const path = `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;

                  return (
                    <g key={conn.id} className="pointer-events-auto group/line">
                      {/* Thick interactive hit target for easy clicking and deletion */}
                      <path
                        d={path}
                        fill="none"
                        stroke="transparent"
                        strokeWidth="16"
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteConnection(conn.id);
                        }}
                        title="Click connection to delete"
                      />
                      {/* Decorative glowing background line */}
                      <path
                        d={path}
                        fill="none"
                        stroke="#ff7e00"
                        strokeWidth="5"
                        className="opacity-10 group-hover/line:opacity-30 transition-all blur-[2px]"
                      />
                      {/* Interactive visual line */}
                      <motion.path 
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        d={path}
                        fill="none"
                        stroke="url(#line-gradient)"
                        strokeWidth="2.5"
                        className="transition-all group-hover/line:stroke-forge-orange group-hover/line:stroke-[3.5px] cursor-pointer"
                      />
                      {/* Animated data particle traveling along connection */}
                      <circle r="4" fill="#ff7e00" className="shadow-[0_0_10px_#ff7e00] opacity-80">
                         <animateMotion dur="3s" repeatCount="indefinite" path={path} />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Nodes Layer */}
              <div 
                className="absolute inset-0 z-10 cursor-crosshair"
                onClick={() => {
                  setSelectedNodeId(null);
                  setConnectingFromId(null);
                }}
              >
                <AnimatePresence>
                  {nodes.map((node) => {
                    const isConnectingSource = connectingFromId === node.id;
                    const isTargetCandidate = !!connectingFromId && connectingFromId !== node.id;

                    return (
                      <motion.div
                        key={node.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, x: node.x, y: node.y }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        drag
                        dragMomentum={false}
                        onDrag={(e, info) => {
                          setNodes(prev => prev.map(n => n.id === node.id ? { ...n, x: n.x + info.delta.x, y: n.y + info.delta.y } : n));
                        }}
                        className={`absolute p-4 w-[220px] h-[110px] bg-[#141414]/95 backdrop-blur-md border-2 rounded-xl cursor-grab active:cursor-grabbing hover:shadow-2xl flex flex-col justify-between transition-colors z-10 ${
                          selectedNodeId === node.id ? 'border-forge-orange ring-4 ring-forge-orange/10' : 'border-forge-border hover:border-forge-text-dim'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedNodeId(node.id);
                        }}
                      >
                        {/* Anchor Dot Connectors for Input and Output */}
                        <Port 
                          nodeId={node.id} 
                          side="left" 
                          active={false} 
                          highlight={isTargetCandidate} 
                          onClick={(side) => handlePortClick(node.id, side)} 
                        />
                        <Port 
                          nodeId={node.id} 
                          side="right" 
                          active={isConnectingSource} 
                          highlight={false} 
                          onClick={(side) => handlePortClick(node.id, side)} 
                        />

                        {/* Node Card Header */}
                        <div>
                          <div className="flex items-center justify-between gap-2 border-b border-forge-border/40 pb-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className={node.type === 'TRIGGER' ? 'text-emerald-500' : node.type === 'AGENT' ? 'text-forge-orange' : 'text-blue-500'}>
                                {node.icon}
                              </span>
                              <span className="text-[9px] font-black text-forge-text-dim uppercase tracking-wider">{node.type}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {node.status === 'RUNNING' && (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                                   <Activity className="w-3.5 h-3.5 text-forge-orange" />
                                </motion.div>
                              )}
                              {node.status === 'SUCCESS' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                              <button 
                                onClick={(e) => { e.stopPropagation(); deleteNode(node.id); }}
                                className="p-1 hover:bg-red-500/10 rounded transition-all text-forge-text-dim hover:text-red-500"
                                title="Delete Node"
                              >
                               <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          
                          {/* Node Title */}
                          <h4 className="text-white font-bold text-sm tracking-tight leading-normal line-clamp-1">{node.label}</h4>
                        </div>

                        {/* Node Subtitle Config */}
                        <div className="flex justify-between items-center text-[8px] font-mono text-forge-text-muted mt-1 uppercase tracking-widest">
                           <span>ID: {node.id}</span>
                           <span>{node.config.model || node.config.event || 'System'}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Grid UI Helper */}
                {nodes.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center opacity-40 pointer-events-none">
                     <MousePointer2 className="w-12 h-12 text-forge-text-dim mb-4" />
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Canvas Empty</p>
                     <p className="text-xs text-forge-text-muted mt-2">Drog components from the library to build workflows.</p>
                  </div>
                )}
              </div>

              {/* Node Config Overlay */}
              <AnimatePresence>
                {selectedNode && (
                  <motion.div 
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    className="absolute top-4 right-4 bottom-4 w-80 bg-forge-card border border-forge-border rounded-xl z-20 shadow-[-20px_0_40px_rgba(0,0,0,0.4)] flex flex-col"
                  >
                    <div className="p-6 border-b border-forge-border flex justify-between items-center bg-black/20">
                      <div className="flex items-center gap-3">
                         <Settings2 className="w-4 h-4 text-forge-orange" />
                         <span className="text-[10px] font-black text-white uppercase tracking-widest">Config: {selectedNode.label}</span>
                      </div>
                      <button onClick={() => setSelectedNodeId(null)} className="hover:rotate-90 transition-transform p-1">
                        <X className="w-4 h-4 text-forge-text-dim" />
                      </button>
                    </div>
                    <div className="p-6 flex-1 space-y-6">
                       <div className="space-y-2">
                          <label className="text-[9px] font-black text-forge-text-dim uppercase">Node Label</label>
                          <input 
                            type="text" 
                            className="w-full bg-forge-nav border border-forge-border p-3 rounded text-sm text-white focus:border-forge-orange outline-none transition-all"
                            value={selectedNode.label}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, label: val } : n));
                            }}
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[9px] font-black text-forge-text-dim uppercase">AI Model Temperature</label>
                          <input type="range" className="w-full h-1 bg-forge-border rounded-lg appearance-none cursor-pointer accent-forge-orange" />
                          <div className="flex justify-between text-[8px] text-forge-text-muted font-bold uppercase translate-y-1">
                             <span>Precise</span>
                             <span>Creative</span>
                          </div>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[9px] font-black text-forge-text-dim uppercase">Execution Delay (ms)</label>
                          <input 
                            type="number" 
                            placeholder="1500"
                            className="w-full bg-forge-nav border border-forge-border p-3 rounded text-sm text-white focus:border-forge-orange outline-none transition-all"
                          />
                       </div>
                    </div>
                    <div className="p-6 border-t border-forge-border bg-black/20">
                       <button 
                        onClick={() => setSelectedNodeId(null)}
                        className="w-full bg-white/5 border border-white/10 hover:border-forge-orange hover:bg-forge-orange/5 text-white py-3 rounded text-[10px] font-black uppercase tracking-widest transition-all"
                       >
                         Apply Settings
                       </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
           </div>

           {/* Logs Overlay */}
           <div className="bg-[#111] border border-forge-border rounded-xl">
              <div className="p-4 border-b border-forge-border flex justify-between items-center bg-black/20">
                 <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-forge-orange" />
                    <h4 className="text-[10px] uppercase font-black text-white tracking-widest">Execution Logs</h4>
                 </div>
                 {logs.length > 0 && (
                   <button onClick={() => setLogs([])} className="text-[9px] font-bold text-forge-text-dim hover:text-white uppercase transition-colors">Clear</button>
                 )}
              </div>
              <div className="h-48 overflow-y-auto p-4 font-mono text-[10px] space-y-1 custom-scrollbar">
                 {logs.length === 0 ? (
                   <p className="text-forge-text-dim italic">Waiting for execution...</p>
                 ) : (
                   logs.map(log => (
                     <div key={log.id} className="flex gap-4 group">
                        <span className="text-forge-text-dim flex-shrink-0">[{log.timestamp}]</span>
                        <span className={`${
                          log.type === 'SUCCESS' ? 'text-emerald-500' :
                          log.type === 'ERROR' ? 'text-red-500' :
                          log.type === 'WARNING' ? 'text-forge-orange' :
                          'text-forge-text-muted'
                        } flex-1`}>
                          {log.message}
                        </span>
                     </div>
                   ))
                 )}
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

function LibraryItem({ icon, label, onClick, color }: { icon: React.ReactNode, label: string, onClick: () => void, color: string }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-3 bg-black/40 border border-forge-border rounded hover:border-forge-orange/50 hover:bg-white/5 group transition-all"
    >
       <div className="flex items-center gap-3">
          <div className={`${color} group-hover:scale-110 transition-transform`}>
             {icon}
          </div>
          <span className="text-[9px] font-black text-forge-text-muted group-hover:text-white uppercase tracking-widest transition-colors">{label}</span>
       </div>
       <Plus className="w-3 h-3 text-forge-text-dim group-hover:text-forge-orange transition-colors" />
    </button>
  );
}

function StatRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-forge-border/50">
       <span className="text-[10px] text-forge-text-dim font-bold uppercase">{label}</span>
       <span className="text-sm font-mono text-white">{value}</span>
    </div>
  );
}

function NodeDot({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`w-2 h-2 rounded-full bg-forge-border border-2 border-forge-card hover:bg-forge-orange cursor-crosshair transition-colors ${side === 'left' ? '-ml-5' : '-mr-5'}`} />
  );
}

function Port({ nodeId, side, active, highlight, onClick }: { nodeId: string, side: 'left' | 'right', active: boolean, highlight: boolean, onClick: (side: 'left' | 'right') => void }) {
  return (
    <button 
      onClick={(e) => { e.stopPropagation(); onClick(side); }}
      className={`absolute w-3.5 h-3.5 rounded-full border-2 bg-[#0d0d0d] transition-all flex items-center justify-center z-30 group/port ${
        side === 'left' ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'
      } top-1/2 -translate-y-1/2 cursor-pointer
        ${active 
          ? 'border-forge-orange bg-forge-orange/10 scale-125 ring-4 ring-forge-orange/20 shadow-[0_0_12px_#ff7e00]' 
          : highlight
          ? 'border-emerald-500 bg-emerald-500/10 scale-125 animate-pulse ring-4 ring-emerald-500/20 shadow-[0_0_12px_#10b981]'
          : 'border-forge-border hover:border-forge-orange hover:scale-110 hover:shadow-[0_0_8px_#ff7e00]'}`}
      title={side === 'left' ? "Input connection point" : "Output connection point"}
    >
      <div className={`w-1.5 h-1.5 rounded-full transition-all ${
        active 
          ? 'bg-forge-orange' 
          : highlight 
          ? 'bg-emerald-500' 
          : 'bg-forge-text-dim group-hover/port:bg-white'
      }`} />
    </button>
  );
}

