import { format } from "date-fns";
import { Calendar, User, Building2, Globe, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { DetailItem } from "./detail-item";

interface ProgressCardProps {
  project: any;
}

export function ProgressCard({ project }: ProgressCardProps) {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Project Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DetailItem 
            icon={Calendar} 
            label="Start Date" 
            value={format(project.startDate, "MMM d, yyyy")} 
          />
          
          <DetailItem 
            icon={Calendar} 
            label="End Date" 
            value={format(project.endDate, "MMM d, yyyy")} 
          />
        </div>
      </CardContent>
    </Card>
  );
}