import { BackNavigation } from "@/components/projects/detail/back-navigation";
import { ServiceDetailLayout } from "@/components/projects/detail/service-detail-layout";
import { ServiceDetailHeader } from "@/components/projects/detail/service-detail-header";
import { ServiceDetailTabs } from "@/components/projects/detail/service-detail-tabs";
import { ServiceNotFound } from "@/components/projects/detail/service-not-found";
import { MOCK_SERVICES } from "@/components/projects/mock-data";

// Add the generateStaticParams function to resolve the export error
export async function generateStaticParams() {
  return MOCK_SERVICES.map((service) => ({
    id: service.id,
  }));
}

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const serviceId = params.id;
  
  // Find the service by ID
  const service = MOCK_SERVICES.find(s => s.id === serviceId);
  
  if (!service) {
    return <ServiceNotFound />;
  }
  
  return (
    <div className="container mx-auto p-4 space-y-8">
      <BackNavigation />
      <ServiceDetailHeader service={service} />
      <ServiceDetailLayout service={service}>
        <ServiceDetailTabs service={service} />
      </ServiceDetailLayout>
    </div>
  );
}