"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Navigation({ items, name }: { items: string[]; name: string }) {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // Short final sections can share the same scroll position.
    let destination = location.hash.slice(1);
    const sections = items.map(name => ({
      name,
      element: document.getElementById(name.toLowerCase()),
    }));
    const track = () => {
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      if (bottom) {
        const target = sections.find(section => section.element?.id === destination);
        const top = target?.element?.getBoundingClientRect().top;
        setActive(target && top !== undefined && top >= 0 && top < innerHeight
          ? target.name
          : items.at(-1) ?? "Home");
        return;
      }
      // Stop at the first heading below the sticky navigation.
      let current = "Home";
      for (const { name, element } of sections) {
        if (element && element.getBoundingClientRect().top > 130) break;
        if (element) current = name;
      }
      setActive(current);
    };
    const followHash = () => {
      destination = location.hash.slice(1);
      track();
    };
    // Re-selecting the same anchor after manual scrolling fires no hashchange.
    const repeatLink = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.hash && link.href === location.href) followHash();
    };
    let lastY = scrollY;
    const scroll = () => {
      if (scrollY < lastY) destination = "";
      lastY = scrollY;
      track();
    };
    track();
    document.addEventListener("click", repeatLink);
    window.addEventListener("scroll", scroll);
    window.addEventListener("hashchange", followHash);
    window.addEventListener("resize", track);
    return () => {
      document.removeEventListener("click", repeatLink);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("resize", track);
    };
  }, [items]);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <nav className="wrap bar" aria-label="Main">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <svg width="35" height="36" viewBox="0 0 32 32" aria-hidden>
            <path
              fill="var(--accent)"
              d="M2 5L9 2V14L22 10V5L29 2V27L22 30V16L9 20V27L2 30Z"
            />
          </svg>
          {name}
        </a>
        <button
          ref={button}
          aria-label={open ? "Close menu" : "Open menu"}
          className="menu"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="links" data-open={open}>
          {items.map((item) => (
            <a
              key={item}
              href={"#" + item.toLowerCase()}
              aria-current={active === item ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
}
