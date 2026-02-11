import React, { useEffect, useRef, useState } from 'react';

const icons = [
  'react',
  'javascript',
  'tailwindcss',
  'nodedotjs',
  'git',
  'github',
  'visualstudiocode',
  'python',
  'cplusplus',
  'mongodb',
  'csharp',
  'figma'
];

export const TechSphere: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId: number;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate mouse position relative to center
      const mouseX = e.clientX - rect.left - centerX;
      const mouseY = e.clientY - rect.top - centerY;

      // Update target rotation speed based on mouse distance from center
      targetX = -mouseY * 0.0005;
      targetY = mouseX * 0.0005;
    };

    const animate = () => {
      // Smooth interpolation for rotation speed
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      // Constant slow rotation when idle
      if (Math.abs(targetX) < 0.001 && Math.abs(targetY) < 0.001) {
          currentY = 0.002;
      }

      setRotation(prev => ({
        x: prev.x + currentX,
        y: prev.y + currentY
      }));

      animationFrameId = requestAnimationFrame(animate);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
      });
    }
    
    animate();

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Fibonacci Sphere Algorithm to distribute points
  const points = icons.map((icon, i) => {
    const offset = 2 / icons.length;
    const increment = Math.PI * (3 - Math.sqrt(5));
    
    const y = ((i * offset) - 1) + (offset / 2);
    const r = Math.sqrt(1 - Math.pow(y, 2));
    
    const phi = ((i + 1) % icons.length) * increment;
    
    const x = Math.cos(phi) * r;
    const z = Math.sin(phi) * r;

    return { x, y, z, icon };
  });

  return (
    <div 
      ref={containerRef}
      className="w-full h-full relative flex items-center justify-center perspective-[1000px] group cursor-grab active:cursor-grabbing"
    >
      <div className="relative w-64 h-64 md:w-80 md:h-80 preserve-3d">
        {points.map((point, i) => {
            // Apply rotation matrix
            const cosX = Math.cos(rotation.x);
            const sinX = Math.sin(rotation.x);
            const cosY = Math.cos(rotation.y);
            const sinY = Math.sin(rotation.y);

            // Rotate around Y
            const x = point.x * cosY - point.z * sinY;
            let z = point.z * cosY + point.x * sinY;
            
            // Rotate around X
            const y = point.y * cosX - z * sinX;
            z = z * cosX + point.y * sinX; // Updates z

            // Calculate scale and alpha based on z-depth
            // z ranges roughly from -1 to 1
            const scale = (z + 2) / 3; // range 0.33 to 1
            const opacity = Math.max(0.1, (z + 1.5) / 2.5);
            const blur = Math.max(0, (1 - z) * 2);

            // Project 3D to 2D
            const radius = 140; // Base radius in pixels
            const translateX = x * radius;
            const translateY = y * radius;

            return (
                <div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 flex items-center justify-center transition-transform will-change-transform"
                    style={{
                        transform: `translate3d(${translateX}px, ${translateY}px, ${z * 100}px) scale(${scale})`,
                        opacity: opacity,
                        zIndex: Math.floor(z * 100),
                        filter: `blur(${blur}px)`,
                    }}
                >
                    <div className="bg-card/80 backdrop-blur-sm rounded-full p-2 border border-white/10 shadow-lg hover:border-accent-primary/50 transition-colors">
                        <img 
                            src={`https://cdn.simpleicons.org/${point.icon}`} 
                            alt={point.icon}
                            className="w-full h-full object-contain filter invert dark:invert-0 opacity-80" 
                            style={{ 
                                filter: 'invert(1) brightness(100%)' // For dark mode mainly
                            }}
                            onError={(e) => {
                                // Fallback or hide if icon not found
                                (e.target as HTMLImageElement).style.display = 'none';
                            }}
                        />
                    </div>
                </div>
            );
        })}
        
        {/* Core Glow */}
        <div className="absolute top-1/2 left-1/2 w-32 h-32 -ml-16 -mt-16 bg-accent-primary/20 rounded-full blur-[50px] animate-pulse"></div>
      </div>
    </div>
  );
};
