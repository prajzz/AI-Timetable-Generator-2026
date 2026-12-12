import { motion } from 'motion/react';

interface GlowOrbProps {
  size?: number;
  color?: string;
  blur?: number;
  left?: string;
  top?: string;
  right?: string;
  bottom?: string;
  animate?: boolean;
}

export function GlowOrb({
  size = 400,
  color = '#3b82f6',
  blur = 100,
  left,
  top,
  right,
  bottom,
  animate = true,
}: GlowOrbProps) {
  const position = {
    left,
    top,
    right,
    bottom,
  };

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        ...position,
        width: size,
        height: size,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={
        animate
          ? {
              opacity: [0.15, 0.25, 0.15],
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }
          : { opacity: 0.2, scale: 1 }
      }
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background: `radial-gradient(circle, ${color}60, transparent 70%)`,
          filter: `blur(${blur}px)`,
        }}
      />
    </motion.div>
  );
}