"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon, 
  ArrowUpIcon, 
  Clock, 
  ChevronRight, 
  PencilIcon, 
  PlusIcon, 
  Trash2Icon, 
  CheckIcon,
  Eye,
  EyeOff,
  Mail,
  FileText,
  AlertTriangle,
  InfoIcon
} from "lucide-react";
import { StepType } from "./ServiceStepsSection";
import { StepTask } from "./StepTask";
import { TaskType } from "./ServiceTasksSection";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface ServiceStepProps {
  step: StepType;
  stepIndex: number;
  isExpanded: boolean;
  isEditing: boolean;
  stepTasks: (TaskType & {
    taskType?: "generic" | "application";
    applicationCategory?: string;
    emailNotificationBody?: string;
  })[];
  totalSteps: number;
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
  expandedTasks: Record<string, boolean>;
}

export function ServiceStep({
  step,
  stepIndex,
  isExpanded,
  isEditing,
  stepTasks,
  totalSteps,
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
  expandedTasks
}: ServiceStepProps) {
  const stepDuration = stepTasks.reduce((total, task) => total + (task.duration || 1), 0);
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  
  return (
    <div className="relative mb-3 last:mb-0">
      {/* Timeline node - smaller and more refined */}
      <div className="absolute left-0 top-3 transform -translate-x-1/2 flex items-center justify-center z-20">
        <div className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium",
          isEditing 
            ? "bg-primary text-primary-foreground ring-2 ring-background" 
            : "bg-background border-2 border-primary text-primary"
        )}>
          {stepIndex + 1}
        </div>
      </div>
      
      {/* Vertical line that connects to the card */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary/30"></div>
      
      {/* Step content with refined styling */}
      <div className={cn(
        "ml-8 bg-background border rounded-md overflow-hidden transition-all",
        isEditing ? "border-primary/20" : "border-border"
      )}>
        {isEditing ? (
          /* Editing mode header - cleaner design */
          <div className="px-4 py-3 border-b bg-primary/5 flex justify-between items-center">
            <div className="flex-1 min-w-0">
              <Input 
                value={step.title}
                onChange={(e) => updateStep({ ...step, title: e.target.value })}
                className="font-medium text-sm border-none shadow-none focus-visible:ring-1 p-0 h-auto bg-transparent max-w-full"
              />
            </div>
            <div className="flex items-center gap-1.5 ml-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="text-primary border-primary/20 hover:bg-primary/5 h-7 px-2 text-xs"
                onClick={(e) => toggleEditStep(step.id, e)}
              >
                <CheckIcon className="mr-1 h-3.5 w-3.5" />
                Done
              </Button>
            </div>
          </div>
        ) : (
          /* View mode header - cleaner, more minimal */
          <div className="px-4 py-3 border-b">
            <h3 className="text-base font-medium">{step.title}</h3>
            <div className="flex items-center justify-end">
              <div className="flex items-center text-xs text-muted-foreground font-medium">
                <Clock className="h-3.5 w-3.5 mr-1" />
                <span>{stepDuration} days</span>
              </div>
            </div>
              <div className="">
                {isExpanded ? (<div className="text-grey-800 text-sm"></div>): (
            <div className="text-sm text-foreground">{step.instructions}</div>
            )}
            </div>
          </div>
        )}
        
        {/* Task list area - simplified and more elegant */}
        {isEditing && isExpanded ? (
          <div className="p-4 space-y-4 bg-muted/50 border-t">
            {/* Instructions in edit mode */}
            <div>
              <Label className="text-xs font-medium mb-1 block text-muted-foreground flex items-center">
                <InfoIcon className="h-3.5 w-3.5 mr-1 text-primary" />
                Step Instructions
              </Label>
              <Textarea 
                value={step.instructions || ''}
                onChange={(e) => updateStep({ ...step, instructions: e.target.value })}
                placeholder="Provide detailed instructions for team members..."
                className="resize-none bg-background text-xs"
                rows={3}
              />
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Instructions will be shown to team members during execution
              </p>
            </div>
            
            {/* Tasks in this step */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <h4 className="font-medium text-xs flex items-center text-muted-foreground">
                  Tasks 
                  {stepTasks.length > 0 && (
                    <Badge variant="outline" className="ml-2 text-[8px] h-3 bg-muted/50 px-1">
                      {stepTasks.length}
                    </Badge>
                  )}
                </h4>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={(e) => addTask(step.id, e)}
                  className="h-7 px-1.5 text-xs bg-background hover:bg-primary/5 border-primary/20 text-primary"
                >
                  <PlusIcon className="h-3.5 w-3.5 mr-1" />
                  Add Task
                </Button>
              </div>
              
              {stepTasks.length === 0 ? (
                <div className="text-center py-2 px-2 text-muted-foreground text-xs border border-dashed rounded-md bg-background">
                  No tasks defined for this step
                </div>
              ) : (
                <div className="space-y-1.5">
                  {stepTasks.map((task, taskIndex) => (
                    <StepTask
                      key={task.id}
                      task={task}
                      taskIndex={taskIndex}
                      isEditing={isEditing}
                      isExpanded={!!expandedTasks[task.id]}
                      totalTasks={stepTasks.length}
                      toggleTask={toggleTask}
                      updateTask={updateTask}
                      removeTask={removeTask}
                      moveTask={moveTask}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Step controls - More compact and subtle */}
            <div className="flex justify-end space-x-1 mt-2 pt-1.5 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => moveStep(step.id, 'up')}
                disabled={stepIndex === 0}
                className="h-7 text-xs px-1.5 text-muted-foreground"
              >
                <ArrowUpIcon className="mr-0.5 h-3.5 w-3.5" />
                Up
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => moveStep(step.id, 'down')}
                disabled={stepIndex === totalSteps - 1}
                className="h-7 text-xs px-1.5 text-muted-foreground"
              >
                <ArrowDownIcon className="mr-0.5 h-3.5 w-3.5" />
                Down
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeStep(step.id)}
                className="h-7 text-xs px-1.5 text-destructive hover:bg-destructive/10"
              >
                <Trash2Icon className="mr-0.5 h-3.5 w-3.5" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          /* View mode content with View Instructions button - more compact */
          isExpanded ? (
            <div className="px-4 py-3 bg-muted/30">
              {/* Show instructions in view mode when expanded */}
              {step.instructions && (
                <div className="mb-3 border bg-background rounded-md px-3 py-2">
                  <h4 className="text-xs font-medium text-primary flex items-center mb-1">
                    <InfoIcon className="h-3.5 w-3.5 mr-1" />
                    Instructions
                  </h4>
                  <p className="text-xs">{step.instructions}</p>
                </div>
              )}
              
              <div className="space-y-1.5">
                {stepTasks.length > 0 ? (
                  <div className="space-y-1">
                    <div className="bg-background border rounded-md p-2">
                      <div className="space-y-1">
                        {stepTasks.map((task, taskIndex) => (
                          <StepTask
                            key={task.id}
                            task={task}
                            taskIndex={taskIndex}
                            isEditing={false}
                            isExpanded={false}
                            totalTasks={stepTasks.length}
                            toggleTask={toggleTask}
                            updateTask={updateTask}
                            removeTask={removeTask}
                            moveTask={moveTask}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-1">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-muted-foreground hover:text-foreground h-7 px-1.5 text-xs"
                        onClick={() => toggleStep(step.id)}
                      >
                        <EyeOff className="mr-0.5 h-3.5 w-3.5" />
                        Hide
                      </Button>
                      
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary h-7 px-1.5 text-xs"
                        onClick={(e) => toggleEditStep(step.id, e)}
                      >
                        <PencilIcon className="mr-0.5 h-3.5 w-3.5" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div className="text-center py-1.5 px-2 text-muted-foreground text-xs">
                      No tasks defined
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-primary h-7 px-1.5 text-xs"
                      onClick={(e) => toggleEditStep(step.id, e)}
                    >
                      <PencilIcon className="mr-0.5 h-3.5 w-3.5" />
                      Edit
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="px-4 py-3 flex justify-between items-center">
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="flex items-center gap-1 text-primary h-7 text-xs px-1.5 hover:bg-primary/5"
                    onClick={() => toggleStep(step.id)}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Tasks
                    <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                  </Button>
                
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-muted-foreground h-7 px-1.5 text-xs"
                    onClick={(e) => toggleEditStep(step.id, e)}
                  >
                    <PencilIcon className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}