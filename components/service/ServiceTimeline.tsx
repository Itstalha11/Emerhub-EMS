"use client";

import { Button } from "@/components/ui/button";
import { Layers, PlusIcon } from "lucide-react";
import { StepType } from "./ServiceStepsSection";
import { ServiceStep } from "./ServiceStep";
import { TaskType } from "./ServiceTasksSection";

interface ServiceTimelineProps {
  steps: StepType[];
  tasks: (TaskType & {
    taskType?: "generic" | "application";
    applicationCategory?: string;
  })[];
  expandedSteps: Record<string, boolean>;
  editingSteps: Record<string, boolean>;
  expandedTasks: Record<string, boolean>;
  addStep: () => void;
  toggleStep: (stepId: string) => void;
  toggleEditStep: (stepId: string, e?: React.MouseEvent) => void;
  updateStep: (updatedStep: StepType) => void;
  removeStep: (stepId: string) => void;
  moveStep: (stepId: string, direction: 'up' | 'down') => void;
  addTask: (stepId: string, e?: React.MouseEvent) => void;
  toggleTask: (taskId: string) => void;
  updateTask: (updatedTask: any) => void;
  removeTask: (taskId: string, e?: React.MouseEvent) => void;
  moveTask: (taskId: string, direction: 'up' | 'down', e?: React.MouseEvent) => void;
  getStepTasks: (stepId: string) => any[];
}

export function ServiceTimeline({ 
  steps,
  tasks,
  expandedSteps,
  editingSteps,
  expandedTasks,
  addStep,
  toggleStep,
  toggleEditStep,
  updateStep,
  removeStep,
  moveStep,
  addTask,
  toggleTask,
  updateTask,
  removeTask,
  moveTask,
  getStepTasks
}: ServiceTimelineProps) {
  return (
    <div className="relative">
      {/* Timeline without connector - each step will handle its own vertical line */}
      <div className="relative px-8 pb-4">
        {steps.map((step, stepIndex) => (
          <ServiceStep
            key={step.id}
            step={step}
            stepIndex={stepIndex}
            isExpanded={!!expandedSteps[step.id]}
            isEditing={!!editingSteps[step.id]}
            stepTasks={getStepTasks(step.id)}
            totalSteps={steps.length}
            toggleStep={toggleStep}
            toggleEditStep={toggleEditStep}
            updateStep={updateStep}
            removeStep={removeStep}
            moveStep={moveStep}
            addTask={addTask}
            toggleTask={toggleTask}
            updateTask={updateTask}
            removeTask={removeTask}
            moveTask={moveTask}
            expandedTasks={expandedTasks}
          />
        ))}

        {/* Add step button at the end of timeline */}
        <div className="relative pt-2">
          <div className="absolute left-0 top-2.5 transform -translate-x-1/2 flex items-center justify-center">
            <Button
              variant="outline" 
              size="icon"
              onClick={addStep}
              className="w-8 h-8 rounded-full border-dashed border-primary/40 bg-background z-10 hover:bg-muted hover:border-primary/60 transition-all duration-150"
            >
              <PlusIcon className="h-4 w-4 text-primary" />
            </Button>
          </div>
          <div className="ml-8 py-2 text-muted-foreground text-sm">
            Add another step to the workflow
          </div>
        </div>
      </div>
    </div>
  );
}