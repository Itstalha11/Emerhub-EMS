"use client";

import { User, Building2, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";


interface ServiceSidebarProps {
  service: any;
}

export function ServiceSidebar({ service }: ServiceSidebarProps) {
  // Mock account and contacts data
  const mockAccount = {
    id: "acc1",
    name: "Tech Global Ventures",
    email: "info@techglobalventures.com"
  };
  

  const teamData = {
    serviceOwner: { id: "u1", name: service.assignedTo || "Jane Doe", email: "jane@emerhub.com" },
    clientOwner: { id: "u2", name: "Robert Chen", email: "robert@example.com" }
  };
  
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6">
          {/* Account Section */}
          <div className="space-y-4 pb-6 border-b">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>Account</span>
            </div>
            <div className="pl-6">
              <p className="font-semibold">{mockAccount.name}</p>
              <p className="text-sm text-muted-foreground">{mockAccount.email}</p>
            </div>
          </div>
          
          {/* Service Details */}
          <div className="space-y-4 py-6 border-b">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Globe className="h-4 w-4" />
              <span>Service Details</span>
            </div>
            <div className="space-y-3 pl-6">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Entity</p>
                <p className="text-sm font-medium">{service.entity}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Market</p>
                <p className="text-sm font-medium">{service.market}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Service</p>
                <p className="text-sm font-medium">{service.serviceTemplate}</p>
              </div>
            </div>
          </div>
          
          {/* Team */}
          <div className="space-y-4 py-6">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Team</span>
            </div>
            <div className="space-y-3 pl-6">
              {/* Service Owner */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Service Owner</p>
                <p className="text-sm font-medium">{teamData.serviceOwner.name}</p>
                <p className="text-xs text-muted-foreground">{teamData.serviceOwner.email}</p>
              </div>
              
              {/* Client Owner */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Client Owner</p>
                <p className="text-sm font-medium">{teamData.clientOwner.name}</p>
                <p className="text-xs text-muted-foreground">{teamData.clientOwner.email}</p>
              </div>
            </div>
          </div>
          
        </CardContent>
      </Card>
      
      {/* Action Buttons Card */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Building2 className="mr-2 h-4 w-4" />
            View Entity Details
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}