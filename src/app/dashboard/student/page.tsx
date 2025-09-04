'use client';

import { useEffect, useState } from 'react';
import { useAuth, withAuth } from '@/contexts/AuthContext';
import { SchoolDataService } from '@/services/schoolDataService';
import { StudentAnalytics, PerformanceMetric, Exam } from '@/types/school';
import { PerformanceChart, SubjectPerformanceChart } from '@/components/dashboard/PerformanceChart';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  GraduationCap, 
  TrendingUp, 
  Calendar, 
  Award,
  BookOpen,
  Target,
  Clock,
  LogOut,
  Trophy
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { format } from 'date-fns';

function StudentDashboard() {
  const { user, logout } = useAuth();
  const [analytics, setAnalytics] = useState<StudentAnalytics | null>(null);
  const [recentPerformance, setRecentPerformance] = useState<(PerformanceMetric & { examTitle: string })[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Find the student's ID - in a real app, this would be properly linked
  const studentId = '1'; // Mock student ID for demo

  useEffect(() => {
    loadStudentData();
  }, []);

  const loadStudentData = async () => {
    try {
      setIsLoading(true);
      
      const [analyticsData, performanceData, examsData] = await Promise.all([
        SchoolDataService.getStudentAnalytics(studentId),
        SchoolDataService.getPerformanceByStudentId(studentId),
        SchoolDataService.getExams(),
      ]);
      
      setAnalytics(analyticsData);
      
      // Enrich performance data with exam titles
      const enrichedPerformance = performanceData.map(perf => {
        const exam = examsData.find(e => e.id === perf.examId);
        return {
          ...perf,
          examTitle: exam?.title || 'Unknown Exam',
        };
      }).sort((a, b) => {
        const dateA = a.submissionDate || new Date(0);
        const dateB = b.submissionDate || new Date(0);
        return dateB.getTime() - dateA.getTime();
      });
      
      setRecentPerformance(enrichedPerformance.slice(0, 5));
      
    } catch (error) {
      console.error('Error loading student data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': 
      case 'A': return 'bg-green-100 text-green-800';
      case 'B+': 
      case 'B': return 'bg-blue-100 text-blue-800';
      case 'C+': 
      case 'C': return 'bg-yellow-100 text-yellow-800';
      case 'D': return 'bg-orange-100 text-orange-800';
      case 'F': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
                <p className="text-sm text-gray-500">Your Academic Progress</p>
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
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Overall Performance"
              value={`${analytics.overallPercentage.toFixed(1)}%`}
              icon={TrendingUp}
              description="Average across all subjects"
            />
            <StatsCard
              title="Class Rank"
              value={`${analytics.rank} of ${analytics.totalStudents}`}
              icon={Trophy}
              description="Your position in class"
            />
            <StatsCard
              title="Attendance Rate"
              value={`${analytics.attendancePercentage.toFixed(1)}%`}
              icon={Calendar}
              description="Classes attended"
            />
            <StatsCard
              title="Exams Completed"
              value={analytics.totalExams}
              icon={BookOpen}
              description="Total assessments taken"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Performance Trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
              <CardDescription>Your academic performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              {analytics && analytics.trendData.length > 0 ? (
                <PerformanceChart
                  data={analytics.trendData.map(item => ({
                    date: format(item.examDate, 'MMM dd'),
                    percentage: item.percentage,
                    subject: item.subject,
                  }))}
                  type="line"
                  height={300}
                />
              ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-500">
                  <div className="text-center">
                    <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No performance data available yet</p>
                    <p className="text-sm">Complete some exams to see your trend</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Grades */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Grades</CardTitle>
              <CardDescription>Your latest exam results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPerformance.length > 0 ? (
                  recentPerformance.map((performance) => (
                    <div key={performance.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{performance.examTitle}</div>
                        <div className="text-xs text-gray-500">
                          {performance.marksObtained}/{performance.totalMarks} marks
                        </div>
                        <div className="text-xs text-gray-400">
                          {performance.submissionDate ? format(performance.submissionDate, 'MMM dd, yyyy') : 'No date'}
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={getGradeColor(performance.grade)}>
                          {performance.grade}
                        </Badge>
                        <span className="text-xs font-medium">
                          {performance.percentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Award className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No grades available</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subject-wise Performance */}
        {analytics && analytics.subjectWisePerformance.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Subject-wise Performance</CardTitle>
              <CardDescription>Your performance breakdown by subject</CardDescription>
            </CardHeader>
            <CardContent>
              <SubjectPerformanceChart data={analytics.subjectWisePerformance} />
            </CardContent>
          </Card>
        )}

        {/* Subject Performance Cards */}
        {analytics && analytics.subjectWisePerformance.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Subject Analysis</CardTitle>
              <CardDescription>Detailed breakdown of your performance in each subject</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {analytics.subjectWisePerformance.map((subject, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold">{subject.subject}</h4>
                      <Badge className={getGradeColor(subject.grade)}>
                        {subject.grade}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Performance</span>
                        <span className="font-medium">{subject.percentage.toFixed(1)}%</span>
                      </div>
                      <Progress value={subject.percentage} className="h-2" />
                      <div className="text-xs text-gray-500">
                        {subject.percentage >= 90 ? 'Excellent performance!' :
                         subject.percentage >= 80 ? 'Good work!' :
                         subject.percentage >= 70 ? 'Room for improvement' :
                         'Needs attention'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Goals & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Achievement Badges</CardTitle>
              <CardDescription>Your academic milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                  <p className="text-xs font-medium">Top Performer</p>
                  <p className="text-xs text-gray-500">Mathematics</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Trophy className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-xs font-medium">Consistent</p>
                  <p className="text-xs text-gray-500">Attendance</p>
                </div>
                <div className="text-center p-4 border rounded-lg opacity-50">
                  <Target className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs font-medium">Grade A Goal</p>
                  <p className="text-xs text-gray-400">In Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Academic Goals</CardTitle>
              <CardDescription>Track your progress toward your goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Maintain 85%+ Average</span>
                    <span className="text-sm text-green-600">On Track</span>
                  </div>
                  <Progress value={analytics?.overallPercentage || 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Perfect Attendance</span>
                    <span className="text-sm text-blue-600">95%</span>
                  </div>
                  <Progress value={analytics?.attendancePercentage || 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Top 10 Class Rank</span>
                    <span className="text-sm text-green-600">
                      {analytics && analytics.rank <= 10 ? 'Achieved!' : 'In Progress'}
                    </span>
                  </div>
                  <Progress 
                    value={analytics ? Math.max(0, 100 - (analytics.rank / analytics.totalStudents) * 100) : 0} 
                    className="h-2" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default withAuth(StudentDashboard, ['student']);