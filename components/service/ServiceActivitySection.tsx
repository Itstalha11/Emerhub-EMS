"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, Clock, PenIcon, PlusIcon, RefreshCw, User, Trash2Icon, AlertCircle } from "lucide-react";

interface ActivityItem {
  id: string;
  type: "update" | "create" | "delete";
  description: string;
  timestamp: string;
  user: string;
}

interface ServiceActivitySectionProps {
  activities: ActivityItem[];
}

export function ServiceActivitySection({ activities = [] }: ServiceActivitySectionProps) {
  // If no activities are provided, show some sample data
  const sampleActivities: ActivityItem[] = [
    {
      id: "1",
      type: "update",
      description: "Updated service description and client visibility settings",
      timestamp: "2 hours ago",
      user: "John Smith"
    },
    {
      id: "2",
      type: "create",
      description: "Added new step: Document Verification",
      timestamp: "Yesterday",
      user: "Lisa Wong"
    },
    {
      id: "3",
      type: "update",
      description: "Modified task assignments for Payment Verification step",
      timestamp: "3 days ago",
      user: "David Chen"
    }
  ];

  const displayActivities = activities.length > 0 ? activities : sampleActivities;

  const getActivityIcon = (type: string) => {
    switch(type) {
      case "update": 
        return <RefreshCw className="h-4 w-4 text-amber-500" />;
      case "create": 
        return <PlusIcon className="h-4 w-4 text-green-500" />;
      case "delete": 
        return <Trash2Icon className="h-4 w-4 text-red-500" />;
      default: 
        return <PenIcon className="h-4 w-4 text-blue-500" />;
    }
  };

  const getActivityTitle = (type: string) => {
    switch(type) {
      case "update": return "Service Updated";
      case "create": return "New Element Added";
      case "delete": return "Element Removed";
      default: return "Service Modified";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="h-5 w-5 mr-2 text-primary" />
          Recent Activity
        </CardTitle>
        <CardDescription>
          Latest changes to this service template
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {displayActivities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4">
              {getActivityIcon(activity.type)}
              <div className="flex-1">
                <p className="font-medium">
                  {getActivityTitle(activity.type)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-muted-foreground flex items-center">
                    <Calendar className="h-3 w-3 mr-1 text-muted-foreground/70" />
                    {activity.timestamp}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center">
                    <User className="h-3 w-3 mr-1 text-muted-foreground/70" />
                    {activity.user}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}