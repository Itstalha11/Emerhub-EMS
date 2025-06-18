"use client";

import { cn } from "@/lib/utils";

interface UpcomingStepProps {
  id: string;
  title: string;
  description: string;
  stepNumber?: number;
}

export function UpcomingStep({ 
  id, 
  title, 
  description, 
  stepNumber
}: UpcomingStepProps) {
  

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
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}