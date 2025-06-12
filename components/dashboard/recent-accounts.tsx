"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Mock data - in a real app this would come from an API
const recentAccounts = [
  {
    id: "1",
    name: "Global Ventures Ltd",
    createdAt: "2024-04-01",
    userCount: 5,
    market: "Indonesia",
    status: "active",
  },
  {
    id: "2",
    name: "Tech Innovations Co",
    createdAt: "2024-03-28",
    userCount: 3,
    market: "Vietnam",
    status: "active",
  },
  {
    id: "3",
    name: "Pacific Trading Group",
    createdAt: "2024-03-25",
    userCount: 4,
    market: "Multiple",
    status: "active",
  },
];

export function RecentAccounts() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {recentAccounts.map((account) => (
        <Card key={account.id}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{account.name}</CardTitle>
              <Badge variant={account.status === "active" ? "default" : "outline"}>
                {account.status}
              </Badge>
            </div>
            <CardDescription>
              Created: {new Date(account.createdAt).toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-3">
            <div className="text-sm">
              <p>Market: {account.market}</p>
              <p>Users: {account.userCount}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Link href={`/dashboard/accounts/${account.id}`} className="w-full">
              <Button variant="outline" className="w-full">View Details</Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}