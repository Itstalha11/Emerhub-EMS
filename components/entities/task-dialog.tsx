"use client";

import { useState } from 'react';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { formatDate, getStatusBadgeClass, getStatusBadgeVariant } from '@/lib/utils';

interface ComplianceItem {
  id: string;
  name: string;
  dueDate: string;
  status: string;
  priority: string;
  service?: string;
  description?: string;
}

interface TaskDialogProps {
  task: ComplianceItem;
  trigger: React.ReactNode;
}

export function TaskDialog({ task, trigger }: TaskDialogProps) {
  const [emailNotification, setEmailNotification] = useState(true);

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader className="pb-2">
          <div className="flex flex-col gap-1">
            <DialogTitle className="text-lg font-semibold">{task.name}</DialogTitle>
          </div>
        </DialogHeader>

        {/* Notes section moved to the top */}
        <div className="py-2 border-b space-y-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1 text-sm">
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5 h-4 w-4 text-muted-foreground"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
                Assigned to: <span className="text-primary ml-1">Client</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5 h-4 w-4 text-muted-foreground"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
                Duration: 1 day
              </span>
              <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50">
                In Progress
              </Badge>
            </div>
          </div>
        </div>

        <div className="py-2">
          <h3 className="text-base font-medium mb-2">Notes</h3>
          <div className="text-gray-800 text-sm">
            {task.description || "No notes available for this task."}
          </div>
        </div>


        <div className="py-4">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-base font-medium">Required Data</h3>
              <Textarea 
                placeholder="Enter required information..." 
                className="min-h-[100px]"
              />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-base font-medium">Required Files</h3>
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <div className="flex flex-col items-center justify-center gap-1">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <p className="text-sm font-medium">Click to upload or drag and drop files</p>
                  <p className="text-xs text-muted-foreground">PDF, DOCX, XLSX (max. 10MB per file)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="notification" 
                checked={emailNotification}
                onCheckedChange={(checked) => setEmailNotification(!!checked)} 
              />
              <label
                htmlFor="notification"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Send email notification to stakeholders
              </label>
            </div>

            <div className="flex justify-end">
              <Button type="submit">Submit Data</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}