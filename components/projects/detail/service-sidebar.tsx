"use client";

import { format } from "date-fns";
import { User, Building2, Globe, ExternalLink, Users, Crown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Contact {
  id: string;
  name: string;
  email: string;
  isPrimary: boolean;
  avatar: string;
}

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
  
  const mockContacts: Contact[] = [
    { id: "contact1", name: "John Smith", email: "john@techglobalventures.com", isPrimary: true, avatar: "JS" },
    { id: "contact2", name: "Emily Wong", email: "emily@techglobalventures.com", isPrimary: false, avatar: "EW" }
  ];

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
          
          {/* Contacts Section */}
          <div className="space-y-4 py-6 border-b">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>Contacts ({mockContacts.length})</span>
            </div>
            <div className="space-y-3 pl-6">
              {mockContacts.map(contact => (
                <div key={contact.id} className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" alt={contact.name} />
                    <AvatarFallback className="text-xs bg-primary text-primary-foreground">{contact.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium truncate">{contact.name}</p>
                      {contact.isPrimary && (
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                          <Crown className="h-3 w-3 mr-1" />
                          Primary
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{contact.email}</p>
                  </div>
                </div>
              ))}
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
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Start Date</p>
                <p className="text-sm font-medium">{format(service.startDate, "MMM d, yyyy")}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">End Date</p>
                <p className="text-sm font-medium">{format(service.endDate, "MMM d, yyyy")}</p>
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
          <Button variant="outline" className="w-full justify-start">
            <ExternalLink className="mr-2 h-4 w-4" />
            View in HubSpot
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}