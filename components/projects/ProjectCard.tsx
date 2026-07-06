"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex flex-col ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      } gap-6 glass-card rounded-2xl overflow-hidden p-4 md:p-6 mb-8 hover:border-accent/20 transition-all`}
    >
      <div className="md:w-1/2 relative aspect-video rounded-xl overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="md:w-1/2 flex flex-col justify-between gap-4 py-2">
        <div>
          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
          <p className="text-muted text-sm mb-4 hidden lg:block leading-relaxed">
            {project.description}
          </p>

          <ul className="hidden lg:block space-y-1 mb-4">
            {project.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="text-sm text-muted flex items-start gap-2"
              >
                <span className="text-accent mt-1">▸</span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2 px-4"
            >
              Live
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-2 px-4"
            >
              GitHub
            </a>
          )}
          <Link
            href={`/details/${project.id}`}
            className="btn-outline text-xs py-2 px-4 border-accent/30 text-accent hover:bg-accent/10"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
