"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * На телефоні немає наведення, тому чорно-біла картинка (`data-scroll-colour`)
 * стає кольоровою, поки проходить середину екрана (`data-lit`).
 */
export function ScrollColour() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute("data-lit", entry.isIntersecting);
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    document.querySelectorAll("[data-scroll-colour]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
