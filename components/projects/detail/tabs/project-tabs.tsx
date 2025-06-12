import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DetailsTab } from "./details-tab";
import { ActivityTab } from "./activity-tab";
import { DocumentsTab } from "./documents-tab";
import { RecurringSettingsTab } from "./recurring-settings-tab";

interface ProjectTabsProps {
  project: any;
}

export function ProjectTabs({ project }: ProjectTabsProps) {
  return (
    <Tabs defaultValue="details" className="space-y-4">
      <TabsList className="border-b border-gray-200 w-full rounded-none bg-transparent p-0">
        <TabsTrigger 
          value="details" 
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 text-gray-600 data-[state=active]:text-gray-900"
        >
          Details
        </TabsTrigger>
        <TabsTrigger 
          value="activity" 
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 text-gray-600 data-[state=active]:text-gray-900"
        >
          Activity
        </TabsTrigger>
        <TabsTrigger 
          value="documents" 
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 text-gray-600 data-[state=active]:text-gray-900"
        >
          Documents
        </TabsTrigger>
        {project.isRecurring && (
          <TabsTrigger 
            value="recurring-settings" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 text-gray-600 data-[state=active]:text-gray-900"
          >
            Recurring Settings
          </TabsTrigger>
        )}
      </TabsList>
      
      {/* Details Tab */}
      <TabsContent value="details">
        <DetailsTab project={project} />
      </TabsContent>
      
      {/* Activity Tab */}
      <TabsContent value="activity">
        <ActivityTab project={project} />
      </TabsContent>
      
      {/* Documents Tab */}
      <TabsContent value="documents">
        <DocumentsTab project={project} />
      </TabsContent>
      
      {/* Recurring Settings Tab */}
      {project.isRecurring && (
        <TabsContent value="recurring-settings">
          <RecurringSettingsTab project={project} />
        </TabsContent>
      )}
    </Tabs>
  );
}