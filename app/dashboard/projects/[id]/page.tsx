import { BackNavigation } from "@/components/projects/detail/back-navigation";
import { ProjectDetailLayout } from "@/components/projects/detail/project-detail-layout";
import { ProjectDetailHeader } from "@/components/projects/detail/project-detail-header";
import { ProjectDetailTabs } from "@/components/projects/detail/project-detail-tabs";
import { ProjectNotFound } from "@/components/projects/detail/project-not-found";
import { MOCK_PROJECTS } from "@/components/projects/mock-data";

// Add the generateStaticParams function to resolve the export error
export async function generateStaticParams() {
  return MOCK_PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const projectId = params.id;
  
  // Find the project by ID
  const project = MOCK_PROJECTS.find(p => p.id === projectId);
  
  if (!project) {
    return <ProjectNotFound />;
  }
  
  return (
    <div className="container mx-auto p-4 space-y-8">
      <BackNavigation />
      <ProjectDetailHeader project={project} />
      <ProjectDetailLayout project={project}>
        <ProjectDetailTabs project={project} />
      </ProjectDetailLayout>
    </div>
  );
}