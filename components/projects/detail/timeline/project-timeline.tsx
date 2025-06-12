"use client";

import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { TimelineStep } from "./timeline-step";
import { TimelineCurrentStep } from "./timeline-current-step";
import { UpcomingStep } from "./upcoming-step";
import { ChevronDown, ChevronRight, CheckCircle2, Circle, Clock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface ProjectTimelineProps {
  project: any;
}

export function ProjectTimeline({ project }: ProjectTimelineProps) {
  const [isUpcomingExpanded, setIsUpcomingExpanded] = useState(true);
  const [activeStepId, setActiveStepId] = useState("step-3"); // ID of current step

  // Create sample timeline steps based on the project data
  const completedSteps = [
    {
      id: "step-1",
      title: "Initial Consultation",
      date: new Date(project.startDate),
      completedBy: project.assignedTo,
      completed: true,
      tasks: [
        {
          id: "task-1-1",
          title: "Schedule consultation meeting",
          description: "Set up an initial meeting with the client to discuss requirements",
          type: "generic" as const,
          assignedTo: "Emerhub" as const,
          duration: 1,
          completed: true
        },
        {
          id: "task-1-2",
          title: "Prepare service proposal",
          description: "Create a detailed proposal based on client needs",
          type: "generic" as const,
          assignedTo: "Emerhub" as const,
          duration: 2,
          completed: true
        }
      ]
    },
    {
      id: "step-2",
      title: "Document Collection",
      date: new Date(new Date(project.startDate).getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days after start
      completedBy: "Robert Chen",
      completed: true,
      tasks: [
        {
          id: "task-2-1",
          title: "Collect client passport",
          description: "Request and verify client passport for KYC",
          type: "generic" as const,
          assignedTo: "Client" as const,
          duration: 3,
          completed: true
        },
        {
          id: "task-2-2",
          title: "Collect company documents",
          description: "Gather articles of incorporation and business registration",
          type: "application" as const,
          assignedTo: "Client" as const,
          duration: 4,
          completed: true
        }
      ]
    }
  ];

  // Current step
  const currentStep = {
    id: "step-3",
    title: "Name Reservation",
    description: "Reserve company name with the Indonesian Company Registry.",
    estimatedTime: "3 working days",
    instructions: "The company name must be unique and follow Indonesian naming regulations.",
    notifications: [
      {
        id: "notif-1",
        message: "Company name reservation in progress",
        date: new Date(),
        opened: true,
        clicked: true,
        automated: true
      }
    ],
    inProgress: true,
    tasks: [
      {
        id: "task-3-1",
        title: "Prepare name options",
        description: "Client needs to provide at least 3 company name options",
        type: "generic" as const,
        assignedTo: "Client" as const,
        duration: 2,
        completed: true
      },
      {
        id: "task-3-2",
        title: "Submit reservation application",
        description: "Submit name reservation application to the registry",
        type: "application" as const,
        assignedTo: "Emerhub" as const,
        duration: 1,
        completed: false,
        inProgress: true
      }
    ]
  };

  // Future steps with detailed information
  const upcomingSteps = [
    {
      id: "step-4",
      title: "Deed of Establishment",
      description: "Prepare and notarize the deed of establishment.",
      estimatedDays: 5,
      instructions: "The deed must be prepared according to Indonesian company law and notarized by a licensed notary public. All shareholders must sign the document."
    },
    {
      id: "step-5",
      title: "Ministry of Law Approval",
      description: "Submit application to Ministry of Law and Human Rights for company approval.",
      estimatedDays: 7,
      instructions: "The application package must include the notarized deed of establishment, proof of tax ID, and other supporting documents."
    },
    {
      id: "step-6",
      title: "Tax Registration",
      description: "Register the company for tax purposes and obtain tax ID number.",
      estimatedDays: 4,
      instructions: "Tax registration requires company address verification, director's tax ID, and business activity codes."
    },
    {
      id: "step-7",
      title: "Business License",
      description: "Apply for and obtain the necessary business licenses.",
      estimatedDays: 10,
      instructions: "Different business activities require specific licenses. The application process may involve multiple government agencies."
    },
    {
      id: "step-8",
      title: "Bank Account Setup",
      description: "Assist client in setting up a corporate bank account.",
      estimatedDays: 3,
      instructions: "Required documents include company registration certificate, tax ID, and director identification. Most banks require in-person appearance by directors."
    }
  ];

  // Calculate total steps and progress
  const totalSteps = completedSteps.length + 1 + upcomingSteps.length;
  const completedStepsCount = completedSteps.length;
  const progressPercentage = Math.round((completedStepsCount / totalSteps) * 100);

  // All steps for step navigator
  const allSteps = [
    ...completedSteps.map(step => ({ id: step.id, title: step.title, status: 'completed' })),
    { id: currentStep.id, title: currentStep.title, status: 'current' },
    ...upcomingSteps.map(step => ({ id: step.id, title: step.title, status: 'upcoming' }))
  ];

  // Function to scroll to step when clicked in navigator
  const scrollToStep = (stepId: string) => {
    const element = document.getElementById(stepId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setActiveStepId(stepId);
  };

  return (
    <div className="space-y-6">
      {/* Timeline progress overview */}
      <Card className="border-border bg-card w-full">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
            <h2 className="text-xl font-semibold">Project Timeline</h2>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">Est. completion: {format(project.endDate, "MMM d, yyyy")}</span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Overall Progress</span>
              <span className="text-sm font-medium text-foreground">{progressPercentage}%</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <p className="mt-2 text-sm text-muted-foreground">
              {completedStepsCount} of {totalSteps} steps completed
            </p>
          </div>
          
          {/* Step navigator - responsive grid layout (no scrollbar needed) */}
          <div className="mt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
              {allSteps.map((step, index) => (
                <Button
                  key={step.id}
                  variant={step.id === activeStepId ? "default" : "outline"}
                  size="sm"
                  className={cn(
                    "text-xs h-auto px-2 py-2 text-left justify-start min-h-[2.5rem]",
                    step.status === 'completed' && step.id !== activeStepId && "bg-green-50 text-green-700 border-green-100 dark:bg-green-950 dark:text-green-400 dark:border-green-900",
                    step.status === 'current' && step.id !== activeStepId && "bg-primary/10 text-primary border-primary/20 dark:bg-primary/20 dark:border-primary/30",
                    step.id === activeStepId && "shadow-sm"
                  )}
                  onClick={() => scrollToStep(step.id)}
                >
                  <div className="flex flex-col items-start gap-1 w-full">
                    <div className="flex items-center gap-1.5 w-full">
                      {step.status === 'completed' ? (
                        <CheckCircle2 className="h-3 w-3 flex-shrink-0" />
                      ) : step.status === 'current' ? (
                        <Circle className="h-3 w-3 fill-primary text-primary/30 flex-shrink-0" />
                      ) : (
                        <Circle className="h-3 w-3 text-muted-foreground/50 flex-shrink-0" />
                      )}
                      <span className="text-xs font-medium">{index + 1}</span>
                    </div>
                    <span className="text-xs leading-tight break-words">{step.title}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6 relative">
        {/* Timeline connector line */}
        <div className="absolute top-8 bottom-0 left-2.5 w-0.5 bg-border z-0"></div>
        
        {/* Completed Steps Section */}
        <div className="space-y-4 relative z-10" id="completed-steps-section">
          <h3 className="font-medium flex items-center gap-2 text-green-700 dark:text-green-400 mb-6 pl-7 relative">
            <span className="absolute left-0 top-0 inline-flex items-center justify-center h-5 w-5 rounded-full bg-green-500 dark:bg-green-600 text-white">
              <CheckCircle2 className="h-3 w-3" />
            </span>
            Completed Steps
          </h3>
          
          <div className="space-y-4">
            {completedSteps.map(step => (
              <div id={step.id} key={step.id} className="relative">
                <TimelineStep
                  title={step.title}
                  date={format(step.date, "MMM dd, yyyy")}
                  assignedTo={step.completedBy}
                  completed={step.completed}
                  tasks={step.tasks}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Current Step Section */}
        <div className="space-y-4 relative z-10" id={currentStep.id}>
          <h3 className="font-medium flex items-center gap-2 text-primary mb-6 pl-7 relative">
            <span className="absolute left-0 top-0 inline-flex items-center justify-center h-5 w-5 rounded-full bg-primary text-primary-foreground">
              <Circle className="h-3 w-3 fill-primary-foreground text-primary-foreground" />
            </span>
            Current Step
          </h3>
          
          <TimelineCurrentStep step={currentStep} />
        </div>
        
        {/* Upcoming Steps Section */}
        <div className="space-y-4 relative z-10" id="upcoming-steps-section">
          <h3 
            className="font-medium flex items-center gap-2 cursor-pointer pl-7 relative"
            onClick={() => setIsUpcomingExpanded(!isUpcomingExpanded)}
          >
            <span className="absolute left-0 top-0 inline-flex items-center justify-center h-5 w-5 rounded-full border-2 border-muted-foreground/30 bg-background">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30"></span>
            </span>
            <span>Upcoming Steps</span>
            {isUpcomingExpanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
          </h3>
          
          <div className={cn("space-y-4", isUpcomingExpanded ? "block" : "hidden")}>
            {upcomingSteps.map((step, index) => (
              <div id={step.id} key={step.id} className="relative">
                <UpcomingStep
                  id={step.id}
                  title={step.title}
                  description={step.description}
                  estimatedDays={step.estimatedDays}
                  instructions={step.instructions}
                  stepNumber={completedSteps.length + 2 + index}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}