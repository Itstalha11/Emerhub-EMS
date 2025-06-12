"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Building2, Calendar, Edit, Users, CheckCircle2, FileText, ChevronDown, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCountryFlag, formatDate, getStatusBadgeClass, getPriorityBadgeClass, getStatusBadgeVariant, getPriorityBadgeVariant } from '@/lib/utils';

// Import entity detail components
import ActivityLog from '@/components/entities/activity-log';
import UserList from '@/components/entities/user-list';
import ComplianceCalendar from '@/components/entities/compliance-calendar';
import { UnifiedServices } from '@/components/entities/unified-services';
import { DocumentSection } from '@/components/ui/document-section';
import { CorporateStructure } from '@/components/entities/corporate-structure';
import { EntityOverview } from '@/components/entities/entity-overview';

// Type definitions
interface ComplianceItem {
  id: string;
  status: string;
  name: string;
  dueDate: string;
  priority: string;
  service: string;
  [key: string]: any;
}

interface EntityData {
  id: string;
  name: string;
  status: string;
  registrationNumber: string;
  country: string;
  taxId?: string;
  type?: string;
  registrationDate?: string;
  registrationAddress?: string;
  complianceItems?: ComplianceItem[];
  directors?: any[];
  shareholders?: any[];
  documents?: any[];
  licenses?: any[];
  visasPermits?: any[];
  corporateStructure?: any;
  services?: any[];
  recurringServices?: any[];
  users?: any[];
  [key: string]: any;
}

interface EntityDetailsClientProps {
  entity: EntityData;
}

export default function EntityDetailsClient({
  entity
}: EntityDetailsClientProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [entityStatus, setEntityStatus] = useState(entity.status);

  const handleDocumentUpload = () => {
    // Handle document upload for entity
    console.log('Upload document for entity', entity.id);
  };

  const handleStatusChange = (newStatus: string) => {
    setEntityStatus(newStatus);
    // In a real application, this would make an API call to update the entity status
    console.log('Updating entity status to:', newStatus);
  };

  const statusOptions = [
    { 
      value: 'registered', 
      label: 'Registered',
      variant: 'default' as const,
      className: 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
    },
    { 
      value: 'in-progress', 
      label: 'In-Progress',
      variant: 'secondary' as const,
      className: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
    },
    { 
      value: 'archived', 
      label: 'Archived',
      variant: 'destructive' as const,
      className: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100',
      icon: <Trash2 className="h-3 w-3 mr-1" />
    }
  ];

  const getCurrentStatusOption = () => {
    return statusOptions.find(option => option.value === entityStatus) || statusOptions[0];
  };

  if (!entity) {
    return (
      <div className="container mx-auto py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Entity Not Found</h1>
        <p className="mb-6">The entity you are looking for does not exist.</p>
        <Button asChild>
          <Link href="/">Go Back to Entities</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 max-w-7xl">
      {/* Header Section */}
      <div className="mb-5">
        <div className="flex items-center mb-2">
          <Button variant="ghost" asChild className="mr-4 p-1">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Entities
            </Link>
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">{entity.name}</h1>
              <Select value={entityStatus} onValueChange={handleStatusChange}>
                <SelectTrigger className={`w-auto h-7 border ${getCurrentStatusOption().className}`}>
                  <div className="flex items-center">
                    {getCurrentStatusOption().icon}
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem 
                      key={option.value} 
                      value={option.value}
                      className={`${option.className} focus:${option.className}`}
                    >
                      <div className="flex items-center">
                        {option.icon}
                        {option.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <p className="text-muted-foreground mt-1">
              {entity.registrationNumber} • {entity.country}
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        {/* Compliance Health */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Compliance Health</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(() => {
                const totalCompliance = entity.complianceItems?.length || 0;
                const overdueCompliance = entity.complianceItems?.filter((item: ComplianceItem) => item.status === 'overdue')?.length || 0;
                const healthScore = totalCompliance > 0 ? Math.round(((totalCompliance - overdueCompliance) / totalCompliance) * 100) : 100;
                return healthScore;
              })()}%
            </div>
            <Progress 
              value={(() => {
                const totalCompliance = entity.complianceItems?.length || 0;
                const overdueCompliance = entity.complianceItems?.filter((item: ComplianceItem) => item.status === 'overdue')?.length || 0;
                return totalCompliance > 0 ? Math.round(((totalCompliance - overdueCompliance) / totalCompliance) * 100) : 100;
              })()} 
              className="mt-2 h-2" 
            />
            <p className="text-xs text-muted-foreground mt-1">
              {(() => {
                const overdueCompliance = entity.complianceItems?.filter((item: ComplianceItem) => item.status === 'overdue')?.length || 0;
                return overdueCompliance > 0 ? `${overdueCompliance} overdue items` : 'All items up to date';
              })()}
            </p>
          </CardContent>
        </Card>

        {/* Stakeholders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Stakeholders</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(entity.directors?.length || 0) + (entity.shareholders?.length || 0)}
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
              <span>{entity.directors?.length || 0} Directors</span>
              <span>•</span>
              <span>{entity.shareholders?.length || 0} Shareholders</span>
            </div>
          </CardContent>
        </Card>

        {/* Documents */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{entity.documents?.length || 0}</div>
            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
              <span>{entity.licenses?.length || 0} Licenses</span>
              <span>•</span>
              <span>{entity.visasPermits?.length || 0} Visas/Permits</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Navigation */}
      <div className="mb-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="border-b flex justify-center">
            <TabsList className="bg-transparent h-auto p-0">
              <TabsTrigger 
                value="overview" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="corporate-structure" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                Corporate Structure
              </TabsTrigger>
              <TabsTrigger 
                value="documents" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                Documents
              </TabsTrigger>
              <TabsTrigger 
                value="tasks" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                Tasks
              </TabsTrigger>
              <TabsTrigger 
                value="services" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                Services
              </TabsTrigger>
              <TabsTrigger 
                value="users" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                Users
              </TabsTrigger>
              <TabsTrigger 
                value="history" 
                className="py-2 px-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none bg-transparent"
              >
                History
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content */}
          <TabsContent value="overview" className="mt-6">
            <EntityOverview entity={{
              ...entity, 
              status: entityStatus,
              taxId: entity.taxId || '',
              type: entity.type || '',
              registrationDate: entity.registrationDate || '',
              registrationAddress: entity.registrationAddress || ''
            }} />
          </TabsContent>

          <TabsContent value="corporate-structure" className="mt-6">
            {entity.corporateStructure ? (
              <CorporateStructure data={entity.corporateStructure} />
            ) : (
              <div className="text-center py-12">
                <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">No Corporate Structure Data</h3>
                <p className="text-muted-foreground">Corporate structure information is not available for this entity.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="documents" className="mt-6">
            <DocumentSection
              documents={entity.documents || []}
              title="Entity Documents"
              description="All official documents related to this entity"
              onUpload={handleDocumentUpload}
              entityType="entity"
            />
          </TabsContent>

          <TabsContent value="tasks" className="mt-6">
            <ComplianceCalendar 
              complianceItems={entity.complianceItems || []}
            />
          </TabsContent>

          <TabsContent value="services" className="mt-6">
            <UnifiedServices services={[...(entity.services || []), ...(entity.recurringServices || [])]} entityId={entity.id} />
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <UserList 
              users={entity.users || []}
              entityId={entity.id}
            />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <ActivityLog />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}