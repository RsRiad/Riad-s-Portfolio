import React from 'react';
import { Terminal } from 'lucide-react';

export const LanguageStats: React.FC = () => {
    // Hardcoded for now, can be fetched or passed as props
    const languages = [
        { name: 'TypeScript', percentage: 45, color: '#3178c6' },
        { name: 'Python', percentage: 30, color: '#3776ab' },
        { name: 'C#', percentage: 15, color: '#178600' },
        { name: 'React', percentage: 10, color: '#61dafb' }, 
    ];

  return (
    <div className="group relative bg-card/50 hover:bg-card/80 transition-all rounded-xl border border-border/50 hover:border-accent-secondary/20 p-4 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
           <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent-secondary/10 text-accent-secondary">
                <Terminal size={16} />
            </div>
            <span className="text-xs font-mono font-bold text-heading uppercase tracking-wider">Top Skills</span>
           </div>
           <span className="text-[10px] text-muted font-mono uppercase">Weekly</span>
      </div>

      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {languages.map((lang, index) => (
            <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-[10px] uppercase font-mono text-muted/80">
                    <span>{lang.name}</span>
                    <span>{lang.percentage}%</span>
                </div>
                <div className="h-1.5 w-full bg-main/50 rounded-full overflow-hidden border border-border/30">
                    <div 
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                            width: `${lang.percentage}%`,
                            backgroundColor: lang.color,
                            boxShadow: `0 0 10px ${lang.color}40`
                        }}
                    ></div>
                </div>
            </div>
        ))}
      </div>
      
      <div className="absolute bottom-2 right-2 opacity-50 text-[10px] font-mono text-muted/30">
        src/components/LanguageStats.tsx
      </div>
    </div>
  );
};
