import React from 'react';
import { BentoCard } from '../components/BentoCard';
import { BookOpen, ArrowRight, Cpu } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Typewriter } from '../components/Typewriter';
import { useState } from 'react';

export const About: React.FC = () => {
  const [showLine2, setShowLine2] = useState(false);
  const [showLine3, setShowLine3] = useState(false);

  const stackItems = [
    { label: 'C++/C#', color: 'text-accent-tertiary', bg: 'bg-accent-tertiary/5', border: 'border-accent-tertiary/20' },
    { label: 'JavaScript', color: 'text-yellow-400', bg: 'bg-accent-tertiary/5', border: 'border-accent-tertiary/20' },
    { label: 'React.js', color: 'text-accent-secondary', bg: 'bg-accent-secondary/5', border: 'border-accent-secondary/20' },
    { label: 'ASP.NET', color: 'text-accent-primary', bg: 'bg-accent-primary/5', border: 'border-accent-primary/20' },
    { label: 'Python/AI', color: 'text-accent-primary', bg: 'bg-accent-primary/5', border: 'border-accent-primary/20' },
    { label: 'SQL/MongoDB', color: 'text-accent-secondary', bg: 'bg-accent-secondary/5', border: 'border-accent-secondary/20' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="about">
      <div className="lg:col-span-8">
      <Reveal width="100%">
      <BentoCard className="p-8 relative overflow-hidden h-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BookOpen className="text-accent-secondary" size={24} />
            <h2 className="text-lg font-bold text-heading">Mission Log</h2>
            <span className="bg-white/5 text-[10px] px-2 py-0.5 rounded border border-white/10 font-mono text-muted/40">Core.v3</span>
          </div>
          <span className="text-[10px] font-mono text-muted/40 uppercase">Encrypted Stream</span>
        </div>

        <div className="space-y-4 font-mono text-sm text-muted leading-relaxed max-w-2xl">
          <Typewriter 
            text="Initializing...."
            delay={40}
            prefix={<span className="text-accent-primary"># </span>}
            onComplete={() => setShowLine2(true)}
          />
          {showLine2 && (
            <Typewriter 
              text="I build full-stack web applications and conduct AI/ML research focused on algorithmic optimization. My work bridges theoretical computer science with practical software engineering."
              delay={20}
              prefix={<span className="text-accent-primary"># </span>}
              onComplete={() => setShowLine3(true)}
            />
          )}
          {showLine3 && (
            <Typewriter 
              text="Currently researching online facility assignment algorithms and competitive analysis on discrete structures while developing modern web solutions with React and ASP.NET."
              delay={20}
              prefix={<span className="text-accent-primary"># </span>}
            />
          )}
          
          <div className="pt-4 flex items-center gap-2 group cursor-pointer text-accent-primary/80 hover:text-accent-primary transition-colors w-fit">
            <span className="text-xs uppercase font-bold tracking-widest">Access More Data</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </BentoCard>
      </Reveal>
      </div>

      <div className="lg:col-span-4">
      <Reveal width="100%" delay={0.2}>
      <BentoCard className="p-8 relative h-full">
        <div className="flex items-center gap-3 mb-6">
          <Cpu className="text-accent-tertiary" size={24} />
          <h2 className="text-lg font-bold text-heading">Stack Focus</h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {stackItems.map((item) => (
            <span key={item.label} className={`px-3 py-1.5 rounded-lg text-xs ${item.bg} border ${item.border} ${item.color}`}>
              {item.label}
            </span>
          ))}
        </div>

        <div className="space-y-4 font-mono text-[10px] uppercase tracking-widest">
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-muted/50">Successful Builds</span>
            <span className="text-heading">42+ Units</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-muted/50">Cloud Deployment</span>
            <span className="text-heading">Active</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted/50">Core Integrity</span>
            <span className="text-accent-primary font-bold">100% Verified</span>
          </div>
        </div>
      </BentoCard>
      </Reveal>
      </div>
    </div>
  );
};
