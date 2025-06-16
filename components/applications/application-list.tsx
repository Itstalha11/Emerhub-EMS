"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent
} from '@/components/ui/card';
import { 
  FileText,
  ArrowRight,
  Calendar,
  User,
  Building2,
  Clock
} from 'lucide-react';
import { getCountryFlag, formatDate } from '@/lib/utils';

// Application data interface
export interface ApplicationData {
  id: string;
  title: string;
  type: string;
  entity: string;
  country: string;
  countryCode: string;
  status: string;
  submittedDate: string;
  expectedCompletion: string;
  assignedTo: {
    name: string;
    email: string;
  };
  description: string;
}

interface ApplicationListProps {
  applications: ApplicationData[];
}

// Status badge configuration
const getStatusBadge = (status: string) => {
  const statusConfig = {
    'pending': { variant: 'secondary' as const, className: 'bg-gray-100 text-gray-800' },
    'in-review': { variant: 'secondary' as const, className: 'bg-yellow-100 text-yellow-800' },
    'in-progress': { variant: 'secondary' as const, className: 'bg-blue-100 text-blue-800' },
    'approved': { variant: 'secondary' as const, className: 'bg-green-100 text-green-800' },
    'rejected': { variant: 'destructive' as const, className: 'bg-red-100 text-red-800' },
  };
  return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
};


export default function ApplicationList({ applications }: ApplicationListProps) {
  if (applications.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No applications found</h3>
          <p className="text-muted-foreground">
            No applications match your current filters. Try adjusting your search criteria.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {applications.map((application) => {
        const statusBadge = getStatusBadge(application.status);

        return (
          <Card key={application.id} className="hover:shadow-md transition-all duration-200 hover:scale-[1.01] cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  {/* Header Row */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                          {application.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{application.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Badges Row */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge 
                      variant={statusBadge.variant}
                      className={statusBadge.className}
                    >
                      {application.status.replace('-', ' ')}
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      {application.type}
                    </Badge>
                  </div>

                  {/* Entity and Country Row */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      <span>{application.entity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getCountryFlag(application.countryCode)}</span>
                      <span>{application.country}</span>
                    </div>
                  </div>

                  {/* Timeline and Assignment Row */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Submitted {formatDate(application.submittedDate)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>Expected {formatDate(application.expectedCompletion)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>{application.assignedTo.name}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="ml-4 flex-shrink-0">
                  <Link href={`/applications/${application.id}`}>
                    <Button variant="ghost" size="icon" className="opacity-70 group-hover:opacity-100 hover:bg-primary/10 hover:text-primary transition-all">
                      <ArrowRight className="h-4 w-4" />
                      <span className="sr-only">View application details</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}