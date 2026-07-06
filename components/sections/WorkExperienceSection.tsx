"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { workExperienceData } from "@/lib/data/workExperience";

export default function WorkExperienceSection() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeading subtitle="Professional frontend development experience">
        Work Experience
      </SectionHeading>

      <div className="space-y-6">
        {workExperienceData.map((job, index) => (
          <motion.div
            key={`${job.company}-${job.period}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card rounded-2xl p-6 md:p-8 hover:border-accent/20 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-accent text-sm mt-1">{job.company}</p>
              </div>
              <span className="text-sm text-muted whitespace-nowrap">
                {job.period}
              </span>
            </div>

            <p className="text-muted text-sm leading-relaxed mb-4">
              {job.description}
            </p>

            <ul className="space-y-2">
              {job.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="text-sm text-muted flex items-start gap-2"
                >
                  <span className="text-accent mt-0.5">▸</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
