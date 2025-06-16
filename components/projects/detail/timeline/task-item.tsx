'use client';

import { Badge } from "@/components/ui/badge";
import { Calendar, FileText, User, CheckCircle2, Eye, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Type definitions
interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  type: "generic" | "application";
  assignedTo: "Emerhub" | "Client";
  duration: number;
  completed: boolean;
  inProgress?: boolean;
  hasClientSubmission?: boolean;
  clientSubmission?: {
    id: string;
    submittedAt: Date;
    clientName: string;
    clientAvatar: string;
    requiredData: string;
    specialNotes: string;
    files: UploadedFile[];
  };
}

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className={cn(
      "p-4 rounded-lg transition-all",
      task.completed ? "bg-muted/30" : "bg-card border",
      task.inProgress && "ring-2 ring-primary/30"
    )}>
      <div className="space-y-3">
        {/* Task header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <h4 className={cn(
                "font-medium",
                task.completed && "line-through text-muted-foreground"
              )}>
                {task.title}
              </h4>
              {task.completed && (
                <CheckCircle2 className="h-4 w-4 text-green-600" />
              )}
            </div>
            {task.description && (
              <p className="text-sm text-muted-foreground">{task.description}</p>
            )}
          </div>
          
          <Badge variant={task.completed ? "secondary" : task.inProgress ? "default" : "outline"}>
            {task.completed ? "Completed" : task.inProgress ? "In Progress" : "Pending"}
          </Badge>
        </div>

        {/* Task metadata */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            <span>{task.assignedTo}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{task.duration} {task.duration === 1 ? 'day' : 'days'}</span>
          </div>
          {task.type === "application" && (
            <Badge variant="secondary" className="text-xs">
              <FileText className="h-3 w-3 mr-1" />
              Application
            </Badge>
          )}
        </div>

        {/* Client submission display */}
        {task.hasClientSubmission && task.clientSubmission && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="font-medium text-blue-900 dark:text-blue-100">
                  Client Submitted Information
                </h5>
                <span className="text-xs text-blue-600 dark:text-blue-400">
                  {formatDate(task.clientSubmission.submittedAt)}
                </span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">Required Data:</span>
                  <p className="mt-1">{task.clientSubmission.requiredData}</p>
                </div>
                
                {task.clientSubmission.specialNotes && (
                  <div>
                    <span className="font-medium text-muted-foreground">Special Notes:</span>
                    <p className="mt-1">{task.clientSubmission.specialNotes}</p>
                  </div>
                )}
                
                {task.clientSubmission.files.length > 0 && (
                  <div>
                    <span className="font-medium text-muted-foreground">
                      Submitted Files ({task.clientSubmission.files.length})
                    </span>
                    <div className="mt-2 space-y-2">
                      {task.clientSubmission.files.map((file) => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-white dark:bg-gray-900 rounded border">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{file.name}</span>
                            <span className="text-xs text-muted-foreground">({file.size})</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                              <Eye className="h-3.5 w-3.5" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                              <Download className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}