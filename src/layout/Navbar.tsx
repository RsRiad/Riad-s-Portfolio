import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Zap, Terminal, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { motion } from 'motion/react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full flex items-center gap-8 transition-all duration-300 ${scrolled ? 'glass-nav shadow-2xl' : 'bg-transparent border border-transparent'}`}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full cyber-gradient flex items-center justify-center">
          <Terminal size={18} className="text-white mix-blend-overlay" strokeWidth={3} />
        </div>
        <span className="font-mono font-bold tracking-tighter text-sm uppercase text-white mix-blend-difference">
          {theme === 'dark' ? "Riad's.Lab" : "Riad's.Lab"}
        </span>
      </div>

      <div className="hidden md:flex gap-6 text-xs font-mono uppercase tracking-widest text-muted">
        {['Home', 'Projects', 'Stack', 'Contact'].map((item) => {
          const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            const id = item.toLowerCase();
            if (location.pathname === '/') {
              const element = document.getElementById(id);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            } else {
              navigate(`/#${id}`);
            }
          };

          return (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              onClick={handleClick}
              className="hover:text-accent-primary transition-colors"
            >
              {item}
            </a>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-white/10 text-muted hover:text-accent-primary transition-colors focus:outline-none"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cyber-gradient text-obsidian px-4 py-1.5 rounded-full text-xs font-black transition-all shadow-lg flex items-center gap-2"
        >
          <Zap size={16} fill="currentColor" />
          INITIATE
        </motion.button>
      </div>
    </nav>
  );
};
