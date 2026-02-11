import React from 'react';
import { motion } from 'motion/react';
import { BentoCard } from '../components/BentoCard';
import { Reveal } from '../components/Reveal';
import { Trophy, ArrowLeft, Star, Award, Medal } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Achievements: React.FC = () => {
    const achievements = [
        {
            title: "Internal Hackathon 2023 - Champion",
            organization: "Feni Computer Institute",
            date: "November 2023",
            description: "Led a team of 4 to build an AI-powered inventory management system. Won 1st place among 20 teams.",
            icon: Trophy,
            color: "text-amber-400"
        },
        {
            title: "Standard Protocol Certified",
            organization: "Tech Benchmark Authority",
            date: "June 2024",
            description: "Achieved the highest tier in algorithm efficiency and system architecture standards.",
            icon: Award,
            color: "text-blue-400"
        },
        {
            title: "Top Contributor",
            organization: "Open Source Community",
            date: "2023 - Present",
            description: "Recognized for significant contributions to core React libraries and ecosystem tools.",
            icon: Star,
            color: "text-purple-400"
        },
         {
            title: "Code Efficiency Award",
            organization: "Global Dev Summit",
            date: "March 2024",
            description: "Awarded for optimizing high-load data processing pipelines, reducing latency by 40%.",
            icon: Medal,
            color: "text-emerald-400"
        }
    ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-4xl mx-auto space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8"
      >
        <Link to="/" className="p-2 rounded-full bg-main/50 border border-border hover:bg-main hover:text-accent-primary transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-heading to-muted">Achievements & Awards</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => (
          <Reveal key={index} delay={index * 0.1} width="100%">
            <BentoCard className="p-6 h-full relative overflow-hidden group hover:scale-[1.02] transition-transform">
              <div className="flex flex-col gap-4">
                 <div className={`w-12 h-12 rounded-xl bg-main border border-border flex items-center justify-center ${achievement.color} group-hover:bg-opacity-80 transition-all`}>
                    <achievement.icon size={24} />
                 </div>
                 
                 <div className="space-y-2">
                     <h3 className="text-lg font-bold text-heading">{achievement.title}</h3>
                     <div className="flex justify-between items-center text-xs font-mono text-muted/60">
                         <span>{achievement.organization}</span>
                         <span>{achievement.date}</span>
                     </div>
                 </div>

                 <p className="text-sm text-muted/80 leading-relaxed">
                     {achievement.description}
                 </p>
              </div>
            </BentoCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
