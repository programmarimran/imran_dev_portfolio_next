import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";
import { projectsData } from "@/lib/data/projects";

export const metadata = {
  title: "Projects | Md Imran Hasan",
};

export default function ProjectsPage() {
  return (
    <div className="py-16 md:py-24">
      <SectionHeading subtitle="Full portfolio of my work">
        All Projects
      </SectionHeading>
      {projectsData.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
      <ScrollToTopButton />
    </div>
  );
}
