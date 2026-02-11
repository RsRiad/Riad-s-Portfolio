import React from 'react';
import { Search, Link, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export const Research: React.FC = () => {
  return (
    <Reveal width="100%">
    <div className="rounded-[2rem] border border-accent-primary/10 p-8 relative overflow-hidden group">
      <div className="absolute inset-0 bg-accent-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent-secondary/10 flex items-center justify-center border border-accent-secondary/20">
            <Search className="text-accent-secondary" size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-heading">Academic Research</h2>
            <p className="text-xs font-mono text-muted/40 uppercase">Publication Index</p>
          </div>
        </div>
        
        <button className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-mono text-muted/50 hover:text-accent-primary hover:border-accent-primary/30 transition-all flex items-center gap-2">
          <Link size={14} /> 
          LINKED DATA
        </button>
      </div>

      <div className="space-y-6 relative z-10">
        {/* Paper 1: Grid Graphs */}
        <div className="bg-card border border-border rounded-2xl p-6 group/item cursor-pointer hover:border-accent-secondary/30 transition-all">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono bg-accent-secondary/20 text-accent-secondary px-2 py-0.5 rounded uppercase">Algorithms</span>
                <span className="text-[10px] font-mono text-muted/30 uppercase tracking-widest">Year: 2026</span>
              </div>
              
              <h3 className="text-xl font-bold max-w-2xl leading-tight text-heading group-hover/item:text-accent-primary transition-colors">
                Competitive Analysis of Online Facility Assignment Algorithms on Discrete Grid Graphs: Performance Bounds and Remediation Strategies
              </h3>
              
              <p className="text-sm text-muted/60 font-mono italic">arXiv:2602.05953</p>
            </div>
            
            <a href="https://arxiv.org/abs/2602.05953" target="_blank" rel="noopener noreferrer" className="bg-accent-primary/10 text-accent-primary p-3 rounded-full hover:bg-accent-primary hover:text-main transition-all self-start">
              <ArrowRight size={20} />
            </a>
          </div>
        </div>

        {/* Paper 2: Regular Polygons */}
        <div className="bg-card border border-border rounded-2xl p-6 group/item cursor-pointer hover:border-accent-secondary/30 transition-all">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono bg-accent-secondary/20 text-accent-secondary px-2 py-0.5 rounded uppercase">Algorithms</span>
                <span className="text-[10px] font-mono text-muted/30 uppercase tracking-widest">Year: 2025</span>
              </div>
              
              <h3 className="text-xl font-bold max-w-2xl leading-tight text-heading group-hover/item:text-accent-primary transition-colors">
                Expected Cost of Greedy Online Facility Assignment on Regular Polygons
              </h3>
              
              <p className="text-sm text-muted/60 font-mono italic">arXiv:2512.00506</p>
            </div>
            
            <a href="https://arxiv.org/abs/2512.00506" target="_blank" rel="noopener noreferrer" className="bg-accent-primary/10 text-accent-primary p-3 rounded-full hover:bg-accent-primary hover:text-main transition-all self-start">
              <ArrowRight size={20} />
            </a>
          </div>
        </div>

        {/* Paper 3: YOLOv9 */}
        
      </div>
    </div>
    </Reveal>
  );
};
