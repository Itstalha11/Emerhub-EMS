"use client";

import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  ClipboardList, 
  Eye, 
  EyeOff, 
  GanttChartSquare, 
  Layers
} from "lucide-react";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ServiceStats {
  steps: number;
  tasks: number;
  duration: number;
}

interface ServiceWorkflowHeaderProps {
  stats: ServiceStats;
  showAllSteps: boolean;
  toggleAllSteps: () => void;
}

export function ServiceWorkflowHeader({ 
  stats, 
  showAllSteps, 
  toggleAllSteps 
}: ServiceWorkflowHeaderProps) {
  return (
    <CardHeader className="border-b">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-semibold flex items-center gap-2">
            <GanttChartSquare className="h-5 w-5 text-primary" />
            Service Workflow Template
          </CardTitle>
          <CardDescription>
            Define the steps and tasks required to complete this service
          </CardDescription>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Stats badges */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Layers className="h-4 w-4" />
              <span className="font-medium">{stats.steps}</span>
              <span>steps</span>
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="flex items-center gap-1">
              <ClipboardList className="h-4 w-4" />
              <span className="font-medium">{stats.tasks}</span>
              <span>tasks</span>
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span className="font-medium">{stats.duration}</span>
              <span>days</span>
            </span>
          </div>
          
          <div className="h-4 w-px bg-border" />
          
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAllSteps}
          >
            {showAllSteps ? (
              <>
                <EyeOff className="h-4 w-4 mr-2" />
                Collapse All
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                Expand All
              </>
            )}
          </Button>
        </div>
      </div>
    </CardHeader>
  );
}