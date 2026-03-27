"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Home, AlertTriangle, BookOpen, TrendingUp, Download, GraduationCap, Bell, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/lib/auth-context"
import { DataService } from "@/lib/data"
import { LecturerOverview } from "@/components/lecturer-overview"
import { StudentManagement } from "@/components/student-management"
import { MeetingRequests } from "@/components/meeting-requests"
import { FeedbackCenter } from "@/components/feedback-center"
import { LecturerAnalytics } from "@/components/lecturer-analytics"

interface SupervisorStats {
  totalStudents: number;
  activeProjects: number;
  pendingSubmissions: number;
  upcomingMeetings: number;
  averageProgress: number;
}

export default function LecturerDashboardPage() {
  const [notifications] = useState(8) // Mock notification count
  const { user, logout } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<SupervisorStats | null>(null)
  const [loading, setLoading] = useState(true)

  const loadSupervisorData = useCallback(async () => {
    if (!user) return
    
    try {
      const supervisorStats = await DataService.getSupervisorStats(user.id)
      setStats(supervisorStats)
    } catch (error) {
      console.error('Failed to load supervisor data:', error)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    if (user) {
      loadSupervisorData()
    }
  }, [user, loadSupervisorData])

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  if (!user) {
    return <ProtectedRoute allowedRoles={['lecturer']}>
      <div></div>
    </ProtectedRoute>
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Lecturer Dashboard</h1>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                {notifications > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
                    {notifications}
                  </Badge>
                )}
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Link>
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Lecturer Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Department of {user.department}</span>
              <span>•</span>
              <span>{stats?.totalStudents || 0} Active Students</span>
              <span>•</span>
              <Badge variant="secondary">Academic Year 2024-25</Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-5 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Active Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="text-2xl font-bold text-blue-600">{stats?.totalStudents || 0}</div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-xs text-gray-500 mt-1">3 new this semester</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Pending Meetings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{stats?.upcomingMeetings || 0}</div>
                <p className="text-xs text-gray-500 mt-1">Next: Today 2:00 PM</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Feedback Due</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{stats?.pendingSubmissions || 0}</div>
                <p className="text-xs text-gray-500 mt-1">Overdue: 2 items</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Active Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats?.activeProjects || 0}</div>
                <p className="text-xs text-gray-500 mt-1">This week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Avg. Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{stats?.averageProgress || 0}%</div>
                <p className="text-xs text-gray-500 mt-1">+5% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Urgent Actions Alert */}
          <Alert className="mb-8 border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <div className="space-y-2">
                <div>
                  <strong>Urgent:</strong> {stats?.pendingSubmissions || 0} students have overdue feedback items requiring immediate attention.
                </div>
                <div>
                  <strong>Meeting Requests:</strong> {stats?.upcomingMeetings || 0} pending meeting requests, 3 scheduled for this week.
                </div>
                <div>
                  <strong>Progress Alert:</strong> 3 students are behind schedule and may need intervention.
                </div>
              </div>
            </AlertDescription>
          </Alert>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="meetings">Meetings</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <LecturerOverview />
            </TabsContent>

            <TabsContent value="students">
              <StudentManagement />
            </TabsContent>

            <TabsContent value="meetings">
              <MeetingRequests />
            </TabsContent>

            <TabsContent value="feedback">
              <FeedbackCenter />
            </TabsContent>

            <TabsContent value="analytics">
              <LecturerAnalytics />
            </TabsContent>

            <TabsContent value="resources">
              <Card>
                <CardHeader>
                  <CardTitle>Lecturer Resources</CardTitle>
                  <CardDescription>Tools and resources for effective supervision</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-gray-500">
                    <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">Resource Library</p>
                    <p>
                      Access supervision guidelines, assessment rubrics, academic templates, and best practices for
                      student mentorship.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
