"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

export function AccountsFilter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [marketFilter, setMarketFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  return (
    <div className="flex flex-col md:flex-row gap-4 items-end">
      <div className="relative flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search accounts..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="flex-shrink-0 w-full md:w-48">
        <Label htmlFor="market" className="mb-2 block">Market</Label>
        <Select 
          defaultValue="all" 
          value={marketFilter} 
          onValueChange={setMarketFilter}
        >
          <SelectTrigger id="market">
            <SelectValue placeholder="Select market" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Markets</SelectItem>
            <SelectItem value="indonesia">Indonesia</SelectItem>
            <SelectItem value="vietnam">Vietnam</SelectItem>
            <SelectItem value="singapore">Singapore</SelectItem>
            <SelectItem value="philippines">Philippines</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex-shrink-0 w-full md:w-48">
        <Label htmlFor="status" className="mb-2 block">Status</Label>
        <Select 
          defaultValue="all" 
          value={statusFilter} 
          onValueChange={setStatusFilter}
        >
          <SelectTrigger id="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}