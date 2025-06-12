import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackNavigation() {
  return (
    <div className="mb-6">
      <Link href="/dashboard/projects">
        <Button variant="ghost" size="sm" className="h-auto p-0 font-normal">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to projects
        </Button>
      </Link>
    </div>
  );
}