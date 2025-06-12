"use client";

import { ServiceEditor } from '@/components/service/ServiceEditor'
import { ChevronLeftIcon, Calendar, ClockIcon, Eye, EyeOff } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ServicePageProps {
  params: {
    id: string
  }
}

// Mock service data - in a real app this would come from an API
const getServiceData = (id: string) => ({
  id,
  name: 'Company Registration Service',
  description: 'Complete company registration process in Indonesia',
  market: 'Indonesia',
  category: 'Corporate',
  status: 'published', // 'draft' or 'published'
  isRecurring: false, // true for recurring, false for one-time
  clientDirectoryVisible: true, // true if visible to clients, false if internal only
  frequency: 'annually' // if recurring
});

const mockSteps = [
  {
    id: '1',
    title: 'Document Collection',
    description: 'Collect all required documents for registration',
    order: 1
  },
  {
    id: '2', 
    title: 'Application Submission',
    description: 'Submit application to relevant authorities',
    order: 2
  }
];

const mockTasks = [
  {
    id: '1',
    title: 'Collect ID Documents',
    description: 'Collect passport and ID documents from all directors',
    stepId: '1',
    order: 1
  },
  {
    id: '2',
    title: 'Prepare Registration Forms',
    description: 'Fill out company registration forms',
    stepId: '2',
    order: 1
  }
];

export default function ServicePage({ params }: ServicePageProps) {
  const searchParams = useSearchParams();
  const isEditMode = searchParams.get('mode') === 'edit';
  const [service, setService] = useState(getServiceData(params.id));

  useEffect(() => {
    // Check if there's a new service in sessionStorage
    const newServiceData = sessionStorage.getItem('newService');
    if (newServiceData && isEditMode) {
      const parsedData = JSON.parse(newServiceData);
      if (parsedData.id === params.id) {
        setService({
          ...parsedData,
          description: '',
          market: 'Indonesia', // Default market
        });
        // Clear the sessionStorage
        sessionStorage.removeItem('newService');
      }
    }
  }, [params.id, isEditMode]);

  return (
    <div className="space-y-8">
            <Link href="/dashboard/services" className="flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeftIcon className="h-4 w-4 mr-1" />
        Back to Services
      </Link>
      
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{service.name}</h1>
          <p className="text-muted-foreground">
            Modify service template and workflow steps
          </p>
        </div>
        
        {/* Right-aligned badges */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Service Status Badge */}
          <Badge 
            variant={service.status === 'published' ? 'default' : 'secondary'}
            className="font-medium px-3 py-1"
          >
            {service.status === 'published' ? 'Published' : 'Draft'}
          </Badge>
          
          {/* Schedule Type Badge */}
          <Badge variant="outline" className="font-medium px-3 py-1">
            {service.isRecurring ? (
              <>
                <Calendar className="h-3.5 w-3.5 mr-1.5" />
                Recurring
              </>
            ) : (
              <>
                <ClockIcon className="h-3.5 w-3.5 mr-1.5" />
                One-time
              </>
            )}
          </Badge>
          
          {/* Client Visibility Badge */}
          <Badge variant="outline" className="font-medium px-3 py-1">
            {service.clientDirectoryVisible ? (
              <>
                <Eye className="h-3.5 w-3.5 mr-1.5" />
                Client Visible
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5 mr-1.5" />
                Internal Only
              </>
            )}
          </Badge>
        </div>
      </div>

      <ServiceEditor 
        service={service}
        initialSteps={mockSteps}
        initialTasks={mockTasks}
      />
    </div>
  )
}