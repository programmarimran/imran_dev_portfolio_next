"use client";

import Link from "next/link";
import { useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { useScrollToSection } from "@/hooks/useScrollToSection";

const RESUME_URL =
  "https://drive.google.com/file/d/1Df_1WYNTjGmoZwNt_dSvz_1_gNP8iThY/view?usp=sharing";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "Experience", id: "Experience" },
  { label: "Projects", id: "Projects" },
  { label: "Skills", id: "Skills" },
  { label: "About", id: "About" },
  { label: "Education", id: "Education" },
  { label: "Contact", id: "Contact" },
];

export default function Header() {
  const { scrollToSection } = useScrollToSection();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-secondary to-accent flex items-center justify-center text-sm font-bold text-white">
              IH
            </div>
            <span className="font-semibold text-white group-hover:text-accent transition-colors">
              Md Imran Hasan
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="px-4 py-2 text-sm text-muted hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex btn-primary text-sm"
            >
              <FiDownload size={16} />
              Resume
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/5 bg-surface">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="text-left px-4 py-3 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                {item.label}
              </button>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 btn-primary justify-center"
            >
              <FiDownload size={16} />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
