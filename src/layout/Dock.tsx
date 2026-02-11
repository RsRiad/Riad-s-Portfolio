import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, FolderGit2, Cpu, Send } from 'lucide-react';

export const Dock: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const navItems = [
    { icon: Home, label: 'Home', href: '#' },
    { icon: FolderGit2, label: 'Projects', href: '#projects' },
    { icon: Cpu, label: 'Stack', href: '#stack' },
    { icon: Send, label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 glass-nav px-6 py-3 rounded-2xl flex md:hidden items-center gap-8 shadow-2xl scale-90 transition-transform duration-300">
      {navItems.map((item) => {
        const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          const id = item.href.replace('#', '');
          // If href is just '#', it means 'Home', so we scroll to 'home' id
          const targetId = id === '' ? 'home' : id;
          
          if (location.pathname === '/') {
             window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top for Home
             if (targetId !== 'home') {
                const element = document.getElementById(targetId);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
             }
          } else {
            navigate(`/#${targetId}`);
          }
        };

        return (
          <a
            key={item.label}
            href={item.href}
            onClick={handleClick}
            className="p-2 rounded-lg hover:bg-white/5 text-silver-mist hover:text-cyber-lime transition-all relative group"
            aria-label={item.label}
          >
            <item.icon size={24} />
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-card border border-border px-2 py-1 rounded text-[10px] text-accent-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </a>
        );
      })}
    </div>
  );
};
