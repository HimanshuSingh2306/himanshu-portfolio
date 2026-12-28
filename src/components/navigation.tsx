"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { motion, useReducedMotion } from "motion/react";

export function Navigation({ items, name }: { items: string[]; name: string }) {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const track = () => {
      const current = items
        .filter(
          (item) =>
            (document
              .getElementById(item.toLowerCase())
              ?.getBoundingClientRect().top ?? Infinity) <= 130,
        )
        .pop();
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? items.at(-1)!
          : (current ?? "Home"),
      );
    };
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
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

export function Entrance({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduce ? undefined : { y: [10, 0], opacity: [0.8, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.38 }}
    >
      {children}
    </motion.div>
  );
}
