"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, FileText, Tag, Globe, RefreshCw, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Project } from "@/lib/types";

const PROJECT_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  DELAYED: "delayed",
};

const COUNTRY_FLAGS: Record<string, string> = {
  "Vietnam": "🇻🇳",
  "Indonesia": "🇮🇩",
  "Philippines": "🇵🇭",
  "Singapore": "🇸🇬",
  "Malaysia": "🇲🇾",
  "Thailand": "🇹🇭",
};

interface ProjectTableProps {
  projects: Project[];
}

export function ProjectTable({ projects }: ProjectTableProps) {
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case PROJECT_STATUS.PENDING:
        return <Badge variant="secondary">Pending</Badge>;
      case PROJECT_STATUS.IN_PROGRESS:
        return <Badge variant="default">In Progress</Badge>;
      case PROJECT_STATUS.COMPLETED:
        return <Badge variant="outline">Completed</Badge>;
      case PROJECT_STATUS.DELAYED:
        return <Badge variant="destructive">Delayed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Projects</CardTitle>
            <CardDescription>
              {projects.length} project{projects.length !== 1 ? 's' : ''} total
            </CardDescription>
          </div>
          <Badge variant="secondary" className="font-mono">
            {projects.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[250px]">Project Name</TableHead>
                <TableHead className="min-w-[120px]">Market</TableHead>
                <TableHead className="min-w-[150px]">Service</TableHead>
                <TableHead className="min-w-[100px]">Progress</TableHead>
                <TableHead className="min-w-[100px]">Category</TableHead>
                <TableHead className="min-w-[100px]">Status</TableHead>
                <TableHead className="text-right min-w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">No projects found</p>
                      <Link href="/dashboard/projects/new">
                        <Button variant="outline" size="sm" className="mt-2">
                          <Plus className="mr-2 h-4 w-4" /> Add New Project
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="font-medium">
                      <Link 
                        href={`/dashboard/projects/${project.id}`} 
                        className="flex items-center gap-2 hover:underline"
                      >
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {project.name}
                      </Link>
                      <div className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                        <span className="inline-block w-3 h-3 rounded-full bg-muted"></span>
                        {project.completedSteps} / {project.totalSteps} steps
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{COUNTRY_FLAGS[project.market] || "🌍"}</span>
                        <span>{project.market}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {project.serviceTemplate}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="h-2 rounded-full bg-primary transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {project.isRecurring ? (
                        <Badge variant="secondary">
                          {project.recurringFrequency}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          One-time
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>{renderStatusBadge(project.status)}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/projects/${project.id}`}>View Details</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/projects/${project.id}/timeline`}>Timeline</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/projects/${project.id}/documents`}>Documents</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/projects/${project.id}/activity`}>Activity Log</Link>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}