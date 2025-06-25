"use client";

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/ui/page-header'
import { RecentUpdates } from '@/components/updates/RecentUpdates'
import { 
  Users, 
  Building2, 
  FileText, 
  ArrowRight, 
  AlertTriangle, 
  Clock, 
  CheckCircle2,
  Calendar,
  Target,
  Activity,
  Briefcase
} from 'lucide-react'

const statsData = [
  {
    title: "Total Entities",
    value: "24",
    change: "+2 this month",
    icon: Building2,
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    title: "Active Tasks",
    value: "18",
    change: "+5 this week",
    icon: Activity,
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    title: "Documents",
    value: "156",
    change: "+12 this month",
    icon: FileText,
    color: "text-purple-600",
    bgColor: "bg-purple-50"
  },
  {
    title: "Services",
    value: "8",
    change: "+1 this month",
    icon: Briefcase,
    color: "text-orange-600",
    bgColor: "bg-orange-50"
  }
]

const recentEntities = [
  {
    id: 1,
    name: "PT Emerhub Indonesia",
    type: "PT (Limited Liability Company)",
    country: "Indonesia",
    status: "Active",
    lastUpdated: "2024-03-10"
  },
  {
    id: 2,
    name: "Tech Solutions Ltd",
    type: "Private Limited Company",
    country: "Singapore",
    status: "Active",
    lastUpdated: "2024-03-08"
  },
  {
    id: 3,
    name: "Digital Corp PTE",
    type: "Private Limited Company",
    country: "Singapore",
    status: "Pending",
    lastUpdated: "2024-03-05"
  }
]

const priorityTasks = [
  {
    id: 1,
    title: "Review Annual Compliance",
    entity: "PT Emerhub Indonesia",
    dueDate: "2024-03-15",
    priority: "High",
    status: "pending"
  },
  {
    id: 2,
    title: "Complete VAT Registration",
    entity: "Tech Solutions Ltd",
    dueDate: "2024-03-18",
    priority: "Medium", 
    status: "in-progress"
  },
  {
    id: 3,
    title: "Submit Quarterly Report",
    entity: "Digital Corp PTE",
    dueDate: "2024-03-20",
    priority: "High",
    status: "pending"
  }
]

const recentDocuments = [
  {
    id: 1,
    name: "Certificate of Incorporation",
    entity: "PT Emerhub Indonesia",
    type: "Legal Document",
    uploadDate: "2024-03-12",
    status: "Approved"
  },
  {
    id: 2,
    name: "Tax Registration Certificate",
    entity: "Tech Solutions Ltd",
    type: "Tax Document",
    uploadDate: "2024-03-11",
    status: "Under Review"
  },
  {
    id: 3,
    name: "Business License",
    entity: "Digital Corp PTE",
    type: "License",
    uploadDate: "2024-03-10",
    status: "Approved"
  }
]

export default function DashboardPage() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "text-red-600 bg-red-50"
      case "Medium": return "text-yellow-600 bg-yellow-50"
      case "Low": return "text-green-600 bg-green-50"
      default: return "text-gray-600 bg-gray-50"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "in-progress": return <Clock className="h-4 w-4 text-blue-500" />
      case "pending": return <AlertTriangle className="h-4 w-4 text-orange-500" />
      default: return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Overview of your Emerhub staff portal activities"
      />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Priority Tasks - Moved up and made prominent */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Priority Tasks</CardTitle>
                <CardDescription>
                  Tasks requiring immediate attention
                </CardDescription>
              </div>
            </div>
            <Badge variant="secondary">
              {priorityTasks.filter(task => task.priority === "High").length} High Priority
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {priorityTasks.map((task) => (
              <div key={task.id} className="group rounded-lg border p-4 transition-all hover:shadow-md cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="mt-1">{getStatusIcon(task.status)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm mb-1 group-hover:text-primary transition-colors">
                      {task.title}
                    </p>
                    <p className="text-xs text-muted-foreground mb-2">{task.entity}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs">
                        <Calendar className="h-3 w-3" />
                        <span className={new Date(task.dueDate) < new Date() ? "text-red-600 font-medium" : 
                          new Date(task.dueDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) ? "text-orange-600" : "text-muted-foreground"}>
                          Due {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                      <Badge variant={task.priority === "High" ? "destructive" : "outline"} className="text-xs">
                        {task.priority}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link href="/dashboard/tasks">
            <Button variant="outline" size="sm" className="w-full mt-4">
              <ArrowRight className="h-3 w-3 mr-2" />
              View All Tasks
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Entities List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Recent Entities
          </CardTitle>
          <CardDescription>
            Your most recently updated entities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recentEntities.map((entity) => (
              <div key={entity.id} className="group p-4 rounded-lg border hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
                      {entity.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{entity.type}</p>
                  </div>
                  <Badge 
                    variant={entity.status === 'Active' ? 'default' : 'secondary'} 
                    className="text-xs"
                  >
                    {entity.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{entity.country}</span>
                  <span>Updated {new Date(entity.lastUpdated).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
          <Link href="/dashboard/entities" className="block">
            <Button variant="outline" size="sm" className="w-full mt-4">
              <ArrowRight className="h-3 w-3 mr-2" />
              View All Entities
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest updates across all modules
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RecentUpdates />
        </CardContent>
      </Card>

      {/* Recent Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Recent Documents
          </CardTitle>
          <CardDescription>
            Recently uploaded and updated documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentDocuments.map((doc) => (
              <div key={doc.id} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="p-2 rounded-lg bg-blue-50">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-medium text-sm group-hover:text-primary transition-colors truncate">
                      {doc.name}
                    </p>
                    <Badge 
                      variant={doc.status === 'Approved' ? 'default' : 'secondary'} 
                      className="text-xs flex-shrink-0"
                    >
                      {doc.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{doc.entity}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">{doc.type}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(doc.uploadDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            <ArrowRight className="h-3 w-3 mr-2" />
            View All Documents
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}