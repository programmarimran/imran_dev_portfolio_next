"use client";

import { useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";

export function useScrollToSection() {
  const router = useRouter();
  const pathname = usePathname();

  const scrollToSection = useCallback(
    (id: string) => {
      if (pathname !== "/") {
        router.push("/");

        const interval = setInterval(() => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            clearInterval(interval);
          }
        }, 100);

        setTimeout(() => clearInterval(interval), 3000);
      } else {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [pathname, router]
  );

  return { scrollToSection };
}
