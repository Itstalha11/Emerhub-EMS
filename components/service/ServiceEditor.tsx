"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SaveIcon, ChevronLeftIcon, Settings, Workflow, Activity, Calendar, Users } from "lucide-react";
import Link from "next/link";
import { ServiceBasicDetailsSection, ServiceBasicFormValues } from "./ServiceBasicDetailsSection";
import { ServiceScheduleSection, ServiceScheduleFormValues } from "./ServiceScheduleSection";
import { ServiceClientVisibilitySection, ServiceClientVisibilityFormValues } from "./ServiceClientVisibilitySection";
import { StepType } from "./ServiceStepsSection";
import { TaskType } from "./ServiceTasksSection";
import { ServiceActivitySection } from "./ServiceActivitySection";
import { Card, CardContent } from "@/components/ui/card";
import { ServiceWorkflowHeader } from "./ServiceWorkflowHeader";
import { ServiceTimeline } from "./ServiceTimeline";
import { ServiceModernFlow } from "./ServiceModernFlow";
import { ServiceEmptyState } from "./ServiceEmptyState";

// Extended TaskType interface to include taskType and applicationCategory
interface ExtendedTaskType extends TaskType {
  taskType?: "generic" | "application";
  applicationCategory?: string;
  emailNotificationBody?: string;
}

interface ServiceEditorProps {
  service: any;
  initialSteps: StepType[];
  initialTasks: TaskType[];
}

export function ServiceEditor({ service, initialSteps, initialTasks }: ServiceEditorProps) {
  const [steps, setSteps] = useState<StepType[]>(initialSteps || []);
  const [tasks, setTasks] = useState<ExtendedTaskType[]>(initialTasks || []);
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({});
  const [editingSteps, setEditingSteps] = useState<Record<string, boolean>>({});
  const [expandedTasks, setExpandedTasks] = useState<Record<string, boolean>>({});
  const [showAllSteps, setShowAllSteps] = useState(false);
  const [isAddingStep, setIsAddingStep] = useState(false);
  
  // Toggle step expansion
  const toggleStep = (stepId: string) => {
    setExpandedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };
  
  // Toggle edit mode for a step
  const toggleEditStep = (stepId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    setEditingSteps(prev => {
      const newState = { ...prev };
      newState[stepId] = !newState[stepId];
      
      // When enabling edit mode, ensure the step is expanded
      if (!prev[stepId]) {
        setExpandedSteps(expandedState => ({
          ...expandedState,
          [stepId]: true
        }));
      }
      
      return newState;
    });
  };
  
  // Toggle task expansion
  const toggleTask = (taskId: string) => {
    setExpandedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };
  
  // Toggle all steps
  const toggleAllSteps = () => {
    const newState = !showAllSteps;
    setShowAllSteps(newState);
    
    // Set all steps to the new state
    const newExpandedSteps = steps.reduce(
      (acc, step) => ({ ...acc, [step.id]: newState }),
      {}
    );
    setExpandedSteps(newExpandedSteps);
  };
  
  // Handle form submission for basic service details
  const handleBasicDetailsSubmit = (data: ServiceBasicFormValues) => {
    console.log("Basic details updated:", data);
    // In a real app, you would save this data to your backend
  };

  // Handle form submission for service schedule
  const handleScheduleSubmit = (data: ServiceScheduleFormValues) => {
    console.log("Schedule updated:", data);
    // In a real app, you would save this data to your backend
  };

  // Handle form submission for client visibility
  const handleClientVisibilitySubmit = (data: ServiceClientVisibilityFormValues) => {
    console.log("Client visibility updated:", data);
    // In a real app, you would save this data to your backend
  };
  
  // Handle saving the entire service
  const handleSaveService = () => {
    const serviceData = {
      id: service.id,
      // Include service details
      name: service.name,
      market: service.market,
      description: service.description,
      // Include steps and tasks
      steps: steps,
      tasks: tasks,
    };
    
    console.log("Saving complete service data:", serviceData);
    // Here you would typically send this data to your API
    alert("Service updated successfully!");
  };

  // Function to add a new step
  const addStep = () => {
    setIsAddingStep(true);
    
    const newStepId = `step-${Date.now()}`;
    const newStep = {
      id: newStepId,
      title: `Step ${steps.length + 1}`,
      description: "",
      instructions: "",
      order: steps.length + 1,
    };
    setSteps([...steps, newStep]);
    
    // Auto-expand the new step and set it to edit mode
    setExpandedSteps(prev => ({
      ...prev,
      [newStepId]: true
    }));
    
    setEditingSteps(prev => ({
      ...prev,
      [newStepId]: true
    }));
  };

  // Function to update a step
  const updateStep = (updatedStep: StepType) => {
    setSteps(steps.map(step => step.id === updatedStep.id ? updatedStep : step));
  };

  // Function to remove a step
  const removeStep = (stepId: string) => {
    // Remove the step
    const newSteps = steps.filter(step => step.id !== stepId);
    
    // Update the order of remaining steps
    const updatedSteps = newSteps.map((step, index) => ({
      ...step,
      order: index + 1
    }));
    
    setSteps(updatedSteps);
    
    // Remove all tasks associated with this step
    setTasks(tasks.filter(task => task.stepId !== stepId));
    
    // Remove the step from expanded steps state
    const { [stepId]: _, ...restExpandedSteps } = expandedSteps;
    setExpandedSteps(restExpandedSteps);
    
    // Remove the step from editing state
    const { [stepId]: __, ...restEditingSteps } = editingSteps;
    setEditingSteps(restEditingSteps);
  };

  // Function to move a step up or down
  const moveStep = (stepId: string, direction: 'up' | 'down') => {
    const stepIndex = steps.findIndex(step => step.id === stepId);
    if (direction === 'up' && stepIndex <= 0) return;
    if (direction === 'down' && stepIndex >= steps.length - 1) return;
    
    const newSteps = [...steps];
    const currentStep = newSteps[stepIndex];
    const adjacentStep = newSteps[direction === 'up' ? stepIndex - 1 : stepIndex + 1];
    
    // Swap positions
    newSteps[stepIndex] = adjacentStep;
    newSteps[direction === 'up' ? stepIndex - 1 : stepIndex + 1] = currentStep;
    
    // Update orders
    const updatedSteps = newSteps.map((step, idx) => ({
      ...step,
      order: idx + 1
    }));
    
    setSteps(updatedSteps);
  };

  // Function to add a task to a step
  const addTask = (stepId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    const stepTasks = tasks.filter(task => task.stepId === stepId);
    const newTask = {
      id: `task-${Date.now()}`,
      title: `Task ${stepTasks.length + 1}`,
      description: "",
      stepId,
      assignedTo: "client",
      duration: 1,
      order: stepTasks.length + 1,
      taskType: "generic" as const, // Default to generic task
    };
    setTasks([...tasks, newTask]);
    
    // Auto-expand the task's step if it's not already expanded
    setExpandedSteps(prev => ({
      ...prev,
      [stepId]: true
    }));
    
    // Ensure the step is in edit mode
    setEditingSteps(prev => ({
      ...prev,
      [stepId]: true
    }));
    
    // Auto-expand the new task
    setExpandedTasks(prev => ({
      ...prev,
      [newTask.id]: true
    }));
  };

  // Function to update a task
  const updateTask = (updatedTask: ExtendedTaskType) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  // Function to remove a task
  const removeTask = (taskId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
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
    
    // Remove the task from expanded tasks state
    const { [taskId]: _, ...restExpandedTasks } = expandedTasks;
    setExpandedTasks(restExpandedTasks);
  };

  // Function to move a task up or down
  const moveTask = (taskId: string, direction: 'up' | 'down', e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex < 0) return;
    
    const currentTask = tasks[taskIndex];
    const stepTasks = tasks.filter(task => task.stepId === currentTask.stepId)
      .sort((a, b) => a.order - b.order);
    
    const currentTaskStepIndex = stepTasks.findIndex(task => task.id === taskId);
    if (direction === 'up' && currentTaskStepIndex <= 0) return; 
    if (direction === 'down' && currentTaskStepIndex >= stepTasks.length - 1) return;
    
    const adjacentTask = stepTasks[direction === 'up' ? currentTaskStepIndex - 1 : currentTaskStepIndex + 1];
    
    // Swap orders
    const newTasks = tasks.map(task => {
      if (task.id === currentTask.id) {
        return { ...task, order: adjacentTask.order };
      } else if (task.id === adjacentTask.id) {
        return { ...task, order: currentTask.order };
      }
      return task;
    });
    
    setTasks(newTasks);
  };

  // Get tasks for a step, sorted by order
  const getStepTasks = (stepId: string) => {
    return tasks
      .filter(task => task.stepId === stepId)
      .sort((a, b) => a.order - b.order);
  };

  // Calculate total service duration
  const calculateTotalDuration = () => {
    return tasks.reduce((total, task) => total + (task.duration || 1), 0);
  };

  // Calculate total steps and tasks
  const getTotalCounts = () => {
    return {
      steps: steps.length,
      tasks: tasks.length
    };
  };
  
  // Stats for the header component
  const serviceStats = {
    steps: getTotalCounts().steps,
    tasks: getTotalCounts().tasks,
    duration: calculateTotalDuration()
  };

  return (
    <Tabs defaultValue="details" className="space-y-6">
      <TabsList className="bg-transparent p-0 h-auto border-b border-gray-200 w-auto gap-6">
        <TabsTrigger 
          value="details" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-800 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-gray-800 data-[state=active]:font-medium flex items-center gap-2"
        >
          <Settings className="h-4 w-4" />
          Service Details
        </TabsTrigger>
        <TabsTrigger 
          value="schedule" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-800 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-gray-800 data-[state=active]:font-medium flex items-center gap-2"
        >
          <Calendar className="h-4 w-4" />
          Schedule
        </TabsTrigger>
        <TabsTrigger 
          value="visibility" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-800 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-gray-800 data-[state=active]:font-medium flex items-center gap-2"
        >
          <Users className="h-4 w-4" />
          Client Visibility
        </TabsTrigger>
        <TabsTrigger 
          value="workflow" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-800 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-gray-800 data-[state=active]:font-medium flex items-center gap-2"
        >
          <Workflow className="h-4 w-4" />
          Workflow & Steps
        </TabsTrigger>
        <TabsTrigger 
          value="activity" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-800 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-gray-800 data-[state=active]:font-medium flex items-center gap-2"
        >
          <Activity className="h-4 w-4" />
          Activity Log
        </TabsTrigger>
      </TabsList>

      <TabsContent value="details" className="space-y-6">
        <ServiceBasicDetailsSection 
          service={service} 
          onSubmit={handleBasicDetailsSubmit}
        />
      </TabsContent>

      <TabsContent value="schedule" className="space-y-6">
        <ServiceScheduleSection 
          service={service} 
          onSubmit={handleScheduleSubmit}
        />
      </TabsContent>

      <TabsContent value="visibility" className="space-y-6">
        <ServiceClientVisibilitySection 
          service={service} 
          onSubmit={handleClientVisibilitySubmit}
        />
      </TabsContent>

      <TabsContent value="workflow" className="space-y-6">
        <Card className="overflow-hidden">
          <ServiceWorkflowHeader 
            stats={serviceStats}
            showAllSteps={showAllSteps}
            toggleAllSteps={toggleAllSteps}
          />
          
          <CardContent className="p-0">
            {steps.length === 0 ? (
              <div className="p-4 md:p-6">
                <ServiceEmptyState addStep={addStep} />
              </div>
            ) : (
              <ServiceModernFlow 
                steps={steps}
                tasks={tasks}
                expandedSteps={expandedSteps}
                editingSteps={editingSteps}
                expandedTasks={expandedTasks}
                addStep={addStep}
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
                getStepTasks={getStepTasks}
              />
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="activity" className="space-y-6">
        <ServiceActivitySection activities={[]} />
      </TabsContent>
    </Tabs>
  );
}