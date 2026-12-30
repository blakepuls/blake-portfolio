"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 8;

/**
 * Plays the entrance of every `.reveal` inside it as it scrolls into view.
 * Items arriving together are staggered. Anything already on screen, or
 * rendered without JavaScript, is simply shown.
 */
export default function RevealGroup({
  children,
  className,
  threshold = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** How much of an item must be showing before it plays, from 0 to 1. */
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const items = Array.from(
      ref.current?.querySelectorAll<HTMLElement>(".reveal") ?? [],
    ).filter((item) => item.getBoundingClientRect().top > window.innerHeight);

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const item = entry.target as HTMLElement;
            const step = Math.min(index, MAX_STAGGER_STEPS);
            item.style.setProperty("--reveal-delay", `${step * STAGGER_MS}ms`);
            item.dataset.reveal = "in";
            observer.unobserve(item);
          });
      },
      { rootMargin: "0px 0px -12% 0px", threshold },
    );

    items.forEach((item) => {
      item.dataset.reveal = "wait";
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      items.forEach((item) => delete item.dataset.reveal);
    };
  }, [threshold]);

  // Opening a writeup hides the grid, and CSS animations restart when their
  // element is shown again. Entrances that have played must not play twice.
  useLayoutEffect(() => {
    ref.current
      ?.querySelectorAll<HTMLElement>('[data-reveal="in"]')
      .forEach((item) => delete item.dataset.reveal);
  }, [pathname]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
