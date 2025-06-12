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
import { Building, Globe, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data - in a real app this would come from an API
const getAccountEntities = (accountId: string) => {
  return [
    {
      id: "1",
      name: "Global Ventures Indonesia PT",
      type: "PT (Perseroan Terbatas)",
      market: "Indonesia",
      status: "active",
      registrationNumber: "1234567890",
      incorporationDate: "2023-01-15",
    },
    {
      id: "2",
      name: "Global Ventures Vietnam LLC",
      type: "LLC (Limited Liability Company)",
      market: "Vietnam",
      status: "active",
      registrationNumber: "0987654321",
      incorporationDate: "2023-06-10",
    },
  ];
};

export function AccountEntities({ accountId }: { accountId: string }) {
  const entities = getAccountEntities(accountId);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {entities.map((entity) => (
        <Card key={entity.id}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{entity.name}</CardTitle>
              <Badge
                variant={entity.status === "active" ? "default" : "outline"}
              >
                {entity.status}
              </Badge>
            </div>
            <CardDescription>{entity.type}</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="space-y-2">
              <div className="flex items-center">
                <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{entity.market}</span>
              </div>
              <div className="flex items-center">
                <Building className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Registration: {entity.registrationNumber}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Incorporated: {new Date(entity.incorporationDate).toLocaleDateString()}
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <Link href={`/dashboard/entities/${entity.id}`}>
                <Button variant="outline">View Details</Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Actions</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Link href={`/dashboard/entities/${entity.id}/edit`} className="w-full">
                      Edit Entity
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href={`/dashboard/entities/${entity.id}/services`} className="w-full">
                      Manage Services
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link href={`/dashboard/entities/${entity.id}/compliance`} className="w-full">
                      View Compliance
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}