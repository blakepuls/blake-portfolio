"use client";

import { useEffect, type RefObject } from "react";
import { addAfterEffect } from "@react-three/fiber";

/** Drawn small. The blur hides the difference. */
const SCALE = 0.25;

/**
 * Shows the cubes through the header's glass on large screens, by drawing the
 * strip behind the header onto a blurred canvas inside it. The cubes themselves
 * fade out right under the header, wherever the page is scrolled to.
 *
 * The page can scroll a frame ahead of this. Keeping the glow inside the header
 * means its edge can't drift. Only soft parts are ever a frame late.
 */
export default function HeaderGlow({
  cubes,
}: {
  cubes: RefObject<HTMLDivElement | null>;
}) {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const hero = cubes.current;
    if (!header || !hero) return;

    const glow = document.createElement("div");
    glow.className = "hero-glow";
    glow.setAttribute("aria-hidden", "true");
    const canvas = glow.appendChild(document.createElement("canvas"));
    const context = canvas.getContext("2d");
    header.prepend(glow);

    // After the cubes render, while their canvas can still be read.
    const stop = addAfterEffect(() => {
      const source = hero.querySelector("canvas");
      // Hidden on small screens.
      if (!context || !source || !glow.clientWidth) return;

      const area = hero.getBoundingClientRect();
      const bar = header.getBoundingClientRect();
      const top = bar.top - area.top;
      hero.style.setProperty("--fog-top", `${top + bar.height}px`);

      const width = Math.round(glow.clientWidth * SCALE);
      const height = Math.round(bar.height * SCALE);
      if (canvas.width !== width || canvas.height !== height * 3) {
        canvas.width = width;
        canvas.height = height * 3;
      }
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, width, height * 3);
      if (top >= area.height || !source.width) return;

      // Matches the fade at the bottom of the cubes.
      const left = area.height - top - bar.height / 2;
      context.globalAlpha = Math.min(1, Math.max(0, left / (area.height * 0.22)));

      // Mirrored above and below, so the blur keeps its strength at the edges.
      const ratio = source.height / area.height;
      for (const [y, flip] of [
        [height, 1],
        [height, -1],
        [height * 3, -1],
      ]) {
        context.setTransform(1, 0, 0, flip, 0, y);
        context.drawImage(
          source,
          0,
          top * ratio,
          source.width,
          bar.height * ratio,
          0,
          0,
          width,
          height,
        );
      }
    });

    return () => {
      stop();
      glow.remove();
      hero.style.removeProperty("--fog-top");
    };
  }, [cubes]);

  return null;
}
