/**
 * SIMPLE WORKING TIMETABLE GENERATOR - FIXED LAB + REST CONSTRAINTS
 */

import { Teacher, Configuration, TimeSlot, ScheduledClass, Clash, Timetable } from '../types';

export class SimpleTimetableGenerator {
  private teachers: Teacher[];
  private config: Configuration;
  private timetable: Timetable;
  private clashes: Clash[];
  private sections: ('A' | 'B' | 'C')[] = ['A', 'B', 'C'];
  
  // All days - MONDAY FIRST!
  private days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday')[] = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'
  ];
  
  // All time slots (1-hour each for theory)
  private theorySlots = [
    '8:30-9:30',
    '9:30-10:30',
    '11:00-12:00',
    '12:00-13:00',
    '14:00-15:00',
    '15:00-16:00'
  ];
  
  // Lab blocks (2-hour continuous)
  private labBlocks = [
    { start: '8:30', end: '10:30' },
    { start: '11:00', end: '13:00' },
    { start: '14:00', end: '16:00' }
  ];

  constructor(teachers: Teacher[], config: Configuration) {
    this.teachers = teachers;
    this.config = config;
    this.timetable = {};
    this.clashes = [];
  }

  private getSemesterSectionKey(semester: number, section: 'A' | 'B' | 'C'): string {
    return `${semester}-${section}`;
  }

  private parseTimeSlot(slot: string): { start: string; end: string } {
    const [start, end] = slot.split('-');
    return { start, end };
  }

  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private timesOverlap(start1: string, end1: string, start2: string, end2: string): boolean {
    const s1 = this.timeToMinutes(start1);
    const e1 = this.timeToMinutes(end1);
    const s2 = this.timeToMinutes(start2);
    const e2 = this.timeToMinutes(end2);
    return s1 < e2 && s2 < e1;
  }

  private getNextImmediateSlot(endTime: string): string | null {
    // Returns the START time of the slot immediately following endTime
    // BUT: If there's a natural break (10:30-11:00 or 13:00-14:00), that COUNTS as rest
    // So we only block slots where there's NO break in between
    
    const mapping: { [key: string]: string | null } = {
      '9:30': '9:30',    // 8:30-9:30 ends → next immediate is 9:30-10:30 (NO BREAK) → BLOCKED
      '10:30': null,     // 9:30-10:30 ends → BREAK 10:30-11:00 → teacher rested → NOT BLOCKED
      '12:00': '12:00',  // 11:00-12:00 ends → next immediate is 12:00-13:00 (NO BREAK) → BLOCKED
      '13:00': null,     // 12:00-13:00 ends → LUNCH 13:00-14:00 → teacher rested → NOT BLOCKED
      '15:00': '15:00',  // 14:00-15:00 ends → next immediate is 15:00-16:00 (NO BREAK) → BLOCKED
      '16:00': null,     // 15:00-16:00 ends → no more slots
    };
    return mapping[endTime] !== undefined ? mapping[endTime] : null;
  }

  private canSchedule(
    semester: number,
    section: 'A' | 'B' | 'C',
    teacherId: string,
    day: string,
    startTime: string,
    endTime: string
  ): boolean {
    const key = this.getSemesterSectionKey(semester, section);
    const sectionClasses = this.timetable[key] || [];

    // 1. Check section clash
    const sectionHasClass = sectionClasses.some(
      cls => cls.day === day && this.timesOverlap(cls.startTime, cls.endTime, startTime, endTime)
    );
    if (sectionHasClass) {
      console.log(`   ⚠️ Section ${section} already busy on ${day} ${startTime}-${endTime}`);
      return false;
    }

    // 2. Check teacher clash + REST constraint across all sections/semesters
    for (const timetableKey in this.timetable) {
      const classes = this.timetable[timetableKey];
      
      for (const cls of classes) {
        if (cls.teacherId === teacherId && cls.day === day) {
          // Check direct time overlap
          if (this.timesOverlap(cls.startTime, cls.endTime, startTime, endTime)) {
            console.log(`   ⚠️ Teacher ${teacherId} already teaching on ${day} ${startTime}-${endTime}`);
            return false;
          }
          
          // REST CONSTRAINT: After teaching, teacher needs 1-hour rest
          // If teacher's existing class ends at X, they cannot start at the immediate next slot
          const blockedSlotAfterExisting = this.getNextImmediateSlot(cls.endTime);
          if (blockedSlotAfterExisting && blockedSlotAfterExisting === startTime) {
            console.log(`   ⚠️ Teacher ${teacherId} needs rest after ${cls.endTime} (cannot teach at ${startTime})`);
            return false;
          }
          
          // Also check reverse: if new class ends at Y, teacher cannot have existing class at next slot
          const blockedSlotAfterNew = this.getNextImmediateSlot(endTime);
          if (blockedSlotAfterNew && cls.startTime === blockedSlotAfterNew) {
            console.log(`   ⚠️ Teacher ${teacherId} would need rest after ${endTime} (conflicts with existing ${cls.startTime})`);
            return false;
          }
        }
      }
    }

    return true;
  }

  private scheduleTheoryClass(
    semester: number,
    section: 'A' | 'B' | 'C',
    subject: string,
    teacher: Teacher,
    attemptNumber: number = 1
  ): boolean {
    console.log(`\n🔍 [${attemptNumber}] Scheduling ${subject} for ${teacher.name} (Sem ${semester}-${section})`);
    
    // Try each slot across all days to spread classes throughout the week
    for (const slot of this.theorySlots) {
      for (const day of this.days) {
        const { start, end } = this.parseTimeSlot(slot);
        
        if (this.canSchedule(semester, section, teacher.id, day, start, end)) {
          const key = this.getSemesterSectionKey(semester, section);
          if (!this.timetable[key]) this.timetable[key] = [];
          
          this.timetable[key].push({
            semester,
            section,
            subject,
            subjectKey: subject,
            teacher: teacher.name,
            teacherId: teacher.id,
            day: day as any,
            startTime: start,
            endTime: end,
            isLab: false
          });
          
          console.log(`   ✅ SCHEDULED on ${day} ${start}-${end}`);
          return true;
        }
      }
    }
    
    console.warn(`   ❌ FAILED to schedule ${subject} for ${teacher.name} (Sem ${semester}-${section})`);
    return false;
  }

  private scheduleLabClass(
    semester: number,
    section: 'A' | 'B' | 'C',
    subject: string,
    teacher: Teacher
  ): boolean {
    console.log(`\n🔬 Scheduling LAB ${subject} for ${teacher.name} (Sem ${semester}-${section})`);
    
    for (const day of this.days) {
      // CHECK 1: Does this section already have a lab on this day?
      const key = this.getSemesterSectionKey(semester, section);
      const sectionClasses = this.timetable[key] || [];
      const hasLabOnThisDay = sectionClasses.some(cls => cls.day === day && cls.isLab);
      
      if (hasLabOnThisDay) {
        console.log(`   ⚠️ Section ${section} already has a lab on ${day}, skipping...`);
        continue; // Skip this day and try the next one
      }
      
      for (const block of this.labBlocks) {
        // CHECK 2: Is the lab room available? (Check if ANY section is using this lab block)
        let labRoomOccupied = false;
        
        for (const timetableKey in this.timetable) {
          const classes = this.timetable[timetableKey];
          const labAtThisTime = classes.some(
            cls => cls.day === day && 
                   cls.isLab && 
                   this.timesOverlap(cls.startTime, cls.endTime, block.start, block.end)
          );
          
          if (labAtThisTime) {
            labRoomOccupied = true;
            console.log(`   ⚠️ Lab room occupied on ${day} ${block.start}-${block.end} by another section`);
            break;
          }
        }
        
        if (labRoomOccupied) {
          continue; // Try next block
        }
        
        // CHECK 3: Can the teacher and section schedule at this time?
        if (this.canSchedule(semester, section, teacher.id, day, block.start, block.end)) {
          if (!this.timetable[key]) this.timetable[key] = [];
          
          this.timetable[key].push({
            semester,
            section,
            subject,
            subjectKey: subject,
            teacher: teacher.name,
            teacherId: teacher.id,
            day: day as any,
            startTime: block.start,
            endTime: block.end,
            isLab: true
          });
          
          console.log(`   ✅ SCHEDULED LAB on ${day} ${block.start}-${block.end}`);
          return true;
        }
      }
    }
    
    console.warn(`   ❌ FAILED to schedule LAB ${subject} for ${teacher.name} (Sem ${semester}-${section})`);
    return false;
  }

  public generate(): { timetable: Timetable; clashes: Clash[] } {
    console.log('\n🚀 ========== STARTING TIMETABLE GENERATION ==========');
    console.log(`📊 Semesters: ${this.config.numberOfSemesters}, Teachers: ${this.teachers.length}\n`);

    // Initialize empty timetables for all sections
    for (let sem = 1; sem <= this.config.numberOfSemesters; sem++) {
      this.sections.forEach(section => {
        const key = this.getSemesterSectionKey(sem, section);
        this.timetable[key] = [];
      });
    }

    // Create assignments - ONE assignment per section per subject
    type Assignment = {
      semester: number;
      section: 'A' | 'B' | 'C';
      subject: string;
      teacher: Teacher;
      hours: number;
      isLab: boolean;
    };

    const assignments: Assignment[] = [];

    for (let semester = 1; semester <= this.config.numberOfSemesters; semester++) {
      console.log(`\n📚 Processing Semester ${semester}...`);
      
      const semesterTeachers = this.teachers.filter(t => t.semesters.includes(semester));
      console.log(`   Found ${semesterTeachers.length} teachers for semester ${semester}`);
      
      // THEORY SUBJECTS - Group teachers by subject
      const subjectTeachersMap = new Map<string, Teacher[]>();
      
      semesterTeachers.forEach(teacher => {
        // Subject 1
        if (teacher.subject1?.name) {
          if (!subjectTeachersMap.has(teacher.subject1.name)) {
            subjectTeachersMap.set(teacher.subject1.name, []);
          }
          subjectTeachersMap.get(teacher.subject1.name)!.push(teacher);
        }
        // Subject 2
        if (teacher.subject2?.name) {
          if (!subjectTeachersMap.has(teacher.subject2.name)) {
            subjectTeachersMap.set(teacher.subject2.name, []);
          }
          subjectTeachersMap.get(teacher.subject2.name)!.push(teacher);
        }
      });

      // Assign each subject to sections
      subjectTeachersMap.forEach((teachers, subjectName) => {
        console.log(`   Subject: ${subjectName} - ${teachers.length} teachers available`);
        
        // Get hours from first teacher
        const firstTeacher = teachers[0];
        const subjectInfo = firstTeacher.subject1?.name === subjectName 
          ? firstTeacher.subject1 
          : firstTeacher.subject2;
        
        const hoursPerWeek = subjectInfo?.hoursPerWeek || 3;
        
        // Assign to each section
        this.sections.forEach((section, sectionIdx) => {
          const assignedTeacher = teachers[sectionIdx % teachers.length];
          
          console.log(`     Section ${section}: ${assignedTeacher.name} (${hoursPerWeek} hrs/week)`);
          
          assignments.push({
            semester,
            section,
            subject: subjectName,
            teacher: assignedTeacher,
            hours: hoursPerWeek,
            isLab: false
          });
        });
      });

      // LAB SUBJECTS - Collect unique labs
      const labSubjectsMap = new Map<string, Teacher[]>();
      
      semesterTeachers.forEach(teacher => {
        if (teacher.labSubject?.name) {
          if (!labSubjectsMap.has(teacher.labSubject.name)) {
            labSubjectsMap.set(teacher.labSubject.name, []);
          }
          labSubjectsMap.get(teacher.labSubject.name)!.push(teacher);
        }
      });

      // Assign each lab to sections
      labSubjectsMap.forEach((teachers, labName) => {
        console.log(`   Lab: ${labName} - ${teachers.length} teachers available`);
        
        this.sections.forEach((section, sectionIdx) => {
          const assignedTeacher = teachers[sectionIdx % teachers.length];
          
          console.log(`     Section ${section}: ${assignedTeacher.name}`);
          
          assignments.push({
            semester,
            section,
            subject: labName,
            teacher: assignedTeacher,
            hours: 1, // Labs are 1 session of 2 hours
            isLab: true
          });
        });
      });
    }

    console.log(`\n📋 Total assignments created: ${assignments.length}\n`);

    // PHASE 1: Schedule all labs first (they need 2-hour blocks)
    console.log('═══════════════════════════════════════════════');
    console.log('🔬 PHASE 1: SCHEDULING LABS');
    console.log('═══════════════════════════════════════════════');
    
    const labAssignments = assignments.filter(a => a.isLab);
    console.log(`Found ${labAssignments.length} lab assignments to schedule\n`);
    
    labAssignments.forEach(assignment => {
      this.scheduleLabClass(
        assignment.semester,
        assignment.section,
        assignment.subject,
        assignment.teacher
      );
    });

    // PHASE 2: Schedule all theory classes
    console.log('\n═══════════════════════════════════════════════');
    console.log('📖 PHASE 2: SCHEDULING THEORY CLASSES');
    console.log('═══════════════════════════════════════════════');
    
    const theoryAssignments = assignments.filter(a => !a.isLab);
    console.log(`Found ${theoryAssignments.length} theory assignments to schedule\n`);
    
    theoryAssignments.forEach(assignment => {
      // Schedule EXACT number of hours for this subject (spread across the week)
      console.log(`\n>>> Scheduling ${assignment.hours} hours of ${assignment.subject} for Section ${assignment.section}`);
      
      for (let hour = 1; hour <= assignment.hours; hour++) {
        const scheduled = this.scheduleTheoryClass(
          assignment.semester,
          assignment.section,
          assignment.subject,
          assignment.teacher,
          hour
        );
        
        if (!scheduled) {
          console.error(`   ❌ Could not schedule hour ${hour}/${assignment.hours} for ${assignment.subject}`);
        }
      }
    });

    // SUMMARY
    console.log('\n═══════════════════════════════════════════════');
    console.log('✅ TIMETABLE GENERATION COMPLETE!');
    console.log('═══════════════════════════════════════════════\n');

    // Count classes per day for each section
    for (let sem = 1; sem <= this.config.numberOfSemesters; sem++) {
      this.sections.forEach(section => {
        const key = this.getSemesterSectionKey(sem, section);
        const classes = this.timetable[key] || [];
        
        console.log(`\n📊 Semester ${sem} - Section ${section}: ${classes.length} total classes`);
        this.days.forEach(day => {
          const dayClasses = classes.filter(c => c.day === day);
          const theoryCount = dayClasses.filter(c => !c.isLab).length;
          const labCount = dayClasses.filter(c => c.isLab).length;
          console.log(`   ${day}: ${theoryCount} theory + ${labCount} lab ${dayClasses.length === 0 ? '⚠️ EMPTY!' : '✅'}`);
        });
      });
    }

    console.log('\n═══════════════════════════════════════════════\n');

    return {
      timetable: this.timetable,
      clashes: this.clashes
    };
  }
}