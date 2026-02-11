
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search, Terminal } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-main">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-accent-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-accent-secondary/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      <div className="max-w-4xl w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: 404 Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left relative"
          >
            <div className="relative inline-block">
              <motion.h1 
                className="text-[10rem] sm:text-[12rem] leading-none font-bold text-transparent bg-clip-text bg-gradient-to-br from-accent-primary via-accent-secondary to-accent-tertiary opacity-90 font-mono select-none"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(var(--accent-primary), 0.5)",
                    "0 0 10px rgba(var(--accent-primary), 0.3)",
                    "0 0 20px rgba(var(--accent-primary), 0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                404
              </motion.h1>
              
              {/* Glitch Effect Layers */}
              <motion.div 
                className="absolute inset-0 text-[10rem] sm:text-[12rem] leading-none font-bold text-accent-primary/20 font-mono select-none"
                animate={{ x: [-2, 2, -1, 0], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
                style={{ mixBlendMode: 'overlay' }}
              >
                404
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-6 mt-4"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-primary/10 border border-accent-primary/20 text-accent-primary text-sm font-mono">
                  <Terminal className="w-4 h-4" />
                  <span>Error: Page Not Found</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold text-heading">
                  Lost in <span className="text-accent-primary">Cyberspace</span>?
                </h2>
                <p className="text-muted text-lg max-w-md mx-auto lg:mx-0">
                  The coordinates you entered seem to lead to an empty void. Let's get you back to familiar territory.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link to="/">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 bg-accent-primary text-main rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-accent-primary/20 hover:shadow-accent-primary/40 transition-shadow"
                  >
                    <Home className="w-5 h-5" />
                    Return Home
                  </motion.button>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.history.back()}
                  className="w-full sm:w-auto px-8 py-4 bg-card border border-border text-heading rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-white/5 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Go Back
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive/Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="relative aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary/20 to-accent-secondary/20 rounded-full blur-[60px]" />
              
              {/* Floating Cards / Quick Links */}
              <div className="absolute inset-0">
                {[
                  { to: "/education", label: "Education", icon: "🎓", top: "10%", left: "10%", delay: 1 },
                  { to: "/achievements", label: "Achievements", icon: "🏆", top: "20%", right: "10%", delay: 1.2 },
                  { to: "/links", label: "Social Links", icon: "🔗", bottom: "20%", left: "15%", delay: 1.4 },
                  { to: "/#contact", label: "Contact", icon: "📬", bottom: "10%", right: "15%", delay: 1.6 },
                ].map((item, index) => (
                  <Link key={index} to={item.to}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: item.delay, duration: 0.5 }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="absolute bg-card/80 backdrop-blur-md border border-border p-4 rounded-2xl shadow-xl flex items-center gap-3 hover:border-accent-primary/50 transition-colors cursor-pointer group"
                      style={{ top: item.top, left: item.left, right: item.right, bottom: item.bottom }}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-heading font-medium group-hover:text-accent-primary transition-colors">{item.label}</span>
                    </motion.div>
                  </Link>
                ))}
                
                {/* Central Visual */}
                <motion.div 
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="w-64 h-64 rounded-full border border-accent-primary/20 flex items-center justify-center bg-card/10 backdrop-blur-sm">
                     <div className="w-48 h-48 rounded-full border border-accent-secondary/20 flex items-center justify-center">
                        <Search className="w-24 h-24 text-muted/50" />
                     </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
