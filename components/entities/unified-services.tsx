"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, 
  Settings, 
  Calendar as CalendarIconLucide, 
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  MoreVertical,
  History,
  ChevronRight,
  RefreshCw,
  AlertTriangle
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Calendar as CalendarIcon, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Service {
  id: string;
  name: string;
  type: "compliance" | "registration" | "filing" | "consulting" | "legal" | "tax" | "reporting" | "license";
  status: "active" | "pending" | "completed" | "in-progress" | "inactive";
  isRecurring: boolean;
  frequency?: "monthly" | "quarterly" | "bi-annual" | "annual" | "one-time";
  progress?: number; // For one-time services
  startDate: string;
  nextDueDate?: string;
  lastCompletedDate?: string;
  description: string;
  assignedTo: string;
  price?: number;
  previousIncomplete?: boolean; // For recurring services where previous instance wasn't completed
  currentPendingTask?: {
    title: string;
    assignedTo: "Client" | "Emerhub";
  };
}

interface UnifiedServicesProps {
  services?: Service[];
  entityId: string;
}

// Combined mock data for both one-time and recurring services
const MOCK_SERVICES: Service[] = [
  // One-time services
  {
    id: "SRV-001",
    name: "Company Registration",
    type: "registration",
    status: "in-progress",
    isRecurring: false,
    frequency: "one-time",
    progress: 80,
    startDate: "2024-01-15",
    nextDueDate: "2024-03-15",
    description: "Initial company registration and licensing",
    assignedTo: "Sarah Chen",
    currentPendingTask: {
      title: "Submit company name options",
      assignedTo: "Client"
    }
  },
  {
    id: "SRV-002",
    name: "Work Permit Application",
    type: "compliance",
    status: "pending",
    isRecurring: false,
    frequency: "one-time",
    progress: 30,
    startDate: "2024-02-01",
    nextDueDate: "2024-04-01",
    description: "Work permit application for foreign employee",
    assignedTo: "Michael Wong",
    currentPendingTask: {
      title: "Upload passport and qualification documents",
      assignedTo: "Client"
    }
  },
  // Recurring services
  {
    id: "SRV-003",
    name: "Tax Filing",
    type: "filing",
    status: "active",
    isRecurring: true,
    frequency: "quarterly",
    startDate: "2024-01-01",
    nextDueDate: "2024-04-30",
    lastCompletedDate: "2024-01-15",
    description: "Quarterly tax return preparation and filing",
    assignedTo: "Emily Chen",
    price: 800
  },
  {
    id: "SRV-004",
    name: "Annual Compliance Review",
    type: "compliance",
    status: "active",
    isRecurring: true,
    frequency: "annual",
    startDate: "2023-01-01",
    nextDueDate: "2024-12-31",
    lastCompletedDate: "2023-12-20",
    description: "Comprehensive annual compliance and regulatory review",
    assignedTo: "David Park",
    price: 2500
  },
  {
    id: "SRV-005",
    name: "Monthly Payroll Processing",
    type: "filing",
    status: "active",
    isRecurring: true,
    frequency: "monthly",
    startDate: "2024-01-01",
    nextDueDate: "2024-02-28",
    lastCompletedDate: "2024-01-31",
    description: "Monthly payroll calculation and submission",
    assignedTo: "Lisa Wang",
    price: 300,
    previousIncomplete: true
  }
];

export function UnifiedServices({ services = MOCK_SERVICES, entityId }: UnifiedServicesProps) {
  const [filter, setFilter] = useState<"all" | "one-time" | "recurring">("all");
  const router = useRouter();
  const [manageDialogOpen, setManageDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [nextDueDate, setNextDueDate] = useState<Date>();
  const [isInactive, setIsInactive] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: "bg-green-50 text-green-700 border-green-200", icon: CheckCircle2 },
      "in-progress": { color: "bg-blue-50 text-blue-700 border-blue-200", icon: Clock },
      pending: { color: "bg-yellow-50 text-yellow-700 border-yellow-200", icon: Clock },
      completed: { color: "bg-gray-50 text-gray-700 border-gray-200", icon: CheckCircle2 }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant="secondary" className={`${config.color} border`}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
      </Badge>
    );
  };

  const getFrequencyBadge = (frequency?: string, isRecurring?: boolean) => {
    if (!isRecurring) {
      return (
        <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
          One-Time
        </Badge>
      );
    }

    const frequencyConfig = {
      "monthly": { label: "Monthly", color: "bg-purple-50 text-purple-700 border-purple-200" },
      "quarterly": { label: "Quarterly", color: "bg-blue-50 text-blue-700 border-blue-200" },
      "bi-annual": { label: "Bi-Annual", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
      "annual": { label: "Annual", color: "bg-green-50 text-green-700 border-green-200" }
    };

    const config = frequencyConfig[frequency as keyof typeof frequencyConfig] || { label: "Recurring", color: "bg-gray-50 text-gray-700 border-gray-200" };

    return (
      <Badge variant="outline" className={config.color}>
        <RefreshCw className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(dateString));
  };

  const getDaysUntilDue = (dateString?: string) => {
    if (!dateString) return null;
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredServices = services.filter(service => {
    if (filter === "all") return true;
    if (filter === "one-time") return !service.isRecurring;
    if (filter === "recurring") return service.isRecurring;
    return true;
  });

  const handleManageService = (service: Service) => {
    setSelectedService(service);
    setNextDueDate(service.nextDueDate ? new Date(service.nextDueDate) : undefined);
    setIsInactive(service.status === "inactive");
    setManageDialogOpen(true);
  };

  const handleSaveChanges = () => {
    // Here you would typically update the service in your backend
    console.log("Saving changes:", {
      serviceId: selectedService?.id,
      nextDueDate,
      isInactive
    });
    setManageDialogOpen(false);
  };

  const handleDeleteService = (service: Service) => {
    // Here you would typically delete the service from your backend
    if (confirm(`Are you sure you want to delete "${service.name}"?`)) {
      console.log("Deleting service:", service.id);
      // Add actual delete logic here
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">One-Time & Recurring Services</h2>
        <p className="text-muted-foreground mt-1">
          All services and compliance tasks for this entity
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("all")}
        >
          All ({services.length})
        </Button>
        <Button
          variant={filter === "one-time" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("one-time")}
        >
          One-time ({services.filter(s => !s.isRecurring).length})
        </Button>
        <Button
          variant={filter === "recurring" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("recurring")}
        >
          Recurring ({services.filter(s => s.isRecurring).length})
        </Button>
      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 gap-3">
          {filteredServices.map((service) => {
            const daysUntilDue = getDaysUntilDue(service.nextDueDate);
            
            return (
              <Card key={service.id} className="hover:shadow-md transition-all duration-200">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Title Row */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <h3 className="font-semibold text-lg">{service.name}</h3>
                        <div className="flex items-center gap-2">
                          {getFrequencyBadge(service.frequency, service.isRecurring)}
                          {getStatusBadge(service.status)}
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
                          <DropdownMenuItem onClick={() => router.push(`/dashboard/projects/${service.id}`)}>
                            <FileText className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground">
                      {service.description}
                    </p>

                    {/* Details Row */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <CalendarIconLucide className="h-3.5 w-3.5" />
                          {service.isRecurring ? "Next:" : "Due:"} {formatDate(service.nextDueDate || "")}
                          {/* Only show days remaining/overdue for one-time services */}
                          {!service.isRecurring && daysUntilDue !== null && (
                            <span className={`font-medium ${daysUntilDue < 0 ? "text-red-600" : daysUntilDue <= 7 ? "text-orange-600" : "text-green-600"}`}>
                              ({daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days`})
                            </span>
                          )}
                        </span>
                        {service.isRecurring && service.lastCompletedDate && (
                          <span className="text-muted-foreground">
                            Last: {formatDate(service.lastCompletedDate)}
                          </span>
                        )}
                      </div>
                      
                      {/* Show warning if previous instance was not completed */}
                      {service.isRecurring && service.previousIncomplete && (
                        <div className="flex items-center gap-2 text-sm text-orange-600">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>Previous instance was not completed</span>
                        </div>
                      )}
                    </div>

                    {/* Progress Bar for One-time Services */}
                    {!service.isRecurring && service.progress !== undefined && (
                      <div className="flex items-center gap-3">
                        <Progress value={service.progress} className="flex-1 h-2" />
                        <span className="text-sm font-medium">{service.progress}%</span>
                      </div>
                    )}
                    
                    {/* Current Pending Task */}
                    {service.currentPendingTask && service.currentPendingTask.assignedTo === "Client" && (
                      <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <div>
                            <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                              Action Required: {service.currentPendingTask.title}
                            </p>
                            <p className="text-xs text-amber-700 dark:text-amber-300">
                              Waiting for client to complete this task
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      </div>
                    )}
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
            <h3 className="text-lg font-medium mb-2">No Services</h3>
            <p className="text-muted-foreground mb-4">
              No services match your current filter.
            </p>
            <Button onClick={() => setFilter("all")}>
              View All Services
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Manage Service Dialog */}
      <Dialog open={manageDialogOpen} onOpenChange={setManageDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Manage Service</DialogTitle>
            <DialogDescription>
              Update the service settings for {selectedService?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="next-due-date">Next Due Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="next-due-date"
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !nextDueDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {nextDueDate ? format(nextDueDate, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={nextDueDate}
                    onSelect={setNextDueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="inactive-toggle" className="text-base">
                Set as Inactive
              </Label>
              <Switch
                id="inactive-toggle"
                checked={isInactive}
                onCheckedChange={setIsInactive}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setManageDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}