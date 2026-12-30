"use client";

import {
  type MouseEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";

// The homepage is the only route that renders this, so any other path means
// something is open. Reloading one of those paths loads its full page instead.
const HOME = "/";
/** Where the homepage was scrolled to when a writeup was opened. */
const SCROLL_KEY = "homepage-scroll";

/** Clicks meant to open a new tab or window. */
const isModified = (
  event: Pick<MouseEvent, "metaKey" | "ctrlKey" | "shiftKey" | "altKey">,
) => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

/** A title can only travel between two places that are both on screen. */
const isOnScreen = (element: Element) => {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

/** Lets the browser match an element across the change. See globals.css. */
function nameTitle(title: HTMLElement) {
  title.style.viewTransitionName = "opened-title";
  // Wraps the box to the text, so both ends of the journey match in shape.
  title.style.width = "fit-content";
  return () => {
    title.style.viewTransitionName = "";
    title.style.width = "";
  };
}

/**
 * A homepage section that shows one of its items in place of its grid, with
 * the rest of the homepage hidden (see globals.css). Every item is already
 * here, so opening one only changes the URL and what is shown.
 */
export default function Showcase({
  id,
  details,
  bare = false,
  children,
}: {
  id?: string;
  /** Items by path. Links to these inside the section open them in place. */
  details: Record<string, ReactNode>;
  /** Leaves the section unstyled until something is open. */
  bare?: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname in details;

  // What is shown trails the URL, so that the change can be animated.
  const targetId = isActive ? pathname : "";
  const [itemId, setItemId] = useState(targetId);
  const detail = details[itemId];
  const isOpen = Boolean(detail);
  const isReading = isActive && itemId === pathname;

  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  /** The card that was clicked, and where it sat in the window. */
  const originRef = useRef<{ card: HTMLElement; top: number } | null>(null);
  const wentBackRef = useRef(false);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      wentBackRef.current = true;
    };
    window.addEventListener("popstate", onPopState);

    // Reloading a writeup and then going back loads the homepage afresh, with
    // the browser still told not to scroll. See handleClick.
    if (window.history.scrollRestoration === "manual") {
      window.history.scrollRestoration = "auto";
      const top = Number(sessionStorage.getItem(SCROLL_KEY));
      window.scrollTo({ top, behavior: "instant" });
    }
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Before paint, so the page is never seen at the wrong scroll position.
  useLayoutEffect(() => {
    if (!isOpen) return;
    const section = sectionRef.current!;
    const header = document.querySelector("header")?.offsetHeight ?? 0;
    window.scrollTo({
      top: section.getBoundingClientRect().top + window.scrollY - header,
      behavior: "instant",
    });
    detailRef.current?.focus({ preventScroll: true });
    wentBackRef.current = false;
  }, [isOpen, itemId]);

  useLayoutEffect(() => {
    if (itemId === targetId) return;
    const update = () => setItemId(targetId);

    // Going forward, the browser has already scrolled the homepage away.
    const wentForward = wentBackRef.current && isActive;
    const canAnimate =
      (isActive || pathname === HOME) &&
      !wentForward &&
      "startViewTransition" in document &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canAnimate) {
      update();
      return;
    }

    // The title travels between the card and the writeup, if both are in view.
    const card = originRef.current?.card;
    const cardTitle = (
      card?.closest("article") ?? card
    )?.querySelector<HTMLElement>("h3, h4");
    const getHeading = () => detailRef.current?.querySelector("h1");
    const from = isOpen ? getHeading() : cardTitle;
    const canTravel = isOpen !== isActive && from && isOnScreen(from);
    const unnameFrom = canTravel ? nameTitle(from) : undefined;
    let unnameTo: (() => void) | undefined;

    const transition = document.startViewTransition(() => {
      unnameFrom?.();
      flushSync(update);
      const to = isActive ? getHeading() : cardTitle;
      if (
        canTravel &&
        to &&
        to.textContent === from.textContent &&
        isOnScreen(to)
      ) {
        unnameTo = nameTitle(to);
      }
    });
    // Skipped transitions reject, but the change itself has still been made.
    transition.ready.catch(() => {});
    // Browsers send clicks to the document while this plays, not to what was
    // clicked. Cut it short and pass them on.
    const onClick = async (event: globalThis.MouseEvent) => {
      const isDoubleClick = event.detail > 1;
      if (event.target !== document.documentElement || isDoubleClick) return;
      transition.skipTransition();
      await transition.finished;
      document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest<HTMLElement>("a, button")
        ?.click();
    };
    document.addEventListener("click", onClick);
    transition.finished.finally(() => {
      document.removeEventListener("click", onClick);
      unnameTo?.();
    });
  }, [isActive, isOpen, itemId, pathname, targetId]);

  useLayoutEffect(() => {
    const justClosed = wasOpenRef.current && !isOpen;
    wasOpenRef.current = isOpen;
    if (!justClosed) return;

    // Kept after closing, for when someone goes forward and back again.
    const origin = originRef.current;
    window.history.scrollRestoration = "auto";
    // The other section opened something and scrolls to itself.
    if (window.location.pathname !== HOME) return;

    if (!wentBackRef.current) {
      // A header link closed this. Next only scrolls when the route changes.
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    } else if (origin) {
      window.scrollBy({
        top: origin.card.getBoundingClientRect().top - origin.top,
        behavior: "instant",
      });
      origin.card.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isReading) return;
    const pageTitle = document.title;
    const heading = detailRef.current?.querySelector("h1");
    // The resume's heading is a name, so it says what to call the page.
    const name = heading?.dataset.title ?? heading?.textContent;
    if (name) document.title = `${name} | Blake Puls`;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") window.history.back();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.title = pageTitle;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isReading, itemId]);

  // Runs before the links' own handlers, which skip prevented clicks.
  function handleClick(event: MouseEvent) {
    if (isModified(event)) return;
    const link = (event.target as Element).closest("a");
    const href = link?.getAttribute("href");
    if (!link || !href) return;

    if (isOpen && link.hasAttribute("data-back")) {
      event.preventDefault();
      if (isActive) window.history.back();
      return;
    }

    if (!details[href]) return;
    event.preventDefault();
    wentBackRef.current = false;
    if (!isOpen) {
      originRef.current = { card: link, top: link.getBoundingClientRect().top };
    }
    // Only the first item adds an entry, so going back always closes.
    if (window.location.pathname === HOME) {
      // Going back, the browser would scroll before the writeup is gone and
      // make it jump. Closing puts the homepage back in place instead.
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
      window.history.scrollRestoration = "manual";
      window.history.pushState(null, "", href);
      window.history.scrollRestoration = "auto";
    } else {
      window.history.replaceState(null, "", href);
    }
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      className={bare && !isOpen ? undefined : "section tint"}
      onClickCapture={handleClick}
    >
      <div hidden={isOpen}>{children}</div>

      {isOpen && (
        <div
          key={itemId}
          ref={detailRef}
          tabIndex={-1}
          className="showcase-detail detail-shell outline-none"
        >
          {detail}
        </div>
      )}
    </section>
  );
}
