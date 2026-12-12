import { motion } from 'motion/react';
import { Calendar, Clock, BookOpen, GraduationCap } from 'lucide-react';

export function LoadingOverlay() {
  const icons = [Calendar, Clock, BookOpen, GraduationCap];
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <div className="text-center">
        {/* Spinning icons */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {icons.map((Icon, index) => (
            <motion.div
              key={index}
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
                delay: index * 0.2,
              }}
            >
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.2,
                }}
                style={{
                  transform: `rotate(${index * 90}deg) translateY(-40px)`,
                }}
              >
                <Icon className="w-8 h-8 text-indigo-600" />
              </motion.div>
            </motion.div>
          ))}
          
          {/* Center pulse */}
          <motion.div
            className="absolute inset-0 m-auto w-16 h-16 bg-indigo-600 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-indigo-900 mb-3"
        >
          Generating Your Timetable
        </motion.h2>
        
        <motion.div
          className="flex items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-indigo-600 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-700 mt-4 max-w-md mx-auto"
        >
          Optimizing schedules across 3 sections, ensuring 1-hour rest periods,
          and placing labs in evening slots...
        </motion.p>
      </div>
    </motion.div>
  );
}