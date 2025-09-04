'use client';

import { useEffect, useState } from 'react';
import { useAuth, withAuth } from '@/contexts/AuthContext';
import { SchoolDataService } from '@/services/schoolDataService';
import { Class, Student, Exam, PerformanceMetric } from '@/types/school';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  ClipboardList,
  Plus,
  Calendar,
  TrendingUp,
  LogOut,
  Edit,
  Save,
  AlertCircle
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { format } from 'date-fns';

function TeacherDashboard() {
  const { user, logout } = useAuth();
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [performances, setPerformances] = useState<PerformanceMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingGrades, setEditingGrades] = useState<string | null>(null);
  const [gradeInput, setGradeInput] = useState<{ [studentId: string]: string }>({});

  // Mock teacher ID - in a real app, this would be linked from user
  const teacherId = '1';

  useEffect(() => {
    loadTeacherData();
  }, []);

  const loadTeacherData = async () => {
    try {
      setIsLoading(true);
      
      const [classesData, studentsData, examsData] = await Promise.all([
        SchoolDataService.getClassesByTeacherId(teacherId),
        SchoolDataService.getStudents(),
        SchoolDataService.getExamsByTeacherId(teacherId),
      ]);
      
      setClasses(classesData);
      setStudents(studentsData);
      setExams(examsData);
      
      // Get performance data for all exams
      const allPerformances: PerformanceMetric[] = [];
      for (const exam of examsData) {
        const examPerformances = await SchoolDataService.getPerformanceByExamId(exam.id);
        allPerformances.push(...examPerformances);
      }
      setPerformances(allPerformances);
      
    } catch (error) {
      console.error('Error loading teacher data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveGrades = async (examId: string) => {
    try {
      // In a real app, this would make API calls to save grades
      console.log('Saving grades for exam:', examId, gradeInput);
      
      // Reset editing state
      setEditingGrades(null);
      setGradeInput({});
      
      // Reload data to show updated grades
      await loadTeacherData();
    } catch (error) {
      console.error('Error saving grades:', error);
    }
  };

  const getClassStudents = (classId: string) => {
    const classItem = classes.find(c => c.id === classId);
    return classItem ? students.filter(s => classItem.studentIds.includes(s.id)) : [];
  };

  const getExamPerformances = (examId: string) => {
    return performances.filter(p => p.examId === examId);
  };

  const getAveragePerformance = (examId: string) => {
    const examPerformances = getExamPerformances(examId);
    if (examPerformances.length === 0) return 0;
    return examPerformances.reduce((sum, p) => sum + p.percentage, 0) / examPerformances.length;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const totalStudents = classes.reduce((sum, c) => sum + c.currentEnrollment, 0);
  const recentExams = exams.filter(e => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return e.examDate >= oneWeekAgo;
  }).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
                <p className="text-sm text-gray-500">Class Management & Grade Entry</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-sm">
                  <div className="font-medium">{user?.firstName} {user?.lastName}</div>
                  <div className="text-gray-500 capitalize">{user?.role}</div>
                </div>
              </div>
              <Button variant="outline" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="My Classes"
            value={classes.length}
            icon={BookOpen}
            description="Active classes teaching"
          />
          <StatsCard
            title="Total Students"
            value={totalStudents}
            icon={Users}
            description="Across all classes"
          />
          <StatsCard
            title="Recent Exams"
            value={recentExams}
            icon={Calendar}
            description="Conducted this week"
          />
          <StatsCard
            title="Pending Grades"
            value={exams.filter(e => e.status === 'completed').length}
            icon={ClipboardList}
            description="Exams to grade"
          />
        </div>

        <Tabs defaultValue="classes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="classes">My Classes</TabsTrigger>
            <TabsTrigger value="exams">Exams & Grades</TabsTrigger>
            <TabsTrigger value="students">Student Overview</TabsTrigger>
            <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
          </TabsList>

          {/* Classes Tab */}
          <TabsContent value="classes">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classes.map((classItem) => (
                <Card key={classItem.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{classItem.name}</CardTitle>
                    <CardDescription>
                      Grade {classItem.grade}{classItem.section} • Room {classItem.room}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Enrollment</span>
                        <Badge variant="outline">
                          {classItem.currentEnrollment}/{classItem.maxStudents}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm font-medium">Schedule</div>
                        {classItem.schedule.map((schedule, index) => (
                          <div key={index} className="text-xs text-gray-500">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][schedule.dayOfWeek]} {schedule.startTime} - {schedule.endTime}
                          </div>
                        ))}
                      </div>
                      <Button className="w-full" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        View Students
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Exams & Grades Tab */}
          <TabsContent value="exams">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Exams & Grade Entry</h3>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Exam
                </Button>
              </div>

              {exams.map((exam) => {
                const examPerformances = getExamPerformances(exam.id);
                const classItem = classes.find(c => c.id === exam.classId);
                const classStudents = classItem ? getClassStudents(exam.classId) : [];
                const averagePerformance = getAveragePerformance(exam.id);

                return (
                  <Card key={exam.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{exam.title}</CardTitle>
                          <CardDescription>
                            {classItem?.name} • {format(exam.examDate, 'MMM dd, yyyy')} • {exam.totalMarks} marks
                          </CardDescription>
                        </div>
                        <Badge 
                          variant={exam.status === 'completed' ? 'default' : 'secondary'}
                          className={exam.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                        >
                          {exam.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                          <span>Class Average: <strong>{averagePerformance.toFixed(1)}%</strong></span>
                          <span>Graded: <strong>{examPerformances.length}/{classStudents.length}</strong></span>
                        </div>

                        {exam.status === 'completed' && (
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <h4 className="font-medium">Grade Entry</h4>
                              {editingGrades === exam.id ? (
                                <div className="space-x-2">
                                  <Button size="sm" onClick={() => handleSaveGrades(exam.id)}>
                                    <Save className="h-4 w-4 mr-2" />
                                    Save
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => setEditingGrades(null)}>
                                    Cancel
                                  </Button>
                                </div>
                              ) : (
                                <Button size="sm" onClick={() => setEditingGrades(exam.id)}>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit Grades
                                </Button>
                              )}
                            </div>

                            <div className="space-y-2 max-h-60 overflow-y-auto">
                              {classStudents.map((student) => {
                                const performance = examPerformances.find(p => p.studentId === student.id);
                                return (
                                  <div key={student.id} className="flex items-center justify-between p-2 border rounded">
                                    <div className="flex items-center space-x-2">
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="text-xs">
                                          {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-sm">{student.firstName} {student.lastName}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      {editingGrades === exam.id ? (
                                        <div className="flex items-center space-x-1">
                                          <Input
                                            type="number"
                                            min="0"
                                            max={exam.totalMarks}
                                            className="w-16 h-8 text-sm"
                                            placeholder={performance?.marksObtained.toString() || '0'}
                                            value={gradeInput[student.id] || performance?.marksObtained?.toString() || ''}
                                            onChange={(e) => setGradeInput(prev => ({
                                              ...prev,
                                              [student.id]: e.target.value
                                            }))}
                                          />
                                          <span className="text-xs text-gray-500">/{exam.totalMarks}</span>
                                        </div>
                                      ) : (
                                        <>
                                          {performance ? (
                                            <>
                                              <Badge className={
                                                performance.percentage >= 80 ? 'bg-green-100 text-green-800' :
                                                performance.percentage >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                              }>
                                                {performance.grade}
                                              </Badge>
                                              <span className="text-sm font-medium">
                                                {performance.marksObtained}/{exam.totalMarks}
                                              </span>
                                            </>
                                          ) : (
                                            <Badge variant="secondary">
                                              <AlertCircle className="h-3 w-3 mr-1" />
                                              Not Graded
                                            </Badge>
                                          )}
                                        </>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students">
            <div className="space-y-6">
              {classes.map((classItem) => {
                const classStudents = getClassStudents(classItem.id);
                return (
                  <Card key={classItem.id}>
                    <CardHeader>
                      <CardTitle>{classItem.name}</CardTitle>
                      <CardDescription>{classStudents.length} students enrolled</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {classStudents.map((student) => {
                          const studentPerformances = performances.filter(p => p.studentId === student.id);
                          const avgPerformance = studentPerformances.length > 0 
                            ? studentPerformances.reduce((sum, p) => sum + p.percentage, 0) / studentPerformances.length
                            : 0;

                          return (
                            <div key={student.id} className="p-3 border rounded-lg">
                              <div className="flex items-center space-x-3 mb-2">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback>
                                    {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium text-sm">{student.firstName} {student.lastName}</div>
                                  <div className="text-xs text-gray-500">{student.studentId}</div>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="flex justify-between items-center text-xs">
                                  <span>Average Performance</span>
                                  <span className="font-medium">{avgPerformance.toFixed(1)}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1">
                                  <div 
                                    className={`h-1 rounded-full ${
                                      avgPerformance >= 80 ? 'bg-green-500' :
                                      avgPerformance >= 60 ? 'bg-yellow-500' :
                                      'bg-red-500'
                                    }`}
                                    style={{ width: `${avgPerformance}%` }}
                                  />
                                </div>
                                <div className="text-xs text-gray-500">
                                  {studentPerformances.length} exams completed
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Class Performance Overview</CardTitle>
                  <CardDescription>Average performance across all your classes</CardDescription>
                </CardHeader>
                <CardContent>
                  {exams.length > 0 ? (
                    <PerformanceChart
                      data={exams.map(exam => ({
                        date: format(exam.examDate, 'MMM dd'),
                        percentage: getAveragePerformance(exam.id),
                        subject: exam.subject,
                      }))}
                      type="bar"
                      height={300}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-[300px] text-gray-500">
                      <div className="text-center">
                        <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No exam data available</p>
                        <p className="text-sm">Create and conduct exams to see analytics</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default withAuth(TeacherDashboard, ['teacher']);