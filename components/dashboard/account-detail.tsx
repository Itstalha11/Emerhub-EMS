"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AccountUsers } from "@/components/dashboard/account-users";
import { AccountEntities } from "@/components/dashboard/account-entities";
import { AccountServices } from "@/components/dashboard/account-services";
import { AccountEditDialog } from "@/components/dashboard/account-edit-dialog";
import { Building, Calendar, Globe, Mail, MapPin, User, Users } from "lucide-react";

// Mock data - in a real app this would come from an API
const getAccountDetails = (id: string) => {
  return {
    id,
    name: "Global Ventures Ltd",
    status: "active",
    createdAt: "2024-04-01",
    primaryContact: {
      name: "John Doe",
      email: "john.doe@globalventures.com",
      phone: "+62 812 3456 7890",
    },
    userCount: 5,
    entityCount: 2,
    markets: ["Indonesia", "Vietnam"],
    address: "Jl. Sudirman No. 123, Jakarta, Indonesia",
  };
};

export function AccountDetail({ id }: { id: string }) {
  const account = getAccountDetails(id);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight">{account.name}</h2>
            <Badge
              variant={
                account.status === "active"
                  ? "default"
                  : account.status === "pending"
                  ? "secondary"
                  : "outline"
              }
            >
              {account.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Created on {new Date(account.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setEditDialogOpen(true)}>
            Edit Account
          </Button>
          <Link href={`/dashboard/accounts/${id}/view-as-client`}>
            <Button>Switch to Client View</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Primary Contact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.primaryContact.name}</span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.primaryContact.email}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Member since {new Date(account.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Account Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center">
                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.userCount} Users</span>
              </div>
              <div className="flex items-center">
                <Building className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.entityCount} Entities</span>
              </div>
              <div className="flex items-center">
                <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>
                  {account.markets.length} Markets: {account.markets.join(", ")}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{account.address}</span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.primaryContact.email}</span>
              </div>
              <div className="flex items-center">
                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                <Link 
                  href={`/dashboard/accounts/${id}/users`}
                  className="text-primary hover:underline"
                >
                  Manage Users
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="users" className="mt-6">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="entities">Entities</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
        </TabsList>
        <TabsContent value="users" className="mt-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Account Users</h3>
            <Link href={`/dashboard/accounts/${id}/users/invite`}>
              <Button>Invite User</Button>
            </Link>
          </div>
          <AccountUsers accountId={id} />
        </TabsContent>
        <TabsContent value="entities" className="mt-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Entities</h3>
            <Link href={`/dashboard/entities/create?accountId=${id}`}>
              <Button>Create Entity</Button>
            </Link>
          </div>
          <AccountEntities accountId={id} />
        </TabsContent>
        <TabsContent value="services" className="mt-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <Link href={`/dashboard/services/assign?accountId=${id}`}>
              <Button>Assign Service</Button>
            </Link>
          </div>
          <AccountServices accountId={id} />
        </TabsContent>
      </Tabs>
      
      <AccountEditDialog 
        accountId={id}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />
    </div>
  );
}