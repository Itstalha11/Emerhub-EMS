"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

// Mock data - in a real app this would come from an API
const getAccountUsers = (accountId: string) => {
  return [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@globalventures.com",
      role: "Admin",
      lastActive: "2024-04-15T14:30:00Z",
      status: "active",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@globalventures.com",
      role: "Editor",
      lastActive: "2024-04-14T10:15:00Z",
      status: "active",
    },
    {
      id: "3",
      name: "Robert Johnson",
      email: "robert.johnson@globalventures.com",
      role: "Viewer",
      lastActive: "2024-04-10T09:45:00Z",
      status: "active",
    },
    {
      id: "4",
      name: "Sarah Williams",
      email: "sarah.williams@globalventures.com",
      role: "Editor",
      lastActive: "2024-04-13T16:20:00Z",
      status: "active",
    },
    {
      id: "5",
      name: "Michael Brown",
      email: "michael.brown@globalventures.com",
      role: "Viewer",
      lastActive: "2024-04-05T11:30:00Z",
      status: "invited",
    },
  ];
};

export function AccountUsers({ accountId }: { accountId: string }) {
  const users = getAccountUsers(accountId);

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }

  function formatLastActive(dateString: string) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Today";
    } else if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <Card key={user.id}>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={`https://i.pravatar.cc/150?u=${user.id}`} alt={user.name} />
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center">
                  <p className="text-sm font-medium truncate mr-2">{user.name}</p>
                  {user.status === "invited" && (
                    <Badge variant="outline">Invited</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                <div className="flex items-center mt-1">
                  <Badge variant="secondary" className="mr-2">
                    {user.role}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {user.status === "active" 
                      ? `Last active: ${formatLastActive(user.lastActive)}`
                      : "Awaiting acceptance"
                    }
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Link href={`/dashboard/accounts/${accountId}/users/${user.id}/edit`} className="w-full">
                        Edit User
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>Change Role</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {user.status === "invited" ? (
                      <DropdownMenuItem>Resend Invitation</DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem className="text-destructive">Remove User</DropdownMenuItem>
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