"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormLabel } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlusIcon, Trash2Icon, ArrowUpIcon, ArrowDownIcon, InfoIcon } from "lucide-react";

export interface StepType {
  id: string;
  title: string;
  description?: string;
  instructions?: string;
  order: number;
}

interface ServiceStepsSectionProps {
  steps: StepType[];
  setSteps: (steps: StepType[]) => void;
  currentStepId: string | null;
  setCurrentStepId: (id: string | null) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ServiceStepsSection({ 
  steps, 
  setSteps, 
  currentStepId, 
  setCurrentStepId,
  onNext,
  onBack
}: ServiceStepsSectionProps) {
  
  // Function to add a new step
  const addStep = () => {
    const newStepId = `step-${Date.now()}`;
    const newStep = {
      id: newStepId,
      title: `Step ${steps.length + 1}`,
      description: "",
      instructions: "",
      order: steps.length + 1,
    };
    setSteps([...steps, newStep]);
    setCurrentStepId(newStepId);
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
    
    // Update current step selection
    if (currentStepId === stepId) {
      setCurrentStepId(updatedSteps.length > 0 ? updatedSteps[0].id : null);
    }
  };
  
  // Function to move a step up in order
  const moveStepUp = (stepId: string) => {
    const stepIndex = steps.findIndex(step => step.id === stepId);
    if (stepIndex <= 0) return; // Already at the top
    
    const newSteps = [...steps];
    const currentOrder = newSteps[stepIndex].order;
    const prevOrder = newSteps[stepIndex - 1].order;
    
    // Swap orders
    newSteps[stepIndex].order = prevOrder;
    newSteps[stepIndex - 1].order = currentOrder;
    
    // Sort by order
    setSteps([...newSteps].sort((a, b) => a.order - b.order));
  };
  
  // Function to move a step down in order
  const moveStepDown = (stepId: string) => {
    const stepIndex = steps.findIndex(step => step.id === stepId);
    if (stepIndex >= steps.length - 1) return; // Already at the bottom
    
    const newSteps = [...steps];
    const currentOrder = newSteps[stepIndex].order;
    const nextOrder = newSteps[stepIndex + 1].order;
    
    // Swap orders
    newSteps[stepIndex].order = nextOrder;
    newSteps[stepIndex + 1].order = currentOrder;
    
    // Sort by order
    setSteps([...newSteps].sort((a, b) => a.order - b.order));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Service Steps</CardTitle>
            <CardDescription>
              Define the steps involved in this service.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div 
                  key={step.id} 
                  className={`p-3 rounded-md border flex flex-col cursor-pointer ${currentStepId === step.id ? 'bg-secondary' : ''}`}
                  onClick={() => setCurrentStepId(step.id)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{step.title}</p>
                      {step.description && (
                        <p className="text-sm text-muted-foreground truncate">{step.description}</p>
                      )}
                    </div>
                    <div className="flex items-center">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        disabled={index === 0}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveStepUp(step.id);
                        }}
                      >
                        <ArrowUpIcon className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        disabled={index === steps.length - 1}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveStepDown(step.id);
                        }}
                      >
                        <ArrowDownIcon className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={(e) => {
                          e.stopPropagation();
                          removeStep(step.id);
                        }}
                      >
                        <Trash2Icon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {/* Show indicator if step has instructions */}
                  {step.instructions && (
                    <div className="mt-1">
                      <span className="text-xs flex items-center text-blue-600">
                        <InfoIcon className="h-3 w-3 mr-1" />
                        Has instructions
                      </span>
                    </div>
                  )}
                </div>
              ))}
              
              <Button 
                variant="outline" 
                className="w-full mt-4" 
                onClick={addStep}
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                Add Step
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        {currentStepId ? (
          <Card>
            <CardHeader>
              <CardTitle>Step Details</CardTitle>
              <CardDescription>
                Configure the details for this step.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {steps.map(step => {
                if (step.id !== currentStepId) return null;
                
                return (
                  <div key={step.id} className="space-y-6">
                    <div>
                      <FormLabel>Step Title</FormLabel>
                      <Input 
                        value={step.title}
                        onChange={(e) => updateStep({ ...step, title: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <FormLabel>Description</FormLabel>
                      <Textarea 
                        value={step.description || ''}
                        onChange={(e) => updateStep({ ...step, description: e.target.value })}
                        placeholder="Describe what happens in this step..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                    
                    <div>
                      <FormLabel className="flex items-center">
                        <InfoIcon className="h-4 w-4 mr-1 text-blue-600" />
                        Step Instructions
                      </FormLabel>
                      <Textarea 
                        value={step.instructions || ''}
                        onChange={(e) => updateStep({ ...step, instructions: e.target.value })}
                        placeholder="Provide detailed instructions for team members..."
                        className="mt-1 border-blue-200"
                        rows={4}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        These instructions will be visible to team members during execution
                      </p>
                    </div>
                    
                    <div>
                      <FormLabel>Step Order</FormLabel>
                      <Input 
                        type="number"
                        value={step.order}
                        onChange={(e) => updateStep({ ...step, order: parseInt(e.target.value) })}
                        className="mt-1 w-20"
                        min={1}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center min-h-[300px] text-center p-6">
              <p className="text-muted-foreground mb-4">
                Select a step to edit its details or add a new step to get started.
              </p>
              <Button onClick={addStep}>
                <PlusIcon className="h-4 w-4 mr-2" />
                Add First Step
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end mt-6 space-x-4">
          <Button
            variant="outline"
            onClick={onBack}
          >
            Back to Details
          </Button>
          <Button
            onClick={onNext}
            disabled={steps.length === 0}
          >
            Next: Define Tasks
          </Button>
        </div>
      </div>
    </div>
  );
}