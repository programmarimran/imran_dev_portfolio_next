"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const educationEntries = [
  {
    degree: "Bachelor of Social Science (B.S.S)",
    institution: "Bhaluka Govt. College, Mymensingh",
    affiliation: "National University",
    year: "Present",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Bhaluka Govt. College, Mymensingh",
    affiliation: "GPA 4.33 Out of 5.00",
    year: "2022",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Jhalopaza High School, Bhaluka, Mymensingh",
    affiliation: "GPA 4.20 Out of 5.00",
    year: "2020",
  },
];

export default function EducationSection() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeading subtitle="Academic background">
        Education
      </SectionHeading>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row-reverse items-center gap-8"
      >
        <div className="relative w-full md:w-64 h-64 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src="https://i.ibb.co/g2vTBVD/Whats-App-Image-2025-06-24-at-23-34-28-3f6e0c5e.jpg"
            alt="Education"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex-1 space-y-6">
          {educationEntries.map((entry, index) => (
            <div
              key={entry.degree}
              className={index > 0 ? "border-t border-white/10 pt-6" : ""}
            >
              <h3 className="text-xl font-bold">{entry.degree}</h3>
              <p className="text-muted mt-1">{entry.institution}</p>
              <p className="text-sm text-muted/80 mt-0.5">{entry.affiliation}</p>
              <p className="text-sm text-muted/70 mt-1">{entry.year}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
