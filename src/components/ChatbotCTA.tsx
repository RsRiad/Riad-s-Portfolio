import React, { useState } from 'react';
import { Bot, MessageSquare, ArrowRight, X, Wrench } from 'lucide-react';

export const ChatbotCTA: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleBotClick = () => {
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      <div className="group relative bg-card/50 hover:bg-card/80 transition-all rounded-xl border border-border/50 hover:border-accent-primary/20 p-4 h-full flex flex-col justify-between cursor-pointer overflow-hidden">
        <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
          <span className="relative flex h-2 w-2">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
             <span className="relative inline-flex rounded-full h-2 w-2 bg-red-700"></span>
          </span>
          <span className="text-[10px] font-mono text-accent-primary">Offline</span>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 rounded-lg bg-accent-primary/10 text-accent-primary group-hover:scale-110 transition-transform duration-300">
              <Bot size={18} />
              </div>
              <span className="text-xs font-mono font-bold text-heading uppercase tracking-wider">AI Assistant</span>
          </div>
          <p className="text-[10px] text-muted leading-relaxed pl-1">
              Have a question? Ask my digital twin about my skills & experience.
          </p>
        </div>

        <div className="mt-3">
          <button 
            onClick={handleBotClick}
            className="w-full flex items-center justify-between bg-main/50 hover:bg-accent-primary/10 border border-border/50 hover:border-accent-primary/30 text-[10px] font-mono text-muted group-hover:text-accent-primary py-2 px-3 rounded-lg transition-all duration-300 group/btn"
          >
            <div className="flex items-center gap-2">
              <MessageSquare size={12} />
              <span>Talk to my bot</span>
            </div>
            <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
          </button>
        </div>
        
        {/* Decorative gradient */}
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-accent-primary/5 rounded-full blur-2xl group-hover:bg-accent-primary/10 transition-all duration-500"></div>
      </div>

      {/* Maintenance Popup */}
      {showPopup && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={closePopup}
        >
          <div 
            className="relative bg-card border border-border rounded-2xl p-8 max-w-md mx-4 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 p-2 rounded-lg bg-main/50 hover:bg-main border border-border hover:border-accent-primary/30 text-muted hover:text-heading transition-all"
            >
              <X size={16} />
            </button>

            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-accent-tertiary/10 border border-accent-tertiary/20">
                <Wrench size={32} className="text-accent-tertiary" />
              </div>
            </div>

            {/* Content */}
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-heading">Bot Under Maintenance</h3>
              <p className="text-sm text-muted leading-relaxed">
                The AI assistant is currently undergoing maintenance to serve you better.
              </p>
              <p className="text-sm text-accent-primary font-medium">
                Very soon it will be online!
              </p>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-accent-tertiary/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      )}
    </>
  );
};
