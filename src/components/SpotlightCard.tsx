import React, { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { useSpotlight } from '../hooks/useSpotlight';

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  disableHoverEffect?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(59, 130, 246, 0.12)',
  disableHoverEffect = false,
  ...motionProps
}) => {
  const { cardRef, position, opacity, handleMouseMove, handleMouseLeave } = useSpotlight();

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={
        disableHoverEffect
          ? undefined
          : {
              y: -4,
              transition: { type: 'spring', stiffness: 400, damping: 25 },
            }
      }
      transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] backdrop-blur-md transition-colors duration-300 hover:border-zinc-300/90 hover:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.08)] dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:shadow-none dark:hover:border-zinc-700/80 dark:hover:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.4)] ${className}`}
      {...motionProps}
    >
      {/* Dynamic Cursor Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
        aria-hidden="true"
      />
      
      {/* Content wrapper */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
