"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  MoreHorizontal, 
  ClipboardList, 
  Building2, 
  Calendar, 
  AlertTriangle,
  CheckCircle2,
  FileText,
  Folder
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Task } from "@/components/tasks/mock-data";
import { TaskDialog } from "@/components/tasks/task-dialog";

const TASK_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  OVERDUE: "overdue",
  REVIEWING_DATA: "reviewing-data",
};

const TASK_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium", 
  HIGH: "high",
  CRITICAL: "critical",
};

interface TaskTableProps {
  tasks: Task[];
}

export function TaskTable({ tasks }: TaskTableProps) {
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  // Generate project ID from project name for linking
  const getProjectId = (projectName: string) => {
    return projectName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatServiceCategory = (category: string) => {
    const categoryMap: Record<string, string> = {
      "company-registration": "Company Registration",
      "tax-compliance": "Tax Compliance",
      "work-permits": "Work Permits",
      "payroll-services": "Payroll Services",
      "business-licensing": "Business Licensing",
      "legal-documentation": "Legal Documentation",
      "audit-services": "Audit Services",
      "trademark-ip": "Trademark & IP"
    };
    return categoryMap[category] || category;
  };

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case TASK_STATUS.PENDING:
        return (
          <Badge variant="secondary" className="bg-gray-50 text-gray-700 hover:bg-gray-100">
            <div className="h-2 w-2 rounded-full bg-gray-500 mr-2"></div>
            Pending
          </Badge>
        );
      case TASK_STATUS.IN_PROGRESS:
        return (
          <Badge variant="default" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
            <div className="h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></div>
            In Progress
          </Badge>
        );
      case TASK_STATUS.REVIEWING_DATA:
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200">
            <div className="h-2 w-2 rounded-full bg-amber-500 mr-2"></div>
            Reviewing Data
          </Badge>
        );
      case TASK_STATUS.COMPLETED:
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 hover:bg-green-100 border-green-200">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Completed
          </Badge>
        );
      case TASK_STATUS.OVERDUE:
        return (
          <Badge variant="destructive" className="bg-red-50 text-red-700 hover:bg-red-100 border-red-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Overdue
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const renderPriorityBadge = (priority: string) => {
    switch (priority) {
      case TASK_PRIORITY.CRITICAL:
        return (
          <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200">
            <div className="w-2 h-2 rounded-full bg-red-600 mr-1"></div>
            Critical
          </Badge>
        );
      case TASK_PRIORITY.HIGH:
        return (
          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
            <div className="w-2 h-2 rounded-full bg-orange-500 mr-1"></div>
            High
          </Badge>
        );
      case TASK_PRIORITY.MEDIUM:
        return (
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
            <div className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></div>
            Medium
          </Badge>
        );
      case TASK_PRIORITY.LOW:
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div>
            Low
          </Badge>
        );
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const renderTypeBadge = (type: string) => {
    const typeConfig = {
      compliance: { icon: CheckCircle2, color: "bg-purple-50 text-purple-700 border-purple-200" },
      document: { icon: FileText, color: "bg-blue-50 text-blue-700 border-blue-200" },
      registration: { icon: Building2, color: "bg-green-50 text-green-700 border-green-200" },
      review: { icon: ClipboardList, color: "bg-gray-50 text-gray-700 border-gray-200" },
      filing: { icon: Calendar, color: "bg-orange-50 text-orange-700 border-orange-200" },
      permit: { icon: AlertTriangle, color: "bg-red-50 text-red-700 border-red-200" },
    };

    const config = typeConfig[type as keyof typeof typeConfig] || { icon: ClipboardList, color: "bg-gray-50 text-gray-700" };
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`text-xs ${config.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </Badge>
    );
  };

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              My Tasks
            </CardTitle>
            <CardDescription>
              {tasks.length} task{tasks.length !== 1 ? 's' : ''} assigned to you
            </CardDescription>
          </div>
          <Badge variant="secondary" className="font-mono">
            {tasks.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[200px] py-4">Task</TableHead>
                <TableHead className="min-w-[120px] py-4">Project</TableHead>
                <TableHead className="min-w-[140px] py-4">Service Category</TableHead>
                <TableHead className="min-w-[100px] py-4">Due Date</TableHead>
                <TableHead className="min-w-[80px] py-4">Assigned To</TableHead>
                <TableHead className="min-w-[100px] py-4">Status</TableHead>
                <TableHead className="text-right min-w-[60px] py-4">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <ClipboardList className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">No tasks found</p>
                      <p className="text-sm text-muted-foreground">Tasks matching your filters will appear here</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                tasks.map((task) => {
                  const daysUntilDue = getDaysUntilDue(task.dueDate);
                  const isOverdue = daysUntilDue < 0;
                  const isDueSoon = daysUntilDue <= 3 && daysUntilDue >= 0;
                  
                  return (
                    <TableRow key={task.id} className="group hover:bg-muted/50 transition-colors">
                      <TableCell className="font-medium py-4">
                        <TaskDialog 
                          task={task}
                          trigger={
                            <div className="flex items-center gap-3 hover:underline group-hover:text-primary transition-colors cursor-pointer">
                              <ClipboardList className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                              <span className="font-medium text-sm group-hover:text-primary transition-colors">
                                {task.name}
                              </span>
                            </div>
                          }
                        />
                      </TableCell>
                      <TableCell className="py-4">
                        <Link 
                          href={`/dashboard/projects/${getProjectId(task.project)}`}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Folder className="h-4 w-4" />
                          <span className="hover:underline">{task.project}</span>
                        </Link>
                      </TableCell>
                      <TableCell className="py-4">
                        <span className="text-sm capitalize text-muted-foreground">{formatServiceCategory(task.serviceCategory)}</span>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center gap-2">
                          {isOverdue && (
                            <div className="h-2 w-2 rounded-full bg-red-500"></div>
                          )}
                          <span className={`text-sm ${isOverdue ? 'text-red-600' : ''}`}>
                            {formatDate(task.dueDate)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <span className="text-sm text-muted-foreground">{task.assignedTo}</span>
                      </TableCell>
                      <TableCell className="py-4">
                        {renderStatusBadge(task.status)}
                      </TableCell>
                      <TableCell className="text-right py-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <TaskDialog 
                              task={task}
                              trigger={
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                  View Details
                                </DropdownMenuItem>
                              }
                            />
                            {task.status !== 'completed' && (
                              <DropdownMenuItem>
                                Mark as Complete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}