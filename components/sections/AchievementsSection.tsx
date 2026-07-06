"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const achievements = [
  "Developed 10+ production-ready web applications using React and Next.js",
  "Built enterprise procurement and inventory management modules for NGO operations",
  "Delivered full-stack e-commerce solutions with analytics and marketing integrations",
  "Implemented role-based access control and dashboard systems across multiple projects",
];

const softSkills = [
  "Problem Solving",
  "Team Collaboration",
  "Communication",
  "Time Management",
  "Adaptability",
];

export default function AchievementsSection() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeading subtitle="Highlights from my professional journey">
        Key Achievements
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-lg font-semibold mb-4">Achievements</h3>
          <ul className="space-y-3">
            {achievements.map((item) => (
              <li
                key={item}
                className="text-sm text-muted flex items-start gap-2"
              >
                <span className="text-accent mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-lg font-semibold mb-4">Soft Skills</h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="text-sm px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
