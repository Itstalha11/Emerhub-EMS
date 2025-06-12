"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, InfoIcon, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface UpcomingStepProps {
  id: string;
  title: string;
  description: string;
  estimatedDays: number;
  instructions?: string;
  stepNumber?: number;
}

export function UpcomingStep({ 
  id, 
  title, 
  description, 
  estimatedDays, 
  instructions,
  stepNumber
}: UpcomingStepProps) {
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
  
  // Determine urgency level based on estimated days
  const isUrgent = estimatedDays <= 3;
  const isModerate = estimatedDays > 3 && estimatedDays <= 7;

  return (
    <div className="border rounded-md bg-card overflow-hidden transition-all duration-200 hover:border-muted-foreground/30 hover:shadow-sm w-full">
      <div className="p-3">
        <div className="flex items-start justify-between w-full">
          <div className="flex items-start gap-3 w-full">
            <div className="mt-1 flex-shrink-0">
              <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                {stepNumber && <span className="text-xs text-muted-foreground">{stepNumber}</span>}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground">{title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
              
              <div className="flex flex-wrap items-center gap-4 mt-3">
                <div className={cn(
                  "flex items-center gap-1.5 text-sm",
                  isUrgent ? "text-red-600" : 
                  isModerate ? "text-amber-600" : "text-green-600"
                )}>
                  <Clock className="h-4 w-4 flex-shrink-0" />
                  <span className="font-medium">
                    {estimatedDays} {estimatedDays === 1 ? 'day' : 'days'}
                  </span>
                </div>
                
                {isUrgent && (
                  <div className="flex items-center gap-1.5 text-sm text-red-600">
                    <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                    <span className="font-medium">Time sensitive</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {instructions && (
          <div className="mt-3 ml-8">
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => setIsInstructionsOpen(!isInstructionsOpen)}
            >
              <InfoIcon className="h-3.5 w-3.5 mr-1" />
              <span>View Instructions</span>
              {isInstructionsOpen ? (
                <ChevronDown className="h-3.5 w-3.5 ml-1" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 ml-1" />
              )}
            </Button>
            
            <div className={cn(
              "mt-2 text-sm text-muted-foreground bg-muted p-3 rounded-md border border-border",
              isInstructionsOpen ? "block" : "hidden"
            )}>
              {instructions}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}