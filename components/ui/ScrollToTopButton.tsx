"use client";

import { GoMoveToTop } from "react-icons/go";
import { useVisibleWindow } from "@/hooks/useVisibleWindow";

export default function ScrollToTopButton() {
  const visible = useVisibleWindow();

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-50 p-3 rounded-full text-white shadow-lg transition-all hover:scale-105"
      style={{
        background: "linear-gradient(135deg, #6366f1 0%, #10b981 100%)",
      }}
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <GoMoveToTop size={20} />
    </button>
  );
}
