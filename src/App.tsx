import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { SetupConfiguration } from './components/SetupConfiguration';
import { TeacherInput } from './components/TeacherInput';
import { ReviewData } from './components/ReviewData';
import { TimetableDisplay } from './components/TimetableDisplay';
import { LoadingOverlay } from './components/LoadingOverlay';
import { Configuration, Teacher, Timetable, Clash } from './types';
import { SimpleTimetableGenerator } from './utils/simpleTimetableGenerator';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { AnimatePresence, motion } from 'motion/react';

type Step = 'landing' | 'config' | 'teachers' | 'review' | 'timetable';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('landing');
  const [isGenerating, setIsGenerating] = useState(false);
  const [config, setConfig] = useState<Configuration>({
    numberOfSemesters: 8,
    totalSubjects: 15,
    subjectsPerSemester: 5,
    morningBreak: { start: '10:30', end: '11:00' },
    lunchBreak: { start: '13:00', end: '14:00' },
  });
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [timetable, setTimetable] = useState<Timetable>({});
  const [clashes, setClashes] = useState<Clash[]>([]);

  const handleGetStarted = () => {
    setCurrentStep('config');
  };

  const handleConfigNext = (newConfig: Configuration) => {
    setConfig(newConfig);
    setCurrentStep('teachers');
  };

  const handleTeachersNext = (newTeachers: Teacher[]) => {
    setTeachers(newTeachers);
    setCurrentStep('review');
  };

  const handleGenerate = () => {
    try {
      setIsGenerating(true);
      
      // Delay to show loading animation
      setTimeout(() => {
        const generator = new SimpleTimetableGenerator(teachers, config);
        const result = generator.generate();
        
        setTimetable(result.timetable);
        setClashes(result.clashes);
        
        setIsGenerating(false);
        
        if (result.clashes.length > 0) {
          toast.warning(
            `Timetable generated with ${result.clashes.length} conflict(s)`,
            {
              description: 'Please review the clash report below',
            }
          );
        } else {
          toast.success('Timetable generated successfully!', {
            description: 'No conflicts detected',
          });
        }
        
        setCurrentStep('timetable');
      }, 2000); // 2 seconds to show the cool loading animation
    } catch (error) {
      setIsGenerating(false);
      toast.error('Failed to generate timetable', {
        description: 'Please check your inputs and try again',
      });
    }
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  const handleBackToLanding = () => {
    setCurrentStep('landing');
  };

  const handleBackToConfig = () => {
    setCurrentStep('config');
  };

  const handleBackToTeachers = () => {
    setCurrentStep('teachers');
  };

  const handleBackToReview = () => {
    setCurrentStep('review');
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isGenerating && <LoadingOverlay />}
        
        {currentStep === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage onGetStarted={handleGetStarted} />
          </motion.div>
        )}

        {currentStep === 'config' && (
          <motion.div
            key="config"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <SetupConfiguration
              initialConfig={config}
              onNext={handleConfigNext}
              onBack={handleBackToLanding}
            />
          </motion.div>
        )}

        {currentStep === 'teachers' && (
          <motion.div
            key="teachers"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <TeacherInput
              teachers={teachers}
              numberOfSemesters={config.numberOfSemesters}
              onNext={handleTeachersNext}
              onBack={handleBackToConfig}
            />
          </motion.div>
        )}

        {currentStep === 'review' && (
          <motion.div
            key="review"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <ReviewData
              teachers={teachers}
              config={config}
              onBack={handleBackToTeachers}
              onGenerate={handleGenerate}
            />
          </motion.div>
        )}

        {currentStep === 'timetable' && (
          <motion.div
            key="timetable"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <TimetableDisplay
              timetable={timetable}
              clashes={clashes}
              teachers={teachers}
              onRegenerate={handleRegenerate}
              onBack={handleBackToReview}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster />
    </>
  );
}

export default App;
