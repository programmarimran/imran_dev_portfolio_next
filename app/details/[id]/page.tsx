import { projectsData } from "@/lib/data/projects";
import ProjectDetailsClient from "@/components/projects/ProjectDetailsClient";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: String(project.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === Number(id));
  return {
    title: project
      ? `${project.title} | Md Imran Hasan`
      : "Project | Md Imran Hasan",
  };
}

export default function ProjectDetailsPage() {
  return <ProjectDetailsClient />;
}
