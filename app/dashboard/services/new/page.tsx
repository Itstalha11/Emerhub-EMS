import { ServiceEditor } from '@/components/service/ServiceEditor'
import { ChevronLeftIcon } from 'lucide-react';
import Link from 'next/link';

// Empty service for new service creation
const newService = {
  id: '',
  name: '',
  description: '',
  market: '',
  category: '',
  status: 'draft'
};

export default function NewServicePage() {
  return (
    
    <div className="space-y-8">
      
      <Link href="/dashboard/services" className="flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeftIcon className="h-4 w-4 mr-1" />
        Back to Services
      </Link>
      
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Create Service</h2>
        <p className="text-muted-foreground">
          Design a new service template with workflow steps
        </p>
      </div>

      <ServiceEditor 
        service={newService}
        initialSteps={[]}
        initialTasks={[]}
      />
    </div>
  )
}