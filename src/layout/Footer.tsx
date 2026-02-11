import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="text-center py-20 relative z-10 bg-main">
      <div className="max-w-7xl mx-auto px-6 border-t border-border pt-12">
        <div className="flex items-center justify-center gap-6 mb-8">
          <a
            href="https://github.com/RsRiad"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted/40 hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/rsriad/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted/40 hover:text-blue-500 transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://x.com/_Rs_Riad_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted/40 hover:text-sky-400 transition-colors"
          >
            <Twitter size={20} />
          </a>
          <a
            href="mailto:rsriad00@gmail.com"
            className="text-muted/40 hover:text-red-400 transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>
        <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-silver-mist/40">
          End of Transmission · Lab Unit {new Date().getFullYear()} · Md. Rawha Siddiqi Riad
        </div>
      </div>
    </footer>
  );
};
