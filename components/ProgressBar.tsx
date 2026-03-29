"use client";
import { useEffect } from "react";

export default function ProgressBar() {
  useEffect(() => {
    const fill = document.getElementById("progress-fill");
    if (!fill) return;

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      fill.style.width = `${percent}%`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
