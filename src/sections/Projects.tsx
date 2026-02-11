import React from 'react';
import { BentoCard } from '../components/BentoCard';
import { Activity, ExternalLink, Code2, Star } from 'lucide-react';
import { useGitHubProjects } from '../hooks/useGitHubProjects';
import { Reveal } from '../components/Reveal';

export const Projects: React.FC = () => {
  const { projects, loading, error } = useGitHubProjects();
  const [showAll, setShowAll] = React.useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <div id="projects" className="space-y-8">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-muted/50 uppercase tracking-widest">
              <Activity className="text-accent-secondary" size={16} />
              Deployed Operations
            </div>
            <h2 className="text-3xl font-bold text-heading">Recent experiments & shipped work</h2>
          </div>
          
          <div className="flex items-center gap-2 text-[10px] font-mono bg-accent-primary/10 border border-accent-primary/20 px-4 py-2 rounded-full text-accent-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_10px_var(--accent-primary)] animate-pulse"></span>
            LIVE PROTOCOLS
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && <div className="col-span-3 text-center py-20 text-muted">Loading mission data...</div>}
        {error && <div className="col-span-3 text-center py-20 text-red-500">{error}</div>}
        
        {!loading && !error && visibleProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1}>
            <BentoCard className="flex flex-col h-80 group" glow={index % 3 === 0 ? 'lime' : index % 3 === 1 ? 'purple' : 'blue'}>
              <div className="flex items-start justify-between mb-6">
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded bg-main text-[10px] font-mono uppercase text-accent-primary border border-border`}>
                    {project.language || 'Code'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-muted/50 text-xs">
                  <span className="flex items-center gap-1">
                    <Star size={12} fill="currentColor" className="text-muted/20" /> 
                    <span className="font-mono">{project.stargazers_count}</span>
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 text-heading group-hover:text-accent-primary transition-colors line-clamp-1">
                {project.name}
              </h3>
              
              <p className="text-muted text-sm mb-6 grow leading-relaxed line-clamp-3">
                {project.description || 'No description available for this protocol.'}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                <span className="text-[10px] font-mono text-muted/30 uppercase">
                  {new Date(project.updated_at).toLocaleDateString()}
                </span>
                <div className="flex gap-4">
                  {project.homepage && (
                    <a 
                      href={project.homepage} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted hover:text-heading transition-colors flex items-center gap-1 text-xs uppercase font-mono tracking-widest group/link"
                    >
                      <ExternalLink size={14} className="group-hover/link:-translate-y-1 transition-transform" /> 
                      Launch
                    </a>
                  )}
                  <a 
                    href={project.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted hover:text-heading transition-colors flex items-center gap-1 text-xs uppercase font-mono tracking-widest group/link"
                  >
                    <Code2 size={14} className="group-hover/link:-translate-y-1 transition-transform" /> 
                    Code
                  </a>
                </div>
              </div>
            </BentoCard>
          </Reveal>
        ))}
      </div>

      {!showAll && projects.length > 3 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 rounded-full bg-accent-primary/10 border border-accent-primary/20 text-accent-primary font-mono text-sm hover:bg-accent-primary/20 transition-colors uppercase tracking-wider"
          >
            More Projects
          </button>
        </div>
      )}
    </div>
  );
};
