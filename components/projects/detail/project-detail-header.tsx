"use client";

import { useState } from "react";
import { Building2, Globe, User, Calendar, ExternalLink, RefreshCw, ChevronDown, AlertCircle, CheckCircle2, Clock, CircleX, Edit, Trash2, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ProjectDetailHeaderProps {
  project: any;
}

export function ProjectDetailHeader({ project }: ProjectDetailHeaderProps) {
  const [projectStatus, setProjectStatus] = useState(project.status);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Status configuration
  const statusConfig = {
    'pending': { label: 'Pending', icon: Clock, color: 'text-yellow-600 dark:text-yellow-400' },
    'in-progress': { label: 'In Progress', icon: AlertCircle, color: 'text-blue-600 dark:text-blue-400' },
    'completed': { label: 'Completed', icon: CheckCircle2, color: 'text-green-600 dark:text-green-400' },
    'delayed': { label: 'Delayed', icon: CircleX, color: 'text-red-600 dark:text-red-400' }
  };

  const handleStatusChange = (newStatus: string) => {
    setProjectStatus(newStatus);
    // In a real app, this would make an API call to update the status
  };

  const handleDelete = () => {
    // In a real app, this would make an API call to delete the project
    console.log("Deleting project:", project.id);
    setShowDeleteDialog(false);
    // Redirect to projects list
    window.location.href = '/dashboard/projects';
  };

  return (
    <div className="space-y-6">
      {/* Project Title and Status */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
              {project.isRecurring ? (
                <>
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Recurring
                  </Badge>
                  <Badge variant="outline">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    {project.recurringFrequency}
                  </Badge>
                </>
              ) : (
                <Badge variant="secondary" className="bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700">
                  <Clock className="h-3 w-3 mr-1" />
                  One-time
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground">{project.description}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Status Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="p-0 h-auto hover:bg-transparent">
                  <StatusBadge status={projectStatus} showIcon />
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {Object.entries(statusConfig).map(([value, config]) => {
                  const Icon = config.icon;
                  return (
                    <DropdownMenuItem
                      key={value}
                      onClick={() => handleStatusChange(value)}
                      className="cursor-pointer"
                    >
                      <Icon className={`h-4 w-4 mr-2 ${config.color}`} />
                      <span>{config.label}</span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
            
            {/* Action Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem 
                  onClick={() => window.location.href = `/dashboard/projects/new?edit=${project.id}`}
                  className="cursor-pointer"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Project
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => setShowDeleteDialog(true)}
                  className="cursor-pointer text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Project
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the project
              "{project.name}" and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700"
            >
              Delete Project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}