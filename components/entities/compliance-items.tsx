"use client";

import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate, getStatusBadge, getPriorityBadgeClass } from '@/lib/utils';

interface ComplianceItem {
  id: string;
  name: string;
  dueDate: string;
  status: string;
  priority: string;
}

interface UpcomingComplianceProps {
  complianceItems: ComplianceItem[];
}

export default function ComplianceItems({ 
  complianceItems
}: UpcomingComplianceProps) {
  // Helper functions for rendering badges
  const getStatusBadgeComponent = (status: string) => {
    const badge = getStatusBadge(status);
    return <Badge variant={badge.variant} className={badge.className}>{status}</Badge>;
  };

  const getPriorityBadgeComponent = (priority: string) => {
    const className = getPriorityBadgeClass(priority);
    return <Badge variant="outline" className={className}>{priority}</Badge>;
  };
  // Filter and sort compliance items
  const upcomingItems = complianceItems
    .filter(item => item.status === 'upcoming' || item.status === 'in-progress')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 3);

  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>Upcoming Compliance</CardTitle>
        <CardDescription>The next 3 compliance deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {upcomingItems.map((item) => (
            <li key={item.id} className="flex items-start justify-between p-3 border rounded-md">
              <div className="flex gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Due on {formatDate(item.dueDate)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getStatusBadgeComponent(item.status)}
                {getPriorityBadgeComponent(item.priority)}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}