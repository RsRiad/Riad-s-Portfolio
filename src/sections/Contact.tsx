import React from 'react';
import { BentoCard } from '../components/BentoCard';
import { Mail, Phone, Radio, Settings, Link as LinkIcon, MessageCircle } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export const Contact: React.FC = () => {

  const [time, setTime] = React.useState<string>("");

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(now.toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="contact">
      <div className="lg:col-span-7">
        <Reveal width="100%">
          <BentoCard className="p-8 h-full">
            <div className="flex items-center gap-3 mb-8">
              <Settings className="text-accent-tertiary" size={24} />
              <h2 className="text-xl font-bold text-heading">Fast Contact Channels</h2>
            </div>

            <div className="space-y-4">
              <a href="mailto:rawha.riad@gmail.com" className="bg-main border border-white/5 rounded-2xl p-4 flex items-center justify-between group hover:border-accent-primary/30 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center text-accent-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-mono text-muted/50">Gmail</div>
                    <div className="text-sm font-medium text-heading">rawha.riad@gmail.com</div>
                  </div>
                </div>
                <Radio size={18} className="text-muted/30 group-hover:text-accent-primary transition-colors" />
              </a>

              {/* <a href="https://linkedin.com/in/rsriad" target="_blank" rel="noopener noreferrer" className="bg-main border border-white/5 rounded-2xl p-4 flex items-center justify-between group hover:border-accent-secondary/30 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-secondary/10 flex items-center justify-center text-accent-secondary">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-muted/50">Professional</div>
                <div className="text-sm font-medium text-heading">linkedin.com/in/rsriad</div>
              </div>
            </div>
            <LinkIcon size={18} className="text-muted/30 group-hover:text-accent-secondary transition-colors" />
          </a> */}

              <a href="https://wa.me/8801703750565" target="_blank" rel="noopener noreferrer" className="bg-main border border-white/5 rounded-2xl p-4 flex items-center justify-between group hover:border-green-500/30 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-mono text-muted/50">Instant Chat</div>
                    <div className="text-sm font-medium text-heading">WhatsApp</div>
                  </div>
                </div>
                <LinkIcon size={18} className="text-muted/30 group-hover:text-green-500 transition-colors" />
              </a>
            </div>
          </BentoCard>
        </Reveal>
      </div>

      <div className="lg:col-span-5">
        <Reveal width="100%" delay={0.2}>
          <BentoCard className="p-8 flex flex-col justify-between relative overflow-hidden group h-full">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <Phone className="text-accent-primary" size={24} />
                <h2 className="text-xl font-bold text-heading">Direct Connect</h2>
              </div>

              <div className="bg-accent-primary/5 border border-accent-primary/20 rounded-2xl p-6 mb-6">
                <div className="text-[10px] uppercase font-mono text-accent-primary mb-1">Encrypted Fast-Track</div>
                <div className="text-2xl font-bold tracking-tight text-heading">+880 1703 750565</div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-muted/40 relative z-10">
              <Radio size={16} className="animate-pulse text-accent-primary" />
              <span className="text-sm font-mono uppercase tracking-widest">Terminal: Dhaka · {time} LST</span>
            </div>

            <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent-primary opacity-5 blur-[60px] group-hover:opacity-10 transition-opacity"></div>
          </BentoCard>
        </Reveal>
      </div>
    </div>
  );

};
