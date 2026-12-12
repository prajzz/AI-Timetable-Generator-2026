import { motion } from 'motion/react';

interface LiquidEtherProps {
  className?: string;
  colors?: string[];
  intensity?: 'low' | 'medium' | 'high';
}

export function LiquidEther({ 
  className = '', 
  colors = ['#3b82f6', '#8b5cf6', '#ec4899'],
  intensity = 'medium'
}: LiquidEtherProps) {
  const blobCount = intensity === 'low' ? 3 : intensity === 'medium' ? 5 : 7;
  const blurAmount = intensity === 'low' ? 40 : intensity === 'medium' ? 60 : 80;
  
  // Generate blobs with random properties
  const blobs = Array.from({ length: blobCount }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    size: 200 + Math.random() * 300,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: 15 + Math.random() * 15,
    delay: Math.random() * 5,
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* SVG Filter for liquid effect */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="liquid-effect">
            <feGaussianBlur in="SourceGraphic" stdDeviation={blurAmount} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="liquid"
            />
          </filter>
          
          <filter id="goo-effect">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Liquid blobs container */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ filter: 'url(#liquid-effect)' }}
      >
        {blobs.map((blob) => (
          <motion.div
            key={blob.id}
            className="absolute rounded-full mix-blend-multiply"
            style={{
              background: `radial-gradient(circle, ${blob.color}, transparent 70%)`,
              width: blob.size,
              height: blob.size,
              left: `${blob.initialX}%`,
              top: `${blob.initialY}%`,
            }}
            animate={{
              x: [
                0,
                Math.random() * 200 - 100,
                Math.random() * 150 - 75,
                0,
              ],
              y: [
                0,
                Math.random() * 200 - 100,
                Math.random() * 150 - 75,
                0,
              ],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: blob.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: blob.delay,
            }}
          />
        ))}
      </div>

      {/* Goo effect blobs (smaller, faster moving) */}
      <div 
        className="absolute inset-0 opacity-15"
        style={{ filter: 'url(#goo-effect)' }}
      >
        {blobs.slice(0, 3).map((blob) => (
          <motion.div
            key={`goo-${blob.id}`}
            className="absolute rounded-full"
            style={{
              background: `linear-gradient(135deg, ${blob.color}, ${colors[(blob.id + 1) % colors.length]})`,
              width: blob.size * 0.6,
              height: blob.size * 0.6,
              left: `${(blob.initialX + 50) % 100}%`,
              top: `${(blob.initialY + 50) % 100}%`,
            }}
            animate={{
              x: [
                0,
                Math.random() * 300 - 150,
                Math.random() * 250 - 125,
                0,
              ],
              y: [
                0,
                Math.random() * 300 - 150,
                Math.random() * 250 - 125,
                0,
              ],
              rotate: [0, 180, 360],
              borderRadius: ['40%', '60%', '40%'],
            }}
            transition={{
              duration: blob.duration * 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: blob.delay + 2,
            }}
          />
        ))}
      </div>

      {/* Mesh gradient overlay for more depth */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 via-purple-100/50 to-pink-100/50 mix-blend-overlay" />
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(147, 197, 253, 0.2) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Floating particles for extra detail */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full bg-indigo-400/50"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100 - Math.random() * 100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}