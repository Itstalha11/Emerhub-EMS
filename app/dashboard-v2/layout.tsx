import { SidebarV2 } from "@/components/v2/sidebar-v2";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function DashboardV2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <SidebarV2 />
      <SidebarInset>
        <div className="flex-1 overflow-auto min-h-screen bg-white">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
