"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { 
  Building2,
  FileText,
  FolderArchive,
  Home,
  ListTodo,
  Briefcase,
  User,
  Settings,
  ChevronDown,
  Moon,
  Sun,
  Monitor,
  Globe,
  Check,
  ChevronsUpDown,
  Users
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

// Mock data for multiple corporate accounts
const corporateAccounts = [
  {
    id: "1",
    name: "ABC Corporation",
    initials: "ABC",
    role: "Admin",
    logo: null
  },
  {
    id: "2", 
    name: "TechStart Inc",
    initials: "TSI",
    role: "Viewer",
    logo: null
  },
  {
    id: "3",
    name: "Global Solutions Ltd",
    initials: "GSL", 
    role: "Admin",
    logo: null
  }
];

const clientInfo = {
  name: "John Doe",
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
    url: "/dashboard/documents",
    icon: FileText,
  },
];

const activitiesItems = [
  {
    title: "Services",
    url: "/dashboard/projects",
    icon: Briefcase,
  },
  {
    title: "Applications",
    url: "/dashboard/applications",
    icon: FolderArchive,
  },
  {
    title: "Tasks",
    url: "/dashboard/tasks",
    icon: ListTodo,
  },
];

const catalogItems = [
  {
    title: "Service Catalog",
    url: "/dashboard/service-catalog",
    icon: Globe,
  },
];

const corporateItems = [
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];


export function ClientSideMenu() {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();
  const [selectedAccount, setSelectedAccount] = useState(corporateAccounts[0]);

  const handleAccountSwitch = (account: typeof corporateAccounts[0]) => {
    setSelectedAccount(account);
    // In a real app, this would trigger a context switch or API call
    console.log('Switching to account:', account.name);
  };

  return (
    <Sidebar collapsible="icon" className="[&_[data-sidebar=sidebar]]:bg-[#F9FAFB]">
      {/* Integrated Header - Logo + Current Account (True Approach 2) */}
      <SidebarHeader className="p-4 border-b border-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-accent transition-colors group-data-[collapsible=icon]:justify-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="flex flex-col flex-1 min-w-0 text-left group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-semibold">Emerhub Portal</span>
                <span className="text-xs text-muted-foreground truncate">{selectedAccount.name} • {selectedAccount.role}</span>
              </div>
              <ChevronsUpDown className="h-4 w-4 opacity-50 group-data-[collapsible=icon]:hidden" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            <DropdownMenuLabel>Switch Corporate Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {corporateAccounts.map((account) => (
              <DropdownMenuItem
                key={account.id}
                onClick={() => handleAccountSwitch(account)}
                className="flex items-center gap-3 p-3"
              >
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary">
                    {account.initials}
                  </span>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-sm font-medium truncate">{account.name}</span>
                  <span className="text-xs text-muted-foreground truncate">{account.role} Access</span>
                </div>
                {selectedAccount.id === account.id && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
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
          <h2 className="mb-2 px-4 text-sm font-semibold tracking-tight">Catalog</h2>
          <div className="space-y-1">
            {catalogItems.map((item) => (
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
          <h2 className="mb-2 px-4 text-sm font-semibold tracking-tight">Corporate Accounts</h2>
          <div className="space-y-1">
            {corporateItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary ${
                  pathname === item.url || pathname.startsWith(item.url)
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
                <span className="text-xs text-muted-foreground truncate">{selectedAccount.name}</span>
              </div>
              <ChevronDown className="h-4 w-4 opacity-50 group-data-[collapsible=icon]:hidden" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{clientInfo.name}</p>
                <p className="text-xs text-muted-foreground">{selectedAccount.name}</p>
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