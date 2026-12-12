import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Timetable, Clash, Teacher } from '../types';
import { Download, RefreshCw, AlertTriangle, Sparkles, ArrowLeft, Beaker } from 'lucide-react';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LiquidEther } from './LiquidEther';
import { LiquidButton } from './LiquidButton';
import { ParticleField } from './ParticleField';
import { GlowOrb } from './GlowOrb';

interface TimetableDisplayProps {
  timetable: Timetable;
  clashes: Clash[];
  teachers: Teacher[];
  onRegenerate: () => void;
  onBack: () => void;
}

export function TimetableDisplay({
  timetable,
  clashes,
  teachers,
  onRegenerate,
  onBack,
}: TimetableDisplayProps) {
  const [selectedSemester, setSelectedSemester] = useState<number>(1);
  const [selectedSection, setSelectedSection] = useState<'A' | 'B' | 'C'>('A');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  // Time slots - showing individual 1-hour slots
  // Labs (2-hour blocks) will span multiple rows
  const allTimeSlots = [
    { start: '8:30', end: '9:30', type: 'theory' },
    { start: '9:30', end: '10:30', type: 'theory' },
    { start: '10:30', end: '11:00', isBreak: true, label: '☕ Morning Break', type: 'break' },
    { start: '11:00', end: '12:00', type: 'theory' },
    { start: '12:00', end: '13:00', type: 'theory' },
    { start: '13:00', end: '14:00', isBreak: true, label: '🍽️ Lunch Break', type: 'break' },
    { start: '14:00', end: '15:00', type: 'theory' },
    { start: '15:00', end: '16:00', type: 'theory' },
  ];

  const sections: ('A' | 'B' | 'C')[] = ['A', 'B', 'C'];
  const semesters = Array.from(
    new Set(
      Object.keys(timetable).map((key) => parseInt(key.split('-')[0]))
    )
  ).sort((a, b) => a - b);

  const getColorForTeacher = (teacherName: string) => {
    const colors = [
      'bg-blue-100 border-blue-300 text-blue-900',
      'bg-green-100 border-green-300 text-green-900',
      'bg-purple-100 border-purple-300 text-purple-900',
      'bg-orange-100 border-orange-300 text-orange-900',
      'bg-pink-100 border-pink-300 text-pink-900',
      'bg-cyan-100 border-cyan-300 text-cyan-900',
      'bg-indigo-100 border-indigo-300 text-indigo-900',
      'bg-yellow-100 border-yellow-300 text-yellow-900',
    ];

    const index = teachers.findIndex((t) => t.name === teacherName);
    return colors[index % colors.length];
  };

  const getClassForSlot = (day: string, time: string, section: 'A' | 'B' | 'C') => {
    const key = `${selectedSemester}-${section}`;
    const classes = timetable[key] || [];
    // Find any class (theory or lab) that starts at this time on this day
    return classes.find((cls) => cls.day === day && cls.startTime === time);
  };

  // Check if this slot is covered by a 2-hour lab that started in the previous slot
  const isCoveredByLab = (day: string, time: string, section: 'A' | 'B' | 'C') => {
    const key = `${selectedSemester}-${section}`;
    const classes = timetable[key] || [];
    
    // Map of current slot to previous slot that could have a lab covering it
    const previousLabSlots: { [key: string]: string } = {
      '9:30': '8:30',   // If lab starts at 8:30, it covers 9:30
      '12:00': '11:00', // If lab starts at 11:00, it covers 12:00
      '15:00': '14:00', // If lab starts at 14:00, it covers 15:00
    };
    
    const previousSlot = previousLabSlots[time];
    if (!previousSlot) return null;
    
    // Check if there's a lab in the previous slot
    const labClass = classes.find(
      (cls) => cls.day === day && cls.startTime === previousSlot && cls.isLab
    );
    
    return labClass || null;
  };

  const handleExport = () => {
    let csvContent = 'Semester,Section,Day,Time,Subject,Teacher,Type\n';
    
    sections.forEach((section) => {
      const key = `${selectedSemester}-${section}`;
      const semesterClasses = timetable[key] || [];
      
      semesterClasses.forEach((cls) => {
        csvContent += `${selectedSemester},${section},${cls.day},${cls.startTime}-${cls.endTime},${cls.subject},${cls.teacher},${cls.isLab ? 'Lab' : 'Theory'}\n`;
      });
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timetable-semester-${selectedSemester}-all-sections.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const isFirstHour = (startTime: string) => startTime === '8:30';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 py-8 relative overflow-x-hidden">
      {/* Particle Field */}
      <ParticleField density={80} color="#3b82f6" speed={0.3} />
      
      {/* Glowing Orbs */}
      <GlowOrb color="#3b82f6" size={450} top="15%" left="10%" />
      <GlowOrb color="#8b5cf6" size={500} bottom="20%" right="5%" />
      
      {/* Liquid Ether Background Effect */}
      <LiquidEther 
        intensity="high" 
        colors={['#3b82f6', '#8b5cf6', '#ec4899']}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Review
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-indigo-900 mb-2 flex items-center gap-2"
            >
              <Sparkles className="w-8 h-8 text-yellow-500" />
              Generated Timetable
            </motion.h1>
            {clashes.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="flex items-center gap-2"
              >
                <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white">
                  ✓ Clash-Free Timetable
                </Badge>
                <span className="text-sm text-green-700">
                  All constraints satisfied!
                </span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="flex items-center gap-2 text-orange-600"
              >
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm">
                  {clashes.length} scheduling issue(s) detected
                </span>
              </motion.div>
            )}
          </div>
          <div className="flex gap-2">
            <LiquidButton variant="outline" onClick={onRegenerate}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate
            </LiquidButton>
            <LiquidButton onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </LiquidButton>
          </div>
        </motion.div>

        {clashes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="mb-6 border-orange-200 bg-orange-50 shadow-lg">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Scheduling Report
                </CardTitle>
                <CardDescription>
                  Some classes could not be scheduled due to strict constraints (1-hour mandatory rest + limited slots)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {clashes.slice(0, 20).map((clash, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                      className="p-3 bg-white rounded border border-orange-200"
                    >
                      <Badge variant="outline" className="mb-2">
                        {clash.type}
                      </Badge>
                      <p className="text-sm text-gray-700">{clash.description}</p>
                    </motion.div>
                  ))}
                  {clashes.length > 20 && (
                    <p className="text-sm text-gray-600 text-center p-2">
                      ... and {clashes.length - 20} more issues
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: clashes.length > 0 ? 0.4 : 0.2 }}
        >
          <Card className="shadow-lg border-t-4 border-t-indigo-500 mb-6">
            <CardHeader>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <CardTitle>Weekly Schedule - Complete Timetable</CardTitle>
                  <CardDescription className="mt-1 flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      Theory + Lab Classes
                    </Badge>
                    <span className="text-xs text-gray-600">
                      8:30 AM - 4:00 PM (College Hours)
                    </span>
                  </CardDescription>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Select
                    value={selectedSemester.toString()}
                    onValueChange={(value) => setSelectedSemester(parseInt(value))}
                  >
                    <SelectTrigger className="w-full sm:w-40">
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {semesters.map((sem) => (
                        <SelectItem key={sem} value={sem.toString()}>
                          Semester {sem}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedSection} onValueChange={(v) => setSelectedSection(v as 'A' | 'B' | 'C')}>
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  {sections.map((section) => (
                    <TabsTrigger key={section} value={section} className="relative">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Section {section}
                      </motion.div>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <AnimatePresence mode="wait">
                  {sections.map((section) => (
                    <TabsContent key={section} value={section}>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="min-h-[600px]"
                      >
                        <div className="overflow-x-auto scrollbar-stable">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr>
                                <th className="border border-gray-300 bg-gradient-to-r from-gray-100 to-gray-200 p-3 text-left min-w-[100px]">
                                  Time
                                </th>
                                {days.map((day, index) => (
                                  <motion.th
                                    key={day}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05, duration: 0.3 }}
                                    className="border border-gray-300 bg-gradient-to-r from-indigo-100 to-purple-100 p-3 text-center min-w-[150px]"
                                  >
                                    {day}
                                  </motion.th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {allTimeSlots.map((slot, slotIndex) => {
                                if (slot.isBreak) {
                                  return (
                                    <motion.tr
                                      key={slot.start}
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ delay: slotIndex * 0.05, duration: 0.3 }}
                                    >
                                      <td className="border border-gray-300 p-3 bg-gray-50">
                                        {slot.start} - {slot.end}
                                      </td>
                                      <td
                                        colSpan={5}
                                        className="border border-gray-300 p-3 text-center bg-gradient-to-r from-yellow-50 to-orange-50"
                                      >
                                        <motion.div
                                          animate={{
                                            scale: [1, 1.05, 1],
                                          }}
                                          transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            repeatType: "reverse"
                                          }}
                                        >
                                          <Badge variant="secondary" className="text-sm">
                                            {slot.label}
                                          </Badge>
                                        </motion.div>
                                      </td>
                                    </motion.tr>
                                  );
                                }

                                return (
                                  <motion.tr
                                    key={slot.start}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: slotIndex * 0.05, duration: 0.3 }}
                                  >
                                    <td className="border border-gray-300 p-3 bg-gray-50">
                                      {slot.start} - {slot.end}
                                    </td>
                                    {days.map((day, dayIndex) => {
                                      const coveredByLab = isCoveredByLab(day, slot.start, section);
                                      
                                      // If this slot is the second hour of a 2-hour lab, don't render a new cell
                                      if (coveredByLab) {
                                        return null;
                                      }

                                      const cls = getClassForSlot(day, slot.start, section);

                                      if (!cls) {
                                        return (
                                          <td
                                            key={day}
                                            className="border border-gray-300 p-3"
                                          >
                                            <div className="text-center text-gray-400 text-sm">
                                              -
                                            </div>
                                          </td>
                                        );
                                      }

                                      // If this is a lab, it should span 2 rows
                                      const rowSpan = cls.isLab ? 2 : 1;

                                      return (
                                        <td
                                          key={day}
                                          rowSpan={rowSpan}
                                          className="border border-gray-300 p-2"
                                        >
                                          <motion.div
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{
                                              delay: (slotIndex * 0.05) + (dayIndex * 0.02),
                                              duration: 0.3,
                                              type: "spring",
                                              stiffness: 200
                                            }}
                                            whileHover={{
                                              scale: 1.05,
                                              rotate: [0, -1, 1, -1, 0],
                                              transition: { duration: 0.3 }
                                            }}
                                            className={`p-3 rounded border-2 cursor-pointer ${getColorForTeacher(
                                              cls.teacher
                                            )} relative overflow-hidden h-full flex flex-col justify-center ${cls.isLab ? 'min-h-[100px] bg-gradient-to-br from-white to-purple-50' : ''}`}
                                          >
                                            {cls.isLab && (
                                              <div className="absolute top-2 right-2">
                                                <Beaker className="w-4 h-4 text-purple-600" />
                                              </div>
                                            )}
                                            {isFirstHour(cls.startTime) && !cls.isLab && (
                                              <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: 0.5, type: "spring" }}
                                                className="absolute top-1 right-1"
                                              >
                                                <Sparkles className="w-3 h-3 text-yellow-600" />
                                              </motion.div>
                                            )}
                                            <div className="text-sm mb-1">
                                              {cls.subject}
                                            </div>
                                            {cls.subjectKey && (
                                              <div className="text-xs opacity-60 font-mono mb-1">
                                                {cls.subjectKey}
                                              </div>
                                            )}
                                            <div className="text-xs opacity-75 mb-1">
                                              {cls.teacher}
                                            </div>
                                            {cls.isLab && (
                                              <Badge
                                                variant="outline"
                                                className="text-xs bg-purple-100 border-purple-300 text-purple-800 mt-1"
                                              >
                                                🔬 Lab (2h)
                                              </Badge>
                                            )}
                                          </motion.div>
                                        </td>
                                      );
                                    })}
                                  </motion.tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </motion.div>
                    </TabsContent>
                  ))}
                </AnimatePresence>
              </Tabs>
            </CardContent>
          </Card>

          {/* Teacher Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-6 bg-white rounded-lg shadow-lg p-6"
          >
            <h3 className="mb-4 flex items-center gap-2">
              Teacher Legend
              <Badge variant="secondary" className="text-xs">
                <Sparkles className="w-3 h-3 mr-1" />
                First hour assignments
              </Badge>
            </h3>
            <div className="flex flex-wrap gap-3">
              {teachers.map((teacher, index) => (
                <motion.div
                  key={teacher.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.05, duration: 0.3 }}
                  whileHover={{
                    scale: 1.15,
                    rotate: [0, -3, 3, -3, 0],
                    transition: { duration: 0.3 }
                  }}
                  className={`px-4 py-2 rounded border-2 cursor-pointer ${getColorForTeacher(
                    teacher.name
                  )}`}
                >
                  <span className="text-sm">{teacher.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}