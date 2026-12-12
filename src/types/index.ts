export interface Teacher {
  id: string;
  name: string;
  semesters: number[];
  subject1?: {
    name: string;
    uniqueKey: string; // Unique identifier for the subject (e.g., "SE-01")
    hoursPerWeek: number; // Allow flexible hours 1-6
  };
  subject2?: {
    name: string;
    uniqueKey: string; // Unique identifier for the subject
    hoursPerWeek: number; // Allow flexible hours 1-6
  };
  labSubject?: {
    name: string;
    uniqueKey: string; // Unique identifier for the lab subject
  };
}

export interface Configuration {
  numberOfSemesters: number;
  totalSubjects: number;
  subjectsPerSemester: number;
  morningBreak: { start: string; end: string };
  lunchBreak: { start: string; end: string };
}

export interface TimeSlot {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string;
  endTime: string;
  isBreak: boolean;
  isLabSlot: boolean;
}

export interface ScheduledClass {
  semester: number;
  section: 'A' | 'B' | 'C';
  subject: string;
  subjectKey: string; // Unique identifier for subject tracking
  teacher: string;
  teacherId: string;
  day: string;
  startTime: string;
  endTime: string;
  isLab: boolean;
}

export interface Clash {
  type: 'teacher' | 'classroom' | 'semester';
  description: string;
  affectedClasses: ScheduledClass[];
}

export interface Timetable {
  [semesterSection: string]: ScheduledClass[]; // Key format: "1-A", "1-B", etc.
}