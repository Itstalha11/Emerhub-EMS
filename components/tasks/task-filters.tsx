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

const TASK_TYPE = {
  COMPLIANCE: "compliance",
  DOCUMENT: "document",
  REGISTRATION: "registration",
  REVIEW: "review",
  FILING: "filing",
  PERMIT: "permit",
};

interface TaskFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  typeFilter: string;
  setTypeFilter: (type: string) => void;
  accountFilter: string;
  setAccountFilter: (account: string) => void;
  projectFilter: string;
  setProjectFilter: (project: string) => void;
  accounts: string[];
  projects: string[];
}

export function TaskFilters({ 
  searchQuery, 
  setSearchQuery, 
  statusFilter, 
  setStatusFilter, 
  typeFilter, 
  setTypeFilter,
  accountFilter,
  setAccountFilter,
  projectFilter,
  setProjectFilter,
  accounts,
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
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 max-w-4xl">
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

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value={TASK_TYPE.COMPLIANCE}>Compliance</SelectItem>
              <SelectItem value={TASK_TYPE.DOCUMENT}>Document</SelectItem>
              <SelectItem value={TASK_TYPE.REGISTRATION}>Registration</SelectItem>
              <SelectItem value={TASK_TYPE.REVIEW}>Review</SelectItem>
              <SelectItem value={TASK_TYPE.FILING}>Filing</SelectItem>
              <SelectItem value={TASK_TYPE.PERMIT}>Permit</SelectItem>
            </SelectContent>
          </Select>

          <Select value={accountFilter} onValueChange={setAccountFilter}>
            <SelectTrigger>
              <Building2 className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Accounts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              {accounts.map(account => (
                <SelectItem key={account} value={account}>{account}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger>
              <FolderOpen className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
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