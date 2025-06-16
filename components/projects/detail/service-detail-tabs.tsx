import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServiceTimeline } from "./timeline/service-timeline";
import { ServiceFiles } from "./files/service-files";
import { ServiceNotifications } from "./notifications/service-notifications";
import { ServiceActivity } from "./activity/service-activity";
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
        <TabsTrigger 
          value="notifications" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-primary data-[state=active]:font-medium"
        >
          Notifications
        </TabsTrigger>
        <TabsTrigger 
          value="files" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-primary data-[state=active]:font-medium"
        >
          Files
        </TabsTrigger>
        <TabsTrigger 
          value="activity" 
          className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-primary data-[state=active]:font-medium"
        >
          Recent Activity
        </TabsTrigger>
        {service.isRecurring && (
          <TabsTrigger 
            value="recurring-settings" 
            className="py-2 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none text-gray-500 data-[state=active]:text-primary data-[state=active]:font-medium"
          >
            Recurring Settings
          </TabsTrigger>
        )}
      </TabsList>
      
      {/* Timeline Tab */}
      <TabsContent value="timeline">
        <ServiceTimeline service={service} />
      </TabsContent>
      
      {/* Notifications Tab */}
      <TabsContent value="notifications">
        <ServiceNotifications service={service} />
      </TabsContent>
      
      {/* Files Tab */}
      <TabsContent value="files">
        <ServiceFiles service={service} />
      </TabsContent>
      
      {/* Activity Tab */}
      <TabsContent value="activity">
        <ServiceActivity service={service} />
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