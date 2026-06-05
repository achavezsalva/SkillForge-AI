import React from 'react';
import { motion } from 'motion/react';
import { Palette, Type, Component, Layers, Zap, Shield, Heart } from 'lucide-react';

export const DesignSystem: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
      {/* Header */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-8 h-8 text-forge-orange" />
          <h1 className="text-6xl font-black tracking-tighter uppercase text-white">Design System</h1>
        </div>
        <p className="text-xl text-forge-text-muted font-serif italic max-w-2xl">
          Forging the future of education through precision, clarity, and industrial elegance.
        </p>
      </section>

      {/* Principles */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <PrincipleCard 
          icon={<Zap className="w-6 h-6" />}
          title="Kinetic Flow"
          description="Interfaces must feel alive. Transitions are purposeful, guiding the user's attention through complex data."
        />
        <PrincipleCard 
          icon={<Shield className="w-6 h-6" />}
          title="Architectural Integrity"
          description="Deep charcoal foundations with strict grid lines ensure a sense of permanence and professional stability."
        />
        <PrincipleCard 
          icon={<Heart className="w-6 h-6" />}
          title="User Empathy"
          description="Generous negative space and high-contrast accessibility are baked into every component for a stress-free experience."
        />
      </section>

      {/* Colors */}
      <section>
        <SectionHeader title="Color Palette" icon={<Palette className="w-5 h-5" />} />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-12">
          <ColorSwatch name="Molten Orange" value="#F27D26" variable="forge-orange" />
          <ColorSwatch name="Forge Black" value="#050505" variable="forge-bg" />
          <ColorSwatch name="Substrate Gray" value="#0d0d0d" variable="forge-card" />
          <ColorSwatch name="Iron Border" value="#1a1a1a" variable="forge-border" />
          <ColorSwatch name="Success Emerald" value="#10B981" variable="forge-success" />
          <ColorSwatch name="Alert Crimson" value="#EF4444" variable="forge-error" />
        </div>
      </section>

      {/* Typography */}
      <section>
        <SectionHeader title="Typography" icon={<Type className="w-5 h-5" />} />
        <div className="space-y-12 mt-12">
          <div className="border-b border-forge-border pb-8">
            <p className="text-[10px] uppercase font-black tracking-widest text-forge-orange mb-4">Display Heading / Outfit ExtraBold</p>
            <h2 className="text-7xl font-display font-extrabold tracking-tighter uppercase text-white leading-none">
              SKILLFORGE ACADEMY
            </h2>
          </div>
          <div className="border-b border-forge-border pb-8">
            <p className="text-[10px] uppercase font-black tracking-widest text-forge-orange mb-4">Serif Accent / Playfair Display Italic</p>
            <p className="text-4xl font-serif italic text-white/90">
              The union of human expertise and artificial intelligence.
            </p>
          </div>
          <div className="border-b border-forge-border pb-8">
            <p className="text-[10px] uppercase font-black tracking-widest text-forge-orange mb-4">Body Mono / JetBrains Mono</p>
            <p className="text-lg font-mono text-forge-text-muted max-w-3xl">
              Precision is speed. Speed is mastery. Every line of code, every design token, every lesson module is forged with a single goal: excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Component Library Preview */}
      <section>
        <SectionHeader title="Atomic Components" icon={<Component className="w-5 h-5" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mt-12">
          {/* Buttons */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-forge-orange pl-4">Standard Actions</h4>
            <div className="flex flex-wrap gap-4">
              <button className="bg-forge-orange text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-forge-orange/10">Primary Action</button>
              <button className="border border-forge-border text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:border-forge-orange transition-all">Secondary Action</button>
              <button className="bg-white/5 border border-white/10 text-forge-text-dim px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all">Ghost Action</button>
            </div>
          </div>

          {/* Input Fields */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-forge-orange pl-4">Data Entry</h4>
            <div className="space-y-4">
               <div>
                 <label className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest mb-1 block">Input Label</label>
                 <input 
                   type="text" 
                   placeholder="Enter dynamic data..."
                   className="w-full bg-forge-card border border-forge-border px-4 py-3 text-sm text-white focus:outline-none focus:border-forge-orange transition-all font-mono"
                 />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const PrincipleCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-forge-card border border-forge-border p-8 rounded-xl"
  >
    <div className="text-forge-orange mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">{title}</h3>
    <p className="text-forge-text-muted leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const SectionHeader: React.FC<{ title: string, icon: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex items-center gap-3 border-b border-forge-border pb-6">
    <div className="w-8 h-8 rounded bg-forge-orange/10 flex items-center justify-center text-forge-orange">
      {icon}
    </div>
    <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{title}</h3>
  </div>
);

const ColorSwatch: React.FC<{ name: string, value: string, variable: string }> = ({ name, value, variable }) => (
  <div className="space-y-3">
    <div 
      className="h-24 rounded-lg border border-white/10 shadow-inner group relative"
      style={{ backgroundColor: `var(--color-${variable})` }}
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm rounded-lg">
        <span className="text-[10px] font-mono font-bold text-white">{value}</span>
      </div>
    </div>
    <div>
      <h5 className="text-[10px] font-black uppercase tracking-widest text-white">{name}</h5>
      <p className="text-[9px] font-mono text-forge-text-dim">{variable}</p>
    </div>
  </div>
);
