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
  FileText,
  Building2,
  Plus,
  User,
  Users,
  ArrowRight,
  Hash,
  MapPin
} from 'lucide-react';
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-muted-foreground">
            {description || `${entities.length} entit${entities.length !== 1 ? 'ies' : 'y'} total`}
          </p>
        </div>
        <Badge variant="secondary" className="font-mono">
          Showing: {entities.length}
        </Badge>
      </div>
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
          <div className="grid gap-4 md:grid-cols-2">
            {entities.map((entity) => {
              const userCount = getUserCount(entity.id);
              const statusColors = getStatusColors(entity.status);
              
              return (
                <Card key={entity.id} className="group relative overflow-hidden transition-all hover:shadow-lg">
                  <div className="p-6">
                    {/* Header Section */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`h-10 w-10 rounded-lg ${statusColors.bg} flex items-center justify-center flex-shrink-0`}>
                        <Building2 className={`h-5 w-5 ${statusColors.icon}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-base truncate pr-2">
                            {entity.name}
                          </h3>
                          {renderStatusBadge(entity.status)}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {entity.type}
                        </p>
                      </div>
                    </div>

                    {/* Location Section */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{getCountryFlag(entity.countryCode)} {entity.country}</span>
                      {entity.office && showColumns.includes('office') && (
                        <span>• {entity.office}</span>
                      )}
                    </div>

                    {/* Details Grid */}
                    <div className="space-y-3 mb-4">
                      {/* Registration Info */}
                      {(entity.registrationNumber || entity.taxId) && (
                        <div className="grid grid-cols-2 gap-3 p-3 bg-muted/30 rounded-lg">
                          {entity.registrationNumber && (
                            <div>
                              <p className="text-xs text-muted-foreground mb-0.5">Registration</p>
                              <p className="text-sm font-medium">{entity.registrationNumber}</p>
                            </div>
                          )}
                          {entity.taxId && (
                            <div>
                              <p className="text-xs text-muted-foreground mb-0.5">Tax ID</p>
                              <p className="text-sm font-medium">{entity.taxId}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Client Owner */}
                      {entity.clientOwner && showColumns.includes('clientOwner') && (
                        <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-background flex items-center justify-center">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium truncate">{entity.clientOwner.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{entity.clientOwner.email}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer Section */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{userCount} {userCount === 1 ? 'User' : 'Users'}</span>
                      </div>
                      <Link href={`/dashboard/entities/${entity.id}`}>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-8 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        >
                          View Details
                          <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}