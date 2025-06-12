"use client";

import { useState } from 'react';
import { 
  Settings, 
  Building2, 
  FileText, 
  Users,
  LayoutDashboard,
  ShoppingCart,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  ClipboardList,
  Clock,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ThemeToggle } from './theme-toggle';
import { AccountCreateDialog } from './dashboard/account-create-dialog';
import { CreateServiceDialog } from './services/create-service-dialog';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

// Navigation configuration
const navigationItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    simple: true
  },
  {
    label: 'Accounts',
    href: '/dashboard/accounts',
    icon: Building2,
    dropdown: {
      links: [
        { href: '/dashboard/accounts', label: 'All Accounts', description: 'Manage corporate accounts' },
        { href: '/dashboard/accounts/create', label: 'Create Account', description: 'Add new corporate account' }
      ],
      stats: [
        { label: 'Pending Reviews', value: 8 },
        { label: 'Active', value: 234 }
      ]
    }
  },
  {
    label: 'Entities',
    href: '/dashboard/entities',
    icon: Users,
    dropdown: {
      links: [
        { href: '/dashboard/entities', label: 'All Entities', description: 'Manage legal entities' },
        { href: '/dashboard/entities/create', label: 'Create Entity', description: 'Register new entity' }
      ],
      stats: [
        { label: 'Active Entities', value: 24 },
        { label: 'Pending Reviews', value: 3 }
      ]
    }
  },
  {
    label: 'Projects',
    href: '/dashboard/projects',
    icon: FileText,
    dropdown: {
      links: [
        { href: '/dashboard/projects', label: 'All Projects', description: 'Manage client projects' },
        { href: '/dashboard/projects/create', label: 'Create Project', description: 'Start new project' }
      ],
      stats: [
        { label: 'Active Projects', value: 15 },
        { label: 'Due Today', value: 4 }
      ]
    }
  },
  {
    label: 'Services',
    href: '/dashboard/services',
    icon: ShoppingCart,
    dropdown: {
      links: [
        { href: '/dashboard/services', label: 'All Services', description: 'Manage service templates' },
        { href: '/dashboard/services/new', label: 'Create Service', description: 'Design new service template' }
      ],
      stats: [
        { label: 'Published', value: 12 },
        { label: 'Draft', value: 5 }
      ]
    }
  },
  {
    label: 'Tasks',
    href: '/dashboard/tasks',
    icon: ClipboardList,
    dropdown: {
      links: [
        { href: '/dashboard/tasks', label: 'My Tasks', description: 'View your personal tasks' },
        { href: '/dashboard/tasks/overdue', label: 'Overdue Tasks', description: 'Review items past due date' }
      ]
    }
  }
];

// Mock data for staff context
const staffInfo = {
  name: "Sarah Chen",
  role: "Senior Compliance Manager", 
  initials: "SC"
};

export function ProfessionalHeader() {
  const pathname = usePathname();
  const [showCreateAccountDialog, setShowCreateAccountDialog] = useState(false);
  const [showCreateServiceDialog, setShowCreateServiceDialog] = useState(false);

  const isActive = (path: string) => {
    if (path === '/dashboard' && pathname === '/dashboard') return true;
    if (path !== '/dashboard' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b">

      {/* Main header */}
      <div className="flex h-16 items-center px-6">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <Link 
            href="/dashboard" 
            className="flex items-center gap-3 font-semibold group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
            aria-label="Emerhub Staff Portal - Go to Dashboard"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md group-hover:shadow-lg transition-all duration-200">
              <Building2 className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-200">
                Emerhub
              </span>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider -mt-0.5">
                Staff Portal
              </span>
            </div>
          </Link>
        </div>
        
        {/* Centered Navigation */}
        <div className="flex-1 flex justify-center">
          <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link href="/dashboard" legacyBehavior passHref>
                <NavigationMenuLink className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  isActive('/dashboard') && "bg-accent text-accent-foreground"
                )}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                  {isActive('/dashboard') && <CheckCircle className="ml-2 h-3 w-3 text-green-500" />}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                isActive('/dashboard/accounts') && "bg-accent text-accent-foreground"
              )}>
                <Building2 className="mr-2 h-4 w-4" />
                Accounts
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-3 p-6 w-[400px]">
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/dashboard/accounts" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">All Accounts</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Manage corporate accounts
                      </p>
                    </Link>
                    <button 
                      onClick={() => setShowCreateAccountDialog(true)}
                      className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground w-full text-left"
                    >
                      <div className="text-sm font-medium leading-none">Create Account</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Add new corporate account
                      </p>
                    </button>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                isActive('/dashboard/entities') && "bg-accent text-accent-foreground"
              )}>
                <Users className="mr-2 h-4 w-4" />
                Entities
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-3 p-6 w-[400px]">
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/dashboard/entities" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">All Entities</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Manage legal entities
                      </p>
                    </Link>
                    <Link href="/dashboard/entities/create" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Create Entity</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Register new entity
                      </p>
                    </Link>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                isActive('/dashboard/projects') && "bg-accent text-accent-foreground"
              )}>
                <FileText className="mr-2 h-4 w-4" />
                Projects
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-3 p-6 w-[400px]">
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/dashboard/projects" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">All Projects</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Manage client projects
                      </p>
                    </Link>
                    <Link href="/dashboard/projects/new" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Create Project</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Start new project
                      </p>
                    </Link>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                isActive('/dashboard/tasks') && "bg-accent text-accent-foreground"
              )}>
                <ClipboardList className="mr-2 h-4 w-4" />
                Tasks
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-3 p-6 w-[400px]">
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/dashboard/tasks" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">My Tasks</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        View your personal tasks
                      </p>
                    </Link>
                    <Link href="/dashboard/tasks/overdue" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                        Overdue Tasks
                      </div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Review items past due date
                      </p>
                    </Link>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                isActive('/dashboard/services') && "bg-accent text-accent-foreground"
              )}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-3 p-6 w-[400px]">
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/dashboard/services" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">All Services</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Manage service templates
                      </p>
                    </Link>
                    <button 
                      onClick={() => setShowCreateServiceDialog(true)}
                      className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground text-left w-full"
                    >
                      <div className="text-sm font-medium leading-none">Create Service</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Design new service template
                      </p>
                    </button>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile menu for smaller screens */}
        <div className="lg:hidden flex-1 flex justify-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                Menu
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <Link href="/dashboard" className="flex items-center">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/accounts" className="flex items-center">
                  <Building2 className="mr-2 h-4 w-4" />
                  Accounts
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/entities" className="flex items-center">
                  <Users className="mr-2 h-4 w-4" />
                  Entities
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/projects" className="flex items-center">
                  <FileText className="mr-2 h-4 w-4" />
                  Projects
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/tasks" className="flex items-center">
                  <ClipboardList className="mr-2 h-4 w-4" />
                  Tasks
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/services" className="flex items-center">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Services
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Right side: Profile */}
        <div className="ml-auto flex items-center gap-4">


          <ThemeToggle />
          
          <Separator orientation="vertical" className="h-6" />

          {/* Staff Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="relative h-10 w-auto rounded-full px-3 focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label={`User menu for ${staffInfo.name}`}
              >
                <div className="flex items-center gap-2">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-xs font-medium">
                      {staffInfo.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden md:flex flex-col text-left max-w-32">
                    <span className="text-sm font-medium truncate">{staffInfo.name}</span>
                    <span className="text-xs text-muted-foreground truncate">{staffInfo.role}</span>
                  </div>
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{staffInfo.name}</p>
                  <p className="text-xs text-muted-foreground">{staffInfo.role}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      <AccountCreateDialog 
        open={showCreateAccountDialog} 
        onOpenChange={setShowCreateAccountDialog} 
      />
      
      <CreateServiceDialog 
        open={showCreateServiceDialog} 
        onOpenChange={setShowCreateServiceDialog} 
      />
    </header>
  );
}

export default ProfessionalHeader;