import { Calendar, Users, BookOpen, CheckCircle2, GraduationCap, Building2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { LiquidEther } from './LiquidEther';
import { LiquidButton } from './LiquidButton';
import { LiquidMorph } from './LiquidMorph';
import { ParticleField } from './ParticleField';
import { GlowOrb } from './GlowOrb';
import { TechGrid } from './TechGrid';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  // Generate floating particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Particle Field */}
      <ParticleField density={80} color="#6366f1" speed={0.3} />
      
      {/* Tech Grid */}
      <TechGrid />
      
      {/* Glowing Orbs */}
      <GlowOrb color="#3b82f6" size={500} top="10%" left="5%" />
      <GlowOrb color="#8b5cf6" size={600} top="50%" right="10%" />
      <GlowOrb color="#ec4899" size={400} bottom="10%" left="30%" />
      
      {/* Liquid Ether Background Effect */}
      <LiquidEther 
        intensity="high" 
        colors={['#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4']}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating gradient orbs */}
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-32 left-1/2 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Floating particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 bg-indigo-500 rounded-full opacity-40"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="flex items-center justify-center mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{
                  y: [-5, 5, -5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Calendar className="w-16 h-16 text-indigo-600" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles className="w-5 h-5 text-yellow-500" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-4"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <motion.div
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Building2 className="w-5 h-5 text-blue-600" />
              </motion.div>
              <p className="text-blue-700">Global Academy of Technology</p>
            </div>
            <div className="flex items-center justify-center gap-2 mb-6">
              <motion.div
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 0.5,
                }}
              >
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </motion.div>
              <p className="text-blue-700">Department of Information Science</p>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-4"
          >
            Clash-Free Timetable Generator
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-700 max-w-2xl mx-auto"
          >
            Generate optimized academic timetables with intelligent constraint
            handling. Say goodbye to scheduling conflicts and hello to efficient
            time management.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Users,
              title: "Multi-Teacher Support",
              description: "Add multiple teachers with their subjects and availability",
              delay: 0.6,
            },
            {
              icon: BookOpen,
              title: "Smart Scheduling",
              description: "Automatically handles theory classes and lab sessions with constraints",
              delay: 0.7,
            },
            {
              icon: CheckCircle2,
              title: "Clash Detection",
              description: "Identifies and resolves scheduling conflicts automatically",
              delay: 0.8,
            },
          ].map((feature, index) => (
            <LiquidMorph key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: feature.delay, duration: 0.6 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.2 } 
                }}
                className="bg-white/90 backdrop-blur-md p-6 rounded-lg shadow-lg hover:shadow-2xl hover:shadow-indigo-200 transition-all border border-indigo-200"
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative"
                >
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(99, 102, 241, 0.3)',
                        '0 0 40px rgba(99, 102, 241, 0.6)',
                        '0 0 20px rgba(99, 102, 241, 0.3)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="rounded-full p-3 inline-block"
                  >
                    <feature.icon className="w-10 h-10 text-indigo-600 mb-4" />
                  </motion.div>
                </motion.div>
                <h3 className="mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            </LiquidMorph>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="bg-white/90 backdrop-blur-md p-8 rounded-lg shadow-2xl border border-indigo-200"
        >
          <h2 className="mb-4 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Key Features</h2>
          <ul className="space-y-3 mb-8">
            {[
              "Automatic conflict resolution with backtracking algorithm",
              "Support for multiple semesters and subjects",
              "Lab sessions scheduled in 2-hour blocks during evening slots",
              "Customizable break times and scheduling preferences",
              "Export timetables and clash reports",
            ].map((feature, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                className="flex items-start"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                </motion.div>
                <span className="text-gray-700">{feature}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.4 }}
            className="text-center"
          >
            <LiquidButton onClick={onGetStarted} size="lg" className="px-8 shadow-lg">
              Get Started
            </LiquidButton>
          </motion.div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mt-12 text-center text-gray-600 text-sm"
        >
          <motion.div
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <p>© 2025 Global Academy of Technology - Department of Information Science</p>
            <p className="mt-1">Intelligent Timetable Management System</p>
          </motion.div>
        </motion.footer>
      </div>
    </div>
  );
}