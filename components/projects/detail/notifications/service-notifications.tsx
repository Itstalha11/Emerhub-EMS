"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Type definitions
interface Notification {
  id: string;
  message: string;
  date: Date;
  opened: boolean;
  clicked: boolean;
  automated: boolean;
  step: string;
  priority: "high" | "medium" | "low";
}

interface Service {
  // Add other service properties as needed
  [key: string]: any;
}

interface NotificationProps {
  service: Service;
}

interface NotificationItemProps {
  notification: Notification;
}

export function ServiceNotifications({ service }: NotificationProps) {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample notifications data - in a real app this would come from the project or API
  const notifications: Notification[] = [
    {
      id: "notif-1",
      message: "Company name reservation in progress",
      date: new Date(),
      opened: false,
      clicked: false,
      automated: true,
      step: "Name Reservation",
      priority: "high"
    },
    {
      id: "notif-2",
      message: "Document collection completed",
      date: new Date(new Date().setDate(new Date().getDate() - 2)),
      opened: true,
      clicked: false,
      automated: true,
      step: "Document Collection",
      priority: "medium"
    },
    {
      id: "notif-3",
      message: "Client uploaded passport document",
      date: new Date(new Date().setDate(new Date().getDate() - 5)),
      opened: true,
      clicked: true,
      automated: false,
      step: "Document Collection",
      priority: "medium"
    },
    {
      id: "notif-4",
      message: "Initial consultation scheduled",
      date: new Date(new Date().setDate(new Date().getDate() - 7)),
      opened: true,
      clicked: true,
      automated: true,
      step: "Initial Consultation",
      priority: "low"
    },
    {
      id: "notif-5",
      message: "Timeline has been updated with new deadlines",
      date: new Date(new Date().setHours(new Date().getHours() - 5)),
      opened: false,
      clicked: false,
      automated: false,
      step: "Project Management",
      priority: "medium"
    },
    {
      id: "notif-6",
      message: "Reminder: Tax registration deadline in 3 days",
      date: new Date(new Date().setHours(new Date().getHours() - 12)),
      opened: true,
      clicked: false,
      automated: true,
      step: "Tax Registration",
      priority: "high"
    }
  ];

  // Filter notifications based on search query
  const filteredNotifications = notifications.filter(notification => {
    return notification.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.step.toLowerCase().includes(searchQuery.toLowerCase());
  });
  
  const unreadCount = notifications.filter(n => !n.opened).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold">Notifications</h2>
          <p className="text-sm text-gray-500 mt-1">Stay updated on project activities and milestones</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
            {notifications.length} total
          </Badge>
          {unreadCount > 0 && (
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
              {unreadCount} unread
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative max-w-md">
          <Input
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-gray-200"
          />
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Bell className="h-4 w-4 text-gray-400" />
          </div>
        </div>
        
        <Card className="border-gray-200">
          <CardContent className="p-0">
            {filteredNotifications.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {filteredNotifications.map(notification => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No notifications found</h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                  {searchQuery ? "No notifications match your search criteria." 
                    : "You don't have any notifications yet."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function NotificationItem({ notification }: NotificationItemProps) {
  // Priority color mapping
  const priorityColors: Record<Notification["priority"], string> = {
    high: "text-red-600",
    medium: "text-amber-600",
    low: "text-primary"
  };
  
  const priorityBgColors: Record<Notification["priority"], string> = {
    high: "bg-red-100",
    medium: "bg-amber-100",
    low: "bg-primary/10"
  };
  
  const notificationIcon = notification.priority === "high" 
    ? <AlertCircle className={`h-5 w-5 ${priorityColors[notification.priority]} flex-shrink-0`} />
    : <Bell className={`h-5 w-5 ${priorityColors[notification.priority]} flex-shrink-0`} />;
  
  return (
    <div 
      className={cn(
        "flex justify-between items-start p-4 hover:bg-gray-50 transition-colors group",
        !notification.opened && "bg-primary/5 hover:bg-primary/10"
      )}
    >
      <div className="flex gap-3 flex-1">
        <div className={cn(
          "flex items-center justify-center h-10 w-10 rounded-full flex-shrink-0",
          priorityBgColors[notification.priority],
          "mt-0.5"
        )}>
          {notificationIcon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex justify-between">
            <p className={cn(
              "text-gray-800 font-medium",
              !notification.opened && "font-semibold"
            )}>
              {notification.message}
            </p>
            {!notification.opened && (
              <span className="h-2 w-2 bg-primary rounded-full flex-shrink-0 mt-2 mr-2"></span>
            )}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mt-1">
            <span>Step: {notification.step}</span>
            <span>{format(notification.date, "MMM dd, yyyy h:mm a")}</span>
            {notification.opened && <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Read</span>}
          </div>
        </div>
      </div>
      {notification.automated && (
        <Badge variant="outline" className="text-xs bg-gray-50 text-gray-600 whitespace-nowrap">
          Automated
        </Badge>
      )}
    </div>
  );
}