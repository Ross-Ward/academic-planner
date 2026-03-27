"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  FileText,
  Home,
  AlertTriangle,
  BookOpen,
  Users,
  TrendingUp,
  Download,
} from "lucide-react"
import Link from "next/link"
import { KanbanBoard } from "@/components/kanban-board"
import { AIRecommendations } from "@/components/ai-recommendations"

interface Task {
  id: string
  title: string
  dueDate: string
  priority: "high" | "medium" | "low"
  status: "completed" | "in-progress" | "pending"
  milestone: string
}

interface Reading {
  id: string
  title: string
  authors: string
  type: "journal" | "book" | "conference"
  status: "read" | "reading" | "to-read"
  notes: string
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Complete literature review draft",
    dueDate: "2024-02-15",
    priority: "high",
    status: "in-progress",
    milestone: "Literature Review",
  },
  {
    id: "2",
    title: "Schedule supervisor meeting",
    dueDate: "2024-02-10",
    priority: "medium",
    status: "pending",
    milestone: "General",
  },
  {
    id: "3",
    title: "Submit ethics approval form",
    dueDate: "2024-02-20",
    priority: "high",
    status: "pending",
    milestone: "Methodology Design",
  },
  {
    id: "4",
    title: "Finalize research instruments",
    dueDate: "2024-02-25",
    priority: "medium",
    status: "pending",
    milestone: "Methodology Design",
  },
]

const mockReadings: Reading[] = [
  {
    id: "1",
    title: "Machine Learning in Education: A Survey",
    authors: "Smith, J. et al.",
    type: "journal",
    status: "read",
    notes: "Comprehensive overview of ML applications in EdTech",
  },
  {
    id: "2",
    title: "Personalized Learning Systems",
    authors: "Johnson, A.",
    type: "book",
    status: "reading",
    notes: "Chapter 3-5 focus on recommendation algorithms",
  },
  {
    id: "3",
    title: "AI Ethics in Educational Technology",
    authors: "Brown, K. & Davis, L.",
    type: "conference",
    status: "to-read",
    notes: "",
  },
]

export default function DashboardPage() {
  const [tasks] = useState<Task[]>(mockTasks)
  const [readings] = useState<Reading[]>(mockReadings)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "in-progress":
        return <Clock className="w-4 h-4 text-blue-500" />
      case "pending":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const overallProgress = 42 // Mock progress percentage
  const completedTasks = tasks.filter((t) => t.status === "completed").length
  const totalTasks = tasks.length
  const upcomingDeadlines = tasks.filter((t) => t.status !== "completed").length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Project Dashboard</h1>
            </Link>
            <div className="flex items-center space-x-4">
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
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Project Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Machine Learning Applications in Educational Technology
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Dr. Sarah Johnson, Supervisor</span>
              <span>•</span>
              <span>Due: March 15, 2025</span>
              <span>•</span>
              <Badge variant="secondary">Week 12 of 20</Badge>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Overall Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="text-2xl font-bold text-blue-600">{overallProgress}%</div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <Progress value={overallProgress} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Tasks Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {completedTasks}/{totalTasks}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {Math.round((completedTasks / totalTasks) * 100)}% completion rate
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{upcomingDeadlines}</div>
                <p className="text-xs text-gray-500 mt-1">Next: Feb 15, 2024</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Reading Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  {readings.filter((r) => r.status === "read").length}/{readings.length}
                </div>
                <p className="text-xs text-gray-500 mt-1">Papers reviewed</p>
              </CardContent>
            </Card>
          </div>

          {/* AI Suggestions Alert */}
          <Alert className="mb-8 border-blue-200 bg-blue-50">
            <AlertTriangle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <div className="space-y-2">
                <div>
                  <strong>Task Management:</strong> You have 2 high-priority tasks due this week. Consider focusing on
                  literature review completion first.
                </div>
                <div>
                  <strong>Timeline Alert:</strong> Ethics approval deadline is approaching. Submit form by Feb 20th to
                  avoid delays.
                </div>
                <div>
                  <strong>Resource Suggestion:</strong> Based on your ML focus, consider reviewing recent papers from
                  AIED 2024 conference.
                </div>
                <div>
                  <strong>Productivity Tip:</strong> Your most productive hours appear to be 9-11 AM. Schedule complex
                  tasks during this time.
                </div>
              </div>
            </AlertDescription>
          </Alert>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
              <TabsTrigger value="recommendations">AI Insights</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="reading">Reading List</TabsTrigger>
              <TabsTrigger value="meetings">Meetings</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Your latest project updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Completed proposal review</p>
                          <p className="text-xs text-gray-500">2 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Clock className="w-5 h-5 text-blue-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Started literature review draft</p>
                          <p className="text-xs text-gray-500">5 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Users className="w-5 h-5 text-purple-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Met with supervisor</p>
                          <p className="text-xs text-gray-500">1 week ago</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <BookOpen className="w-5 h-5 text-orange-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Added 5 papers to reading list</p>
                          <p className="text-xs text-gray-500">1 week ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Milestone Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle>Milestone Progress</CardTitle>
                    <CardDescription>Current phase completion status</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Project Proposal</span>
                          <Badge className="bg-green-100 text-green-800">Completed</Badge>
                        </div>
                        <Progress value={100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Literature Review</span>
                          <Badge className="bg-blue-100 text-blue-800">75%</Badge>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Methodology Design</span>
                          <Badge className="bg-yellow-100 text-yellow-800">45%</Badge>
                        </div>
                        <Progress value={45} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Data Collection</span>
                          <Badge variant="secondary">Upcoming</Badge>
                        </div>
                        <Progress value={0} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4">
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                    >
                      <Link href="/timeline">
                        <Calendar className="w-6 h-6" />
                        <span>View Timeline</span>
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                    >
                      <Link href="/research-plan">
                        <FileText className="w-6 h-6" />
                        <span>Research Plan</span>
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                    >
                      <Link href="/templates">
                        <BookOpen className="w-6 h-6" />
                        <span>Templates</span>
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                    >
                      <Link href="/feedback">
                        <Users className="w-6 h-6" />
                        <span>Feedback</span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="kanban">
              <KanbanBoard />
            </TabsContent>

            <TabsContent value="recommendations">
              <AIRecommendations />
            </TabsContent>

            <TabsContent value="tasks">
              <Card>
                <CardHeader>
                  <CardTitle>Task Management</CardTitle>
                  <CardDescription>Track and manage your project tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(task.status)}
                          <div>
                            <h4 className="font-medium">{task.title}</h4>
                            <p className="text-sm text-gray-500">
                              Due: {task.dueDate} • {task.milestone}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reading">
              <Card>
                <CardHeader>
                  <CardTitle>Reading List</CardTitle>
                  <CardDescription>Manage your research literature</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {readings.map((reading) => (
                      <div key={reading.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium">{reading.title}</h4>
                            <p className="text-sm text-gray-600">{reading.authors}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{reading.type}</Badge>
                            <Badge
                              className={
                                reading.status === "read"
                                  ? "bg-green-100 text-green-800"
                                  : reading.status === "reading"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-gray-100 text-gray-800"
                              }
                            >
                              {reading.status}
                            </Badge>
                          </div>
                        </div>
                        {reading.notes && <p className="text-sm text-gray-500 mt-2">{reading.notes}</p>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="meetings">
              <Card>
                <CardHeader>
                  <CardTitle>Supervisor Meetings</CardTitle>
                  <CardDescription>Schedule and track meetings with your supervisor</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">Literature Review Discussion</h4>
                        <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">February 12, 2024 at 2:00 PM</p>
                      <p className="text-sm text-gray-500">
                        Discuss progress on literature review and methodology planning
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">Proposal Feedback</h4>
                        <Badge className="bg-green-100 text-green-800">Completed</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">January 28, 2024 at 10:00 AM</p>
                      <p className="text-sm text-gray-500">Received feedback on project proposal and next steps</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <Card>
                <CardHeader>
                  <CardTitle>Project Analytics</CardTitle>
                  <CardDescription>Insights and trends for your research project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-gray-500">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">Advanced Analytics</p>
                    <p>
                      This section would include detailed charts showing progress trends, time allocation, productivity
                      metrics, and predictive insights about project completion.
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
