"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, RefreshCw, History, AlertCircle, CheckCircle2, CalendarDays, TrendingUp, FileText } from "lucide-react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface RecurringSettingsTabProps {
  service: any;
}

export function RecurringSettingsTab({ service }: RecurringSettingsTabProps) {
  // Read-only state
  const isRecurringActive = true;
  const autoCreateEnabled = true;
  const nextDueDate = new Date(service.endDate);
  const showIncompleteOnly = false;

  // Calculate next occurrence based on frequency
  const calculateNextOccurrence = (lastDate: Date) => {
    const next = new Date(lastDate);
    if (service.recurringFrequency === "Monthly") {
      next.setMonth(next.getMonth() + 1);
    } else if (service.recurringFrequency === "Quarterly") {
      next.setMonth(next.getMonth() + 3);
    } else if (service.recurringFrequency === "Annually") {
      next.setFullYear(next.getFullYear() + 1);
    }
    return next;
  };

  // Generate previous service history with realistic data
  const generateServiceHistory = () => {
    const history = [];
    const currentDate = new Date();
    let iterDate = new Date(service.startDate);
    
    for (let i = 0; i < 6; i++) {
      const isCompleted = Math.random() > 0.2; // 80% completion rate
      const startDate = new Date(iterDate);
      const endDate = calculateNextOccurrence(startDate);
      
      history.push({
        id: `${service.id}-hist-${i}`,
        name: `${service.name} - ${format(startDate, "MMM yyyy")}`,
        startDate: startDate,
        endDate: endDate,
        status: i === 0 ? service.status : (isCompleted ? "completed" : "delayed"),
        completedDate: isCompleted ? endDate : null,
        progress: i === 0 ? service.progress : (isCompleted ? 100 : Math.floor(Math.random() * 80)),
      });
      
      // Move to next period
      iterDate = calculateNextOccurrence(iterDate);
    }
    
    return history;
  };

  const serviceHistory = generateServiceHistory();
  const filteredHistory = showIncompleteOnly 
    ? serviceHistory.filter(p => p.status !== "completed")
    : serviceHistory;

  // Calculate statistics
  const totalServices = serviceHistory.length;
  const completedServices = serviceHistory.filter(p => p.status === "completed").length;
  const completionRate = Math.round((completedServices / totalServices) * 100);
  const incompleteServices = totalServices - completedServices;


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
            Manage your recurring service settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Mini Cards Grid */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Status Card */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Status</div>
              <Badge 
                variant="secondary" 
                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800"
              >
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-500" />
                  Active
                </div>
              </Badge>
            </div>

            {/* Frequency Card */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Frequency</div>
              <Badge variant="outline" className="font-medium">
                <RefreshCw className="h-3 w-3 mr-1" />
                {service.recurringFrequency}
              </Badge>
            </div>

            {/* Auto-create Card */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Auto-create</div>
              <Badge 
                variant="secondary" 
                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800"
              >
                ✓ Enabled
              </Badge>
            </div>
          </div>

          {/* Next Due Date Card */}
          <div className="border rounded-lg p-4 space-y-3">
            <div className="text-sm font-medium text-muted-foreground">Next Due Date</div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">
                {nextDueDate ? format(nextDueDate, "MMMM d, yyyy") : "Not scheduled"}
              </span>
            </div>
          </div>

        </CardContent>
      </Card>

      {/* Service History Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <History className="h-5 w-5" />
                Service History
              </CardTitle>
              <CardDescription>
                View all previous instances of this recurring service
              </CardDescription>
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
              <span className="text-sm font-semibold">{totalServices}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-muted-foreground">Incomplete:</span>
              <span className="text-sm font-semibold text-yellow-600">{incompleteServices}</span>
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