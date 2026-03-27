"use client"

import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  TrendingUp, 
  Clock, 
  FileText, 
  Calendar, 
  Users, 
  MessageSquare, 
  BookOpen,
  Target,
  ArrowRight,
  AlertTriangle,
  CheckCircle
} from "lucide-react"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { DataService, Project } from "@/lib/data"

interface StudentProgress {
  overallProgress: number;
  completedMilestones: number;
  totalMilestones: number;
  upcomingDeadlines: number;
  daysRemaining: number;
  recentSubmissions: number;
}

export default function StudentDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [progress, setProgress] = useState<StudentProgress | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadStudentData()
    }
  }, [user])

  const loadStudentData = useCallback(async () => {
    if (!user) return
    
    try {
      const [studentProgress, userProjects] = await Promise.all([
        DataService.getStudentProgress(user.id),
        DataService.getProjectsByStudent(user.id)
      ])
      setProgress(studentProgress)
      setProjects(userProjects)
    } catch (error) {
      console.error('Failed to load student data:', error)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    if (user) {
      loadStudentData()
    }
  }, [user, loadStudentData])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  if (!user) {
    return <ProtectedRoute allowedRoles={['student']}><div></div></ProtectedRoute>
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  const hasProjects = projects.length > 0
  const currentProject = projects[0] // Show first project for now

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {user.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Alert */}
        {!hasProjects && (
          <Alert className="mb-6 border-blue-200 bg-blue-50">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <strong>Welcome to Academic Planner!</strong> Start by uploading your project requirements to create your personalized research plan.
            </AlertDescription>
          </Alert>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Project Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-blue-600">{progress?.overallProgress || 0}%</div>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Overall completion</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Days Remaining</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-orange-600">{progress?.daysRemaining || 0}</div>
                <Clock className="w-4 h-4 text-orange-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Until deadline</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-green-600">{progress?.completedMilestones || 0}/{progress?.totalMilestones || 0}</div>
                <Target className="w-4 h-4 text-green-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-red-600">{progress?.upcomingDeadlines || 0}</div>
                <AlertTriangle className="w-4 h-4 text-red-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">This week</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Project Overview */}
          <div className="lg:col-span-2 space-y-6">
            {hasProjects ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{currentProject.title}</CardTitle>
                      <CardDescription>{currentProject.description}</CardDescription>
                    </div>
                    <Badge className={currentProject.status === 'completed' ? 'bg-green-100 text-green-800' : 
                                     currentProject.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 
                                     'bg-yellow-100 text-yellow-800'}>
                      {currentProject.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Overall Progress</span>
                        <span>{currentProject.progress}%</span>
                      </div>
                      <Progress value={currentProject.progress} />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">{currentProject.milestones.filter(m => m.status === 'completed').length}</div>
                        <div className="text-sm text-gray-600">Completed</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">{currentProject.milestones.filter(m => m.status === 'in_progress').length}</div>
                        <div className="text-sm text-gray-600">In Progress</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-600">{currentProject.milestones.filter(m => m.status === 'pending').length}</div>
                        <div className="text-sm text-gray-600">Pending</div>
                      </div>
                    </div>

                    <Button onClick={() => router.push('/student/project')} className="w-full">
                      View Project Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>No Projects Yet</CardTitle>
                  <CardDescription>Upload your project requirements to get started</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Start?</h3>
                    <p className="text-gray-600 mb-6">
                      Upload your project brief to create a personalized research plan with milestones and timeline.
                    </p>
                    <Button onClick={() => router.push('/upload')}>
                      Upload Project Requirements
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hasProjects && currentProject.milestones.filter(m => m.status === 'completed').length > 0 ? (
                    currentProject.milestones
                      .filter(m => m.status === 'completed')
                      .slice(0, 3)
                      .map((milestone) => (
                        <div key={milestone.id} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <div className="flex-1">
                            <p className="font-medium">{milestone.title}</p>
                            <p className="text-sm text-gray-600">Completed {milestone.completedAt ? new Date(milestone.completedAt).toLocaleDateString() : 'recently'}</p>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-gray-600">No recent activity</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/student/project')}>
                  <Target className="w-4 h-4 mr-2" />
                  Manage Project
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/student/submissions')}>
                  <FileText className="w-4 h-4 mr-2" />
                  View Submissions
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/student/calendar')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/student/communication')}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact Supervisor
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                {hasProjects && currentProject.milestones.filter(m => m.status === 'pending' && new Date(m.dueDate) > new Date()).length > 0 ? (
                  <div className="space-y-3">
                    {currentProject.milestones
                      .filter(m => m.status === 'pending' && new Date(m.dueDate) > new Date())
                      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                      .slice(0, 3)
                      .map((milestone) => (
                        <div key={milestone.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-sm">{milestone.title}</p>
                            <p className="text-xs text-gray-600">
                              {Math.ceil((new Date(milestone.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left
                            </p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {new Date(milestone.dueDate).toLocaleDateString()}
                          </Badge>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-sm">No upcoming deadlines</p>
                )}
              </CardContent>
            </Card>

            {/* Supervisor Info */}
            <Card>
              <CardHeader>
                <CardTitle>Supervisor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{user.supervisor || 'Dr. Snow'}</p>
                    <p className="text-sm text-gray-600">Computer Science</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3" onClick={() => router.push('/student/communication')}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
