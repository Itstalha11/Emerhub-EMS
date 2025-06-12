"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Building, 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Users, 
  PackageOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Accounts",
    href: "/dashboard/accounts",
    icon: Building,
  },
  {
    title: "Entities",
    href: "/dashboard/entities",
    icon: PackageOpen,
  },
  {
    title: "Services",
    href: "/dashboard/services",
    icon: FileText,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-background md:flex">
      <nav className="grid gap-2 p-4">
        {sidebarLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === link.href || pathname.startsWith(`${link.href}/`)
                ? "bg-secondary text-secondary-foreground"
                : "hover:bg-secondary/50"
            )}
          >
            <link.icon className="h-5 w-5" />
            {link.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}