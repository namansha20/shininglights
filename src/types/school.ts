// Core data models for the school management system

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  dateOfBirth: Date;
  enrollmentDate: Date;
  grade: string; // e.g., "9", "10", "11", "12"
  section: string; // e.g., "A", "B", "C"
  phoneNumber?: string;
  address?: string;
  parentContact?: string;
  profileImage?: string;
  status: 'active' | 'inactive' | 'graduated';
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  employeeId: string;
  department: string;
  subjects: string[];
  phoneNumber?: string;
  hireDate: Date;
  profileImage?: string;
  status: 'active' | 'inactive';
}

export interface Class {
  id: string;
  name: string; // e.g., "Mathematics 10A", "English 9B"
  subject: string;
  grade: string;
  section: string;
  teacherId: string;
  studentIds: string[];
  schedule: {
    dayOfWeek: number; // 0-6 (Sunday-Saturday)
    startTime: string; // "09:00"
    endTime: string; // "10:00"
  }[];
  room?: string;
  maxStudents: number;
  currentEnrollment: number;
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  classId: string;
  teacherId: string;
  examDate: Date;
  duration: number; // in minutes
  totalMarks: number;
  type: 'quiz' | 'midterm' | 'final' | 'assignment' | 'project';
  description?: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
}

export interface PerformanceMetric {
  id: string;
  studentId: string;
  examId: string;
  marksObtained: number;
  totalMarks: number;
  percentage: number;
  grade: string; // A+, A, B+, B, C+, C, D, F
  feedback?: string;
  submissionDate?: Date;
  isAbsent: boolean;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: Date;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'teacher' | 'admin';
  profileImage?: string;
  createdAt: Date;
  lastLogin?: Date;
}

// Analytics and Report types
export interface StudentAnalytics {
  studentId: string;
  overallPercentage: number;
  totalExams: number;
  totalAttendance: number;
  attendancePercentage: number;
  subjectWisePerformance: {
    subject: string;
    percentage: number;
    grade: string;
  }[];
  trendData: {
    examDate: Date;
    percentage: number;
    subject: string;
  }[];
  rank: number;
  totalStudents: number;
}

export interface ClassAnalytics {
  classId: string;
  averagePerformance: number;
  totalStudents: number;
  attendanceRate: number;
  topPerformers: {
    studentId: string;
    studentName: string;
    percentage: number;
  }[];
  subjectDistribution: {
    grade: string;
    count: number;
  }[];
}

// Form and UI types
export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  averageAttendance: number;
  recentExams: number;
  lowPerformers: number;
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

// Validation schemas will be added separately using Zod