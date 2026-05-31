"use client";
import { useEffect, useRef } from "react";

export default function RevealOnScroll() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

    // Fallback: reveal all elements that are already in viewport on load
    const revealInViewport = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach(el => {
        const rect = (el as Element).getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("visible");
        }
      });
    };
    revealInViewport();
    window.addEventListener("scroll", revealInViewport, { passive: true });

    // Safety fallback: reveal everything after 3s
    const fallback = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach(el => el.classList.add("visible"));
    }, 3000);

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", revealInViewport);
      clearTimeout(fallback);
    };
  }, []);

  return null;
}
