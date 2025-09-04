import { z } from 'zod';

// Validation schemas for school management system data models

export const StudentSchema = z.object({
  id: z.string().optional(),
  firstName: z.string().min(1, "First name is required").max(50),
  lastName: z.string().min(1, "Last name is required").max(50),
  email: z.string().email("Invalid email format"),
  studentId: z.string().min(1, "Student ID is required"),
  dateOfBirth: z.date(),
  enrollmentDate: z.date(),
  grade: z.string().min(1, "Grade is required"),
  section: z.string().min(1, "Section is required"),
  phoneNumber: z.string().optional(),
  address: z.string().optional(),
  parentContact: z.string().optional(),
  profileImage: z.string().optional(),
  status: z.enum(['active', 'inactive', 'graduated']).default('active'),
});

export const TeacherSchema = z.object({
  id: z.string().optional(),
  firstName: z.string().min(1, "First name is required").max(50),
  lastName: z.string().min(1, "Last name is required").max(50),
  email: z.string().email("Invalid email format"),
  employeeId: z.string().min(1, "Employee ID is required"),
  department: z.string().min(1, "Department is required"),
  subjects: z.array(z.string()).min(1, "At least one subject is required"),
  phoneNumber: z.string().optional(),
  hireDate: z.date(),
  profileImage: z.string().optional(),
  status: z.enum(['active', 'inactive']).default('active'),
});

export const ClassSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Class name is required"),
  subject: z.string().min(1, "Subject is required"),
  grade: z.string().min(1, "Grade is required"),
  section: z.string().min(1, "Section is required"),
  teacherId: z.string().min(1, "Teacher ID is required"),
  studentIds: z.array(z.string()).default([]),
  schedule: z.array(z.object({
    dayOfWeek: z.number().min(0).max(6),
    startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
    endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  })).default([]),
  room: z.string().optional(),
  maxStudents: z.number().min(1, "Max students must be at least 1"),
  currentEnrollment: z.number().min(0).default(0),
});

export const ExamSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Exam title is required"),
  subject: z.string().min(1, "Subject is required"),
  classId: z.string().min(1, "Class ID is required"),
  teacherId: z.string().min(1, "Teacher ID is required"),
  examDate: z.date(),
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  totalMarks: z.number().min(1, "Total marks must be at least 1"),
  type: z.enum(['quiz', 'midterm', 'final', 'assignment', 'project']),
  description: z.string().optional(),
  status: z.enum(['scheduled', 'in-progress', 'completed', 'cancelled']).default('scheduled'),
});

export const PerformanceMetricSchema = z.object({
  id: z.string().optional(),
  studentId: z.string().min(1, "Student ID is required"),
  examId: z.string().min(1, "Exam ID is required"),
  marksObtained: z.number().min(0, "Marks cannot be negative"),
  totalMarks: z.number().min(1, "Total marks must be at least 1"),
  percentage: z.number().min(0).max(100),
  grade: z.string().min(1, "Grade is required"),
  feedback: z.string().optional(),
  submissionDate: z.date().optional(),
  isAbsent: z.boolean().default(false),
}).refine((data) => data.marksObtained <= data.totalMarks, {
  message: "Marks obtained cannot exceed total marks",
  path: ["marksObtained"],
});

export const AttendanceSchema = z.object({
  id: z.string().optional(),
  studentId: z.string().min(1, "Student ID is required"),
  classId: z.string().min(1, "Class ID is required"),
  date: z.date(),
  status: z.enum(['present', 'absent', 'late', 'excused']),
  notes: z.string().optional(),
});

export const UserSchema = z.object({
  id: z.string().optional(),
  email: z.string().email("Invalid email format"),
  firstName: z.string().min(1, "First name is required").max(50),
  lastName: z.string().min(1, "Last name is required").max(50),
  role: z.enum(['student', 'teacher', 'admin']),
  profileImage: z.string().optional(),
  createdAt: z.date().optional(),
  lastLogin: z.date().optional(),
});

// Form schemas for UI forms
export const LoginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const GradeEntrySchema = z.object({
  examId: z.string().min(1, "Exam ID is required"),
  grades: z.array(z.object({
    studentId: z.string().min(1, "Student ID is required"),
    marksObtained: z.number().min(0, "Marks cannot be negative"),
    isAbsent: z.boolean().default(false),
    feedback: z.string().optional(),
  })),
});

export const AttendanceEntrySchema = z.object({
  classId: z.string().min(1, "Class ID is required"),
  date: z.date(),
  attendance: z.array(z.object({
    studentId: z.string().min(1, "Student ID is required"),
    status: z.enum(['present', 'absent', 'late', 'excused']),
    notes: z.string().optional(),
  })),
});

// Utility function to calculate grade from percentage
export const calculateGrade = (percentage: number): string => {
  if (percentage >= 95) return 'A+';
  if (percentage >= 90) return 'A';
  if (percentage >= 85) return 'B+';
  if (percentage >= 80) return 'B';
  if (percentage >= 75) return 'C+';
  if (percentage >= 70) return 'C';
  if (percentage >= 60) return 'D';
  return 'F';
};

// Export type inference from schemas
export type StudentFormData = z.infer<typeof StudentSchema>;
export type TeacherFormData = z.infer<typeof TeacherSchema>;
export type ClassFormData = z.infer<typeof ClassSchema>;
export type ExamFormData = z.infer<typeof ExamSchema>;
export type PerformanceFormData = z.infer<typeof PerformanceMetricSchema>;
export type AttendanceFormData = z.infer<typeof AttendanceSchema>;
export type UserFormData = z.infer<typeof UserSchema>;
export type LoginFormData = z.infer<typeof LoginSchema>;
export type GradeEntryFormData = z.infer<typeof GradeEntrySchema>;
export type AttendanceEntryFormData = z.infer<typeof AttendanceEntrySchema>;