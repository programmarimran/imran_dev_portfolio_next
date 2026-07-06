"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { certificationsData } from "@/lib/data/certifications";
import type { LearningExperience } from "@/types";

const additionalLearning: LearningExperience[] = [
  {
    title: "JavaScript Advanced Concepts",
    platform: "Programming Hero",
    duration: "Sept 2024 - Present",
    description:
      "Deep dive into asynchronous JS, closures, prototypes, ES6+ features, and building scalable web applications.",
  },
];

export default function LearningExperienceSection() {
  const allItems = [...certificationsData, ...additionalLearning];

  return (
    <section id="Certifications" className="py-16 md:py-24">
      <SectionHeading subtitle="Certifications and continuous learning">
        Certifications & Learning
      </SectionHeading>

      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden aspect-[4/3] glass-card"
        >
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
            alt="Learning experience"
            fill
            className="object-cover"
          />
        </motion.div>

        <div className="space-y-4">
          {allItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card rounded-xl p-6 hover:border-accent/20 transition-all"
            >
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-accent mt-1">
                {item.platform} · {item.duration}
              </p>
              <p className="mt-3 text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
