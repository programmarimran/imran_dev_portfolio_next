"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";
import { getProjectById } from "@/lib/data/projects";

const sections = [
  "Overview",
  "Features",
  "TechStack",
  "Challenges",
  "FuturePlans",
  "Screenshots",
];

export default function ProjectDetailsClient() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const project = getProjectById(id);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 py-24">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <button onClick={() => router.back()} className="btn-primary">
          <FaArrowLeft /> Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="py-10 md:py-16">
      <aside className="mb-8 flex flex-wrap gap-3 sticky top-20 z-40 items-center">
        <button onClick={() => router.back()} className="btn-primary text-sm">
          <FaArrowLeft size={14} /> Go Back
        </button>
        {sections.map((sec) => (
          <button
            key={sec}
            onClick={() => scrollToSection(sec)}
            className="hidden md:inline-flex text-xs px-4 py-2 rounded-full glass-card hover:border-accent/30 transition-all"
          >
            {sec.replace(/([A-Z])/g, " $1").trim()}
          </button>
        ))}
      </aside>

      <motion.section
        id="Overview"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-8 space-y-4"
      >
        <h1 className="text-3xl md:text-4xl font-bold gradient-text">
          {project.title}
        </h1>
        <p className="text-muted leading-relaxed">{project.longDescription}</p>
        <div className="flex gap-4 pt-2">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline text-sm"
            >
              Live Site →
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-secondary hover:underline text-sm"
            >
              GitHub →
            </a>
          )}
        </div>
      </motion.section>

      <motion.section
        id="Features"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
      >
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <ul className="space-y-2">
          {project.features.map((feature) => (
            <li key={feature} className="text-muted flex items-start gap-2">
              <span className="text-accent">▸</span>
              {feature}
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        id="TechStack"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
      >
        <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-sm px-3 py-1 rounded-full bg-white/5 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="Challenges"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
      >
        <h2 className="text-2xl font-semibold mb-4">Challenges & Solutions</h2>
        <div className="space-y-4">
          {project.challenges.map((challenge, i) => (
            <div key={challenge}>
              <p className="font-medium">{challenge}</p>
              <p className="text-sm text-accent mt-1 ml-4">
                → {project.solutions[i]}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="FuturePlans"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
      >
        <h2 className="text-2xl font-semibold mb-4">Future Plans</h2>
        <ul className="space-y-2">
          {project.futurePlans.map((plan) => (
            <li key={plan} className="text-muted flex items-start gap-2">
              <span className="text-accent">▸</span>
              {plan}
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        id="Screenshots"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
      >
        <h2 className="text-2xl font-semibold mb-4">Screenshots</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.screenshots.map((src, i) => (
            <div
              key={i}
              className="relative aspect-video rounded-xl overflow-hidden border border-white/10 hover:border-accent/30 transition-all"
            >
              <Image
                src={src}
                alt={`Screenshot ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </motion.section>

      <ScrollToTopButton />
    </div>
  );
}
