"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';
import { Hash, CreditCard, Calendar, FileText } from 'lucide-react';

interface EntityInformationProps {
  entity: {
    registrationNumber: string;
    taxId: string;
    registrationDate: string;
    expiryDate?: string;
    type: string;
  };
  compact?: boolean;
}

function DetailItem({ icon: Icon, label, value }: { 
  icon: any; 
  label: string; 
  value: string; 
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-1.5 bg-primary/10 rounded-md">
        <Icon className="h-3.5 w-3.5 text-primary" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium truncate" title={value}>{value}</p>
      </div>
    </div>
  );
}

// Simplified component focused on core registration data
export default function EntityInformation({ entity, compact = false }: EntityInformationProps) {
  if (compact) {
    return (
      <div className="space-y-3">
        <DetailItem 
          icon={Hash} 
          label="Registration Number" 
          value={entity.registrationNumber} 
        />
        <DetailItem 
          icon={CreditCard} 
          label="Tax ID" 
          value={entity.taxId} 
        />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Registration Details
        </CardTitle>
        <CardDescription>Core entity registration information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <DetailItem 
          icon={Hash} 
          label="Registration Number" 
          value={entity.registrationNumber} 
        />
        <DetailItem 
          icon={CreditCard} 
          label="Tax ID" 
          value={entity.taxId} 
        />
        <DetailItem 
          icon={Calendar} 
          label="Incorporation Date" 
          value={formatDate(entity.registrationDate)} 
        />
        {entity.expiryDate && (
          <DetailItem 
            icon={Calendar} 
            label="Expiry Date" 
            value={formatDate(entity.expiryDate)} 
          />
        )}
      </CardContent>
    </Card>
  );
}