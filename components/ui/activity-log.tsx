"use client";

import { useState } from 'react';
import { format, formatDistanceToNow } from "date-fns";
import { 
  Clock, 
  RefreshCcw, 
  Plus, 
  CheckCircle2, 
  FileText, 
  AlertTriangle, 
  Users, 
  Building2,
  MessageSquare,
  PenSquare,
  Search,
  ClipboardList
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Activity {
  id: string;
  type?: string;
  title: string;
  description: string;
  timestamp: Date | string;
  user: string;
  icon?: string;
  category?: string;
  action?: string; // For backward compatibility with projects
}

interface ActivityLogProps {
  activities: Activity[];
  title?: string;
  description?: string;
  showFilters?: boolean;
  contextType?: 'project' | 'entity';
}

export function ActivityLog({ 
  activities = [], 
  title = "Activity Log",
  description,
  showFilters = true,
  contextType = 'entity'
}: ActivityLogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [visibleLogs, setVisibleLogs] = useState(10);

  const defaultDescription = description || 
    (contextType === 'project' 
      ? "Latest changes and updates to this project" 
      : "History of activities and changes for this entity");

  // Helper functions for time formatting
  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  const isYesterday = (date: Date) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear();
  };

  const formatRelativeTime = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    
    if (isToday(date)) {
      return `${formatDistanceToNow(date, { addSuffix: false })} ago`;
    } else if (isYesterday(date)) {
      return "Yesterday";
    } else {
      return `${Math.floor((new Date().getTime() - date.getTime()) / (24 * 60 * 60 * 1000))} days ago`;
    }
  };

  // Activity type detection
  const getActivityType = (activity: Activity) => {
    if (activity.type) return activity.type;
    if (activity.action) {
      const action = activity.action.toLowerCase();
      if (action.includes("added") || action.includes("created")) return "add";
      if (action.includes("updated") || action.includes("modified")) return "update";
    }
    return "update";
  };

  // Get activity title
  const getActivityTitle = (activity: Activity) => {
    if (activity.title) return activity.title;
    if (activity.action) {
      const action = activity.action.toLowerCase();
      if (action.includes("added") || action.includes("created")) return "New Element Added";
      if (action.includes("updated") || action.includes("modified")) return "Item Updated";
    }
    return "Action Performed";
  };

  // Get activity icon with colors
  const getActivityIcon = (activity: Activity) => {
    const type = getActivityType(activity);
    const iconType = activity.icon;
    
    if (iconType) {
      switch (iconType) {
        case 'check': return <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />;
        case 'file': return <FileText className="h-5 w-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />;
        case 'alert': return <AlertTriangle className="h-5 w-5 text-yellow-500 mr-3 mt-1 flex-shrink-0" />;
        case 'user': return <Users className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />;
        case 'building': return <Building2 className="h-5 w-5 text-indigo-500 mr-3 mt-1 flex-shrink-0" />;
        case 'message': return <MessageSquare className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />;
        case 'pen': return <PenSquare className="h-5 w-5 text-slate-500 mr-3 mt-1 flex-shrink-0" />;
        case 'refresh': return <RefreshCcw className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />;
      }
    }
    
    // Fallback based on type
    switch (type) {
      case "add": return <Plus className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />;
      case "update": return <RefreshCcw className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />;
      default: return <Clock className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />;
    }
  };

  // Get icon background color
  const getIconBackground = (activity: Activity) => {
    const iconType = activity.icon;
    if (iconType) {
      switch (iconType) {
        case 'check': return 'bg-green-500';
        case 'file': return 'bg-blue-500';
        case 'alert': return 'bg-yellow-500';
        case 'user': return 'bg-purple-500';
        case 'building': return 'bg-indigo-500';
        case 'message': return 'bg-teal-500';
        case 'pen': return 'bg-slate-500';
        case 'refresh': return 'bg-cyan-500';
        default: return 'bg-gray-500';
      }
    }
    return 'bg-primary';
  };

  // Get category badge
  const getCategoryBadge = (category: string) => {
    if (!category) return null;
    
    const badgeMap = {
      document: { color: 'bg-blue-50 text-blue-700 border-blue-200', label: 'Document' },
      compliance: { color: 'bg-yellow-50 text-yellow-700 border-yellow-200', label: 'Compliance' },
      user: { color: 'bg-purple-50 text-purple-700 border-purple-200', label: 'User' },
      entity: { color: 'bg-indigo-50 text-indigo-700 border-indigo-200', label: 'Entity' },
      comment: { color: 'bg-teal-50 text-teal-700 border-teal-200', label: 'Comment' },
      task: { color: 'bg-green-50 text-green-700 border-green-200', label: 'Task' },
      service: { color: 'bg-cyan-50 text-cyan-700 border-cyan-200', label: 'Service' }
    };
    
    const config = badgeMap[category as keyof typeof badgeMap] || 
      { color: 'bg-gray-50 text-gray-700 border-gray-200', label: 'Other' };
    
    return <Badge variant="outline" className={config.color}>{config.label}</Badge>;
  };

  // Filter activities
  const filteredActivities = activities.filter(activity => {
    // Search filter
    const searchMatch = !searchTerm || 
      getActivityTitle(activity).toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.user.toLowerCase().includes(searchTerm.toLowerCase());

    // Category filter
    const categoryMatch = categoryFilter === 'all' || activity.category === categoryFilter;

    // Time filter
    let timeMatch = true;
    if (timeFilter !== 'all') {
      const now = new Date();
      const activityDate = new Date(activity.timestamp);
      const timeFilterMap = {
        'today': 1,
        'week': 7,
        'month': 30,
        'quarter': 90,
      };
      const days = timeFilterMap[timeFilter as keyof typeof timeFilterMap];
      const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      timeMatch = activityDate >= cutoffDate;
    }

    return searchMatch && categoryMatch && timeMatch;
  }).slice(0, visibleLogs);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-gray-500" />
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <p className="text-gray-500 text-sm">{defaultDescription}</p>
      
      <Card className="border-gray-200">
        <CardContent className="p-4 space-y-6">
          {filteredActivities.map((activity) => {
            return (
              <div key={activity.id} className="flex flex-col space-y-1">
                <div className="flex items-start">
                  {getActivityIcon(activity)}
                  
                  <div className="flex-1">
                    <div>
                      <p className="font-medium text-gray-800">{getActivityTitle(activity)}</p>
                      <p className="text-gray-600">{activity.description || activity.action}</p>
                      <div className="flex items-center text-gray-500 text-sm mt-1">
                        <span className="inline-block mr-1">
                          {formatRelativeTime(activity.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {filteredActivities.length === 0 && (
            <div className="text-center py-6">
              <p className="text-gray-500">No recent activity</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}