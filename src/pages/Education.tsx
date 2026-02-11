import React from 'react';
import { motion } from 'motion/react';
import { BentoCard } from '../components/BentoCard';
import { Reveal } from '../components/Reveal';
import { GraduationCap, ArrowLeft, MapPin, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Education: React.FC = () => {
  const educationData = [
    {
      degree: "Bachelor's degree , Computer Science",
      institution: "American International University-Bangladesh",
      location: "", 
      period: "Dec 2021 - Sep 2025",
      grade: "3.90",
      activities: [
        "Academic Scholarship",
        "Dean’s List Honors",
        "Science Poster Presentation Champion",
        "Programming Contest"
      ],
      description: "Awarded an academic scholarship and made the Dean’s List for my academic success. I won the Science Poster Presentation Championship and performed well in programming contests, showing my creativity, problem-solving ability, and coding skills. These achievements demonstrate my dedication, curiosity, and desire for both academic and personal growth.",
      skills: [
        "Problem Solving", "Front-End Development", "React.js", "Tailwind CSS", "JSON", 
        "JavaScript", "GitHub", "Java", "C#", "Assembly Language", ".NET Framework", "ASP.NET Web API"
      ],
      mapLink: "https://maps.app.goo.gl/x33UhtrcvABntkxL8"
    },
    {
      degree: "Higher School Secondary , Science",
      institution: "Bogura Cantonment Public School & College.",
      location: "",
      period: "2018 - 2020",
      grade: "GPA 5.00",
      activities: [],
      description: "College was a quieter phase in my journey. I mostly focused on my studies rather than extracurricular activities or sports, which allowed me to concentrate on my personal growth and academic development.",
      skills: [],
      mapLink: "https://maps.app.goo.gl/DyWWUBttGXcD742q9"
    },
    {
      degree: "SSC, Science",
      institution: "Bogra Zilla School, Bogra",
      location: "",
      period: "Jan 2010 - Dec 2018",
      grade: "GPA 5",
      activities: ["Cricket", "Football", "cycling"],
      description: "I attended Bogura Zilla School from 2010 to 2018. I got admitted after competing with 3,000 students in the entrance test. During my time there, I learned from some remarkable teachers and made friends with caring classmates. I gained valuable knowledge and experiences during my childhood and successfully completed my SSC in 2018.",
      skills: [],
      mapLink: "https://maps.app.goo.gl/3Njjk22PMvPkA55E6"
    },
  ];

  const experienceData = [
    {
      role: "Web Developer (FullStack)",
      company: "SEDS Tech",
      type: "Internship",
      period: "Nov 2025 - Jan 2026",
      duration: "3 mos",
      location: "Dhaka, Bangladesh",
      workType: "On-site",
      description: "",
      skills: [],
      mapLink: "" // No link provided, can be optional in rendering
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-4xl mx-auto space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
            <Link to="/" className="p-2 rounded-full bg-main/50 border border-border hover:bg-main hover:text-accent-primary transition-colors">
            <ArrowLeft size={20} />
            </Link>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-heading to-muted">Education & Experience</h1>
        </div>
      </motion.div>
            <div className="space-y-8">
        <h2 className="text-2xl font-bold text-heading flex items-center gap-2">
            <Briefcase className="text-accent-primary" size={24} />
            Experience
        </h2>
        {experienceData.map((exp, index) => (
          <Reveal key={`exp-${index}`} delay={index * 0.1} width="100%">
            <BentoCard className="p-8 relative overflow-hidden group">
              <div className="flex flex-col gap-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 rounded-xl bg-accent-primary/10 text-accent-primary shrink-0">
                      <Briefcase size={24} />
                    </div>
                    <div className="space-y-1">
                         <h3 className="text-xl font-bold text-heading">{exp.company}</h3>
                         <div className="flex items-center gap-2 text-muted font-medium flex-wrap">
                            <span>{exp.role}</span>
                            <span className="text-muted/40">•</span>
                            <span>{exp.type}</span>
                         </div>
                         <div className="flex items-center gap-2 text-muted/60 text-sm font-mono flex-wrap">
                            <span>{exp.period}</span>
                            <span className="text-muted/40">•</span>
                            <span>{exp.duration}</span>
                         </div>
                         <div className="flex items-center gap-2 text-muted/60 text-sm font-mono flex-wrap">
                            <span>{exp.location}</span>
                            <span className="text-muted/40">•</span>
                            <span>{exp.workType}</span>
                         </div>
                    </div>
                  </div>
                </div>

              </div>
            </BentoCard>
          </Reveal>
        ))}
      </div>
      
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-heading flex items-center gap-2">
            <GraduationCap className="text-accent-primary" size={24} />
            Education
        </h2>
        {educationData.map((edu, index) => (
          <Reveal key={`edu-${index}`} delay={index * 0.1} width="100%">
            <BentoCard className="p-8 relative overflow-hidden group">
              <div className="flex flex-col gap-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start">
                  <div className="flex items-start gap-4 flex-1">
                     {/* Icon based on institution logic or just generic */}
                    <div className="p-3 rounded-xl bg-accent-primary/10 text-accent-primary shrink-0">
                      <GraduationCap size={24} />
                    </div>
                    <div className="space-y-1">
                         <h3 className="text-xl font-bold text-heading">{edu.institution}</h3>
                         <p className="text-muted font-medium">{edu.degree}</p>
                         <p className="text-muted/60 text-sm font-mono">{edu.period}</p>
                         {edu.grade && (
                             <p className="text-muted/80 text-sm mt-1">Grade: {edu.grade}</p>
                         )}
                    </div>
                  </div>
                   {/* Location Icon */}
                   <a 
                     href={edu.mapLink} 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="p-2 rounded-full hover:bg-accent-primary/10 text-muted/40 hover:text-accent-primary transition-colors cursor-pointer"
                     title="View on Map"
                   >
                       <MapPin size={20} />
                   </a>
                </div>

                {/* Activities Section */}
                {edu.activities && edu.activities.length > 0 && (
                    <div className="text-sm text-muted/80">
                        <span className="font-semibold text-muted">Activities and societies: </span>
                        {edu.activities.join(", ")}
                    </div>
                )}

                {/* Description */}
                <p className="text-muted/80 leading-relaxed text-sm">
                    {edu.description}
                </p>
                
                {/* Skills Section */}
                {edu.skills && edu.skills.length > 0 && (
                  <div className="pt-2 text-sm text-muted/80 leading-relaxed">
                    <span className="font-bold text-heading">Skills: </span>
                    {edu.skills.join(" · ")}
                  </div>
                )}
              </div>
            </BentoCard>
          </Reveal>
        ))}
      </div>


    </div>
  );
};
