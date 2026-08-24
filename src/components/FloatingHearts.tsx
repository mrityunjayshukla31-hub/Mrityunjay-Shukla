import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  emoji: string;
}

const EMOJIS = ['💖', '💕', '🌸', '🥺', '✨', '🧸', '🌷', '🤍'];

export const FloatingHearts: React.FC = () => {
  const [clickParticles, setClickParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Don't trigger if clicked on inputs or buttons to avoid clutter
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.closest('button')) {
        // Still add a small subtle one
      }

      const newParticle: Particle = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        size: Math.floor(Math.random() * 12) + 18,
        color: ['#f43f5e', '#fb7185', '#fda4af', '#f472b6', '#e11d48'][Math.floor(Math.random() * 5)],
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      };

      setClickParticles((prev) => [...prev.slice(-15), newParticle]);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Background ambient drifting elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-10 left-[8%] animate-float-slow text-3xl opacity-60">🌸</div>
        <div className="absolute top-40 right-[12%] animate-float-reverse text-2xl opacity-50">💕</div>
        <div className="absolute top-[60%] left-[5%] animate-float-slow text-4xl opacity-40">🧸</div>
        <div className="absolute top-[75%] right-[8%] animate-float-reverse text-3xl opacity-60">✨</div>
        <div className="absolute top-[30%] left-[85%] animate-float-slow text-2xl opacity-40">🌷</div>
        <div className="absolute top-[85%] left-[45%] animate-float-reverse text-2xl opacity-50">💖</div>
      </div>

      {/* Click-triggered interactive floating particles */}
      <AnimatePresence>
        {clickParticles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 1, scale: 0.4, x: particle.x - 12, y: particle.y - 12 }}
            animate={{
              opacity: [1, 1, 0],
              scale: [0.6, 1.3, 1],
              y: particle.y - 100 - Math.random() * 40,
              x: particle.x + (Math.random() * 60 - 30),
              rotate: Math.random() * 40 - 20,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute select-none pointer-events-none font-bold"
            style={{ fontSize: `${particle.size}px` }}
          >
            {particle.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
