import { SidebarV3 } from "@/components/v3/sidebar-v3";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function DashboardV3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <SidebarV3 />
      <SidebarInset>
        <div className="flex-1 overflow-auto min-h-screen bg-[hsl(var(--v3-page))]">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
