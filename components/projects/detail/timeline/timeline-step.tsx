"use client";

import { User, ChevronDown, ChevronRight, CheckCircle } from "lucide-react";
import { useState } from "react";
import { TaskItem } from "./task-item";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  title: string;
  description: string;
  type: "generic" | "application";
  assignedTo: "Emerhub" | "Client";
  duration: number;
  completed: boolean;
  inProgress?: boolean;
}

interface TimelineStepProps {
  title: string;
  date: string;
  assignedTo: string;
  completed: boolean;
  tasks: Task[];
}

export function TimelineStep({ title, date, assignedTo, completed, tasks }: TimelineStepProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={cn(
      "border rounded-lg bg-card overflow-hidden transition-all duration-300 w-full",
      completed ? "border-green-200 dark:border-green-800 shadow-sm" : "border-border hover:border-primary/50",
      isExpanded ? "shadow-md" : "hover:shadow-sm"
    )}>
      <div 
        className="flex items-start gap-4 p-4 cursor-pointer hover:bg-muted/50 w-full transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="mt-0.5 flex-shrink-0">
          <div className={cn(
            "h-6 w-6 rounded-full flex items-center justify-center transition-all duration-200",
            completed 
              ? "bg-green-500 text-white shadow-sm" 
              : "border-2 border-muted-foreground/30 bg-background"
          )}>
            {completed && <CheckCircle className="h-4 w-4" />}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className={cn(
              "font-semibold transition-colors",
              completed ? "text-foreground" : "text-muted-foreground"
            )}>
              {title}
            </h4>
            <div className="flex items-center gap-2">
              {completed && (
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full dark:text-green-400 dark:bg-green-950">
                  Complete
                </span>
              )}
              {isExpanded ? (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
          </div>
          <div className="text-sm text-muted-foreground mt-2 flex flex-wrap gap-2 items-center">
            <span>{completed ? 'Completed' : 'Due'} {date}</span>
            <span className="text-muted-foreground/50">•</span> 
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {assignedTo}
            </span>
          </div>
        </div>
      </div>
      
      {isExpanded && tasks && tasks.length > 0 && (
        <div className="border-t bg-muted/20 dark:bg-muted/10">
          <div className="p-4 pl-14">
            <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Tasks ({tasks.filter(t => t.completed).length}/{tasks.length})
            </h4>
            <div className="space-y-3">
              {tasks.map(task => (
                <TaskItem 
                  key={task.id}
                  task={task}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}