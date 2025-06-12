"use client";

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/ui/page-header'
import { RecentUpdates } from '@/components/updates/RecentUpdates'
import { CreateServiceDialog } from '@/components/services/create-service-dialog'
import { AccountCreateDialog } from '@/components/dashboard/account-create-dialog'
import { 
  Users, 
  Building2, 
  FileText, 
  TrendingUp, 
  Plus, 
  ArrowRight, 
  AlertTriangle, 
  Clock, 
  CheckCircle2,
  Calendar,
  Target
} from 'lucide-react'

const quickActions = [
  {
    title: "Create New Account",
    description: "Set up a new corporate account",
    icon: Building2,
    action: "createAccount",
    color: "text-blue-600",
    bgColor: "bg-blue-50 hover:bg-blue-100"
  },
  {
    title: "New Project", 
    description: "Start a new client project",
    icon: FileText,
    href: "/dashboard/projects/new",
    color: "text-green-600",
    bgColor: "bg-green-50 hover:bg-green-100"
  },
  {
    title: "Create Service",
    description: "Design a new service template", 
    icon: TrendingUp,
    action: "createService",
    color: "text-purple-600",
    bgColor: "bg-purple-50 hover:bg-purple-100"
  },
  {
    title: "Add Entity",
    description: "Register a new entity",
    icon: Users,
    href: "/dashboard/entities/create", 
    color: "text-orange-600",
    bgColor: "bg-orange-50 hover:bg-orange-100"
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

export default function DashboardPage() {
  const [showCreateServiceDialog, setShowCreateServiceDialog] = useState(false);
  const [showCreateAccountDialog, setShowCreateAccountDialog] = useState(false);
  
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

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Common tasks and shortcuts to get things done faster
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              
              if (action.action === 'createService') {
                return (
                  <div 
                    key={action.title} 
                    onClick={() => setShowCreateServiceDialog(true)}
                    className={`group flex items-center gap-4 rounded-lg border p-4 transition-all duration-200 hover:shadow-md hover:scale-[1.02] cursor-pointer ${action.bgColor}`}
                  >
                    <div className="p-2 rounded-lg bg-background/80 dark:bg-background/60">
                      <Icon className={`h-5 w-5 ${action.color}`} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none group-hover:text-foreground transition-colors">
                        {action.title}
                      </p>
                      <p className="text-xs text-muted-foreground group-hover:text-foreground/80 transition-colors">
                        {action.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground/80 transition-colors" />
                  </div>
                )
              }
              
              if (action.action === 'createAccount') {
                return (
                  <div 
                    key={action.title} 
                    onClick={() => setShowCreateAccountDialog(true)}
                    className={`group flex items-center gap-4 rounded-lg border p-4 transition-all duration-200 hover:shadow-md hover:scale-[1.02] cursor-pointer ${action.bgColor}`}
                  >
                    <div className="p-2 rounded-lg bg-background/80 dark:bg-background/60">
                      <Icon className={`h-5 w-5 ${action.color}`} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none group-hover:text-foreground transition-colors">
                        {action.title}
                      </p>
                      <p className="text-xs text-muted-foreground group-hover:text-foreground/80 transition-colors">
                        {action.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground/80 transition-colors" />
                  </div>
                )
              }
              
              return (
                <Link key={action.title} href={action.href!}>
                  <div className={`group flex items-center gap-4 rounded-lg border p-4 transition-all duration-200 hover:shadow-md hover:scale-[1.02] cursor-pointer ${action.bgColor}`}>
                    <div className="p-2 rounded-lg bg-background/80 dark:bg-background/60">
                      <Icon className={`h-5 w-5 ${action.color}`} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none group-hover:text-foreground transition-colors">
                        {action.title}
                      </p>
                      <p className="text-xs text-muted-foreground group-hover:text-foreground/80 transition-colors">
                        {action.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground/80 transition-colors" />
                  </div>
                </Link>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Recent Activity - Takes 2 columns */}
        <Card className="lg:col-span-2">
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

        {/* Priority Tasks - Takes 1 column */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Priority Tasks
            </CardTitle>
            <CardDescription>
              Tasks requiring immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {priorityTasks.map((task) => (
                <div key={task.id} className="group hover:bg-muted/50 rounded-lg p-3 transition-colors cursor-pointer">
                  <div className="flex items-start gap-3">
                    {getStatusIcon(task.status)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-medium text-sm group-hover:text-primary transition-colors">
                          {task.title}
                        </p>
                        <Badge variant="outline" className={`text-xs ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{task.entity}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full mt-4">
                <ArrowRight className="h-3 w-3 mr-2" />
                View All Tasks
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <CreateServiceDialog 
        open={showCreateServiceDialog} 
        onOpenChange={setShowCreateServiceDialog} 
      />
      
      <AccountCreateDialog 
        open={showCreateAccountDialog} 
        onOpenChange={setShowCreateAccountDialog} 
      />
    </div>
  )
}