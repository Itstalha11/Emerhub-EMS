"use client";

import { Button } from "@/components/ui/button";
import { Layers, PlusIcon } from "lucide-react";

interface ServiceEmptyStateProps {
  addStep: () => void;
}

export function ServiceEmptyState({ addStep }: ServiceEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed rounded-lg">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <Layers className="h-8 w-8 text-primary" />
      </div>
      <h3 className="text-xl font-medium mb-2">No Steps Defined</h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        This service doesn't have any steps defined yet. Add your first step to start building your service workflow.
      </p>
      <Button onClick={addStep} size="lg" className="px-5">
        <PlusIcon className="h-5 w-5 mr-2" />
        Add First Step
      </Button>
    </div>
  );
}