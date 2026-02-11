import React from 'react';
import { Reveal } from '../components/Reveal';
import { TechSphere } from '../components/TechSphere';

export const Stack: React.FC = () => {
  return (
    <div id="stack" className="rounded-[2.5rem] bg-card border border-border p-8 lg:p-12 overflow-hidden relative transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-primary/10 border border-accent-primary/20 text-[10px] font-mono text-accent-primary uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_10px_var(--accent-primary)]"></span>
              Neuro-Map Active
            </div>
            
            <h2 className="text-4xl font-bold tracking-tight text-heading">Mission Tools Map</h2>
            <p className="text-muted max-w-md leading-relaxed">
              Visualization of my cognitive tech stack. Each node represents a domain mastered through iterative deployment and rigorous testing in the cyber-lab.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="space-y-4">
                {/* Programming Languages */}
                <div>
                  <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest block mb-2">Languages</span>
                  <ul className="text-sm space-y-1 text-heading/80 font-mono">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-primary rounded-full"></span> C++, C#
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-primary rounded-full"></span> Python, JavaScript
                    </li>
                  </ul>
                </div>

                {/* Frontend */}
                <div>
                  <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest block mb-2">Frontend</span>
                  <ul className="text-sm space-y-1 text-heading/80 font-mono">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-primary rounded-full"></span> React, Tailwind
                    </li>
                    <li className="flex items-center gap-2">
                       <span className="w-1 h-1 bg-accent-primary rounded-full"></span> HTML, CSS
                    </li>
                  </ul>
                </div>

                {/* Database */}
                 <div>
                  <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest block mb-2">Database</span>
                  <ul className="text-sm space-y-1 text-heading/80 font-mono">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-primary rounded-full"></span> SQL Server, MySQL
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-primary rounded-full"></span> MongoDB
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                 {/* Backend */}
                <div>
                  <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest block mb-2">Backend</span>
                  <ul className="text-sm space-y-1 text-heading/80 font-mono">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-secondary rounded-full"></span> ASP.NET
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-secondary rounded-full"></span> Node.js
                    </li>
                  </ul>
                </div>


                {/* Tools */}
                <div>
                  <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest block mb-2">Tools</span>
                  <ul className="text-sm space-y-1 text-heading/80 font-mono">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-secondary rounded-full"></span> GitHub, Postman
                    </li>
                  </ul>
                </div>

                 {/* Design */}
                 <div>
                  <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest block mb-2">Design</span>
                  <ul className="text-sm space-y-1 text-heading/80 font-mono">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-secondary rounded-full"></span> Figma, Canva
                    </li>
                     <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent-secondary rounded-full"></span> Draw.io
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Visual Map */}
        <div className="h-full min-h-100 flex items-center justify-center relative">
             <TechSphere />
        </div>
      </div>
    </div>
  );
};
