"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { 
  BarChart3,
  Building2,
  FileText,
  FolderArchive,
  Globe,
  Home,
  ListTodo,
  Briefcase,
  ShieldCheck,
  Truck,
  Stamp,
  Award,
  StampIcon as Passport,
  PlusCircle,
  User,
  Settings,
  ChevronDown,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

const clientInfo = {
  name: "John Doe",
  company: "ABC Corporation", 
  initials: "JD"
};

const menuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Entities",
    url: "/dashboard/entities",
    icon: Building2,
  },
  {
    title: "Documents",
    url: "/documents",
    icon: FileText,
  },
  {
    title: "eSign",
    url: "/esign",
    icon: ShieldCheck,
  },
];

const activitiesItems = [
  {
    title: "Projects",
    url: "/dashboard/projects",
    icon: Briefcase,
  },
  {
    title: "Applications",
    url: "/applications",
    icon: FolderArchive,
  },
  {
    title: "Tasks",
    url: "/dashboard/tasks",
    icon: ListTodo,
  },
];

const servicesItems = [
  {
    title: "Licenses",
    url: "/licenses",
    icon: Award,
  },
  {
    title: "Visas & Work Permits",
    url: "/visas-permits",
    icon: Passport,
  },
  {
    title: "Trademarks",
    url: "/trademarks",
    icon: Stamp,
  },
  {
    title: "Product Certifications",
    url: "/product-certifications",
    icon: ShieldCheck,
  },
  {
    title: "Shipments",
    url: "/shipments",
    icon: Truck,
  },
];

const analyticsItems = [
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Countries",
    url: "/countries",
    icon: Globe,
  },
];

export function ClientSideMenu() {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-6">
        <Link 
          href="/dashboard" 
          className="flex items-center gap-3 group"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-4 w-4" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold">
              Emerhub
            </span>
            <span className="text-xs text-muted-foreground">
              Client Portal
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex h-full flex-col gap-2 py-2">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-sm font-semibold tracking-tight">Menu</h2>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary ${
                  pathname === item.url || (item.url !== "/dashboard" && pathname.startsWith(item.url))
                    ? "bg-muted font-medium text-primary" 
                    : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-sm font-semibold tracking-tight">Activities</h2>
          <div className="space-y-1">
            {activitiesItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary ${
                  pathname.startsWith(item.url) 
                    ? "bg-muted font-medium text-primary" 
                    : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-sm font-semibold tracking-tight">Services</h2>
          <div className="space-y-1">
            {servicesItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary ${
                  pathname.startsWith(item.url) 
                    ? "bg-muted font-medium text-primary" 
                    : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-sm font-semibold tracking-tight">Analytics</h2>
          <div className="space-y-1">
            {analyticsItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary ${
                  pathname.startsWith(item.url) 
                    ? "bg-muted font-medium text-primary" 
                    : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-accent transition-colors group-data-[collapsible=icon]:justify-center">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-sm font-medium">
                  {clientInfo.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col flex-1 min-w-0 text-left group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-medium truncate">{clientInfo.name}</span>
                <span className="text-xs text-muted-foreground truncate">{clientInfo.company}</span>
              </div>
              <ChevronDown className="h-4 w-4 opacity-50 group-data-[collapsible=icon]:hidden" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{clientInfo.name}</p>
                <p className="text-xs text-muted-foreground">{clientInfo.company}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Monitor className="mr-2 h-4 w-4" />
                <span>Theme</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Light</span>
                  {theme === "light" && <span className="ml-auto">✓</span>}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                  {theme === "dark" && <span className="ml-auto">✓</span>}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  <span>System</span>
                  {theme === "system" && <span className="ml-auto">✓</span>}
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

export default ClientSideMenu;