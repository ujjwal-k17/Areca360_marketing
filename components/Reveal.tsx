"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

type Phase = "visible" | "pending" | "in";

/**
 * Subtle scroll-reveal wrapper. A short fade + rise, once, on scroll into view.
 *
 * Content visibility must never depend on JS animation succeeding: the element
 * renders visible (including in the static HTML), and the hidden state is added
 * client-side only to elements still below the viewport. Reduced-motion users
 * and browsers without IntersectionObserver skip the effect entirely, and a
 * watchdog reveals the element even if the observer never fires.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only elements still below the viewport take part in the reveal;
    // anything already on screen just stays visible.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setPhase("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("in");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);

    // Watchdog: content must never stay hidden if the observer fails to fire.
    const watchdog = window.setTimeout(() => setPhase("in"), 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(watchdog);
    };
  }, []);

  const revealClass =
    phase === "pending" ? "reveal-pending" : phase === "in" ? "reveal-in" : "";
  const style: CSSProperties | undefined =
    phase === "in" && delay ? { transitionDelay: `${delay}s` } : undefined;

  return (
    <Tag
      ref={ref}
      className={[className, revealClass].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </Tag>
  );
}
