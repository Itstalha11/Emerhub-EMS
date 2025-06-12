import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectTimeline } from "./timeline/project-timeline";
import { ProjectFiles } from "./files/project-files";
import { ProjectNotifications } from "./notifications/project-notifications";
import { ProjectActivity } from "./activity/project-activity";
import { RecurringSettingsTab } from "./tabs/recurring-settings-tab";

interface ProjectDetailTabsProps {
  project: any;
}

export function ProjectDetailTabs({ project }: ProjectDetailTabsProps) {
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
        {project.isRecurring && (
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
        <ProjectTimeline project={project} />
      </TabsContent>
      
      {/* Notifications Tab */}
      <TabsContent value="notifications">
        <ProjectNotifications project={project} />
      </TabsContent>
      
      {/* Files Tab */}
      <TabsContent value="files">
        <ProjectFiles project={project} />
      </TabsContent>
      
      {/* Activity Tab */}
      <TabsContent value="activity">
        <ProjectActivity project={project} />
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