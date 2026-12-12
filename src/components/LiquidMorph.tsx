import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface LiquidMorphProps {
  children: ReactNode;
  className?: string;
}

export function LiquidMorph({ children, className = '' }: LiquidMorphProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Morphing liquid background */}
      <motion.div
        className="absolute inset-0 rounded-lg overflow-hidden"
        initial={{ opacity: 0 }}
      >
        <motion.div
          className="absolute w-full h-full"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-full h-full"
          animate={{
            background: [
              'radial-gradient(circle at 80% 30%, rgba(139, 92, 246, 0.1) 0%, transparent 40%)',
              'radial-gradient(circle at 30% 70%, rgba(236, 72, 153, 0.1) 0%, transparent 40%)',
              'radial-gradient(circle at 70% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 40%)',
              'radial-gradient(circle at 80% 30%, rgba(139, 92, 246, 0.1) 0%, transparent 40%)',
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
