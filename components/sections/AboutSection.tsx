"use client";

import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaTools } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";

const cards = [
  {
    icon: FaCode,
    title: "Frontend",
    description:
      "Expert in Next.js, React.js, TypeScript, HTML, CSS, Tailwind CSS, Material-UI, and Shadcn UI with responsive design.",
  },
  {
    icon: FaLaptopCode,
    title: "Backend",
    description:
      "Node.js, Express, MongoDB with secure REST API development, JWT authentication, pagination, and filtering.",
  },
  {
    icon: FaTools,
    title: "Tools",
    description:
      "Git, VS Code, Cursor, Postman, Firebase, Figma, Vercel, Netlify, and modern dev tools.",
  },
];

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeading subtitle="Passionate developer building impactful web experiences">
        About Me
      </SectionHeading>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-muted text-lg leading-relaxed mb-12 text-center max-w-3xl mx-auto"
      >
        Hello! I&apos;m{" "}
        <span className="font-semibold text-white">Md Imran Hasan</span>, a
        passionate MERN Stack Developer from Bangladesh. I specialize in
        building dynamic, responsive web applications using React, Next.js,
        TypeScript, Node.js, Express, and MongoDB.
      </motion.p>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass-card rounded-2xl p-6 hover:border-accent/30 transition-all duration-300"
          >
            <card.icon className="text-accent text-2xl mb-4" />
            <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
            <p className="text-muted text-sm leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
