"use client";

import { useState, useEffect } from "react";
import { TaskFilters } from "@/components/tasks/task-filters";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { 
  ClipboardList,
  Building2,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Folder,
  MoreVertical,
  Settings
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MOCK_TASKS } from "@/components/tasks/mock-data";
import { TaskDialog } from "@/components/tasks/task-dialog";
import Link from "next/link";

export default function TasksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [accountFilter, setAccountFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter tasks based on search and filters
  const filteredTasks = MOCK_TASKS.filter((task) => {
    // Search filter
    const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.account.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Status filter
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;

    // Type filter
    const matchesType = typeFilter === "all" || task.type === typeFilter;

    // Account filter
    const matchesAccount = accountFilter === "all" || task.account === accountFilter;

    // Project filter
    const matchesProject = projectFilter === "all" || task.project === projectFilter;

    return matchesSearch && matchesStatus && matchesType && matchesAccount && matchesProject;
  });
  
  // Get unique accounts and projects for filter dropdowns
  const accounts = Array.from(new Set(MOCK_TASKS.map(task => task.account)));
  const projects = Array.from(new Set(MOCK_TASKS.map(task => task.project)));

  // Helper functions
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-gray-100 text-gray-800 border-gray-300", icon: ClipboardList },
      "in-progress": { color: "bg-blue-100 text-blue-800 border-blue-300", icon: ClipboardList },
      "reviewing-data": { color: "bg-amber-100 text-amber-800 border-amber-300", icon: ClipboardList },
      completed: { color: "bg-green-100 text-green-800 border-green-300", icon: CheckCircle2 },
      overdue: { color: "bg-red-100 text-red-800 border-red-300", icon: AlertTriangle }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`${config.color} border font-medium px-3 py-1`}>
        <Icon className="h-3 w-3 mr-1.5" />
        {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      critical: { color: "bg-red-100 text-red-800 border-red-300" },
      high: { color: "bg-orange-100 text-orange-800 border-orange-300" },
      medium: { color: "bg-yellow-100 text-yellow-800 border-yellow-300" },
      low: { color: "bg-green-100 text-green-800 border-green-300" }
    };

    const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig.medium;

    return (
      <Badge variant="outline" className={`${config.color} font-medium px-2 py-1 text-xs`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </Badge>
    );
  };

  const getProjectId = (projectName: string) => {
    return projectName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  // Pagination calculations
  const totalItems = filteredTasks.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTasks = filteredTasks.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, typeFilter, accountFilter, projectFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`My Tasks (${MOCK_TASKS.length})`}
        description="Track and manage your assigned tasks and compliance deadlines"
      />

      <TaskFilters 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        accountFilter={accountFilter}
        setAccountFilter={setAccountFilter}
        projectFilter={projectFilter}
        setProjectFilter={setProjectFilter}
        accounts={accounts}
        projects={projects}
      />

      {/* Tasks Grid */}
      {paginatedTasks.length > 0 ? (
        <div className="grid grid-cols-1 gap-3">
          {paginatedTasks.map((task) => {
            const daysUntilDue = getDaysUntilDue(task.dueDate);
            const isOverdue = daysUntilDue < 0;
            const isDueSoon = daysUntilDue <= 3 && daysUntilDue >= 0;
            
            return (
              <Card key={task.id} className="hover:shadow-md transition-all duration-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    {/* Left Section - Main Info */}
                    <div className="flex-1 min-w-0">
                      <div className="mb-2">
                        <div className="flex items-center gap-3 mb-1">
                          <TaskDialog 
                            task={task}
                            trigger={
                              <h3 className="font-semibold text-lg leading-tight truncate hover:text-primary cursor-pointer transition-colors">
                                {task.name}
                              </h3>
                            }
                          />
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {getStatusBadge(task.status)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{task.account}</span>
                          <span className="text-muted-foreground">•</span>
                          <Link 
                            href={`/dashboard/projects/${getProjectId(task.project)}`}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            {task.project}
                          </Link>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                          <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                            Due: {formatDate(task.dueDate)}
                          </span>
                          {(isOverdue || isDueSoon) && (
                            <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                              isOverdue ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                            }`}>
                              {isOverdue ? `${Math.abs(daysUntilDue)}d overdue` : `${daysUntilDue}d left`}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-semibold text-primary">
                              {task.assignedTo.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <span className="text-muted-foreground">{task.assignedTo}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Section - Client Assignment and Actions */}
                    <div className="flex items-center gap-4 flex-shrink-0">
                      <div className="text-right">
                        <div className="text-sm font-medium text-foreground">
                          Assigned to Client
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Client Action Required
                        </div>
                      </div>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <TaskDialog 
                            task={task}
                            trigger={
                              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                <ClipboardList className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                            }
                          />
                          {task.status !== 'completed' && (
                            <DropdownMenuItem>
                              <CheckCircle2 className="h-4 w-4 mr-2" />
                              Mark as Complete
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No Tasks Found</h3>
            <p className="text-muted-foreground mb-4">
              No tasks match your current filters.
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery("");
              setStatusFilter("all");
              setTypeFilter("all");
              setAccountFilter("all");
              setProjectFilter("all");
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 mt-6">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} tasks
          </p>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 2 && page <= currentPage + 2)
                ) {
                  return (
                    <PaginationItem key={page}>
                      <PaginationLink
                        onClick={() => setCurrentPage(page)}
                        isActive={currentPage === page}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  );
                } else if (
                  page === currentPage - 3 ||
                  page === currentPage + 3
                ) {
                  return (
                    <PaginationItem key={page}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  );
                }
                return null;
              })}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}