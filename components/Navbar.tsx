"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import css from "./Navbar.module.css";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={css.nav}>
      <div className={css.inner}>
        <Link href="/" className={css.logo} onClick={close}>
          <span className={css.mark}>D</span>
          DocMind.ai
        </Link>

        <button
          type="button"
          className={`${css.toggle} ${open ? css.active : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`${css.menu} ${open ? css.open : ""}`}
          aria-label="Main"
        >
          <div className={css.links}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={css.link}
                onClick={close}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className={css.actions}>
            <Link href="/login" className={css.login} onClick={close}>
              Log in
            </Link>
            <Link href="/upload" className={css.cta} onClick={close}>
              Get started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
