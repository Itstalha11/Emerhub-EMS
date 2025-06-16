"use client";

import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Search, Filter, FileText } from 'lucide-react';

// Application types data
const applicationTypes = [
  'License',
  'Immigration',
  'Tax',
  'Compliance',
  'Banking',
  'Insurance',
  'Registration'
];

const statusOptions = [
  'pending',
  'in-review', 
  'in-progress',
  'approved',
  'rejected'
];

interface ApplicationFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  typeFilter: string;
  setTypeFilter: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
}

export function ApplicationFilters({
  searchTerm,
  setSearchTerm,
  typeFilter,
  setTypeFilter,
  statusFilter,
  setStatusFilter,
}: ApplicationFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search applications by title, entity, type, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="h-4 w-4" />
          <span>Filter by:</span>
        </div>

        {/* Type Filter */}
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <SelectValue placeholder="All Types" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {applicationTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              <SelectValue placeholder="All Statuses" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {statusOptions.map((status) => (
              <SelectItem key={status} value={status}>
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${
                    status === 'approved' ? 'bg-green-500' :
                    status === 'rejected' ? 'bg-red-500' :
                    status === 'in-progress' ? 'bg-blue-500' :
                    status === 'in-review' ? 'bg-yellow-500' :
                    'bg-gray-500'
                  }`} />
                  <span className="capitalize">{status.replace('-', ' ')}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

      </div>
    </div>
  );
}

export default ApplicationFilters;