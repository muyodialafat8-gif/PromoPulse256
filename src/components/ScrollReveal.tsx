import React from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
}

export default function ScrollReveal({ 
  children, 
  delay = 0, 
  direction = 'up',
  duration = 0.5 
}: ScrollRevealProps) {
  const getDirections = () => {
    switch (direction) {
      case 'up': return { y: 24, x: 0 };
      case 'down': return { y: -24, x: 0 };
      case 'left': return { y: 0, x: 24 };
      case 'right': return { y: 0, x: -24 };
      default: return { y: 0, x: 0 };
    }
  };

  const initialOffset = getDirections();

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ 
        delay, 
        duration, 
        ease: [0.16, 1, 0.3, 1] // sleek custom cubic-bezier
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
