"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Target,
  TrendingUp,
  BookOpen,
  Database,
  BarChart3,
  Edit3,
  Plus
} from "lucide-react"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/lib/auth-context"
import { DataService, Project, Milestone } from "@/lib/data"

export default function ProjectPage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      loadProjects()
    }
  }, [user])

  const loadProjects = async () => {
    if (!user) return
    
    try {
      const userProjects = await DataService.getProjectsByStudent(user.id)
      setProjects(userProjects)
    } catch (error) {
      setError("Failed to load projects")
    } finally {
      setLoading(false)
    }
  }

  const handleMilestoneUpdate = async (projectId: string, milestoneId: string, newStatus: Milestone['status']) => {
    try {
      await DataService.updateMilestoneStatus(projectId, milestoneId, newStatus)
      await loadProjects() // Reload to get updated data
    } catch (error) {
      setError("Failed to update milestone")
    }
  }

  const getMilestoneIcon = (type: Milestone['type']) => {
    switch (type) {
      case 'literature_review':
        return <BookOpen className="w-4 h-4" />
      case 'methodology':
        return <Target className="w-4 h-4" />
      case 'data_collection':
        return <Database className="w-4 h-4" />
      case 'analysis':
        return <BarChart3 className="w-4 h-4" />
      case 'writing':
        return <FileText className="w-4 h-4" />
      case 'submission':
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Target className="w-4 h-4" />
    }
  }

  const getMilestoneColor = (status: Milestone['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800'
      case 'planning':
        return 'bg-yellow-100 text-yellow-800'
      case 'on_hold':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getDaysRemaining = (dueDate: Date) => {
    const days = Math.ceil((new Date(dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    return days > 0 ? days : 0
  }

  if (!user) {
    return <ProtectedRoute allowedRoles={['student']}><div></div></ProtectedRoute>
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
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
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.back()}>
                ← Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Project Management</h1>
                <p className="text-sm text-gray-600">Track your research progress and milestones</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user.name}</span>
              <Button variant="outline" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <Alert className="mb-6" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Projects Found</h3>
            <p className="text-gray-600 mb-6">
              You haven't uploaded your project requirements yet. Start by uploading your project brief.
            </p>
            <Button onClick={() => router.push('/upload')}>
              <Plus className="w-4 h-4 mr-2" />
              Upload Project Requirements
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {projects.map((project) => (
              <Card key={project.id} className="shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h2 className="text-xl font-bold text-gray-900">{project.title}</h2>
                        <Badge className={getStatusColor(project.status)}>
                          {project.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-4">{project.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{project.progress}%</div>
                          <div className="text-sm text-gray-600">Progress</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {project.milestones.filter(m => m.status === 'completed').length}
                          </div>
                          <div className="text-sm text-gray-600">Completed</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-orange-600">
                            {project.milestones.filter(m => m.status === 'pending').length}
                          </div>
                          <div className="text-sm text-gray-600">Pending</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">
                            {getDaysRemaining(project.endDate)}
                          </div>
                          <div className="text-sm text-gray-600">Days Left</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold">Overall Progress</h3>
                      <span className="text-sm text-gray-600">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="w-full" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Milestones</h3>
                    <div className="grid gap-4">
                      {project.milestones.map((milestone) => (
                        <div key={milestone.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 rounded-lg ${getMilestoneColor(milestone.status)}`}>
                                {getMilestoneIcon(milestone.type)}
                              </div>
                              <div>
                                <h4 className="font-semibold">{milestone.title}</h4>
                                <p className="text-sm text-gray-600">{milestone.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="text-xs">
                                {formatDate(milestone.dueDate)}
                              </Badge>
                              <Badge className={getMilestoneColor(milestone.status)}>
                                {milestone.status.replace('_', ' ')}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>
                                {getDaysRemaining(milestone.dueDate)} days remaining
                              </span>
                            </div>
                            
                            <div className="flex space-x-2">
                              {milestone.status === 'pending' && (
                                <Button
                                  size="sm"
                                  onClick={() => handleMilestoneUpdate(project.id, milestone.id, 'in_progress')}
                                >
                                  Start
                                </Button>
                              )}
                              {milestone.status === 'in_progress' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleMilestoneUpdate(project.id, milestone.id, 'completed')}
                                >
                                  Complete
                                </Button>
                              )}
                              {milestone.status === 'completed' && (
                                <div className="flex items-center space-x-1 text-green-600">
                                  <CheckCircle className="w-4 h-4" />
                                  <span className="text-sm">Completed</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {project.requirementsData && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Project Requirements</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <strong className="text-blue-900">Objectives:</strong>
                          <ul className="mt-1 space-y-1">
                            {project.requirementsData.objectives.map((obj, index) => (
                              <li key={index} className="text-blue-800">• {obj}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="text-blue-900">Timeline:</strong>
                          <p className="mt-1 text-blue-800">{project.requirementsData.timeline}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
