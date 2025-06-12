import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, CheckCircle2, UserPlus, AlertCircle, ArrowRight } from "lucide-react";
import { TaskItem } from "./task-item";
import { Progress } from "@/components/ui/progress";

interface TimelineCurrentStepProps {
  step: {
    id: string;
    title: string;
    description: string;
    estimatedTime: string;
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

  return (
    <Card className="border-border bg-card shadow-sm relative overflow-hidden w-full">
      {/* Blue accent bar at the top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
      
      <CardContent className="p-6 pt-7">
        <div className="space-y-4">
          {/* Step title and status */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
            <div className="max-w-full">
              <h3 className="font-medium text-lg text-primary">{step.title}</h3>
              <p className="text-muted-foreground mt-1">{step.description}</p>
            </div>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 whitespace-nowrap">
              In Progress
            </Badge>
          </div>
          
          {/* Task progress indicator */}
          <div className="bg-muted p-4 rounded-md border border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Task Progress</span>
              <span className="text-sm font-medium text-foreground">{completedTasks} of {totalTasks} tasks</span>
            </div>
            <Progress value={taskProgressPercentage} className="h-2" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-3 text-xs text-muted-foreground">
              <span>Started 3 days ago</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {step.estimatedTime} remaining
              </span>
            </div>
          </div>
          
          {/* Instructions */}
          <div className="bg-amber-50 p-4 rounded-md border border-amber-100">
            <div className="flex items-center gap-2 mb-2 text-amber-800">
              <AlertCircle className="h-4 w-4" />
              <span className="font-medium">Instructions</span>
            </div>
            <p className="text-amber-700 text-sm">{step.instructions}</p>
          </div>
          
          {/* Tasks */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <h4 className="text-sm font-medium text-foreground">Tasks</h4>
              <Button variant="outline" size="sm" className="h-8 text-xs w-full sm:w-auto">
                <UserPlus className="mr-1 h-3.5 w-3.5" />
                Assign All Tasks
              </Button>
            </div>
            <div className="space-y-3 w-full">
              {tasksWithSubmissions.map(task => (
                task.hasClientSubmission ? (
                  <div key={task.id} className="mb-6">
                    <TaskItem task={task} />
                  </div>
                ) : (
                  <TaskItem 
                    key={task.id}
                    task={task}
                  />
                )
              ))}
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button className="flex-1 flex items-center justify-center bg-primary hover:bg-primary/90">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Complete Step
            </Button>
            <Button variant="outline" className="flex-1 flex items-center justify-center">
              <ArrowRight className="mr-2 h-4 w-4" />
              Skip to Next Step
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}