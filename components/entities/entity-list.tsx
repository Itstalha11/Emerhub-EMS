"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  MoreHorizontal, 
  FileText,
  Building2,
  Plus,
  Calendar
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getCountryFlag, formatDate, getStatusBadgeVariant, getStatusBadgeClass } from '@/lib/utils';

// Unified entity data interface
export interface EntityData {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  office?: string;
  type: string;
  status: string;
  expiryDate?: string;
  clientOwner?: {
    name: string;
    email: string;
  };
}

interface EntityListProps {
  entities: EntityData[];
  variant?: 'basic' | 'detailed' | 'client-view';
  showColumns?: ('office' | 'expiry' | 'clientOwner')[];
  title?: string;
  description?: string;
}

export default function EntityList({ 
  entities, 
  variant = 'basic',
  showColumns = [],
  title = "Entities",
  description
}: EntityListProps) {
  const renderStatusBadge = (status: string) => (
    <Badge 
      variant={getStatusBadgeVariant(status)}
      className={getStatusBadgeClass(status)}
    >
      {status === 'in-process' ? 'In-Process' : status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  // Determine which columns to show based on variant and showColumns
  const shouldShowColumn = (column: string) => {
    if (variant === 'detailed') return true;
    if (variant === 'client-view' && column === 'clientOwner') return true;
    return showColumns.includes(column as any);
  };

  const getColumnCount = () => {
    let count = 3; // Base columns: name, type, status, actions
    if (shouldShowColumn('office')) count++;
    if (shouldShowColumn('expiry')) count++;
    if (shouldShowColumn('clientOwner')) count++;
    return count;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>
              {description || `${entities.length} entit${entities.length !== 1 ? 'ies' : 'y'} total`}
            </CardDescription>
          </div>
          <Badge variant="secondary" className="font-mono">
            {entities.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[250px]">Entity Name</TableHead>
                {shouldShowColumn('office') && (
                  <TableHead className="min-w-[150px]">Country (Office)</TableHead>
                )}
                <TableHead className="min-w-[150px]">Type</TableHead>
                <TableHead className="min-w-[100px]">Status</TableHead>
                {shouldShowColumn('expiry') && (
                  <TableHead className="min-w-[120px]">Expiry Date</TableHead>
                )}
                {shouldShowColumn('clientOwner') && (
                  <TableHead className="min-w-[200px]">Client Owner</TableHead>
                )}
                <TableHead className="text-right min-w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={getColumnCount()} className="text-center py-8">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Building2 className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">No entities found</p>
                      <Link href="/dashboard/entities/create">
                        <Button variant="outline" size="sm" className="mt-2">
                          <Plus className="mr-2 h-4 w-4" /> Add New Entity
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                entities.map((entity) => (
                  <TableRow key={entity.id}>
                    <TableCell className="font-medium">
                      <Link 
                        href={`/dashboard/entities/${entity.id}`} 
                        className="flex items-center gap-2 hover:underline"
                      >
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        {entity.name}
                      </Link>
                      {entity.expiryDate && !shouldShowColumn('expiry') && (
                        <div className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Expires {formatDate(entity.expiryDate)}
                        </div>
                      )}
                    </TableCell>
                    {shouldShowColumn('office') && (
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getCountryFlag(entity.countryCode)}</span>
                          <span>{entity.country} ({entity.office})</span>
                        </div>
                      </TableCell>
                    )}
                    <TableCell>{entity.type}</TableCell>
                    <TableCell>{renderStatusBadge(entity.status)}</TableCell>
                    {shouldShowColumn('expiry') && (
                      <TableCell>
                        <div className="text-sm">
                          {entity.expiryDate ? formatDate(entity.expiryDate) : 'N/A'}
                        </div>
                      </TableCell>
                    )}
                    {shouldShowColumn('clientOwner') && (
                      <TableCell>
                        {entity.clientOwner ? (
                          <div className="text-sm">
                            <div className="font-medium">{entity.clientOwner.name}</div>
                            <div className="text-xs text-muted-foreground">{entity.clientOwner.email}</div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-sm">N/A</span>
                        )}
                      </TableCell>
                    )}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/entities/${entity.id}`}>View Details</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/entities/${entity.id}/edit`}>Edit Entity</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/entities/${entity.id}/compliance`}>Compliance</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/entities/${entity.id}/documents`}>Documents</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/entities/${entity.id}/users`}>Manage Users</Link>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}