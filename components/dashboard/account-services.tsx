"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Repeat, Calendar, Clock, FileText, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data - in a real app this would come from an API
const getAccountServices = (accountId: string) => {
  return [
    {
      id: "1",
      name: "Company Registration",
      type: "one-time",
      status: "in-progress",
      progress: 60,
      dueDate: "2024-05-15",
      assignedTo: "Jane Smith",
      entity: {
        id: "1",
        name: "Global Ventures Indonesia PT",
      },
    },
    {
      id: "2",
      name: "Monthly Tax Compliance",
      type: "recurring",
      frequency: "monthly",
      status: "upcoming",
      progress: 0,
      dueDate: "2024-05-01",
      assignedTo: "Robert Johnson",
      entity: {
        id: "1",
        name: "Global Ventures Indonesia PT",
      },
    },
    {
      id: "3",
      name: "Annual Compliance Report",
      type: "recurring",
      frequency: "annual",
      status: "completed",
      progress: 100,
      dueDate: "2025-01-31",
      assignedTo: "John Doe",
      entity: {
        id: "2",
        name: "Global Ventures Vietnam LLC",
      },
    },
  ];
};

export function AccountServices({ accountId }: { accountId: string }) {
  const services = getAccountServices(accountId);

  function getStatusBadgeVariant(status: string) {
    switch (status) {
      case "completed":
        return "default";
      case "in-progress":
        return "secondary";
      case "upcoming":
        return "outline";
      default:
        return "outline";
    }
  }

  return (
    <div className="grid gap-4">
      {services.map((service) => (
        <Card key={service.id}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{service.name}</CardTitle>
                <CardDescription>
                  Entity: {service.entity.name}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {service.type === "recurring" && (
                  <Badge variant="outline" className="flex gap-1 items-center">
                    <Repeat className="h-3 w-3" />
                    {service.frequency}
                  </Badge>
                )}
                <Badge variant={getStatusBadgeVariant(service.status)}>
                  {service.status}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Progress</span>
                  <span>{service.progress}%</span>
                </div>
                <Progress value={service.progress} />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>
                    {service.status === "completed" 
                      ? "Completed" 
                      : `Due: ${new Date(service.dueDate).toLocaleDateString()}`}
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Assigned to: {service.assignedTo}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <Link href={`/dashboard/services/${service.id}`}>
                  <Button variant="outline" className="gap-2">
                    <FileText className="h-4 w-4" />
                    View Details
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Update Progress</DropdownMenuItem>
                    <DropdownMenuItem>Reassign Service</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {service.type === "recurring" && (
                      <DropdownMenuItem>Manage Schedule</DropdownMenuItem>
                    )}
                    {service.status !== "completed" && (
                      <DropdownMenuItem>Mark as Completed</DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}