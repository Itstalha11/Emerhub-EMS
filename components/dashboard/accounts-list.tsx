"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Users, Building, Globe } from "lucide-react";
import { AccountEditDialog } from "@/components/dashboard/account-edit-dialog";

// Mock data - in a real app this would come from an API
const accounts = [
  {
    id: "1",
    name: "Global Ventures Ltd",
    createdAt: "2024-04-01",
    userCount: 5,
    entityCount: 2,
    markets: ["Indonesia", "Vietnam"],
    status: "active",
  },
  {
    id: "2",
    name: "Tech Innovations Co",
    createdAt: "2024-03-28",
    userCount: 3,
    entityCount: 1,
    markets: ["Vietnam"],
    status: "active",
  },
  {
    id: "3",
    name: "Pacific Trading Group",
    createdAt: "2024-03-25",
    userCount: 4,
    entityCount: 3,
    markets: ["Indonesia", "Singapore", "Philippines"],
    status: "active",
  },
  {
    id: "4",
    name: "Digital Solutions Inc",
    createdAt: "2024-03-20",
    userCount: 2,
    entityCount: 1,
    markets: ["Indonesia"],
    status: "pending",
  },
  {
    id: "5",
    name: "Northern Investment Partners",
    createdAt: "2024-03-15",
    userCount: 6,
    entityCount: 2,
    markets: ["Singapore", "Vietnam"],
    status: "active",
  },
  {
    id: "6",
    name: "Oceanic Exports Ltd",
    createdAt: "2024-03-10",
    userCount: 3,
    entityCount: 2,
    markets: ["Philippines", "Indonesia"],
    status: "inactive",
  },
];

export function AccountsList() {
  const [editingAccountId, setEditingAccountId] = useState<string | null>(null);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {accounts.map((account) => (
        <Card key={account.id}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg truncate">{account.name}</CardTitle>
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
            <CardDescription>
              Created: {new Date(account.createdAt).toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="grid gap-2">
              <div className="flex items-center text-sm">
                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.userCount} Users</span>
              </div>
              <div className="flex items-center text-sm">
                <Building className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{account.entityCount} Entities</span>
              </div>
              <div className="flex items-center text-sm">
                <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>
                  {account.markets.length > 1
                    ? `${account.markets.length} Markets`
                    : account.markets[0]}
                </span>
              </div>
              {account.markets.length > 1 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {account.markets.map((market) => (
                    <Badge variant="outline" key={market} className="text-xs">
                      {market}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="flex-1 mr-2">
              <Button variant="outline" className="w-full" disabled>
                Switch to Client View
              </Button>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">Actions</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setEditingAccountId(account.id)}>
                  Edit Account
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardFooter>
        </Card>
      ))}
      
      {editingAccountId && (
        <AccountEditDialog 
          accountId={editingAccountId}
          open={!!editingAccountId} 
          onOpenChange={(open) => !open && setEditingAccountId(null)}
        />
      )}
    </div>
  );
}