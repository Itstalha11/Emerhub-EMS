"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  FileText, 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  ShoppingCart, 
  Users,
  FileSpreadsheet,
  Wallet,
  BarChart3,
  Home
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="hidden border-r bg-card/50 md:block md:w-64 lg:w-72">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Building2 className="h-6 w-6" />
          <span className="text-lg font-bold">Emerhub EMS</span>
        </Link>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="px-2 py-2">
          <h2 className="mb-2 px-2 text-xs font-semibold text-muted-foreground">Main</h2>
          <div className="space-y-1">
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/dashboard') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                (isActive('/') || isActive('/entities')) && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/">
                <Building2 className="mr-2 h-4 w-4" />
                Entities
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/services') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/services">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Services
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/projects') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/dashboard/projects">
                <FileText className="mr-2 h-4 w-4" />
                Projects
              </Link>
            </Button>
          </div>
        </div>
        <div className="px-2 py-2">
          <h2 className="mb-2 px-2 text-xs font-semibold text-muted-foreground">Management</h2>
          <div className="space-y-1">
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/clients') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/clients">
                <Users className="mr-2 h-4 w-4" />
                Clients
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/documents') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/documents">
                <FileSpreadsheet className="mr-2 h-4 w-4" />
                Documents
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/billing') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/billing">
                <Wallet className="mr-2 h-4 w-4" />
                Billing
              </Link>
            </Button>
          </div>
        </div>
        <div className="px-2 py-2">
          <h2 className="mb-2 px-2 text-xs font-semibold text-muted-foreground">Other</h2>
          <div className="space-y-1">
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/reports') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/reports">
                <BarChart3 className="mr-2 h-4 w-4" />
                Reports
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/messages') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/messages">
                <MessageSquare className="mr-2 h-4 w-4" />
                Messages
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "w-full justify-start",
                isActive('/settings') && "bg-accent text-accent-foreground"
              )}
            >
              <Link href="/settings">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;