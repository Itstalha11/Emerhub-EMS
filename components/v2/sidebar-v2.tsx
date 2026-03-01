"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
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
  Search,
  Sparkles,
  ChevronLeft,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";

const corporateAccounts = [
  { id: "1", name: "ABC Corporation", initials: "ABC", role: "Admin" },
  { id: "2", name: "TechStart Inc", initials: "TSI", role: "Viewer" },
  { id: "3", name: "Global Solutions Ltd", initials: "GSL", role: "Admin" },
];

const clientInfo = { name: "John Doe", initials: "JD", email: "john@abccorp.com" };

const navGroups = [
  {
    label: null,
    items: [
      { title: "Overview", url: "/dashboard-v2", icon: Home, exact: true },
      { title: "My Companies", url: "/dashboard/entities", icon: Building2 },
      { title: "My Documents", url: "/dashboard/documents", icon: FileText },
    ],
  },
  {
    label: "Services",
    items: [
      { title: "Active Services", url: "/dashboard/projects", icon: Briefcase },
      { title: "Applications", url: "/dashboard/applications", icon: FolderArchive },
      { title: "Action Items", url: "/dashboard/tasks", icon: ListTodo },
    ],
  },
  {
    label: null,
    items: [
      { title: "Service Catalog", url: "/dashboard/service-catalog", icon: Globe },
      { title: "Settings", url: "/dashboard/settings", icon: Settings },
    ],
  },
];

function CollapseButton() {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      onClick={toggleSidebar}
      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
    >
      <ChevronLeft className="h-4 w-4" />
      <span className="group-data-[collapsible=icon]:hidden">Collapse</span>
    </button>
  );
}

export function SidebarV2() {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();
  const [selectedAccount, setSelectedAccount] = useState(corporateAccounts[0]);

  const isActive = (url: string, exact?: boolean) => {
    if (exact) return pathname === url;
    return pathname === url || pathname.startsWith(url);
  };

  return (
    <Sidebar
      collapsible="icon"
      className="[&_[data-sidebar=sidebar]]:!bg-white [&_[data-sidebar=sidebar]]:!border-r [&_[data-sidebar=sidebar]]:!border-gray-100"
    >
      <SidebarHeader className="p-3 pb-2">
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-2 py-1.5 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] shrink-0">
            <span className="text-white font-bold text-sm">E</span>
          </div>
          <span className="text-[15px] font-semibold text-gray-900 group-data-[collapsible=icon]:hidden">
            Emerhub
          </span>
        </div>

        {/* Search */}
        <div className="mt-2 group-data-[collapsible=icon]:hidden">
          <button className="flex w-full items-center gap-2 rounded-lg border border-gray-200 bg-gray-50/50 px-3 py-2 text-sm text-gray-400 hover:bg-gray-50 transition-colors">
            <Search className="h-3.5 w-3.5" />
            <span className="flex-1 text-left">Search</span>
            <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-gray-200 bg-white px-1.5 font-mono text-[10px] font-medium text-gray-400 sm:flex">
              <span className="text-xs">&#8984;</span>K
            </kbd>
          </button>
        </div>
      </SidebarHeader>

      <SidebarContent className="flex h-full flex-col gap-1 px-3 py-2">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className={group.label ? "mt-3" : ""}>
            {group.label && (
              <div className="mb-1.5 px-2 text-[11px] font-medium uppercase tracking-wider text-gray-400 group-data-[collapsible=icon]:hidden">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.url, (item as any).exact);
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-[7px] text-[14px] transition-colors group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2 ${
                      active
                        ? "bg-[#2D96FF]/10 text-[#0F172A] font-medium"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <item.icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        active ? "text-[#2D96FF]" : "text-gray-400"
                      }`}
                    />
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </SidebarContent>

      <SidebarFooter className="px-3 pb-3 pt-1 space-y-2">
        {/* What's New Card */}
        <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-3 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2D96FF]/10">
              <Sparkles className="h-3 w-3 text-[#2D96FF]" />
            </div>
            <span className="text-[13px] font-medium text-gray-900">
              What&apos;s New
            </span>
            <span className="ml-auto inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2D96FF] px-1 text-[10px] font-medium text-white">
              3
            </span>
          </div>
          <p className="text-[12px] text-gray-500 leading-relaxed">
            View our latest updates
          </p>
        </div>

        {/* User profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left hover:bg-gray-50 transition-colors group-data-[collapsible=icon]:justify-center">
              <Avatar className="h-7 w-7 shrink-0">
                <AvatarFallback className="text-[11px] font-medium bg-gray-100 text-gray-600">
                  {clientInfo.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                <span className="block text-[13px] font-medium text-gray-700 truncate">
                  {clientInfo.email}
                </span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{clientInfo.name}</p>
                <p className="text-xs text-gray-500">{selectedAccount.name}</p>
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
                  Light
                  {theme === "light" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  Dark
                  {theme === "dark" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  System
                  {theme === "system" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Collapse */}
        <CollapseButton />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
