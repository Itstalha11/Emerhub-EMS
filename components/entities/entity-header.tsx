"use client";

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Building2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getStatusBadge, getCountryFlag } from '@/lib/utils';

interface EntityHeaderProps {
  entity: {
    id: string;
    name: string;
    country: string;
    countryCode: string;
    type: string;
    status: string;
  };
}

export default function EntityHeader({ entity }: EntityHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center mb-6">
      <Button variant="ghost" onClick={() => router.push('/')} className="mr-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="h-5 w-5 text-muted-foreground" />
          {entity.name}
        </h1>
        <div className="flex items-center gap-2 mt-1">
          <span>{getCountryFlag(entity.countryCode)}</span>
          <span className="text-muted-foreground">{entity.country}</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{entity.type}</span>
          <span className="text-muted-foreground">•</span>
          <Badge variant={getStatusBadge(entity.status).variant} className={getStatusBadge(entity.status).className}>
            {entity.status}
          </Badge>
        </div>
      </div>
      <Button className="ml-auto" asChild>
        <Link href={`/dashboard/entities/${entity.id}/edit`}>
          <Edit className="h-4 w-4 mr-2" />
          Edit Entity
        </Link>
      </Button>
    </div>
  );
}