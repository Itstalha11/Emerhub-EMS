import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, PlusIcon, RefreshCw, User, Building2, FileText, ExternalLink, CheckCircle2, AlertTriangle } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "account_created",
    title: "New Account Created",
    description: "PT Emerhub Indonesia account was successfully created",
    user: "Sarah Johnson",
    time: "2 hours ago",
    icon: Building2,
    iconColor: "text-green-500",
    badge: "New"
  },
  {
    id: 2,
    type: "service_updated",
    title: "Service Template Updated", 
    description: "Company Incorporation service for Vietnam was updated",
    user: "Michael Chen",
    time: "4 hours ago",
    icon: RefreshCw,
    iconColor: "text-blue-500",
    badge: "Updated"
  },
  {
    id: 3,
    type: "project_completed",
    title: "Project Completed",
    description: "Vietnam subsidiary setup project completed for Tech Corp",
    user: "David Park",
    time: "6 hours ago", 
    icon: CheckCircle2,
    iconColor: "text-green-500",
    badge: "Completed"
  },
  {
    id: 4,
    type: "entity_created",
    title: "New Entity Registered",
    description: "PT Digital Solutions registered in Indonesia",
    user: "Emily Wong",
    time: "8 hours ago",
    icon: FileText,
    iconColor: "text-purple-500",
    badge: "Entity"
  },
  {
    id: 5,
    type: "compliance_alert",
    title: "Compliance Deadline",
    description: "Annual filing due for 3 entities this week",
    user: "System",
    time: "12 hours ago",
    icon: AlertTriangle,
    iconColor: "text-orange-500",
    badge: "Alert"
  }
]

export function RecentUpdates() {
  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "New": return "default"
      case "Updated": return "secondary"
      case "Completed": return "outline"
      case "Entity": return "outline"
      case "Alert": return "destructive"
      default: return "outline"
    }
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const Icon = activity.icon
        return (
          <div key={activity.id} className="group hover:bg-muted/50 rounded-lg p-3 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                <Icon className={`h-4 w-4 ${activity.iconColor} group-hover:text-primary transition-colors`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm group-hover:text-primary transition-colors">{activity.title}</p>
                      <Badge variant={getBadgeVariant(activity.badge)} className="text-xs">
                        {activity.badge}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground group-hover:text-gray-700 transition-colors">
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{activity.user}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}