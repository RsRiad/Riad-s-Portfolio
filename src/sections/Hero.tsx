import React from 'react';
import { BentoCard } from '../components/BentoCard';
import { MapPin, Zap, Database, Terminal, CheckCircle2, GraduationCap, Share2, Trophy } from 'lucide-react';
import { LeetcodeStats } from '../components/LeetcodeStats';
import { ChatbotCTA } from '../components/ChatbotCTA';
import { Reveal } from '../components/Reveal';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <div className="space-y-6" id="home">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-7">
        <Reveal width="100%">
          <BentoCard className="p-8 relative overflow-hidden group h-full">
            <div className="absolute top-0 right-0 p-6 opacity-50 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse"></div>
                <span className="text-[10px] font-mono text-accent-primary uppercase tracking-widest">Status</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
              <div className="relative group">
                <div className="absolute -inset-1 cyber-gradient rounded-full opacity-70 blur group-hover:opacity-100 transition-duration-500"></div>
                <img 
                  src="https://i.ibb.co.com/rKJVhs3d/profile.png"
                  alt="RIAD"
                  className="relative w-28 h-32 rounded-full border-4 border-card object-cover shadow-2xl"
                />
              <div className="absolute bottom-1 right-1 bg-card rounded-full p-1 border border-border">
                <CheckCircle2 size={16} className="text-accent-primary" fill="currentColor" />
              </div>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div>
                <h1 className="text-4xl md:text-4xl font-bold tracking-tight text-heading mb-2">MD. RAWHA SIDDIQI RIAD</h1>
                <p className="text-muted font-mono text-sm uppercase tracking-wider">Software Engineer (Fullstack) . AI/ML Researcher</p>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a 
                  href="https://maps.app.goo.gl/1FpDLxAoYjtCEeZk8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-muted bg-main/50 px-3 py-1.5 rounded-full border border-border hover:bg-main hover:text-heading transition-colors"
                >
                  <MapPin size={14} />
                  <span>Sector: Dhaka, BD</span>
                </a>
                <div className="flex items-center gap-2 text-xs text-accent-primary bg-accent-primary/10 px-3 py-1.5 rounded-full border border-accent-primary/20 animate-pulse">
                  <Zap size={14} />
                  <span>Live</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-8 pt-8 border-t border-border">
            <button className="flex-1 bg-main/50 hover:bg-main text-heading border border-border rounded-xl py-3 flex items-center justify-center gap-2 transition-all group">
              <Database size={18} className="group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs uppercase tracking-wider">Memories</span>
            </button>
            <a 
              href="https://drive.google.com/file/d/1QRavjsdtSrDjRMvlO4IDdcp-5mGzFamA/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-accent-primary/10 hover:bg-accent-primary/20 text-accent-primary border border-accent-primary/20 rounded-xl py-3 flex items-center justify-center gap-2 transition-all group cursor-pointer"
            >
              <Terminal size={18} className="group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs uppercase tracking-wider">Resume</span>
            </a>
          </div>
        </BentoCard>
      </Reveal>
      </div>

      {/* Stats Column */}
      <div className="lg:col-span-5 space-y-6 flex flex-col">
        <Reveal width="100%" delay={0.2}>
        <BentoCard className="flex-1 relative" glow="lime">
           <div className="flex flex-col gap-4 mt-1 h-full">
             <div className="flex-1 min-h-0">
               <LeetcodeStats />
             </div>
             <div className="flex-1 min-h-0">
               <ChatbotCTA />
             </div>
           </div>
          </BentoCard>
          </Reveal>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Reveal delay={0.3} width="100%">
        <Link to="/education">
          <BentoCard className="p-4 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform h-full cursor-pointer hover:border-accent-primary/40">
            <GraduationCap size={24} className="text-accent-primary mb-3 opacity-80" />
            <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest mb-1">Academic</span>
            <span className="text-sm font-medium text-heading">Education History</span>
          </BentoCard>
        </Link>
        </Reveal>

        <Reveal delay={0.4} width="100%">
        <Link to="/achievements">
          <BentoCard className="p-4 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform h-full cursor-pointer hover:border-accent-tertiary/40">
            <Trophy size={24} className="text-accent-tertiary mb-3 opacity-80" />
            <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest mb-1">Milestones</span>
            <span className="text-sm font-medium text-heading">Achievements</span>
          </BentoCard>
        </Link>
        </Reveal>

        <Reveal delay={0.5} width="100%">
        <Link to="/links">
          <BentoCard className="p-4 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform h-full cursor-pointer hover:border-accent-secondary/40">
            <Share2 size={24} className="text-accent-secondary mb-3 opacity-80" />
            <span className="text-[10px] font-mono text-muted/50 uppercase tracking-widest mb-1">Connect</span>
            <span className="text-sm font-medium text-heading">Social Links</span>
          </BentoCard>
        </Link>
        </Reveal>
      </div>
    </div>
  );
};
