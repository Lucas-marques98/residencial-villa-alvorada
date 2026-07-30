import React from 'react';
import { motion } from 'motion/react';

interface ScrollAnimateProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'none';
  className?: string;
  delay?: number;
}

export const ScrollAnimate: React.FC<ScrollAnimateProps> = ({
  children,
  direction = 'up',
  className = '',
  delay = 0,
}) => {
  let initialX = 0;
  let initialY = 0;

  if (direction === 'left') initialX = -35;
  if (direction === 'right') initialX = 35;
  if (direction === 'up') initialY = 25;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1], // Luxury smooth easing
      }}
      className={`text-center ${className}`}
    >
      {children}
    </motion.div>
  );
};
