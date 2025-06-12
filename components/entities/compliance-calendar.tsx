"use client";

import { useState } from 'react';
import { Calendar, Clock, AlertTriangle, CheckCircle2, FileText, Edit2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate, getStatusBadgeClass, getPriorityBadgeClass, getStatusBadgeVariant, getPriorityBadgeVariant } from '@/lib/utils';
import { TaskDialog } from './task-dialog';

interface ComplianceItem {
  id: string;
  name: string;
  dueDate: string;
  status: string;
  priority: string;
  service?: string;
  description?: string;
}

interface ComplianceCalendarProps {
  complianceItems: ComplianceItem[];
}

export default function ComplianceCalendar({ complianceItems }: ComplianceCalendarProps) {
  const [activeTab, setActiveTab] = useState('all');

  // Format the date as "Month Day, Year" (e.g., "May 15, 2023")
  const formatTaskDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return 'Invalid Date';
      }
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  // Get remaining days until due date
  const getRemainingDays = (dateString: string): { days: number, label: string, isOverdue: boolean } => {
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { days: Math.abs(diffDays), label: 'days overdue', isOverdue: true };
    } else if (diffDays === 0) {
      return { days: 0, label: 'due today', isOverdue: false };
    } else if (diffDays === 1) {
      return { days: 1, label: 'day remaining', isOverdue: false };
    } else {
      return { days: diffDays, label: 'days remaining', isOverdue: false };
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    }
  };

  // Filter items based on active tab
  const filteredItems = activeTab === 'all' 
    ? complianceItems 
    : complianceItems.filter(item => item.status === activeTab);
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Tasks ({complianceItems.length})
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Track all compliance deadlines and required actions
        </p>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("all")}
        >
          All ({complianceItems.length})
        </Button>
        <Button
          variant={activeTab === "upcoming" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("upcoming")}
        >
          Upcoming ({complianceItems.filter(item => item.status === 'upcoming').length})
        </Button>
        <Button
          variant={activeTab === "in-progress" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("in-progress")}
        >
          In Progress ({complianceItems.filter(item => item.status === 'in-progress').length})
        </Button>
        <Button
          variant={activeTab === "overdue" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("overdue")}
        >
          Overdue ({complianceItems.filter(item => item.status === 'overdue').length})
        </Button>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
          {filteredItems.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No tasks found for this filter</p>
            </div>
          ) : (
            filteredItems.map((item) => {
              const { days, label, isOverdue } = getRemainingDays(item.dueDate);
              
              return (
                <Card key={item.id} className="hover:shadow-md transition-all duration-200 hover:scale-[1.01] cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Priority Icon */}
                      <div className="mt-0.5 p-1.5 rounded-full group-hover:bg-primary/10 transition-colors">
                        {getPriorityIcon(item.priority)}
                      </div>
                      
                      {/* Task Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <TaskDialog 
                            task={item}
                            trigger={
                              <button className="text-left font-medium hover:text-primary transition-colors text-base group-hover:text-primary">
                                {item.name}
                              </button>
                            }
                          />
                          
                          {/* Status Badge */}
                          <Badge 
                            variant={getStatusBadgeVariant(item.status)}
                            className={`${getStatusBadgeClass(item.status)} text-xs`}
                          >
                            {item.status === 'in-progress' ? 'in progress' : item.status}
                          </Badge>
                        </div>
                        
                        {/* Service badge */}
                        {item.service && (
                          <div className="mb-2">
                            <Badge variant="outline" className="text-xs group-hover:border-primary/30 transition-colors">
                              {item.service}
                            </Badge>
                          </div>
                        )}
                        
                        {/* Due Date and Time Info */}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground group-hover:text-gray-700 transition-colors">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>Due {formatTaskDate(item.dueDate)}</span>
                          </div>
                          <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500' : 'text-blue-500'}`}>
                            <Clock className="h-3 w-3" />
                            <span>{days} {label}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
    </div>
  );
}