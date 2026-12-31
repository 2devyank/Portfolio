import React, { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { useSpotlight } from '../hooks/useSpotlight';

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  enableHoverLift?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(59, 130, 246, 0.10)',
  enableHoverLift = false,
  ...motionProps
}) => {
  const { cardRef, position, opacity, handleMouseMove, handleMouseLeave } = useSpotlight();

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      whileHover={
        enableHoverLift
          ? {
              y: -3,
              transition: { type: 'spring', stiffness: 380, damping: 26 },
            }
          : undefined
      }
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/95 p-6 shadow-[0_2px_14px_-4px_rgba(0,0,0,0.04)] backdrop-blur-md transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-950/75 dark:shadow-none dark:hover:border-zinc-700/80 ${className}`}
      {...motionProps}
    >
      {/* Subtle Cursor Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(500px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 42%)`,
        }}
        aria-hidden="true"
      />

      {/* Content wrapper */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
