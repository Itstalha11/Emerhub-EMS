import Link from "next/link";
import { ArrowLeft, FileX, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ServiceNotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardContent className="text-center p-8">
          <div className="p-4 bg-muted/50 rounded-full w-fit mx-auto mb-6">
            <FileX className="h-12 w-12 text-muted-foreground" />
          </div>
          
          <h1 className="text-2xl font-bold mb-2">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The service you are looking for does not exist or has been removed. 
            It may have been deleted or you don't have permission to view it.
          </p>
          
          <div className="space-y-3">
            <Link href="/dashboard/projects" className="block">
              <Button className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Services
              </Button>
            </Link>
            
            <Link href="/dashboard/projects" className="block">
              <Button variant="outline" className="w-full">
                <Search className="mr-2 h-4 w-4" />
                Search Services
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}