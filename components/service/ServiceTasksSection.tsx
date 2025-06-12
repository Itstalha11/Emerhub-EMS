"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormLabel } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { PlusIcon, Trash2Icon, ArrowUpIcon, ArrowDownIcon, Mail, ChevronRight } from "lucide-react";
import { StepType } from "./ServiceStepsSection";

export interface TaskType {
  id: string;
  title: string;
  description?: string;
  stepId: string;
  assignedTo?: string;
  duration?: number;
  order: number;
  emailTemplate?: string;
}

interface ServiceTasksSectionProps {
  steps: StepType[];
  tasks: TaskType[];
  setTasks: (tasks: TaskType[]) => void;
  currentStepId: string | null;
  setCurrentStepId: (id: string | null) => void;
  onSave: () => void;
  onBack: () => void;
}

export function ServiceTasksSection({ 
  steps, 
  tasks, 
  setTasks, 
  currentStepId, 
  setCurrentStepId,
  onSave,
  onBack
}: ServiceTasksSectionProps) {
  const [expandedEmailTemplates, setExpandedEmailTemplates] = useState<Record<string, boolean>>({});
  
  // Function to add a task to the current step
  const addTask = (stepId: string) => {
    const stepTasks = tasks.filter(task => task.stepId === stepId);
    const newTask = {
      id: `task-${Date.now()}`,
      title: `Task ${stepTasks.length + 1}`,
      description: "",
      stepId,
      assignedTo: "staff", // default assignment
      duration: 1, // default duration in days
      order: stepTasks.length + 1,
      emailTemplate: "", // default empty email template
    };
    setTasks([...tasks, newTask]);
  };

  // Function to update a task
  const updateTask = (updatedTask: TaskType) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  // Function to remove a task
  const removeTask = (taskId: string) => {
    const taskToRemove = tasks.find(task => task.id === taskId);
    if (!taskToRemove) return;
    
    const stepId = taskToRemove.stepId;
    
    // Remove the task
    const newTasks = tasks.filter(task => task.id !== taskId);
    
    // Update the order of remaining tasks in the same step
    const updatedTasks = newTasks.map(task => {
      if (task.stepId === stepId && task.order > taskToRemove.order) {
        return { ...task, order: task.order - 1 };
      }
      return task;
    });
    
    setTasks(updatedTasks);
  };
  
  // Function to move a task up in order
  const moveTaskUp = (taskId: string) => {
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex <= 0) return; // Already at the top
    
    const currentTask = tasks[taskIndex];
    const stepTasks = tasks.filter(task => task.stepId === currentTask.stepId)
      .sort((a, b) => a.order - b.order);
    
    const currentTaskStepIndex = stepTasks.findIndex(task => task.id === taskId);
    if (currentTaskStepIndex <= 0) return; // Already at the top of this step
    
    const prevTask = stepTasks[currentTaskStepIndex - 1];
    
    // Swap orders
    const newTasks = tasks.map(task => {
      if (task.id === currentTask.id) {
        return { ...task, order: prevTask.order };
      } else if (task.id === prevTask.id) {
        return { ...task, order: currentTask.order };
      }
      return task;
    });
    
    setTasks(newTasks);
  };
  
  // Function to move a task down in order
  const moveTaskDown = (taskId: string) => {
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex < 0) return;
    
    const currentTask = tasks[taskIndex];
    const stepTasks = tasks.filter(task => task.stepId === currentTask.stepId)
      .sort((a, b) => a.order - b.order);
    
    const currentTaskStepIndex = stepTasks.findIndex(task => task.id === taskId);
    if (currentTaskStepIndex >= stepTasks.length - 1) return; // Already at the bottom of this step
    
    const nextTask = stepTasks[currentTaskStepIndex + 1];
    
    // Swap orders
    const newTasks = tasks.map(task => {
      if (task.id === currentTask.id) {
        return { ...task, order: nextTask.order };
      } else if (task.id === nextTask.id) {
        return { ...task, order: currentTask.order };
      }
      return task;
    });
    
    setTasks(newTasks);
  };

  // Get tasks for the current step, sorted by order
  const getStepTasks = (stepId: string) => {
    return tasks
      .filter(task => task.stepId === stepId)
      .sort((a, b) => a.order - b.order);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Workflow Steps</CardTitle>
            <CardDescription className="text-xs">
              Click a step to manage its tasks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {steps.map((step, stepIndex) => (
              <div key={step.id}>
                <div 
                  className={`p-3 rounded-md border cursor-pointer transition-colors ${currentStepId === step.id ? 'bg-secondary border-primary' : 'bg-card hover:bg-accent/50'}`}
                  onClick={() => setCurrentStepId(step.id)}
                >
                  <div className="flex justify-between items-center">
                    <p className="font-medium">{step.title}</p>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        addTask(step.id);
                      }}
                      className="h-7 w-7 p-0"
                    >
                      <PlusIcon className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  
                  <div className="mt-2 pl-2 space-y-2">
                    {getStepTasks(step.id).map((task, index) => (
                      <div 
                        key={task.id} 
                        className="text-sm flex justify-between items-center py-1.5 px-2 rounded hover:bg-accent/50"
                      >
                        <span className="truncate text-xs">{task.title}</span>
                        <div className="flex items-center">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-6 w-6 p-0"
                            disabled={index === 0}
                            onClick={(e) => {
                              e.stopPropagation();
                              moveTaskUp(task.id);
                            }}
                          >
                            <ArrowUpIcon className="h-3 w-3" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-6 w-6 p-0"
                            disabled={index === getStepTasks(step.id).length - 1}
                            onClick={(e) => {
                              e.stopPropagation();
                              moveTaskDown(task.id);
                            }}
                          >
                            <ArrowDownIcon className="h-3 w-3" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-6 w-6 p-0 hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeTask(task.id);
                            }}
                          >
                            <Trash2Icon className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    {getStepTasks(step.id).length === 0 && (
                      <p className="text-xs text-muted-foreground px-2 py-1">No tasks added</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        {currentStepId && (
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">{steps.find(s => s.id === currentStepId)?.title}</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Manage tasks for this step
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {getStepTasks(currentStepId).length} tasks
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {getStepTasks(currentStepId).map((task, index) => (
                <div key={task.id} className={`${index !== 0 ? 'mt-4' : ''}`}>
                  <div className="border rounded-lg bg-card overflow-hidden">
                    <div className="p-4 space-y-4">
                    <div>
                      <FormLabel>Task Title</FormLabel>
                      <Input 
                        value={task.title}
                        onChange={(e) => updateTask({ ...task, title: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <FormLabel>Description</FormLabel>
                      <Textarea 
                        value={task.description || ''}
                        onChange={(e) => updateTask({ ...task, description: e.target.value })}
                        placeholder="Describe what this task involves..."
                        className="mt-1"
                        rows={2}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <FormLabel>Assigned To</FormLabel>
                        <Select
                          value={task.assignedTo || 'client'}
                          onValueChange={(value) => updateTask({ ...task, assignedTo: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Assigned To" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="client">Client</SelectItem>
                            <SelectItem value="staff">Emerhub Staff</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <FormLabel>Estimated Duration (days)</FormLabel>
                        <Input 
                          type="number"
                          value={task.duration || 1}
                          onChange={(e) => updateTask({ ...task, duration: parseInt(e.target.value) })}
                          className="mt-1"
                          min={1}
                        />
                      </div>
                    </div>
                    
                    <div className="border rounded-lg bg-card">
                      <button
                        type="button"
                        onClick={() => setExpandedEmailTemplates(prev => ({ ...prev, [task.id]: !prev[task.id] }))}
                        className="w-full px-4 py-3 border-b bg-muted/30 hover:bg-muted/50 transition-colors flex items-center justify-between"
                      >
                        <h4 className="text-sm font-medium flex items-center gap-2">
                          <Mail className="h-4 w-4 text-primary" />
                          Email Notification Template
                        </h4>
                        <ChevronRight className={`h-4 w-4 transition-transform ${expandedEmailTemplates[task.id] ? 'rotate-90' : ''}`} />
                      </button>
                      {expandedEmailTemplates[task.id] && (
                        <div className="p-4 space-y-4">
                          {/* Email Body */}
                          <div>
                            <FormLabel className="text-xs mb-1.5">Email Body</FormLabel>
                            <Textarea 
                              value={task.emailTemplate || ''}
                              onChange={(e) => updateTask({ ...task, emailTemplate: e.target.value })}
                              placeholder="Dear {client_name},&#10;&#10;Your task has been completed..."
                              rows={6}
                              className="font-mono text-sm"
                            />
                          </div>

                          {/* Available Merge Fields */}
                          <div>
                            <FormLabel className="text-xs mb-1.5">Click to insert merge fields:</FormLabel>
                            <div className="flex flex-wrap gap-1.5">
                              {[
                                { label: 'Client Name', value: '{client_name}' },
                                { label: 'Task Name', value: '{task_name}' },
                                { label: 'Service Name', value: '{service_name}' },
                                { label: 'Company Name', value: '{company_name}' },
                                { label: 'Due Date', value: '{due_date}' },
                                { label: 'Completed Date', value: '{completed_date}' },
                                { label: 'Staff Name', value: '{staff_name}' },
                                { label: 'Task Status', value: '{task_status}' },
                                { label: 'Next Steps', value: '{next_steps}' }
                              ].map((field) => (
                                <button
                                  key={field.value}
                                  type="button"
                                  onClick={() => {
                                    const currentValue = task.emailTemplate || '';
                                    updateTask({ ...task, emailTemplate: currentValue + field.value });
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-secondary hover:bg-secondary/80 rounded-full transition-colors"
                                  title={field.value}
                                >
                                  <span>{field.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="text-xs text-muted-foreground bg-muted/30 rounded-md p-3">
                            <p className="flex items-start gap-1.5">
                              <span className="text-primary mt-0.5">ℹ</span>
                              This email will be automatically sent when the task is marked as completed. Click on merge fields above to insert them into your template.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    </div>
                    <div className="px-4 py-3 bg-muted/30 border-t flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">Task {index + 1} of {getStepTasks(currentStepId).length}</span>
                      <Button 
                        variant="ghost"
                        size="sm"
                        onClick={() => removeTask(task.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2Icon className="h-3.5 w-3.5 mr-1.5" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button 
                variant="outline" 
                className="w-full mt-4" 
                onClick={() => addTask(currentStepId)}
              >
                <PlusIcon className="h-3.5 w-3.5 mr-1.5" />
                Add New Task
              </Button>
            </CardContent>
          </Card>
        )}
        
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={onBack}
            size="sm"
          >
            ← Back to Steps
          </Button>
          <Button
            onClick={onSave}
            size="sm"
          >
            Save Service
          </Button>
        </div>
      </div>
    </div>
  );
}