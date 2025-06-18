import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, AlertCircle, ChevronDown, ChevronUp, Loader2, ExternalLink } from "lucide-react";
import { TaskItem } from "./task-item";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TimelineCurrentStepProps {
  step: {
    id: string;
    title: string;
    description: string;
    instructions: string;
    notifications: {
      id: string;
      message: string;
      date: Date;
      opened: boolean;
      clicked: boolean;
      automated: boolean;
    }[];
    inProgress: boolean;
    tasks: {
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
        files: {
          id: string;
          name: string;
          type: string;
          size: string;
          url: string;
        }[];
      };
    }[];
  };
}

// Example client submission mock data
const mockClientSubmission = {
  id: "submission-123",
  submittedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
  clientName: "John Smith",
  clientAvatar: "",
  requiredData: "Company Name: Tech Global Ventures\nRegistration Number: REG-2025-7891\nNumber of Employees: 12\nBusiness Activities: Software Development, IT Consulting\nRegistered Address: 123 Innovation Street, District 1, Ho Chi Minh City",
  specialNotes: "We need this process expedited if possible. Our investors are expecting the business registration to be completed by the end of the month.",
  files: [
    {
      id: "file-1",
      name: "Articles_of_Association.pdf",
      type: "PDF",
      size: "2.3 MB",
      url: "#"
    },
    {
      id: "file-2",
      name: "Director_Passport.pdf",
      type: "PDF",
      size: "1.8 MB",
      url: "#"
    },
    {
      id: "file-3",
      name: "Business_Plan.docx",
      type: "DOCX",
      size: "1.2 MB",
      url: "#"
    }
  ]
};

export function TimelineCurrentStep({ step }: TimelineCurrentStepProps) {
  // Calculate task progress
  const totalTasks = step.tasks.length;
  const completedTasks = step.tasks.filter(task => task.completed).length;
  const taskProgressPercentage = Math.round((completedTasks / totalTasks) * 100);

  // Check if we're waiting on client
  const currentTask = step.tasks.find(task => task.inProgress && !task.completed);
  const isWaitingOnClient = currentTask?.assignedTo === "Client";
  
  // State for manual toggle
  const [isManuallyExpanded, setIsManuallyExpanded] = useState<boolean | null>(null);
  
  // Determine if should be expanded (client task takes priority, then manual toggle)
  const shouldExpand = isManuallyExpanded !== null ? isManuallyExpanded : isWaitingOnClient;

  // For demo purposes, let's assume task 2 has client submission
  const tasksWithSubmissions = step.tasks.map((task, index) => {
    if (index === 1 && !task.completed) {
      return {
        ...task,
        hasClientSubmission: true,
        clientSubmission: mockClientSubmission
      };
    }
    return task;
  });

  if (!shouldExpand) {
    // Collapsed state - clean and minimal
    return (
      <Card className="border-border bg-card shadow-sm relative overflow-hidden w-full transition-all duration-300">
        {/* Blue accent bar at the top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
        
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Loader2 className="h-5 w-5 text-primary animate-spin" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-base">{step.title}</h3>
                  <Badge 
                    variant="outline" 
                    className="text-xs bg-primary/10 text-primary border-primary/20"
                  >
                    In Progress
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Emerhub is currently working on this step
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Progress indicator */}
              <div className="text-right mr-2">
                <div className="text-sm font-medium">{taskProgressPercentage}%</div>
                <div className="text-xs text-muted-foreground">{completedTasks}/{totalTasks} tasks</div>
              </div>
              
              {/* Expand button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsManuallyExpanded(true)}
                className="h-8 w-8 p-0"
              >
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Expanded state
  return (
    <Card className={cn(
      "border-border bg-card shadow-sm relative overflow-hidden w-full transition-all duration-300",
      isWaitingOnClient && "border-primary dark:border-primary shadow-primary/20 dark:shadow-primary/20"
    )}>
      {/* Status accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
      
      <CardContent className="p-6 pt-7">
        <div className="space-y-4">
          {/* Step title and status with collapse button */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-lg text-primary">{step.title}</h3>
                {isWaitingOnClient && (
                  <Badge className="bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Client Action Required
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 whitespace-nowrap">
                In Progress
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsManuallyExpanded(false)}
                className="h-8 w-8 p-0"
              >
                <ChevronUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {/* Task progress indicator */}
          <div className="bg-muted p-4 rounded-md border border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Task Progress</span>
              <span className="text-sm font-medium text-foreground">{completedTasks} of {totalTasks} tasks</span>
            </div>
            <Progress value={taskProgressPercentage} className="h-2" />
          </div>
          
          {/* Tasks */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <h4 className="text-sm font-medium text-foreground">Tasks</h4>
            </div>
            <div className="space-y-3 w-full">
              {tasksWithSubmissions.map(task => (
                <div 
                  key={task.id} 
                  className={cn(
                    task.inProgress && task.assignedTo === "Client" && !task.completed &&
                    "ring-2 ring-primary dark:ring-primary rounded-lg"
                  )}
                >
                  <TaskItem task={task} />
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </CardContent>
    </Card>
  );
}