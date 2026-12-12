import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Teacher } from '../types';
import { ArrowRight, ArrowLeft, Plus, Trash2, UserPlus, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { LiquidEther } from './LiquidEther';
import { LiquidButton } from './LiquidButton';
import { ParticleField } from './ParticleField';
import { GlowOrb } from './GlowOrb';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface TeacherInputProps {
  teachers: Teacher[];
  numberOfSemesters: number;
  onNext: (teachers: Teacher[]) => void;
  onBack: () => void;
}

export function TeacherInput({
  teachers: initialTeachers,
  numberOfSemesters,
  onNext,
  onBack,
}: TeacherInputProps) {
  const [teachers, setTeachers] = useState<Teacher[]>(
    initialTeachers.length > 0
      ? initialTeachers
      : [createEmptyTeacher()]
  );

  function createEmptyTeacher(): Teacher {
    return {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      semesters: [],
      subject1: undefined,
      subject2: undefined,
    };
  }

  const addTeacher = () => {
    setTeachers([...teachers, createEmptyTeacher()]);
  };

  const removeTeacher = (id: string) => {
    setTeachers(teachers.filter((t) => t.id !== id));
  };

  const updateTeacher = (id: string, updates: Partial<Teacher>) => {
    setTeachers(
      teachers.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const toggleSemester = (teacherId: string, semester: number) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    if (!teacher) return;

    const semesters = teacher.semesters.includes(semester)
      ? teacher.semesters.filter((s) => s !== semester)
      : [...teacher.semesters, semester].sort((a, b) => a - b);

    updateTeacher(teacherId, { semesters });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Filter out incomplete teachers
    const validTeachers = teachers.filter(
      (t) => t.name && t.semesters.length > 0 && (
        (t.subject1?.name) || (t.subject2?.name) || (t.labSubject?.name)
      )
    );

    if (validTeachers.length === 0) {
      alert('Please add at least one complete teacher with at least one subject or lab');
      return;
    }

    onNext(validTeachers);
  };

  // Calculate statistics
  const stats = {
    totalTeachers: teachers.filter(t => t.name && t.semesters.length > 0).length,
    totalSubjects: teachers.reduce((acc, t) => {
      let count = 0;
      if (t.subject1?.name) count++;
      if (t.subject2?.name) count++;
      return acc + count;
    }, 0),
    totalLabs: teachers.filter(t => t.labSubject?.name).length,
    totalHoursPerWeek: teachers.reduce((acc, t) => {
      let hours = 0;
      if (t.subject1?.hoursPerWeek) hours += t.subject1.hoursPerWeek;
      if (t.subject2?.hoursPerWeek) hours += t.subject2.hoursPerWeek;
      if (t.labSubject?.name) hours += 2; // Labs are 2 hours
      return acc + hours;
    }, 0)
  };

  // Check if teacher is complete
  const isTeacherComplete = (teacher: Teacher): boolean => {
    return !!(
      teacher.name &&
      teacher.semesters.length > 0 &&
      (teacher.subject1?.name || teacher.subject2?.name || teacher.labSubject?.name)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 p-4 py-8 relative overflow-hidden">
      {/* Particle Field */}
      <ParticleField density={70} color="#8b5cf6" speed={0.4} />
      
      {/* Glowing Orbs */}
      <GlowOrb color="#ec4899" size={450} top="10%" left="5%" />
      <GlowOrb color="#8b5cf6" size={500} bottom="15%" right="5%" />
      
      {/* Liquid Ether Background Effect */}
      <LiquidEther 
        intensity="medium" 
        colors={['#3b82f6', '#8b5cf6', '#ec4899']}
      />
      
      <div className="max-w-5xl mx-auto relative z-10">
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
          {/* Statistics Card */}
          <Card className="shadow-xl border border-indigo-200 bg-gradient-to-br from-indigo-50/90 to-purple-50/90 backdrop-blur-md mb-6">
            <CardHeader>
              <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center gap-2">
                <Info className="w-5 h-5 text-indigo-600" />
                Summary Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-white/60 rounded-lg border border-indigo-200">
                  <div className="text-2xl text-indigo-600">{stats.totalTeachers}</div>
                  <div className="text-sm text-gray-600">Teachers</div>
                </div>
                <div className="text-center p-3 bg-white/60 rounded-lg border border-purple-200">
                  <div className="text-2xl text-purple-600">{stats.totalSubjects}</div>
                  <div className="text-sm text-gray-600">Theory Subjects</div>
                </div>
                <div className="text-center p-3 bg-white/60 rounded-lg border border-pink-200">
                  <div className="text-2xl text-pink-600">{stats.totalLabs}</div>
                  <div className="text-sm text-gray-600">Lab Subjects</div>
                </div>
                <div className="text-center p-3 bg-white/60 rounded-lg border border-blue-200">
                  <div className="text-2xl text-blue-600">{stats.totalHoursPerWeek}</div>
                  <div className="text-sm text-gray-600">Total Hrs/Week</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-2xl border border-purple-200 bg-white/90 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Teacher & Subject Input
            </CardTitle>
            <CardDescription className="text-gray-600">
              Add teachers and assign their subjects and semesters (Lab only teachers are supported)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence>
                {teachers.map((teacher, index) => (
                  <motion.div
                    key={teacher.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-gradient-to-br from-purple-50/80 to-pink-50/80 backdrop-blur-sm border border-purple-300 shadow-lg shadow-purple-200/40">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-gray-900">
                        <motion.div
                          animate={
                            isTeacherComplete(teacher)
                              ? { scale: [1, 1.2, 1] }
                              : { rotate: [0, 10, -10, 0] }
                          }
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2,
                          }}
                        >
                          {isTeacherComplete(teacher) ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-orange-500" />
                          )}
                        </motion.div>
                        Teacher {index + 1}
                        {isTeacherComplete(teacher) && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            Complete
                          </Badge>
                        )}
                      </CardTitle>
                      {teachers.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTeacher(teacher.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor={`name-${teacher.id}`}>Teacher Name</Label>
                      <Input
                        id={`name-${teacher.id}`}
                        value={teacher.name}
                        onChange={(e) =>
                          updateTeacher(teacher.id, { name: e.target.value })
                        }
                        placeholder="Enter teacher name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Semesters Handled</Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-gray-400 inline-block ml-1 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Select all semesters this teacher will teach</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <div className="flex flex-wrap gap-4">
                        {Array.from({ length: numberOfSemesters }, (_, i) => i + 1).map(
                          (sem) => (
                            <label
                              key={sem}
                              className="flex items-center space-x-2 cursor-pointer"
                            >
                              <Checkbox
                                checked={teacher.semesters.includes(sem)}
                                onCheckedChange={() =>
                                  toggleSemester(teacher.id, sem)
                                }
                              />
                              <span>Semester {sem}</span>
                            </label>
                          )
                        )}
                      </div>
                      {teacher.semesters.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {teacher.semesters.map((sem) => (
                            <Badge key={sem} variant="secondary">
                              Sem {sem}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`subject1-${teacher.id}`}>
                          Subject 1 (Optional)
                        </Label>
                        <Input
                          id={`subject1-${teacher.id}`}
                          value={teacher.subject1?.name || ''}
                          onChange={(e) =>
                            updateTeacher(teacher.id, {
                              subject1: e.target.value
                                ? {
                                    name: e.target.value,
                                    uniqueKey: teacher.subject1?.uniqueKey || '',
                                    hoursPerWeek: teacher.subject1?.hoursPerWeek || 3,
                                  }
                                : undefined,
                            })
                          }
                          placeholder="e.g., Software Engineering"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`subject1-key-${teacher.id}`}>
                          Subject 1 Key
                        </Label>
                        <Input
                          id={`subject1-key-${teacher.id}`}
                          value={teacher.subject1?.uniqueKey || ''}
                          onChange={(e) =>
                            updateTeacher(teacher.id, {
                              subject1: teacher.subject1?.name
                                ? {
                                    name: teacher.subject1.name,
                                    uniqueKey: e.target.value.toUpperCase(),
                                    hoursPerWeek: teacher.subject1.hoursPerWeek,
                                  }
                                : undefined,
                            })
                          }
                          placeholder="e.g., SE-01"
                          disabled={!teacher.subject1?.name}
                          className="font-mono"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`subject1-hours-${teacher.id}`}>
                          Hours/Week
                        </Label>
                        <Select
                          value={teacher.subject1?.hoursPerWeek?.toString() || '3'}
                          onValueChange={(value) =>
                            updateTeacher(teacher.id, {
                              subject1: teacher.subject1?.name
                                ? {
                                    name: teacher.subject1.name,
                                    uniqueKey: teacher.subject1.uniqueKey,
                                    hoursPerWeek: parseInt(value),
                                  }
                                : undefined,
                            })
                          }
                          disabled={!teacher.subject1?.name}
                        >
                          <SelectTrigger id={`subject1-hours-${teacher.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 hour</SelectItem>
                            <SelectItem value="2">2 hours</SelectItem>
                            <SelectItem value="3">3 hours</SelectItem>
                            <SelectItem value="4">4 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div></div>

                      <div className="space-y-2">
                        <Label htmlFor={`subject2-${teacher.id}`}>
                          Subject 2 (Optional)
                        </Label>
                        <Input
                          id={`subject2-${teacher.id}`}
                          value={teacher.subject2?.name || ''}
                          onChange={(e) =>
                            updateTeacher(teacher.id, {
                              subject2: e.target.value
                                ? {
                                    name: e.target.value,
                                    uniqueKey: teacher.subject2?.uniqueKey || '',
                                    hoursPerWeek: teacher.subject2?.hoursPerWeek || 2,
                                  }
                                : undefined,
                            })
                          }
                          placeholder="e.g., Data Structures"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`subject2-key-${teacher.id}`}>
                          Subject 2 Key
                        </Label>
                        <Input
                          id={`subject2-key-${teacher.id}`}
                          value={teacher.subject2?.uniqueKey || ''}
                          onChange={(e) =>
                            updateTeacher(teacher.id, {
                              subject2: teacher.subject2?.name
                                ? {
                                    name: teacher.subject2.name,
                                    uniqueKey: e.target.value.toUpperCase(),
                                    hoursPerWeek: teacher.subject2.hoursPerWeek,
                                  }
                                : undefined,
                            })
                          }
                          placeholder="e.g., DS-02"
                          disabled={!teacher.subject2?.name}
                          className="font-mono"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`subject2-hours-${teacher.id}`}>
                          Hours/Week
                        </Label>
                        <Select
                          value={teacher.subject2?.hoursPerWeek?.toString() || '2'}
                          onValueChange={(value) =>
                            updateTeacher(teacher.id, {
                              subject2: teacher.subject2?.name
                                ? {
                                    name: teacher.subject2.name,
                                    uniqueKey: teacher.subject2.uniqueKey,
                                    hoursPerWeek: parseInt(value),
                                  }
                                : undefined,
                            })
                          }
                          disabled={!teacher.subject2?.name}
                        >
                          <SelectTrigger id={`subject2-hours-${teacher.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 hour</SelectItem>
                            <SelectItem value="2">2 hours</SelectItem>
                            <SelectItem value="3">3 hours</SelectItem>
                            <SelectItem value="4">4 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`lab-${teacher.id}`}>
                        Lab Subject (Optional)
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-gray-400 inline-block ml-1 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Labs are automatically scheduled as 2-hour continuous blocks in evening slots</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          id={`lab-${teacher.id}`}
                          value={teacher.labSubject?.name || ''}
                          onChange={(e) =>
                            updateTeacher(teacher.id, {
                              labSubject: e.target.value
                                ? { 
                                    name: e.target.value,
                                    uniqueKey: teacher.labSubject?.uniqueKey || ''
                                  }
                                : undefined,
                            })
                          }
                          placeholder="e.g., Computer Lab"
                        />
                        <Input
                          id={`lab-key-${teacher.id}`}
                          value={teacher.labSubject?.uniqueKey || ''}
                          onChange={(e) =>
                            updateTeacher(teacher.id, {
                              labSubject: teacher.labSubject?.name
                                ? {
                                    name: teacher.labSubject.name,
                                    uniqueKey: e.target.value.toUpperCase(),
                                  }
                                : undefined,
                            })
                          }
                          placeholder="e.g., LAB-01"
                          disabled={!teacher.labSubject?.name}
                          className="font-mono"
                        />
                      </div>
                      <p className="text-sm text-gray-500">
                        Lab sessions are automatically 2-hour blocks scheduled in
                        evening slots
                      </p>
                    </div>
                  </CardContent>
                </Card>
                  </motion.div>
              ))}

              </AnimatePresence>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="button"
                  variant="outline"
                  onClick={addTeacher}
                  className="w-full border-dashed border-2 hover:bg-indigo-50"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Another Teacher
                </Button>
              </motion.div>

              <div className="flex justify-end pt-4">
                <LiquidButton type="submit">
                  Continue to Review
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