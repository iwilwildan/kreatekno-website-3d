"use client";

import { Bank } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";

type Floor = { id: string; mark: string; label: string };

/**
 * The museum lift: one link per floor (balcony, 4, 3, 2, 1, lobby). A vertical pill on the right on wide screens,
 * a horizontal pill at the bottom below 980 px (about.css). It stays hidden on the balcony and once the closing call
 * to action is in view. The floor in the middle of the window is the current one: aria-current="true" on its link
 * only (the attribute is removed from the others, so screen readers hear one current floor).
 * Also wakes the CSS Wildan once: on the visitor's first scroll he looks down and waves toward the floors below.
 */
export function MuseumLift({ label, floors }: { label: string; floors: Floor[] }) {
  const [current, setCurrent] = useState(floors[0].id);
  const [shown, setShown] = useState(false);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = floors.map((f) => document.getElementById(f.id)).filter((el): el is HTMLElement => el !== null);
    const hero = sections[0];
    const cta = document.querySelector<HTMLElement>(".mu-cta");
    const sync = () => {
      const middle = innerHeight / 2;
      const active = sections.find((section) => section.getBoundingClientRect().bottom > middle);
      setCurrent(active?.id ?? floors[floors.length - 1].id);
      const pastBalcony = hero ? active !== hero : scrollY > 40;
      const atExit = cta ? cta.getBoundingClientRect().top < innerHeight * 0.6 : false;
      setShown(pastBalcony && !atExit);
    };
    sync();
    addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync, { passive: true });

    // Satu pemicu per kunjungan, termasuk jika 3D baru siap setelah scroll pertama.
    let timer = 0;
    const wildan = document.querySelector<HTMLElement>("[data-wildan]");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const wake = () => {
      if (scrollY < 12) return;
      removeEventListener("scroll", wake);
      if (reduce.matches) return;
      if (hero?.classList.contains("museum-world-ready")) {
        hero.dispatchEvent(new Event("museum-guide"));
      } else if (wildan) {
        wildan.classList.add("is-look");
        timer = window.setTimeout(() => wildan.classList.remove("is-look"), 3200);
      }
    };
    addEventListener("scroll", wake, { passive: true });

    // Lift buttons and the balcony's arrow glide to their floor (instant with reduced motion). Only these links:
    // smooth scrolling on <html> would also slow find-in-page, Back and scripted scrolls.
    const ids = new Set(floors.map((f) => f.id));
    const go = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.hash.slice(1);
      if (!link || !id || !ids.has(id) || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      history.pushState(null, "", `#${id}`);
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      // keyboard and screen reader users continue reading from that floor
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", go);

    return () => {
      removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
      removeEventListener("scroll", wake);
      document.removeEventListener("click", go);
      window.clearTimeout(timer);
    };
  }, [floors]);

  // a hidden lift is out of the tab order too
  useEffect(() => {
    nav.current?.toggleAttribute("inert", !shown);
  }, [shown]);

  return (
    <nav ref={nav} className={`mu-lift ${shown ? "" : "is-off"}`} aria-label={label}>
      {floors.map((f) => (
        <a key={f.id} href={`#${f.id}`} aria-label={f.label} aria-current={current === f.id ? "true" : undefined}>
          {f.mark === "balcony" ? <Bank aria-hidden weight="bold" /> : <span aria-hidden>{f.mark}</span>}
        </a>
      ))}
    </nav>
  );
}
