import React from 'react';
import { motion } from 'motion/react';
import { BentoCard } from '../components/BentoCard';
import { Reveal } from '../components/Reveal';
import { 
  ArrowLeft, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ExternalLink, 
  GraduationCap, 
  BookOpen, 
  FlaskConical, 
  Fingerprint, 
  Facebook, 
  Instagram, 
  AtSign 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Links: React.FC = () => {
    const socialLinks = [
        {
            name: "Email",
            handle: "rsriad00@gmail.com",
            url: "mailto:rsriad00@gmail.com",
            icon: Mail,
            color: "group-hover:text-red-400"
        },
        {
            name: "LinkedIn",
            handle: "Rawha Siddiqi Riad (RS-Riad)",
            url: "https://www.linkedin.com/in/rsriad/",
            icon: Linkedin,
            color: "group-hover:text-blue-500"
        },
        {
            name: "GitHub",
            handle: "@RsRiad",
            url: "https://github.com/RsRiad",
            icon: Github,
            color: "group-hover:text-white"
        },
        {
            name: "Google Scholar",
            handle: "Md. Rawha Siddiqi Riad",
            url: "https://scholar.google.com/citations?user=KpnY06EAAAAJ&hl=en",
            icon: GraduationCap,
            color: "group-hover:text-amber-400"
        },
        {
            name: "Semantic Scholar",
            handle: "Md. Rawha Siddiqi Riad",
            url: "https://www.semanticscholar.org/author/Md.-Rawha-Siddiqi-Riad/2395676940",
            icon: BookOpen,
            color: "group-hover:text-cyan-400"
        },
        {
            name: "ResearchGate",
            handle: "Md. Rawha Riad",
            url: "https://www.researchgate.net/profile/Md-Rawha-Riad",
            icon: FlaskConical, // Representing research/science
            color: "group-hover:text-emerald-400"
        },
        {
            name: "ORCID",
            handle: "0009-0002-3261-9345",
            url: "https://orcid.org/0009-0002-3261-9345",
            icon: Fingerprint, // Representing unique ID
            color: "group-hover:text-lime-400"
        },
        {
            name: "Facebook",
            handle: "i.am.riad01",
            url: "https://www.facebook.com/i.am.riad01",
            icon: Facebook,
            color: "group-hover:text-blue-600"
        },
        {
            name: "Instagram",
            handle: "_md_riad_",
            url: "https://www.instagram.com/_md_riad_",
            icon: Instagram,
            color: "group-hover:text-pink-500"
        },
        {
            name: "X (Twitter)",
            handle: "@_Rs_Riad_",
            url: "https://x.com/_Rs_Riad_",
            icon: Twitter,
            color: "group-hover:text-sky-400"
        },
        {
            name: "Threads",
            handle: "@_md_riad_",
            url: "https://www.threads.com/@_md_riad_",
            icon: AtSign,
            color: "group-hover:text-zinc-400"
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
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-heading to-muted">Connect & Socials</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {socialLinks.map((social, index) => (
          <Reveal key={index} delay={index * 0.1} width="100%">
            <a href={social.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                <BentoCard className="p-4 flex items-center justify-between group hover:border-accent-primary/40 transition-all cursor-pointer h-full">
                  <div className="flex items-center gap-4 min-w-0"> {/* min-w-0 ensures text truncation works */}
                    <div className={`p-3 rounded-xl bg-main border border-border ${social.color} transition-colors shrink-0`}>
                      <social.icon size={20} />
                    </div>
                    <div className="overflow-hidden">
                        <h3 className="text-base font-bold text-heading group-hover:text-accent-primary transition-colors truncate">{social.name}</h3>
                        <p className="text-xs font-mono text-muted/60 truncate">{social.handle}</p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-muted/40 group-hover:text-accent-primary group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </BentoCard>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
