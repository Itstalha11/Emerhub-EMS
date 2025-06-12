"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  PlusIcon, 
  ClipboardList, 
  Clock, 
  Users, 
  ArrowDown,
  Edit,
  Settings,
  Trash2,
  ChevronUp,
  ChevronDown,
  CheckCircle,
  Circle,
  MoreHorizontal,
  Save,
  X,
  GripVertical,
  Mail,
  ChevronRight
} from "lucide-react";
import { StepType } from "./ServiceStepsSection";
import { TaskType } from "./ServiceTasksSection";

interface ServiceModernFlowProps {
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

export function ServiceModernFlow({ 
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
}: ServiceModernFlowProps) {

  // Local editing state for steps
  const [editingStepData, setEditingStepData] = useState<Record<string, StepType>>({});
  
  // Local editing state for tasks
  const [editingTaskData, setEditingTaskData] = useState<Record<string, any>>({});
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  
  // Email template collapse state
  const [expandedEmailTemplates, setExpandedEmailTemplates] = useState<Record<string, boolean>>({});
  
  // Drag and drop state
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null);

  // Get step duration (sum of all task durations)
  const calculateStepDuration = (stepId: string) => {
    const stepTasks = getStepTasks(stepId);
    return stepTasks.reduce((total, task) => total + (task.duration || 1), 0);
  };

  // Handle step edit start
  const handleEditStep = (step: StepType) => {
    setEditingStepData({ ...editingStepData, [step.id]: { ...step } });
    toggleEditStep(step.id);
  };

  // Handle step edit save
  const handleSaveStep = (stepId: string) => {
    const updatedStep = editingStepData[stepId];
    if (updatedStep) {
      updateStep(updatedStep);
      toggleEditStep(stepId);
      setEditingStepData(prev => {
        const { [stepId]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  // Handle step edit cancel
  const handleCancelStepEdit = (stepId: string) => {
    toggleEditStep(stepId);
    setEditingStepData(prev => {
      const { [stepId]: _, ...rest } = prev;
      return rest;
    });
  };

  // Handle task edit start
  const handleEditTask = (task: any) => {
    setEditingTaskData({ ...editingTaskData, [task.id]: { ...task } });
    setEditingTaskId(task.id);
  };

  // Handle task edit save
  const handleSaveTask = (taskId: string) => {
    const updatedTask = editingTaskData[taskId];
    if (updatedTask) {
      updateTask(updatedTask);
      setEditingTaskId(null);
      setEditingTaskData(prev => {
        const { [taskId]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  // Handle task edit cancel
  const handleCancelTaskEdit = (taskId: string) => {
    setEditingTaskId(null);
    setEditingTaskData(prev => {
      const { [taskId]: _, ...rest } = prev;
      return rest;
    });
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', taskId);
  };

  const handleDragOver = (e: React.DragEvent, taskId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverTaskId(taskId);
  };

  const handleDragLeave = () => {
    setDragOverTaskId(null);
  };

  const handleDrop = (e: React.DragEvent, targetTaskId: string) => {
    e.preventDefault();
    
    if (!draggedTaskId || draggedTaskId === targetTaskId) {
      setDraggedTaskId(null);
      setDragOverTaskId(null);
      return;
    }

    // Find the tasks and their step
    const draggedTask = tasks.find(t => t.id === draggedTaskId);
    const targetTask = tasks.find(t => t.id === targetTaskId);
    
    if (!draggedTask || !targetTask || draggedTask.stepId !== targetTask.stepId) {
      setDraggedTaskId(null);
      setDragOverTaskId(null);
      return;
    }

    // Get all tasks in the same step
    const stepTasks = getStepTasks(draggedTask.stepId);
    const draggedIndex = stepTasks.findIndex(t => t.id === draggedTaskId);
    const targetIndex = stepTasks.findIndex(t => t.id === targetTaskId);

    if (draggedIndex === -1 || targetIndex === -1) {
      setDraggedTaskId(null);
      setDragOverTaskId(null);
      return;
    }

    // Reorder tasks by simulating move operations
    if (draggedIndex < targetIndex) {
      // Moving down
      for (let i = draggedIndex; i < targetIndex; i++) {
        moveTask(draggedTaskId, 'down');
      }
    } else {
      // Moving up
      for (let i = draggedIndex; i > targetIndex; i--) {
        moveTask(draggedTaskId, 'up');
      }
    }

    setDraggedTaskId(null);
    setDragOverTaskId(null);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverTaskId(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Timeline */}
      <div className="relative">
        {steps.map((step, index) => {
          const stepTasks = getStepTasks(step.id);
          const duration = calculateStepDuration(step.id);
          const isEditing = editingSteps[step.id];
          const editData = editingStepData[step.id] || step;

          return (
            <div key={step.id} className="relative">
              {/* Step Card */}
              <Card className={`relative border-2 transition-all duration-200 ${
                isEditing ? 'border-primary bg-primary/5' : 'hover:border-primary/20'
              }`}>
                <CardHeader className="pb-4">
                  {isEditing ? (
                    // Edit Mode
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="font-medium px-3 py-1">
                          Step {step.order || index + 1}
                        </Badge>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleSaveStep(step.id)}
                          >
                            <Save className="h-4 w-4 mr-1" />
                            Save
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleCancelStepEdit(step.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium">Step Title</label>
                          <Input
                            value={editData.title}
                            onChange={(e) => setEditingStepData(prev => ({
                              ...prev,
                              [step.id]: { ...editData, title: e.target.value }
                            }))}
                            placeholder="Enter step title"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Notes</label>
                          <Textarea
                            value={editData.description || ''}
                            onChange={(e) => setEditingStepData(prev => ({
                              ...prev,
                              [step.id]: { ...editData, description: e.target.value }
                            }))}
                            placeholder="Enter step notes"
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="font-medium px-3 py-1">
                            Step {step.order || index + 1}
                          </Badge>
                          <h3 className="text-lg font-semibold">{step.title}</h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditStep(step)}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeStep(step.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      {step.description && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {step.description}
                        </p>
                      )}
                    </div>
                  )}
                </CardHeader>

                <CardContent>
                  {/* Tasks Container */}
                  <div className="border rounded-lg bg-muted/30 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-sm">Tasks ({stepTasks.length})</h4>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => addTask(step.id, e)}
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Add Task
                      </Button>
                    </div>

                    {/* Task Timeline */}
                    <div className="space-y-0">
                      {stepTasks.length > 0 ? (
                        stepTasks.map((task, taskIndex) => {
                          const isTaskEditing = editingTaskId === task.id;
                          const taskEditData = editingTaskData[task.id] || task;
                          const isLastTask = taskIndex === stepTasks.length - 1;
                          const isDragging = draggedTaskId === task.id;
                          const isDragOver = dragOverTaskId === task.id;

                          return (
                            <div 
                              key={task.id} 
                              className={`relative pb-2 transition-all duration-200 ${
                                isDragging ? 'opacity-50 scale-95' : ''
                              } ${
                                isDragOver ? 'transform translate-y-1' : ''
                              }`}
                              draggable={!isTaskEditing}
                              onDragStart={(e) => handleDragStart(e, task.id)}
                              onDragOver={(e) => handleDragOver(e, task.id)}
                              onDragLeave={handleDragLeave}
                              onDrop={(e) => handleDrop(e, task.id)}
                              onDragEnd={handleDragEnd}
                            >
                              {/* Task Item */}
                              <div className="relative flex items-start gap-3">
                                {/* Timeline Column */}
                                <div className="relative flex flex-col items-center pt-2 w-6">
                                  {/* Timeline Dot */}
                                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-medium relative z-10">
                                    {taskIndex + 1}
                                  </div>
                                  
                                  {/* Timeline Line - connecting to next task */}
                                  {!isLastTask && (
                                    <div className="w-0.5 bg-gray-300 flex-1 mt-1 min-h-[20px]"></div>
                                  )}
                                </div>

                                {/* Task Content */}
                                <div 
                                  className={`flex-1 p-3 bg-background border rounded-md transition-colors ${
                                    isTaskEditing ? 'border-primary bg-primary/5' : 'hover:border-primary/30'
                                  }`}
                                >
                              {isTaskEditing ? (
                                // Task Edit Mode
                                <div className="space-y-3">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                      <label className="text-xs font-medium text-muted-foreground">Task Title</label>
                                      <Input
                                        value={taskEditData.title}
                                        onChange={(e) => setEditingTaskData(prev => ({
                                          ...prev,
                                          [task.id]: { ...taskEditData, title: e.target.value }
                                        }))}
                                        placeholder="Enter task title"
                                        className="mt-1"
                                      />
                                    </div>
                                    <div>
                                      <label className="text-xs font-medium text-muted-foreground">Duration (days)</label>
                                      <Input
                                        type="number"
                                        value={taskEditData.duration || 1}
                                        onChange={(e) => setEditingTaskData(prev => ({
                                          ...prev,
                                          [task.id]: { ...taskEditData, duration: parseInt(e.target.value) || 1 }
                                        }))}
                                        min="1"
                                        className="mt-1"
                                      />
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                      <label className="text-xs font-medium text-muted-foreground">Assigned To</label>
                                      <Select 
                                        value={taskEditData.assignedTo || 'client'} 
                                        onValueChange={(value) => setEditingTaskData(prev => ({
                                          ...prev,
                                          [task.id]: { ...taskEditData, assignedTo: value }
                                        }))}
                                      >
                                        <SelectTrigger className="mt-1">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="client">Client</SelectItem>
                                          <SelectItem value="staff">Emerhub Staff</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="text-xs font-medium text-muted-foreground">Notes</label>
                                    <Textarea
                                      value={taskEditData.description || ''}
                                      onChange={(e) => setEditingTaskData(prev => ({
                                        ...prev,
                                        [task.id]: { ...taskEditData, description: e.target.value }
                                      }))}
                                      placeholder="Enter task notes"
                                      rows={2}
                                      className="mt-1"
                                    />
                                  </div>
                                  <div className="space-y-3">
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
                                            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                                              Email Body
                                            </label>
                                            <Textarea
                                              value={taskEditData.emailTemplate || ''}
                                              onChange={(e) => setEditingTaskData(prev => ({
                                                ...prev,
                                                [task.id]: { ...taskEditData, emailTemplate: e.target.value }
                                              }))}
                                              placeholder="Dear {client_name},&#10;&#10;Your task has been completed..."
                                              rows={6}
                                              className="font-mono text-sm"
                                            />
                                          </div>

                                          {/* Available Merge Fields */}
                                          <div>
                                            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                                              Click to insert merge fields:
                                            </label>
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
                                                    const textarea = document.querySelector(`textarea[value="${taskEditData.emailTemplate || ''}"]`) as HTMLTextAreaElement;
                                                    if (textarea) {
                                                      const start = textarea.selectionStart;
                                                      const end = textarea.selectionEnd;
                                                      const currentValue = taskEditData.emailTemplate || '';
                                                      const newValue = currentValue.substring(0, start) + field.value + currentValue.substring(end);
                                                      setEditingTaskData(prev => ({
                                                        ...prev,
                                                        [task.id]: { ...taskEditData, emailTemplate: newValue }
                                                      }));
                                                    }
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
                                  
                                  {/* Action Buttons */}
                                  <div className="flex items-center justify-end gap-2 pt-3">
                                    <Button 
                                      variant="ghost" 
                                      size="sm"
                                      onClick={() => handleCancelTaskEdit(task.id)}
                                    >
                                      <X className="h-3 w-3" />
                                    </Button>
                                    <Button 
                                      variant="outline" 
                                      size="sm"
                                      onClick={() => handleSaveTask(task.id)}
                                    >
                                      <Save className="h-3 w-3 mr-1" />
                                      Save
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                // Task View Mode
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2 flex-1">
                                    {/* Drag Handle */}
                                    <div className="cursor-grab active:cursor-grabbing opacity-40 hover:opacity-70 transition-opacity">
                                      <GripVertical className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{task.title}</p>
                                      {task.description && (
                                        <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Badge variant="outline" className="text-xs">
                                      {task.duration || 1} day{(task.duration || 1) !== 1 ? 's' : ''}
                                    </Badge>
                                    <span className="capitalize">{task.assignedTo || 'Unassigned'}</span>
                                    <div className="flex items-center gap-1">
                                      {/* Task position controls */}
                                      {taskIndex > 0 && (
                                        <Button 
                                          variant="ghost" 
                                          size="sm"
                                          onClick={(e) => moveTask(task.id, 'up', e)}
                                          className="h-6 w-6 p-0"
                                          title="Move task up"
                                        >
                                          <ChevronUp className="h-3.5 w-3.5" />
                                        </Button>
                                      )}
                                      {taskIndex < stepTasks.length - 1 && (
                                        <Button 
                                          variant="ghost" 
                                          size="sm"
                                          onClick={(e) => moveTask(task.id, 'down', e)}
                                          className="h-6 w-6 p-0"
                                          title="Move task down"
                                        >
                                          <ChevronDown className="h-3.5 w-3.5" />
                                        </Button>
                                      )}
                                      <Button 
                                        variant="ghost" 
                                        size="sm"
                                        onClick={() => handleEditTask(task)}
                                        className="h-6 w-6 p-0"
                                        title="Edit task"
                                      >
                                        <Edit className="h-3.5 w-3.5" />
                                      </Button>
                                      <Button 
                                        variant="ghost" 
                                        size="sm"
                                        onClick={(e) => removeTask(task.id, e)}
                                        className="h-6 w-6 p-0 hover:text-destructive"
                                        title="Delete task"
                                      >
                                        <X className="h-3.5 w-3.5" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )}
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          <ClipboardList className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No tasks added yet</p>
                          <p className="text-xs">Click "Add Task" to get started</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step Summary */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <ClipboardList className="h-4 w-4" />
                        {stepTasks.length} task{stepTasks.length !== 1 ? 's' : ''}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {duration} day{duration !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {index > 0 && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => moveStep(step.id, 'up')}
                        >
                          <ChevronUp className="h-4 w-4" />
                        </Button>
                      )}
                      {index < steps.length - 1 && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => moveStep(step.id, 'down')}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className="flex flex-col items-center">
                    <ArrowDown className="h-6 w-6 text-primary" />
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Add Step Button */}
        <div className="flex justify-center pt-6">
          <Card 
            className="border-2 border-dashed border-gray-300 hover:border-primary/50 transition-all duration-200 cursor-pointer w-full max-w-md" 
            onClick={addStep}
          >
            <CardContent className="flex flex-col items-center justify-center py-8 text-gray-500 hover:text-primary transition-colors">
              <PlusIcon className="h-8 w-8 mb-2" />
              <span className="text-sm font-medium">Add New Step</span>
              <span className="text-xs text-center">Create another step in the workflow</span>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}