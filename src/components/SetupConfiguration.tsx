import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Configuration } from '../types';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { LiquidEther } from './LiquidEther';
import { LiquidButton } from './LiquidButton';
import { ParticleField } from './ParticleField';
import { GlowOrb } from './GlowOrb';

interface SetupConfigurationProps {
  initialConfig: Configuration;
  onNext: (config: Configuration) => void;
  onBack: () => void;
}

export function SetupConfiguration({
  initialConfig,
  onNext,
  onBack,
}: SetupConfigurationProps) {
  const [config, setConfig] = useState<Configuration>(initialConfig);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(config);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 py-8 relative overflow-hidden">
      {/* Particle Field */}
      <ParticleField density={60} color="#6366f1" speed={0.3} />
      
      {/* Glowing Orbs */}
      <GlowOrb color="#3b82f6" size={400} top="20%" right="10%" />
      <GlowOrb color="#8b5cf6" size={500} bottom="20%" left="10%" />
      
      {/* Liquid Ether Background Effect */}
      <LiquidEther 
        intensity="medium" 
        colors={['#3b82f6', '#8b5cf6', '#ec4899']}
      />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-2xl border border-indigo-200 bg-white/90 backdrop-blur-md">
          <CardHeader>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Setup Configuration
              </CardTitle>
              <CardDescription className="text-gray-600">
                Configure basic settings for your timetable generation
              </CardDescription>
            </motion.div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="semesters">Number of Semesters</Label>
                  <Input
                    id="semesters"
                    type="number"
                    min="1"
                    max="8"
                    value={config.numberOfSemesters}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        numberOfSemesters: parseInt(e.target.value) || 8,
                      })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="totalSubjects">Total Subjects</Label>
                  <Input
                    id="totalSubjects"
                    type="number"
                    min="1"
                    value={config.totalSubjects}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        totalSubjects: parseInt(e.target.value) || 15,
                      })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subjectsPerSemester">
                    Subjects per Semester
                  </Label>
                  <Input
                    id="subjectsPerSemester"
                    type="number"
                    min="1"
                    value={config.subjectsPerSemester}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        subjectsPerSemester: parseInt(e.target.value) || 5,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="mb-4 text-gray-900">Break Timings</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-gray-700">Morning Break</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="morningBreakStart">Start Time</Label>
                        <Input
                          id="morningBreakStart"
                          type="time"
                          value={config.morningBreak.start}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              morningBreak: {
                                ...config.morningBreak,
                                start: e.target.value,
                              },
                            })
                          }
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="morningBreakEnd">End Time</Label>
                        <Input
                          id="morningBreakEnd"
                          type="time"
                          value={config.morningBreak.end}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              morningBreak: {
                                ...config.morningBreak,
                                end: e.target.value,
                              },
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-gray-700">Lunch Break</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="lunchBreakStart">Start Time</Label>
                        <Input
                          id="lunchBreakStart"
                          type="time"
                          value={config.lunchBreak.start}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              lunchBreak: {
                                ...config.lunchBreak,
                                start: e.target.value,
                              },
                            })
                          }
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lunchBreakEnd">End Time</Label>
                        <Input
                          id="lunchBreakEnd"
                          type="time"
                          value={config.lunchBreak.end}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              lunchBreak: {
                                ...config.lunchBreak,
                                end: e.target.value,
                              },
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <LiquidButton type="submit">
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </LiquidButton>
              </div>
            </form>
          </CardContent>
        </Card>
        </motion.div>
      </div>
    </div>
  );
}