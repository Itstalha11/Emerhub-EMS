"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  Building2,
  FileText,
  FolderArchive,
  Home,
  ListTodo,
  Briefcase,
  User,
  Settings,
  Moon,
  Sun,
  Monitor,
  Globe,
  Check,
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

const clientInfo = {
  name: "John Doe",
  initials: "JD",
  email: "john@abccorp.com",
};

const navGroups = [
  {
    label: null,
    items: [
      { title: "Overview", url: "/dashboard-v3", icon: Home, exact: true },
      { title: "My Companies", url: "/dashboard/entities", icon: Building2 },
      { title: "My Documents", url: "/dashboard/documents", icon: FileText },
    ],
  },
  {
    label: "Services",
    items: [
      {
        title: "Active Services",
        url: "/dashboard/projects",
        icon: Briefcase,
      },
      {
        title: "Applications",
        url: "/dashboard/applications",
        icon: FolderArchive,
      },
      { title: "Action Items", url: "/dashboard/tasks", icon: ListTodo },
    ],
  },
  {
    label: null,
    items: [
      {
        title: "Service Catalog",
        url: "/dashboard/service-catalog",
        icon: Globe,
      },
      { title: "Settings", url: "/dashboard/settings", icon: Settings },
    ],
  },
];

function CollapseButton() {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      onClick={toggleSidebar}
      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))] hover:text-[hsl(var(--v3-text-primary))] group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
    >
      <ChevronLeft className="h-4 w-4" />
      <span className="group-data-[collapsible=icon]:hidden">Collapse</span>
    </button>
  );
}

export function SidebarV3() {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();

  const isActive = (url: string, exact?: boolean) => {
    if (exact) return pathname === url;
    return pathname === url || pathname.startsWith(url);
  };

  return (
    <Sidebar
      collapsible="icon"
      className="[&_[data-sidebar=sidebar]]:!bg-[hsl(var(--v3-card))] [&_[data-sidebar=sidebar]]:!border-r [&_[data-sidebar=sidebar]]:!border-[hsl(var(--v3-card-border))]"
    >
      <SidebarHeader className="p-3 pb-2">
        <div className="flex items-center gap-2.5 px-2 py-1.5 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] dark:bg-[#2D96FF] shadow-sm shrink-0">
            <span className="text-white font-bold text-sm">E</span>
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <span className="text-[15px] font-semibold text-[hsl(var(--v3-text-primary))]">
              Emerhub
            </span>
            <p className="text-[10px] text-[hsl(var(--v3-text-tertiary))] leading-none mt-0.5">
              Client Portal
            </p>
          </div>
        </div>

        <div className="mt-3 group-data-[collapsible=icon]:hidden">
          <button className="flex w-full items-center gap-2 rounded-xl border border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-surface))] px-3 py-2.5 text-sm text-[hsl(var(--v3-text-tertiary))] transition-all hover:border-[hsl(var(--v3-card-border-hover))]">
            <Search className="h-3.5 w-3.5" />
            <span className="flex-1 text-left text-[13px]">Search...</span>
            <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded-md border border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-card))] px-1.5 font-mono text-[10px] font-medium text-[hsl(var(--v3-text-tertiary))] sm:flex">
              <span className="text-xs">&#8984;</span>K
            </kbd>
          </button>
        </div>
      </SidebarHeader>

      <SidebarContent className="flex h-full flex-col gap-1 px-3 py-2">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className={group.label ? "mt-4" : ""}>
            {group.label && (
              <div className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-widest text-[hsl(var(--v3-text-tertiary))] group-data-[collapsible=icon]:hidden">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(
                  item.url,
                  (item as Record<string, unknown>).exact as boolean | undefined
                );
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    className={`group/nav relative flex items-center gap-2.5 rounded-xl px-2.5 py-[9px] text-[13px] transition-all duration-150 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2 ${
                      active
                        ? "text-[#2D96FF] font-medium"
                        : "text-[hsl(var(--v3-text-secondary))] hover:bg-[hsl(var(--v3-surface))] hover:text-[hsl(var(--v3-text-primary))]"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-xl bg-[#2D96FF]/10 shadow-sm shadow-[#2D96FF]/5"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    {active && (
                      <motion.div
                        layoutId="activeBar"
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-[#2D96FF]"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <item.icon
                      className={`relative z-10 h-[18px] w-[18px] shrink-0 transition-colors ${
                        active
                          ? "text-[#2D96FF]"
                          : "text-[hsl(var(--v3-text-tertiary))] group-hover/nav:text-[hsl(var(--v3-text-secondary))]"
                      }`}
                    />
                    <span className="relative z-10 group-data-[collapsible=icon]:hidden">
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
        <div className="rounded-xl border border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-surface))] p-3 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#2D96FF]/10">
              <Sparkles className="h-3.5 w-3.5 text-[#2D96FF]" />
            </div>
            <span className="text-[13px] font-medium text-[hsl(var(--v3-text-primary))]">
              What&apos;s New
            </span>
            <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2D96FF] px-1.5 text-[10px] font-bold text-white">
              3
            </span>
          </div>
          <p className="text-[12px] text-[hsl(var(--v3-text-tertiary))] leading-relaxed">
            Check out the latest features and improvements.
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-[hsl(var(--v3-surface))] group-data-[collapsible=icon]:justify-center">
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="text-[11px] font-semibold bg-[#2D96FF]/10 text-[#2D96FF]">
                  {clientInfo.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                <span className="block text-[13px] font-medium text-[hsl(var(--v3-text-primary))] truncate">
                  {clientInfo.name}
                </span>
                <span className="block text-[11px] text-[hsl(var(--v3-text-tertiary))] truncate">
                  {clientInfo.email}
                </span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{clientInfo.name}</p>
                <p className="text-xs text-muted-foreground">
                  {clientInfo.email}
                </p>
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
                  {theme === "light" && (
                    <Check className="ml-auto h-4 w-4" />
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  Dark
                  {theme === "dark" && (
                    <Check className="ml-auto h-4 w-4" />
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  System
                  {theme === "system" && (
                    <Check className="ml-auto h-4 w-4" />
                  )}
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <CollapseButton />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
