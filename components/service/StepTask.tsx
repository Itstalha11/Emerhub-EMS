"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ArrowDownIcon, ArrowUpIcon, Calendar, ChevronDownIcon, ChevronRightIcon, Trash2Icon, UserCircle2, Clock, CheckCircle2, AlertTriangle, ExternalLink, Mail, StickyNote } from "lucide-react";
import { TaskType } from "./ServiceTasksSection";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface StepTaskProps {
  task: TaskType & {
    taskType?: "generic" | "application";
    applicationCategory?: string;
    emailNotificationBody?: string;
    note?: string;
  };
  taskIndex: number;
  isEditing: boolean;
  isExpanded: boolean;
  totalTasks: number;
  toggleTask: (taskId: string) => void;
  updateTask: (updatedTask: any) => void;
  removeTask: (taskId: string, e?: React.MouseEvent) => void;
  moveTask: (taskId: string, direction: 'up' | 'down', e?: React.MouseEvent) => void;
}

export function StepTask({
  task,
  taskIndex,
  isEditing,
  isExpanded,
  totalTasks,
  toggleTask,
  updateTask,
  removeTask,
  moveTask
}: StepTaskProps) {
  const [showEmailField, setShowEmailField] = useState(!!task.emailNotificationBody);
  
  // Function to get assignment icon based on who it's assigned to
  const getAssignmentIcon = () => {
    switch(task.assignedTo) {
      case 'client':
        return <UserCircle2 className="h-3 w-3 text-blue-500" />;
      case 'emerhub_staff':
        return <CheckCircle2 className="h-3 w-3 text-green-500" />;
      case 'external_party':
        return <ExternalLink className="h-3 w-3 text-amber-500" />;
      default:
        return <UserCircle2 className="h-3 w-3 text-blue-500" />;
    }
  };
  
  // Get the assignment label
  const getAssignmentLabel = () => {
    switch(task.assignedTo) {
      case 'client':
        return 'Client';
      case 'emerhub_staff':
        return 'Emerhub';
      case 'external_party':
        return 'External';
      default:
        return 'Client';
    }
  };

  // Get the badge color based on assignment
  const getAssignmentBadgeClass = () => {
    switch(task.assignedTo) {
      case 'client':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'emerhub_staff':
        return 'bg-green-50 text-green-700 border-green-100';
      case 'external_party':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };
  
  // Toggle email notification field
  const toggleEmailField = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowEmailField(!showEmailField);
    if (!showEmailField && !task.emailNotificationBody) {
      updateTask({ 
        ...task, 
        emailNotificationBody: `Dear Client,

We need the following information for your ${task.title.toLowerCase()}:

* [Required document/information 1]
* [Required document/information 2]
* [Required document/information 3]

Please provide this at your earliest convenience through the client portal or by replying to this email.

Thank you,
Emerhub Team`
      });
    }
  };

  if (isEditing) {
    // Editing mode
    return (
      <div 
        key={task.id}
        className="border rounded-md transition-all duration-150 hover:border-primary/30 bg-white shadow-sm border-blue-100/70"
      >
        <div 
          className="px-3 py-2 border-b flex justify-between items-center cursor-pointer group border-b-blue-100/50"
          onClick={() => toggleTask(task.id)}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-medium bg-primary/10 text-primary">
              {taskIndex + 1}
            </div>
            <Input 
              value={task.title}
              onChange={(e) => updateTask({ ...task, title: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              className="font-medium border-none shadow-none focus-visible:ring-1 p-0 h-auto text-xs bg-transparent max-w-full"
            />
          </div>
          
          <div className="flex items-center gap-1.5">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="h-4 w-4 flex items-center justify-center text-[9px]">
                    {getAssignmentIcon()}
                  </div>
                </TooltipTrigger>
                <TooltipContent side="left" className="text-xs">
                  Assigned to: {getAssignmentLabel()}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <div className="flex items-center text-[9px] text-primary/80">
              <Clock className="h-2.5 w-2.5 mr-0.5" />
              <span>{task.duration}</span>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={(e) => {
                e.stopPropagation();
                toggleTask(task.id);
              }}
              className="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {isExpanded ? (
                <ChevronDownIcon className="h-3 w-3" />
              ) : (
                <ChevronRightIcon className="h-3 w-3" />
              )}
            </Button>
          </div>
        </div>
        
        {isExpanded && (
          <div className="p-3 space-y-3 bg-blue-50/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <Label className="text-[10px] text-blue-700/80">Assigned To</Label>
                <Select
                  value={task.assignedTo || 'client'}
                  onValueChange={(value) => updateTask({ ...task, assignedTo: value })}
                >
                  <SelectTrigger className="mt-0.5 bg-white text-xs h-7 border-blue-100">
                    <SelectValue placeholder="Assigned To" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="client">Client</SelectItem>
                    <SelectItem value="emerhub_staff">Emerhub Staff</SelectItem>
                    <SelectItem value="external_party">External Party</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="text-[10px] text-blue-700/80">Duration (days)</Label>
                <Input 
                  type="number"
                  value={task.duration || 1}
                  onChange={(e) => updateTask({ ...task, duration: parseInt(e.target.value) })}
                  className="mt-0.5 bg-white text-xs h-7 border-blue-100"
                  min={1}
                />
              </div>
            </div>
            
            {/* Task Note */}
            <div>
              <Label className="text-[10px] text-blue-700/80 flex items-center">
                <StickyNote className="h-3 w-3 mr-1 text-amber-500" />
                Task Note
              </Label>
              <Textarea 
                value={task.note || ''}
                onChange={(e) => updateTask({ ...task, note: e.target.value })}
                placeholder="Add notes about this task that will be visible during execution..."
                className="resize-none bg-white text-xs border-amber-100"
                rows={3}
              />
            </div>
            
            {/* Email Notification Button */}
            <div className="flex justify-between items-center pt-2 border-t border-blue-100/40">
              <Button
                variant={showEmailField ? "default" : "outline"}
                size="sm"
                onClick={toggleEmailField}
                className={cn(
                  "h-6 text-xs px-2",
                  showEmailField 
                    ? "bg-primary text-white" 
                    : "text-primary border-primary/30 hover:bg-primary/5"
                )}
              >
                <Mail className="mr-1 h-3 w-3" />
                {showEmailField ? "Hide Email" : "Add Email"}
              </Button>
              
              <div className="flex items-center space-x-1">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={(e) => moveTask(task.id, 'up', e)}
                  disabled={taskIndex === 0}
                  className="h-6 w-6 p-0 hover:text-primary hover:bg-primary/5"
                >
                  <ArrowUpIcon className="h-3 w-3" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={(e) => moveTask(task.id, 'down', e)}
                  disabled={taskIndex === totalTasks - 1}
                  className="h-6 w-6 p-0 hover:text-primary hover:bg-primary/5"
                >
                  <ArrowDownIcon className="h-3 w-3" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={(e) => removeTask(task.id, e)}
                  className="h-6 w-6 p-0 text-destructive hover:bg-destructive/10"
                >
                  <Trash2Icon className="h-3 w-3" />
                </Button>
              </div>
            </div>
            
            {/* Email notification body field */}
            {showEmailField && (
              <div className="pt-2 border border-blue-100 rounded-md p-2 bg-white">
                <Label className="text-xs font-medium text-blue-700/80 flex items-center mb-1.5">
                  <Mail className="h-3 w-3 mr-1.5" />
                  Email Notification Template
                </Label>
                <Textarea 
                  value={task.emailNotificationBody || ''}
                  onChange={(e) => updateTask({ ...task, emailNotificationBody: e.target.value })}
                  placeholder="Enter the email notification body text that will be sent when this task is assigned..."
                  className="resize-vertical text-xs bg-white border-blue-100 font-mono"
                  rows={6}
                />
                <div className="text-[10px] text-muted-foreground mt-2 space-y-0.5 bg-blue-50/50 p-1.5 rounded">
                  <p className="font-medium">Available variables:</p>
                  <p><code className="bg-blue-100/50 px-1 py-0.5 rounded text-blue-700 text-[9px]">{'{client_name}'}</code> - Client's full name</p>
                  <p><code className="bg-blue-100/50 px-1 py-0.5 rounded text-blue-700 text-[9px]">{'{task_title}'}</code> - The task title</p>
                  <p><code className="bg-blue-100/50 px-1 py-0.5 rounded text-blue-700 text-[9px]">{'{due_date}'}</code> - Task due date</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
  
  // View mode - enhanced design with better colors
  return (
    <div className="group flex gap-1.5 py-1">
      <div className="flex-shrink-0 w-3.5 h-3.5 mt-0.5 rounded-full flex items-center justify-center text-[9px] font-medium bg-primary/10 text-primary border border-primary/20">
        {taskIndex + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="font-medium text-xs text-gray-800">{task.title}</span>
          <div className="flex items-center gap-1.5">
            <Badge variant="outline" className={cn("text-[9px] px-1 py-0 h-4", getAssignmentBadgeClass())}>
              {getAssignmentIcon()}
              <span className="ml-0.5">{getAssignmentLabel()}</span>
            </Badge>
            <Badge variant="outline" className="text-[9px] px-1 py-0 h-4 bg-primary/5 text-primary border-primary/20">
              <Clock className="h-2.5 w-2.5 mr-0.5" />
              {task.duration}d
            </Badge>
            {task.emailNotificationBody && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="outline" className="text-[9px] px-1 py-0 h-4 bg-blue-50 text-blue-700 border-blue-100">
                      <Mail className="h-2.5 w-2.5" />
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs p-2">
                    <p>Has email notification template</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
            {task.note && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="outline" className="text-[9px] px-1 py-0 h-4 bg-amber-50 text-amber-700 border-amber-100">
                      <StickyNote className="h-2.5 w-2.5" />
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs p-2">
                    <p>Has task notes</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}