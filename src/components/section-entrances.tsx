"use client";

import { useEffect } from "react";

// One observer per page. Server-rendered sections stay visible without JavaScript.
export function SectionEntrances() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("entered");
      }
    });
    document.querySelectorAll("[data-entrance]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return null;
}
