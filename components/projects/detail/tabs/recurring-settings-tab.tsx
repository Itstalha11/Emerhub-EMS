"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, RefreshCw, History, Plus, AlertCircle, CheckCircle2, CalendarDays, TrendingUp, XCircle, ChevronDown, FileText } from "lucide-react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

interface RecurringSettingsTabProps {
  project: any;
}

export function RecurringSettingsTab({ project }: RecurringSettingsTabProps) {
  // State management
  const [isRecurringActive, setIsRecurringActive] = useState(true);
  const [autoCreateEnabled, setAutoCreateEnabled] = useState(true);
  const [nextDueDate, setNextDueDate] = useState<Date | undefined>(new Date(project.endDate));
  const [showIncompleteOnly, setShowIncompleteOnly] = useState(false);

  // Calculate next occurrence based on frequency
  const calculateNextOccurrence = (lastDate: Date) => {
    const next = new Date(lastDate);
    if (project.recurringFrequency === "Monthly") {
      next.setMonth(next.getMonth() + 1);
    } else if (project.recurringFrequency === "Quarterly") {
      next.setMonth(next.getMonth() + 3);
    } else if (project.recurringFrequency === "Annually") {
      next.setFullYear(next.getFullYear() + 1);
    }
    return next;
  };

  // Generate previous project history with realistic data
  const generateProjectHistory = () => {
    const history = [];
    const currentDate = new Date();
    let iterDate = new Date(project.startDate);
    
    for (let i = 0; i < 6; i++) {
      const isCompleted = Math.random() > 0.2; // 80% completion rate
      const startDate = new Date(iterDate);
      const endDate = calculateNextOccurrence(startDate);
      
      history.push({
        id: `${project.id}-hist-${i}`,
        name: `${project.name} - ${format(startDate, "MMM yyyy")}`,
        startDate: startDate,
        endDate: endDate,
        status: i === 0 ? project.status : (isCompleted ? "completed" : "delayed"),
        completedDate: isCompleted ? endDate : null,
        progress: i === 0 ? project.progress : (isCompleted ? 100 : Math.floor(Math.random() * 80)),
      });
      
      // Move to next period
      iterDate = calculateNextOccurrence(iterDate);
    }
    
    return history;
  };

  const projectHistory = generateProjectHistory();
  const filteredHistory = showIncompleteOnly 
    ? projectHistory.filter(p => p.status !== "completed")
    : projectHistory;

  // Calculate statistics
  const totalProjects = projectHistory.length;
  const completedProjects = projectHistory.filter(p => p.status === "completed").length;
  const completionRate = Math.round((completedProjects / totalProjects) * 100);
  const incompleteProjects = totalProjects - completedProjects;

  const handleCreateNextProject = () => {
    console.log("Creating next recurring project...");
    // In a real app, this would trigger project creation
  };

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge 
            variant="secondary" 
            className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 dark:bg-primary/20 dark:border-primary/30 dark:hover:bg-primary/25"
          >
            Pending
          </Badge>
        );
      case "in-progress":
        return (
          <Badge 
            variant="default" 
            className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 dark:bg-primary/20 dark:border-primary/30 dark:hover:bg-primary/25"
          >
            In Progress
          </Badge>
        );
      case "completed":
        return (
          <Badge 
            variant="outline" 
            className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900"
          >
            Completed
          </Badge>
        );
      case "delayed":
        return (
          <Badge 
            variant="destructive" 
            className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900"
          >
            Delayed
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Unified Recurring Configuration Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recurring Configuration</CardTitle>
          <CardDescription>
            Manage your recurring project settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Mini Cards Grid */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Status Card */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Status</div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="p-0 h-auto hover:bg-transparent">
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "text-sm cursor-pointer transition-colors",
                        isRecurringActive 
                          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900" 
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-750"
                      )}
                    >
                      <div className="flex items-center gap-1.5">
                        <div className={cn(
                          "h-2 w-2 rounded-full",
                          isRecurringActive ? "bg-green-600 dark:bg-green-500" : "bg-gray-600 dark:bg-gray-400"
                        )} />
                        {isRecurringActive ? "Active" : "Inactive"}
                        <ChevronDown className="h-3 w-3 ml-0.5" />
                      </div>
                    </Badge>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem 
                    onClick={() => setIsRecurringActive(true)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-500" />
                      <span>Active</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setIsRecurringActive(false)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-600 dark:bg-gray-400" />
                      <span>Inactive</span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Frequency Card */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Frequency</div>
              <Badge variant="outline" className="font-medium">
                <RefreshCw className="h-3 w-3 mr-1" />
                {project.recurringFrequency}
              </Badge>
            </div>

            {/* Auto-create Card */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Auto-create</div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild disabled={!isRecurringActive}>
                  <Button variant="ghost" className="p-0 h-auto hover:bg-transparent" disabled={!isRecurringActive}>
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "text-sm transition-colors",
                        isRecurringActive ? "cursor-pointer" : "cursor-not-allowed opacity-60",
                        autoCreateEnabled && isRecurringActive
                          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900" 
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-750"
                      )}
                    >
                      <div className="flex items-center gap-1.5">
                        {autoCreateEnabled ? "✓ Enabled" : "Disabled"}
                        {isRecurringActive && <ChevronDown className="h-3 w-3 ml-0.5" />}
                      </div>
                    </Badge>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem 
                    onClick={() => setAutoCreateEnabled(true)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span>Enable Auto-create</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setAutoCreateEnabled(false)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      <span>Disable Auto-create</span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Next Due Date Card */}
          <div className="border rounded-lg p-4 space-y-3">
            <div className="text-sm font-medium text-muted-foreground">Next Due Date</div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">
                  {nextDueDate ? format(nextDueDate, "MMMM d, yyyy") : "Not scheduled"}
                </span>
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!isRecurringActive}
                  >
                    Select Different Date
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <CalendarComponent
                    mode="single"
                    selected={nextDueDate}
                    onSelect={setNextDueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Create Project Button */}
          <Button 
            onClick={handleCreateNextProject}
            variant="outline"
            className="w-full"
            size="lg"
            disabled={!isRecurringActive}
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Next Project Now
          </Button>
        </CardContent>
      </Card>

      {/* Project History Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <History className="h-5 w-5" />
                Project History
              </CardTitle>
              <CardDescription>
                View all previous instances of this recurring project
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowIncompleteOnly(!showIncompleteOnly)}
              >
                {showIncompleteOnly ? "Show All" : "Show Incomplete"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Performance Stats */}
          <div className="flex flex-wrap gap-4 pb-4 border-b">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm text-muted-foreground">Completion Rate:</span>
              <span className="text-sm font-semibold text-green-600">{completionRate}%</span>
            </div>
            
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-muted-foreground">Total:</span>
              <span className="text-sm font-semibold">{totalProjects}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-muted-foreground">Incomplete:</span>
              <span className="text-sm font-semibold text-yellow-600">{incompleteProjects}</span>
            </div>
          </div>

          {/* History Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 dark:bg-muted/30">
                  <TableHead className="min-w-[280px] text-xs font-medium">Project Name</TableHead>
                  <TableHead className="min-w-[100px] text-xs font-medium">Status</TableHead>
                  <TableHead className="min-w-[120px] text-xs font-medium">Progress</TableHead>
                  <TableHead className="min-w-[120px] text-xs font-medium">Completed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHistory.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8">
                      <div className="flex flex-col items-center gap-2">
                        <AlertCircle className="h-8 w-8 text-muted-foreground/50" />
                        <p className="text-sm text-muted-foreground">
                          No {showIncompleteOnly ? "incomplete" : ""} projects found
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredHistory.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {format(item.startDate, "MMM d")} - {format(item.endDate, "MMM d, yyyy")}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{renderStatusBadge(item.status)}</TableCell>
                      <TableCell>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{item.progress}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-1.5">
                            <div 
                              className="h-1.5 rounded-full bg-primary transition-all duration-300"
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {item.completedDate ? (
                          <span className="text-sm font-medium">
                            {format(item.completedDate, "MMM d, yyyy")}
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}