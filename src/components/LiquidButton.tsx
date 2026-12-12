import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ReactNode } from 'react';

interface LiquidButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export function LiquidButton({
  children,
  onClick,
  variant = 'default',
  size = 'default',
  type = 'button',
  className = '',
}: LiquidButtonProps) {
  return (
    <motion.div
      className="relative inline-block"
      whileHover="hover"
      whileTap="tap"
      initial="initial"
    >
      {/* Liquid morphing background */}
      <motion.div
        className="absolute inset-0 rounded-md bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0"
        variants={{
          initial: { scale: 0.8, opacity: 0, filter: 'blur(10px)' },
          hover: {
            scale: 1.05,
            opacity: 0.3,
            filter: 'blur(8px)',
            transition: {
              duration: 0.4,
              ease: [0.4, 0, 0.2, 1],
            },
          },
          tap: { scale: 0.95, opacity: 0.2, filter: 'blur(12px)' },
        }}
      />
      
      {/* Ripple effect */}
      <motion.div
        className="absolute inset-0 rounded-md"
        variants={{
          initial: { scale: 1, opacity: 0 },
          hover: {
            scale: [1, 1.2, 1.3],
            opacity: [0, 0.1, 0],
            transition: {
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeOut',
            },
          },
        }}
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
        }}
      />

      {/* Button with smooth scale animation */}
      <motion.div
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.05 },
          tap: { scale: 0.95 },
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 17,
        }}
      >
        <Button
          onClick={onClick}
          variant={variant}
          size={size}
          type={type}
          className={className}
        >
          {children}
        </Button>
      </motion.div>
    </motion.div>
  );
}
