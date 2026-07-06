"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";

const RESUME_URL =
  "https://drive.google.com/file/d/1Df_1WYNTjGmoZwNt_dSvz_1_gNP8iThY/view?usp=sharing";

const socialLinks = [
  {
    href: "https://github.com/programmarimran",
    icon: FaGithub,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/programmarimran/",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://x.com/imranhasan72751",
    icon: FaTwitter,
    label: "Twitter",
  },
];

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24 lg:py-28">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-sm text-muted">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
            Hi, I&apos;m <span className="gradient-text">Md Imran Hasan</span>
          </h1>

          <p className="text-xl text-muted font-medium">
            Frontend Developer | React & Next.js Specialist
          </p>

          <div className="overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=22&duration=4000&pause=1000&color=10B981&width=550&lines=Assalamu+Alaikum+👋+I'm+Imran+Hasan;Frontend+Developer+%7C+React+%7C+Next.js;TypeScript+%7C+Tailwind+CSS;Problem+Solver+%7C+Team+Player"
              alt="Typing animation"
              className="max-w-full"
            />
          </div>

          <p className="text-base text-muted leading-relaxed max-w-xl">
            I design and develop modern web applications using the MERN stack.
            Passionate about building scalable solutions with clean UI and
            efficient backend.
          </p>

          <p className="text-base text-muted leading-relaxed max-w-xl">
            Experienced in enterprise dashboards, NGO management systems,
            healthcare platforms, educational portals, and e-commerce applications
            with a strong focus on responsive design, API integration, and
            performance optimization.
          </p>

          <div className="flex items-center gap-6 pt-2">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted hover:text-accent transition-colors"
              >
                <Icon size={28} />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <FiDownload size={18} />
              Download Resume
            </a>
            <button
              onClick={() =>
                document
                  .getElementById("Contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-outline"
            >
              Get in Touch
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-secondary/30 to-accent/30 blur-2xl scale-110" />
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden glow-ring border-2 border-white/10">
              <Image
                src="https://i.ibb.co/g2vTBVD/Whats-App-Image-2025-06-24-at-23-34-28-3f6e0c5e.jpg"
                alt="Md Imran Hasan"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
