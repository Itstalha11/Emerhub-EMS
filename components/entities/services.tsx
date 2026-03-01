"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Settings, 
  Calendar, 
  DollarSign,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  type: "compliance" | "registration" | "filing" | "consulting" | "legal";
  status: "active" | "pending" | "completed" | "overdue";
  startDate: string;
  nextDueDate?: string;
  frequency?: string;
  price: number;
  description: string;
  assignedTo: string;
}

interface ServicesProps {
  services?: Service[];
  entityId: string;
}

// Mock data for services
const MOCK_SERVICES: Service[] = [
  {
    id: "SRV-001",
    name: "Corporate Tax Filing",
    type: "filing",
    status: "active",
    startDate: "2024-01-15",
    nextDueDate: "2024-12-31",
    frequency: "Annual",
    price: 2500,
    description: "Annual corporate tax return preparation and filing",
    assignedTo: "Sarah Chen"
  },
  {
    id: "SRV-002", 
    name: "Company Secretary Services",
    type: "compliance",
    status: "active",
    startDate: "2024-01-01",
    nextDueDate: "2024-04-15",
    frequency: "Quarterly",
    price: 800,
    description: "Board meeting preparation and regulatory compliance",
    assignedTo: "Michael Wong"
  },
  {
    id: "SRV-003",
    name: "Business License Renewal",
    type: "registration",
    status: "pending",
    startDate: "2024-03-01",
    nextDueDate: "2024-06-30",
    frequency: "Annual",
    price: 500,
    description: "Annual business license renewal application",
    assignedTo: "Emily Chen"
  },
  {
    id: "SRV-004",
    name: "Legal Advisory",
    type: "legal",
    status: "completed",
    startDate: "2024-02-01",
    price: 1200,
    description: "Legal consultation for contract review",
    assignedTo: "David Park"
  }
];

export function Services({ services = MOCK_SERVICES, entityId }: ServicesProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge variant="default" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Active
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="secondary" className="bg-yellow-50 text-yellow-700 border-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Completed
          </Badge>
        );
      case "overdue":
        return (
          <Badge variant="destructive" className="bg-red-50 text-red-700 border-red-200">
            <AlertCircle className="h-3 w-3 mr-1" />
            Overdue
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      compliance: { color: "bg-purple-50 text-purple-700 border-purple-200", icon: FileText },
      registration: { color: "bg-blue-50 text-blue-700 border-blue-200", icon: Settings },
      filing: { color: "bg-orange-50 text-orange-700 border-orange-200", icon: Calendar },
      consulting: { color: "bg-green-50 text-green-700 border-green-200", icon: Settings },
      legal: { color: "bg-gray-50 text-gray-700 border-gray-200", icon: FileText }
    };

    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.consulting;
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`text-xs ${config.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {type.charAt(0).toUpperCase() + type.slice(1)}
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Services</h2>
          <p className="text-muted-foreground mt-1">
            Professional services provided for this entity
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Service
        </Button>
      </div>

      {/* Services Grid */}
      {services.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
          {services.map((service) => (
            <Card key={service.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <div className="flex items-center gap-2">
                      {getTypeBadge(service.type)}
                      {getStatusBadge(service.status)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-primary">
                      {formatCurrency(service.price)}
                    </div>
                    {service.frequency && (
                      <div className="text-xs text-muted-foreground">
                        {service.frequency}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Start Date</div>
                    <div className="font-medium">{formatDate(service.startDate)}</div>
                  </div>
                  {service.nextDueDate && (
                    <div>
                      <div className="text-muted-foreground">Next Due Date</div>
                      <div className="font-medium">{formatDate(service.nextDueDate)}</div>
                    </div>
                  )}
                  <div>
                    <div className="text-muted-foreground">Assigned To</div>
                    <div className="font-medium">{service.assignedTo}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Service ID</div>
                    <div className="font-medium font-mono text-xs">{service.id}</div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    <Settings className="h-3 w-3 mr-2" />
                    Manage
                  </Button>
                  <Button variant="ghost" size="sm">
                    <FileText className="h-3 w-3 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No Services</h3>
            <p className="text-muted-foreground mb-4">
              No professional services have been configured for this entity yet.
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add First Service
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 