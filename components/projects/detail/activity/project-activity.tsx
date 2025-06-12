"use client";

import { Clock, RefreshCcw, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { format, formatDistanceToNow } from "date-fns";

// Type definitions
interface ProjectActivity {
  id: number;
  action: string;
  timestamp: Date;
  user: string;
}

interface Project {
  activities: ProjectActivity[];
}

interface ProjectActivityProps {
  project: Project;
}

interface ServiceActivity {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: Date;
  user: string;
}

// Sample service activity data based on the reference image
const serviceActivities: ServiceActivity[] = [
  {
    id: "act-1",
    type: "update",
    title: "Service Updated",
    description: "Updated service description and client visibility settings",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    user: "John Smith"
  },
  {
    id: "act-2",
    type: "add",
    title: "New Element Added",
    description: "Added new step: Document Verification",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
    user: "Lisa Wong"
  },
  {
    id: "act-3",
    type: "update",
    title: "Service Updated",
    description: "Modified task assignments for Payment Verification step",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    user: "David Chen"
  }
];

export function ProjectActivity({ project }: ProjectActivityProps) {
  // Helper function to format relative time
  const formatRelativeTime = (date: Date): string => {
    if (isToday(date)) {
      return `${formatDistanceToNow(date, { addSuffix: false })} ago`;
    } else if (isYesterday(date)) {
      return "Yesterday";
    } else {
      return `${Math.floor((new Date().getTime() - date.getTime()) / (24 * 60 * 60 * 1000))} days ago`;
    }
  };
  
  // Helper functions to check if date is today or yesterday
  function isToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  }
  
  function isYesterday(date: Date): boolean {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear();
  }

  // Activity type detection based on action description
  function getActivityType(action: string): string {
    if (action.toLowerCase().includes("added") || action.toLowerCase().includes("created")) {
      return "add";
    } else if (action.toLowerCase().includes("updated") || action.toLowerCase().includes("modified")) {
      return "update";
    } else {
      return "update"; // Default
    }
  }

  // Generate a title based on action
  function getActivityTitle(action: string): string {
    if (action.toLowerCase().includes("added") || action.toLowerCase().includes("created")) {
      return "New Element Added";
    } else if (action.toLowerCase().includes("updated") || action.toLowerCase().includes("modified")) {
      return "Service Updated";
    } else {
      return "Action Performed";
    }
  }

  // Combine project activities with service activities for a more complete view
  const allActivities = [
    ...serviceActivities,
    ...project.activities.map((activity: ProjectActivity) => ({
      id: `proj-${activity.id}`,
      type: getActivityType(activity.action),
      title: getActivityTitle(activity.action),
      description: activity.action,
      timestamp: activity.timestamp,
      user: activity.user
    }))
  ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-gray-500" />
        <h2 className="text-xl font-semibold">Recent Activity</h2>
      </div>
      <p className="text-gray-500 text-sm">Latest changes to this service template</p>
      
      <Card className="border-gray-200">
        <CardContent className="p-4 space-y-6">
          {allActivities.map((activity) => (
            <div key={activity.id} className="flex flex-col space-y-1">
              <div className="flex items-start">
                {activity.type === "update" ? (
                  <RefreshCcw className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                ) : activity.type === "add" ? (
                  <Plus className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                ) : (
                  <Clock className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                )}
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-800">{activity.title}</p>
                      <p className="text-gray-600">{activity.description}</p>
                      <div className="flex items-center text-gray-500 text-sm mt-1">
                        <span className="inline-block mr-1">
                          {formatRelativeTime(activity.timestamp)}
                        </span>
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">{activity.user}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {allActivities.length === 0 && (
            <div className="text-center py-6">
              <p className="text-gray-500">No recent activity</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}