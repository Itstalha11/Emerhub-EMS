"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building, FileText, Clock, AlertCircle } from "lucide-react";
import { AccountEntities } from "@/components/dashboard/account-entities";
import { AccountServices } from "@/components/dashboard/account-services";

// Mock data - in a real app this would come from an API
const getClientOverview = (accountId: string) => {
  return {
    entitiesCount: 2,
    activeServicesCount: 3,
    upcomingDue: 2,
    complianceAlerts: 1,
  };
};

export function ClientView({ accountId }: { accountId: string }) {
  const overview = getClientOverview(accountId);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Client Dashboard</h2>
        <p className="text-muted-foreground">
          This is how your client sees their dashboard
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Entities</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.entitiesCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.activeServicesCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Due</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.upcomingDue}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Compliance Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.complianceAlerts}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="entities" className="mt-6">
        <TabsList>
          <TabsTrigger value="entities">My Entities</TabsTrigger>
          <TabsTrigger value="services">My Services</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>
        <TabsContent value="entities" className="mt-4">
          <h3 className="text-lg font-semibold mb-4">My Entities</h3>
          <AccountEntities accountId={accountId} />
        </TabsContent>
        <TabsContent value="services" className="mt-4">
          <h3 className="text-lg font-semibold mb-4">My Services</h3>
          <AccountServices accountId={accountId} />
        </TabsContent>
        <TabsContent value="documents" className="mt-4">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No Documents Available</h3>
            <p className="text-muted-foreground max-w-md mt-2">
              Your documents and files will appear here once they're uploaded by your account manager.
            </p>
          </div>
        </TabsContent>
        <TabsContent value="team" className="mt-4">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">Your Team</h3>
            <p className="text-muted-foreground max-w-md mt-2">
              Manage your team members and their access to your account. 
              Currently in client view mode.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Add this import at the top
import { Users } from "lucide-react";