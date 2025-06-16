import { ServiceSidebar } from "./service-sidebar";

interface ServiceDetailLayoutProps {
  service: any;
  children: React.ReactNode;
}

export function ServiceDetailLayout({ service, children }: ServiceDetailLayoutProps) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 w-full">
      {/* Main content */}
      <div className="xl:col-span-3 w-full min-w-0 order-2 xl:order-1 space-y-8">
        {children}
      </div>
      
      {/* Sidebar */}
      <div className="xl:col-span-1 w-full order-1 xl:order-2">
        <div className="xl:sticky xl:top-6">
          <ServiceSidebar service={service} />
        </div>
      </div>
    </div>
  );
}