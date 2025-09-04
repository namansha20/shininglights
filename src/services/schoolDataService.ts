// Mock data service for school management system
// In a real application, this would interact with a database or API

import {
  Student,
  Teacher,
  Class,
  Exam,
  PerformanceMetric,
  Attendance,
  StudentAnalytics,
  ClassAnalytics,
  DashboardStats,
} from '@/types/school';
import { calculateGrade } from '@/types/validation';

// Mock data storage - in a real app, this would be a database
let mockStudents: Student[] = [
  {
    id: '1',
    firstName: 'Michael',
    lastName: 'Smith',
    email: 'michael.smith@school.edu',
    studentId: 'STU001',
    dateOfBirth: new Date('2008-05-15'),
    enrollmentDate: new Date('2023-08-01'),
    grade: '10',
    section: 'A',
    phoneNumber: '555-0101',
    address: '123 Main St, City, State',
    parentContact: '555-0102',
    status: 'active',
  },
  {
    id: '2',
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@school.edu',
    studentId: 'STU002',
    dateOfBirth: new Date('2008-03-22'),
    enrollmentDate: new Date('2023-08-01'),
    grade: '10',
    section: 'A',
    phoneNumber: '555-0201',
    address: '456 Oak Ave, City, State',
    parentContact: '555-0202',
    status: 'active',
  },
  {
    id: '3',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@school.edu',
    studentId: 'STU003',
    dateOfBirth: new Date('2008-07-10'),
    enrollmentDate: new Date('2023-08-01'),
    grade: '10',
    section: 'B',
    phoneNumber: '555-0301',
    address: '789 Pine St, City, State',
    parentContact: '555-0302',
    status: 'active',
  },
];

let mockTeachers: Teacher[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@school.edu',
    employeeId: 'TCH001',
    department: 'Mathematics',
    subjects: ['Mathematics', 'Physics'],
    phoneNumber: '555-1001',
    hireDate: new Date('2020-08-01'),
    status: 'active',
  },
  {
    id: '2',
    firstName: 'Robert',
    lastName: 'Brown',
    email: 'robert.brown@school.edu',
    employeeId: 'TCH002',
    department: 'English',
    subjects: ['English Literature', 'Creative Writing'],
    phoneNumber: '555-1002',
    hireDate: new Date('2019-08-01'),
    status: 'active',
  },
];

let mockClasses: Class[] = [
  {
    id: '1',
    name: 'Mathematics 10A',
    subject: 'Mathematics',
    grade: '10',
    section: 'A',
    teacherId: '1',
    studentIds: ['1', '2'],
    schedule: [
      { dayOfWeek: 1, startTime: '09:00', endTime: '10:00' },
      { dayOfWeek: 3, startTime: '11:00', endTime: '12:00' },
      { dayOfWeek: 5, startTime: '14:00', endTime: '15:00' },
    ],
    room: 'Room 101',
    maxStudents: 30,
    currentEnrollment: 2,
  },
  {
    id: '2',
    name: 'English 10A',
    subject: 'English',
    grade: '10',
    section: 'A',
    teacherId: '2',
    studentIds: ['1', '2'],
    schedule: [
      { dayOfWeek: 2, startTime: '10:00', endTime: '11:00' },
      { dayOfWeek: 4, startTime: '09:00', endTime: '10:00' },
    ],
    room: 'Room 201',
    maxStudents: 30,
    currentEnrollment: 2,
  },
];

let mockExams: Exam[] = [
  {
    id: '1',
    title: 'Mid-term Mathematics',
    subject: 'Mathematics',
    classId: '1',
    teacherId: '1',
    examDate: new Date('2024-02-15'),
    duration: 120,
    totalMarks: 100,
    type: 'midterm',
    description: 'Mid-term examination covering chapters 1-5',
    status: 'completed',
  },
  {
    id: '2',
    title: 'English Essay Assignment',
    subject: 'English',
    classId: '2',
    teacherId: '2',
    examDate: new Date('2024-02-20'),
    duration: 90,
    totalMarks: 50,
    type: 'assignment',
    description: 'Creative writing assignment on modern literature',
    status: 'completed',
  },
];

let mockPerformanceMetrics: PerformanceMetric[] = [
  {
    id: '1',
    studentId: '1',
    examId: '1',
    marksObtained: 85,
    totalMarks: 100,
    percentage: 85,
    grade: 'B+',
    feedback: 'Good performance, work on algebra section',
    submissionDate: new Date('2024-02-15'),
    isAbsent: false,
  },
  {
    id: '2',
    studentId: '2',
    examId: '1',
    marksObtained: 92,
    totalMarks: 100,
    percentage: 92,
    grade: 'A',
    feedback: 'Excellent work!',
    submissionDate: new Date('2024-02-15'),
    isAbsent: false,
  },
  {
    id: '3',
    studentId: '1',
    examId: '2',
    marksObtained: 42,
    totalMarks: 50,
    percentage: 84,
    grade: 'B+',
    feedback: 'Creative and well-structured essay',
    submissionDate: new Date('2024-02-20'),
    isAbsent: false,
  },
];

let mockAttendance: Attendance[] = [
  {
    id: '1',
    studentId: '1',
    classId: '1',
    date: new Date('2024-01-15'),
    status: 'present',
  },
  {
    id: '2',
    studentId: '2',
    classId: '1',
    date: new Date('2024-01-15'),
    status: 'present',
  },
  {
    id: '3',
    studentId: '1',
    classId: '2',
    date: new Date('2024-01-16'),
    status: 'late',
    notes: 'Arrived 10 minutes late',
  },
];

// Service functions
export class SchoolDataService {
  // Student operations
  static async getStudents(): Promise<Student[]> {
    return mockStudents;
  }

  static async getStudentById(id: string): Promise<Student | null> {
    return mockStudents.find(s => s.id === id) || null;
  }

  static async createStudent(student: Omit<Student, 'id'>): Promise<Student> {
    const newStudent = {
      ...student,
      id: Math.random().toString(36).substr(2, 9),
    };
    mockStudents.push(newStudent);
    return newStudent;
  }

  static async updateStudent(id: string, updates: Partial<Student>): Promise<Student | null> {
    const index = mockStudents.findIndex(s => s.id === id);
    if (index === -1) return null;
    
    mockStudents[index] = { ...mockStudents[index], ...updates };
    return mockStudents[index];
  }

  static async deleteStudent(id: string): Promise<boolean> {
    const index = mockStudents.findIndex(s => s.id === id);
    if (index === -1) return false;
    
    mockStudents.splice(index, 1);
    return true;
  }

  // Teacher operations
  static async getTeachers(): Promise<Teacher[]> {
    return mockTeachers;
  }

  static async getTeacherById(id: string): Promise<Teacher | null> {
    return mockTeachers.find(t => t.id === id) || null;
  }

  static async createTeacher(teacher: Omit<Teacher, 'id'>): Promise<Teacher> {
    const newTeacher = {
      ...teacher,
      id: Math.random().toString(36).substr(2, 9),
    };
    mockTeachers.push(newTeacher);
    return newTeacher;
  }

  // Class operations
  static async getClasses(): Promise<Class[]> {
    return mockClasses;
  }

  static async getClassById(id: string): Promise<Class | null> {
    return mockClasses.find(c => c.id === id) || null;
  }

  static async getClassesByTeacherId(teacherId: string): Promise<Class[]> {
    return mockClasses.filter(c => c.teacherId === teacherId);
  }

  static async getClassesByStudentId(studentId: string): Promise<Class[]> {
    return mockClasses.filter(c => c.studentIds.includes(studentId));
  }

  static async createClass(classData: Omit<Class, 'id'>): Promise<Class> {
    const newClass = {
      ...classData,
      id: Math.random().toString(36).substr(2, 9),
    };
    mockClasses.push(newClass);
    return newClass;
  }

  // Exam operations
  static async getExams(): Promise<Exam[]> {
    return mockExams;
  }

  static async getExamsByClassId(classId: string): Promise<Exam[]> {
    return mockExams.filter(e => e.classId === classId);
  }

  static async getExamsByTeacherId(teacherId: string): Promise<Exam[]> {
    return mockExams.filter(e => e.teacherId === teacherId);
  }

  static async createExam(exam: Omit<Exam, 'id'>): Promise<Exam> {
    const newExam = {
      ...exam,
      id: Math.random().toString(36).substr(2, 9),
    };
    mockExams.push(newExam);
    return newExam;
  }

  // Performance operations
  static async getPerformanceByStudentId(studentId: string): Promise<PerformanceMetric[]> {
    return mockPerformanceMetrics.filter(p => p.studentId === studentId);
  }

  static async getPerformanceByExamId(examId: string): Promise<PerformanceMetric[]> {
    return mockPerformanceMetrics.filter(p => p.examId === examId);
  }

  static async createPerformanceMetric(performance: Omit<PerformanceMetric, 'id'>): Promise<PerformanceMetric> {
    const percentage = (performance.marksObtained / performance.totalMarks) * 100;
    const newPerformance = {
      ...performance,
      id: Math.random().toString(36).substr(2, 9),
      percentage,
      grade: calculateGrade(percentage),
    };
    mockPerformanceMetrics.push(newPerformance);
    return newPerformance;
  }

  // Analytics operations
  static async getStudentAnalytics(studentId: string): Promise<StudentAnalytics | null> {
    const student = await this.getStudentById(studentId);
    if (!student) return null;

    const performances = await this.getPerformanceByStudentId(studentId);
    const attendance = mockAttendance.filter(a => a.studentId === studentId);
    
    if (performances.length === 0) {
      return {
        studentId,
        overallPercentage: 0,
        totalExams: 0,
        totalAttendance: attendance.length,
        attendancePercentage: 0,
        subjectWisePerformance: [],
        trendData: [],
        rank: 0,
        totalStudents: mockStudents.length,
      };
    }

    const overallPercentage = performances.reduce((sum, p) => sum + p.percentage, 0) / performances.length;
    const presentAttendance = attendance.filter(a => a.status === 'present').length;
    const attendancePercentage = attendance.length > 0 ? (presentAttendance / attendance.length) * 100 : 0;

    // Group by subject
    const subjectMap = new Map<string, { total: number, count: number }>();
    for (const performance of performances) {
      const exam = mockExams.find(e => e.id === performance.examId);
      if (exam) {
        const current = subjectMap.get(exam.subject) || { total: 0, count: 0 };
        subjectMap.set(exam.subject, {
          total: current.total + performance.percentage,
          count: current.count + 1,
        });
      }
    }

    const subjectWisePerformance = Array.from(subjectMap.entries()).map(([subject, data]) => ({
      subject,
      percentage: data.total / data.count,
      grade: calculateGrade(data.total / data.count),
    }));

    const trendData = performances.map(p => {
      const exam = mockExams.find(e => e.id === p.examId);
      return {
        examDate: exam?.examDate || new Date(),
        percentage: p.percentage,
        subject: exam?.subject || 'Unknown',
      };
    }).sort((a, b) => a.examDate.getTime() - b.examDate.getTime());

    // Calculate rank (simplified)
    const allStudentPercentages = await Promise.all(
      mockStudents.map(async s => {
        const studentPerfs = await this.getPerformanceByStudentId(s.id);
        return studentPerfs.length > 0 
          ? studentPerfs.reduce((sum, p) => sum + p.percentage, 0) / studentPerfs.length
          : 0;
      })
    );
    const rank = allStudentPercentages.filter(p => p > overallPercentage).length + 1;

    return {
      studentId,
      overallPercentage,
      totalExams: performances.length,
      totalAttendance: attendance.length,
      attendancePercentage,
      subjectWisePerformance,
      trendData,
      rank,
      totalStudents: mockStudents.length,
    };
  }

  static async getDashboardStats(): Promise<DashboardStats> {
    const totalStudents = mockStudents.length;
    const totalTeachers = mockTeachers.length;
    const totalClasses = mockClasses.length;
    
    const totalAttendanceRecords = mockAttendance.length;
    const presentAttendance = mockAttendance.filter(a => a.status === 'present').length;
    const averageAttendance = totalAttendanceRecords > 0 ? (presentAttendance / totalAttendanceRecords) * 100 : 0;
    
    const recentExams = mockExams.filter(e => {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return e.examDate >= oneWeekAgo;
    }).length;

    const lowPerformers = mockPerformanceMetrics.filter(p => p.percentage < 60).length;

    return {
      totalStudents,
      totalTeachers,
      totalClasses,
      averageAttendance,
      recentExams,
      lowPerformers,
    };
  }
}