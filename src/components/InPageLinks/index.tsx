"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Next's own history entries carry `__NA`. Its router ignores any other. */
type RouterState = { __NA: true };
const isRouterState = (state: unknown): state is RouterState =>
  Boolean((state as Partial<RouterState> | null)?.__NA);

/** The first element with this id that is on screen. Hidden grids can share ids. */
function findTarget(id: string) {
  const matches = document.querySelectorAll<HTMLElement>(
    `[id="${CSS.escape(id)}"]`,
  );
  return (
    Array.from(matches).find((element) => element.getClientRects().length) ??
    null
  );
}

/**
 * Links to a place on the current page scroll there and replace the URL, so
 * Back always leaves the page rather than retracing scroll positions.
 *
 * Hashes typed into the address bar still add entries without Next's state,
 * which its router ignores on Back and Forward. Those are given the router
 * state of the page they were made on, which a hash never changes.
 *
 * Also publishes the header's height as `--header-height` (see globals.css).
 */
export default function InPageLinks() {
  const pathname = usePathname();
  /** The router state of the current page, and the path it belongs to. */
  const knownRef = useRef<{ path: string; state: RouterState } | null>(null);

  // Next writes its state before effects run.
  useEffect(() => {
    const { state } = window.history;
    if (isRouterState(state)) {
      knownRef.current = { path: window.location.pathname, state };
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        "a[href]",
      );
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      const here = window.location;
      if (
        !url.hash ||
        url.origin !== here.origin ||
        url.pathname !== here.pathname ||
        url.search !== here.search
      ) {
        return;
      }
      const target = findTarget(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      // Ahead of Next's Link, which would add an entry.
      event.preventDefault();
      // Next's state passes straight through its patched replaceState. Telling
      // its router about the hash makes later links repeat it: `/#work#work`.
      window.history.replaceState(window.history.state, "", url.hash);
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        block: "start",
        behavior: reduceMotion ? "instant" : "smooth",
      });
    };

    const remember = () => {
      const { state } = window.history;
      if (isRouterState(state)) {
        knownRef.current = { path: window.location.pathname, state };
      }
    };
    const adopt = () => {
      const known = knownRef.current;
      if (
        window.history.state === null &&
        known?.path === window.location.pathname
      ) {
        // Next passes its own state straight through, without navigating.
        window.history.replaceState(known.state, "", window.location.href);
      } else {
        remember();
      }
    };

    // Next 16 (through 16.5.3 at least) caches a route's URL with the hash it
    // was first fetched with, then appends the next link's hash to it, writing
    // URLs like `/#work#work`. Only the last fragment is meant.
    const { pushState, replaceState } = window.history;
    const fixUrl = (url?: string | URL | null) =>
      typeof url === "string" && /#.*#/.test(url)
        ? url.slice(0, url.indexOf("#")) + url.slice(url.lastIndexOf("#"))
        : url;
    const fixedPushState: History["pushState"] = function (
      this: History,
      data,
      unused,
      url,
    ) {
      return pushState.call(this, data, unused, fixUrl(url));
    };
    const fixedReplaceState: History["replaceState"] = function (
      this: History,
      data,
      unused,
      url,
    ) {
      return replaceState.call(this, data, unused, fixUrl(url));
    };
    window.history.pushState = fixedPushState;
    window.history.replaceState = fixedReplaceState;

    const header = document.querySelector("header");
    const measure = () =>
      document.documentElement.style.setProperty(
        "--header-height",
        `${header?.offsetHeight ?? 0}px`,
      );
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header);
    measure();

    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", remember);
    window.addEventListener("hashchange", adopt);
    return () => {
      // Next patches these too, after this does. Leave its patch in place.
      if (window.history.pushState === fixedPushState) {
        window.history.pushState = pushState;
      }
      if (window.history.replaceState === fixedReplaceState) {
        window.history.replaceState = replaceState;
      }
      observer.disconnect();
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", remember);
      window.removeEventListener("hashchange", adopt);
    };
  }, []);

  return null;
}
