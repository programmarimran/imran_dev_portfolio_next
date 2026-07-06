"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { projectsData } from "@/lib/data/projects";

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projectsData : projectsData.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <SectionHeading subtitle="Selected work and side projects">
        Projects
      </SectionHeading>

      <div>
        {displayed.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {projectsData.length > 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-8"
        >
          <button onClick={() => setShowAll(!showAll)} className="btn-primary">
            {showAll ? "Show Less" : "View All Projects"}
          </button>
        </motion.div>
      )}
    </section>
  );
}
