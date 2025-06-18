import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServiceTimeline } from "./timeline/service-timeline";
import { RecurringSettingsTab } from "./tabs/recurring-settings-tab";

interface ServiceDetailTabsProps {
  service: any;
}

export function ServiceDetailTabs({ service }: ServiceDetailTabsProps) {
  return (
    <Tabs defaultValue="timeline" className="space-y-6">
      <TabsList className="bg-transparent p-0 h-auto border-b border-gray-200 w-auto gap-6">
        <TabsTrigger 
          value="timeline" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-primary data-[state=active]:font-medium"
        >
          Timeline
        </TabsTrigger>
        {service.isRecurring && (
          <TabsTrigger 
            value="recurring-settings" 
            className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-primary data-[state=active]:font-medium"
          >
            History
          </TabsTrigger>
        )}
      </TabsList>
      
      {/* Timeline Tab */}
      <TabsContent value="timeline">
        <ServiceTimeline service={service} />
      </TabsContent>
      
      {/* Recurring Settings Tab */}
      {service.isRecurring && (
        <TabsContent value="recurring-settings">
          <RecurringSettingsTab service={service} />
        </TabsContent>
      )}
    </Tabs>
  );
}