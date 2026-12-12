import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Teacher, Configuration } from '../types';
import { ArrowLeft, ArrowRight, Edit, Sparkles } from 'lucide-react';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { LiquidEther } from './LiquidEther';
import { LiquidButton } from './LiquidButton';

interface ReviewDataProps {
  teachers: Teacher[];
  config: Configuration;
  onBack: () => void;
  onGenerate: () => void;
}

export function ReviewData({
  teachers,
  config,
  onBack,
  onGenerate,
}: ReviewDataProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 py-8 relative overflow-hidden">
      {/* Liquid Ether Background Effect */}
      <LiquidEther 
        intensity="medium" 
        colors={['#3b82f6', '#8b5cf6', '#ec4899']}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Edit
          </Button>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-lg border-t-4 border-t-indigo-500">
              <CardHeader>
                <CardTitle>Configuration Summary</CardTitle>
                <CardDescription>
                  Review your timetable settings before generation
                </CardDescription>
              </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Semesters</p>
                  <p className="text-blue-900">{config.numberOfSemesters}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Subjects</p>
                  <p className="text-blue-900">{config.totalSubjects}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Subjects per Semester
                  </p>
                  <p className="text-blue-900">{config.subjectsPerSemester}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Morning Break</p>
                  <p className="text-green-900">
                    {config.morningBreak.start} - {config.morningBreak.end}
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Lunch Break</p>
                  <p className="text-green-900">
                    {config.lunchBreak.start} - {config.lunchBreak.end}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="p-4 bg-purple-50 rounded-lg border border-purple-200"
                >
                  <p className="text-sm text-gray-600 mb-1">Sections per Semester</p>
                  <p className="text-purple-900">3 Sections (A, B, C)</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="p-4 bg-indigo-50 rounded-lg border border-indigo-200"
                >
                  <p className="text-sm text-gray-600 mb-1">Teacher Rest Period</p>
                  <p className="text-indigo-900">1 Hour Minimum</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  className="p-4 bg-orange-50 rounded-lg border border-orange-200"
                >
                  <p className="text-sm text-gray-600 mb-1">Lab Schedule</p>
                  <p className="text-orange-900">Evening Slots (2:00 PM+)</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-lg border-l-4 border-l-green-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Teachers & Subjects</CardTitle>
                  <CardDescription>
                    {teachers.length} teacher(s) added
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={onBack}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teacher Name</TableHead>
                      <TableHead>Semesters</TableHead>
                      <TableHead>Subjects</TableHead>
                      <TableHead>Lab</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teachers.map((teacher, index) => (
                      <motion.tr
                        key={teacher.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                      >
                        <TableCell>{teacher.name}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {teacher.semesters.map((sem) => (
                              <Badge key={sem} variant="secondary">
                                {sem}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {teacher.subject1?.name && (
                              <div className="text-sm">
                                {teacher.subject1.name} (
                                {teacher.subject1.hoursPerWeek}h/week)
                              </div>
                            )}
                            {teacher.subject2?.name && (
                              <div className="text-sm">
                                {teacher.subject2.name} (
                                {teacher.subject2.hoursPerWeek}h/week)
                              </div>
                            )}
                            {!teacher.subject1?.name && !teacher.subject2?.name && (
                              <span className="text-gray-400 text-sm">Lab only</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {teacher.labSubject ? (
                            <Badge variant="outline">
                              {teacher.labSubject.name}
                            </Badge>
                          ) : (
                            <span className="text-gray-400">None</span>
                          )}
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="mb-2">Ready to Generate?</h3>
                  <p className="text-gray-600">
                    The system will create a clash-free timetable based on your
                    inputs
                  </p>
                </div>
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(99, 102, 241, 0.7)',
                      '0 0 0 10px rgba(99, 102, 241, 0)',
                      '0 0 0 0 rgba(99, 102, 241, 0)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="rounded-lg"
                >
                  <LiquidButton onClick={onGenerate} size="lg" className="px-8 shadow-lg relative overflow-hidden">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="mr-2"
                    >
                      <Sparkles className="w-4 h-4" />
                    </motion.div>
                    Generate Timetable
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </LiquidButton>
                </motion.div>
              </div>
            </CardContent>
          </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}