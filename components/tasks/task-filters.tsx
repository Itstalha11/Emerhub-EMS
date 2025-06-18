"use client";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Building2, AlertTriangle, FolderOpen } from "lucide-react";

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

const SERVICE_CATEGORIES = {
  COMPANY_REGISTRATION: "company-registration",
  TAX_COMPLIANCE: "tax-compliance",
  WORK_PERMITS: "work-permits",
  PAYROLL_SERVICES: "payroll-services",
  BUSINESS_LICENSING: "business-licensing",
  LEGAL_DOCUMENTATION: "legal-documentation",
  AUDIT_SERVICES: "audit-services",
  TRADEMARK_IP: "trademark-ip",
};

interface TaskFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  serviceCategoryFilter: string;
  setServiceCategoryFilter: (category: string) => void;
  projectFilter: string;
  setProjectFilter: (project: string) => void;
  projects: string[];
}

export function TaskFilters({ 
  searchQuery, 
  setSearchQuery, 
  statusFilter, 
  setStatusFilter, 
  serviceCategoryFilter, 
  setServiceCategoryFilter,
  projectFilter,
  setProjectFilter,
  projects
}: TaskFiltersProps) {
  return (
    <div className="space-y-4 mb-8">
      {/* Search Section */}
      <div className="w-full">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search tasks by name, account, project, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 w-full"
          />
        </div>
      </div>
      
      {/* Filters Section */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Filter className="h-4 w-4" />
          <span>Filter by:</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1 max-w-3xl">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value={TASK_STATUS.PENDING}>Pending</SelectItem>
              <SelectItem value={TASK_STATUS.IN_PROGRESS}>In Progress</SelectItem>
              <SelectItem value={TASK_STATUS.REVIEWING_DATA}>Reviewing Data</SelectItem>
              <SelectItem value={TASK_STATUS.COMPLETED}>Completed</SelectItem>
              <SelectItem value={TASK_STATUS.OVERDUE}>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3 w-3 text-red-500" />
                  Overdue
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <Select value={serviceCategoryFilter} onValueChange={setServiceCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Service Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Service Categories</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.COMPANY_REGISTRATION}>Company Registration</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.TAX_COMPLIANCE}>Tax Compliance</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.WORK_PERMITS}>Work Permits & Visas</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.PAYROLL_SERVICES}>Payroll Services</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.BUSINESS_LICENSING}>Business Licensing</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.LEGAL_DOCUMENTATION}>Legal Documentation</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.AUDIT_SERVICES}>Audit Services</SelectItem>
              <SelectItem value={SERVICE_CATEGORIES.TRADEMARK_IP}>Trademark & IP</SelectItem>
            </SelectContent>
          </Select>

          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger>
              <FolderOpen className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Services" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Services</SelectItem>
              {projects.map(project => (
                <SelectItem key={project} value={project}>{project}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}