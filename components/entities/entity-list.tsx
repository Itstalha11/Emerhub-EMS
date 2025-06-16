"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent
} from '@/components/ui/card';
import { 
  Building2,
  Plus,
  User,
  Users,
  ArrowRight,
  MapPin,
  MoreVertical
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
  registrationNumber?: string;
  taxId?: string;
  // Mock data for demonstration
  complianceItems?: number;
  documentsCount?: number;
  usersCount?: number;
  dueInDays?: number;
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
      className={`${getStatusBadgeClass(status)} text-xs`}
    >
      {status === 'in-process' ? 'In-Process' : status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  // Mock user data for demonstration
  const getUserCount = (entityId: string) => {
    // This would come from your actual data
    return Math.floor(Math.random() * 5) + 1;
  };

  // Get status-based colors for the icon
  const getStatusColors = (status: string) => {
    switch (status) {
      case 'registered':
        return { bg: 'bg-green-50', icon: 'text-green-600' };
      case 'in-process':
        return { bg: 'bg-blue-50', icon: 'text-blue-600' };
      default:
        return { bg: 'bg-blue-50', icon: 'text-blue-600' };
    }
  };

  return (
    <div className="space-y-4">
      {entities.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
          <Building2 className="h-12 w-12 text-muted-foreground" />
          <div className="text-center">
            <p className="text-muted-foreground mb-2">No entities found</p>
            <Link href="/dashboard/entities/create">
              <Button variant="outline" size="sm">
                <Plus className="mr-2 h-4 w-4" /> Add New Entity
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
            {entities.map((entity) => {
              const userCount = getUserCount(entity.id);
              const statusColors = getStatusColors(entity.status);
              
              return (
                <Link href={`/dashboard/entities/${entity.id}`} key={entity.id}>
                  <Card className="hover:shadow-md transition-all duration-200 cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-4">
                      {/* Left Section - Main Info */}
                      <div className="flex-1 min-w-0">
                        <div className="mb-2">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold text-lg leading-tight truncate">{entity.name}</h3>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {renderStatusBadge(entity.status)}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 text-sm text-muted-foreground">
                              <span className="text-base">{getCountryFlag(entity.countryCode)}</span>
                              {entity.country}
                            </span>
                            {entity.office && showColumns.includes('office') && (
                              <>
                                <span className="text-muted-foreground">•</span>
                                <span className="text-sm text-muted-foreground">{entity.office}</span>
                              </>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2 truncate">
                          {entity.type}
                        </p>
                        
                        <div className="flex items-center gap-4 text-sm">
                          {entity.registrationNumber && (
                            <div className="flex items-center gap-1">
                              <span className="text-muted-foreground">Reg:</span>
                              <span className="font-medium">{entity.registrationNumber}</span>
                            </div>
                          )}
                          {entity.clientOwner && showColumns.includes('clientOwner') && (
                            <div className="flex items-center gap-1">
                              <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center">
                                <span className="text-xs font-semibold text-primary">
                                  {entity.clientOwner.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <span className="text-muted-foreground">{entity.clientOwner.name}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Section - Users and Actions */}
                      <div className="flex items-center gap-4 flex-shrink-0">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{userCount} {userCount === 1 ? 'User' : 'Users'}</span>
                          </div>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8"
                              onClick={(e) => e.preventDefault()}
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/entities/${entity.id}`}>
                                <Building2 className="h-4 w-4 mr-2" />
                                View Details
                              </Link>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </Link>
              );
            })}
          </div>
        )}
    </div>
  );
}