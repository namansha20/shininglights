'use client';

import { useEffect, useState } from 'react';
import { useAuth, withAuth } from '@/contexts/AuthContext';
import { SchoolDataService } from '@/services/schoolDataService';
import { DashboardStats, Student, Teacher, Class } from '@/types/school';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  LogOut,
  UserPlus,
  Plus
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const [dashboardStats, studentsData, teachersData, classesData] = await Promise.all([
        SchoolDataService.getDashboardStats(),
        SchoolDataService.getStudents(),
        SchoolDataService.getTeachers(),
        SchoolDataService.getClasses(),
      ]);
      
      setStats(dashboardStats);
      setStudents(studentsData);
      setTeachers(teachersData);
      setClasses(classesData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">School Management System</p>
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
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Students"
              value={stats.totalStudents}
              icon={Users}
              description="Active students enrolled"
            />
            <StatsCard
              title="Total Teachers"
              value={stats.totalTeachers}
              icon={GraduationCap}
              description="Active faculty members"
            />
            <StatsCard
              title="Total Classes"
              value={stats.totalClasses}
              icon={BookOpen}
              description="Ongoing classes"
            />
            <StatsCard
              title="Average Attendance"
              value={`${stats.averageAttendance.toFixed(1)}%`}
              icon={TrendingUp}
              description="School-wide attendance rate"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Students */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Students</CardTitle>
                <CardDescription>Latest student enrollments</CardDescription>
              </div>
              <Button size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.slice(0, 5).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>
                          {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{student.firstName} {student.lastName}</div>
                        <div className="text-sm text-gray-500">Grade {student.grade}{student.section} • {student.studentId}</div>
                      </div>
                    </div>
                    <Badge 
                      variant={student.status === 'active' ? 'default' : 'secondary'}
                      className={student.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                    >
                      {student.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Teachers */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Faculty Members</CardTitle>
                <CardDescription>Active teaching staff</CardDescription>
              </div>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Teacher
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>
                          {teacher.firstName.charAt(0)}{teacher.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{teacher.firstName} {teacher.lastName}</div>
                        <div className="text-sm text-gray-500">
                          {teacher.department} • {teacher.subjects.join(', ')}
                        </div>
                      </div>
                    </div>
                    <Badge 
                      variant={teacher.status === 'active' ? 'default' : 'secondary'}
                      className={teacher.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                    >
                      {teacher.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Classes Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Classes Overview</CardTitle>
            <CardDescription>Current academic classes and their enrollment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {classes.map((classItem) => {
                const teacher = teachers.find(t => t.id === classItem.teacherId);
                const enrollmentPercentage = (classItem.currentEnrollment / classItem.maxStudents) * 100;
                
                return (
                  <div key={classItem.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{classItem.name}</h4>
                      <Badge variant="outline">
                        {classItem.currentEnrollment}/{classItem.maxStudents}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Teacher: {teacher ? `${teacher.firstName} ${teacher.lastName}` : 'Not assigned'}
                    </p>
                    <p className="text-sm text-gray-500 mb-3">
                      Room: {classItem.room || 'Not assigned'}
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          enrollmentPercentage > 80 ? 'bg-red-500' : 
                          enrollmentPercentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${enrollmentPercentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {enrollmentPercentage.toFixed(0)}% enrolled
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <UserPlus className="h-6 w-6" />
                <span>Enroll Student</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <GraduationCap className="h-6 w-6" />
                <span>Add Teacher</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <BookOpen className="h-6 w-6" />
                <span>Create Class</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <Calendar className="h-6 w-6" />
                <span>Schedule Exam</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <TrendingUp className="h-6 w-6" />
                <span>View Reports</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <AlertTriangle className="h-6 w-6" />
                <span>Alerts & Issues</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default withAuth(AdminDashboard, ['admin']);