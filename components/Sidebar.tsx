"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Settings,
  Sun,
  Upload,
  User,
  X,
} from "lucide-react";
import "./Sidebar.css";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/chat", label: "Chat", icon: MessageSquare },
];

const account = [
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/profile", label: "Profile", icon: User },
];

// TODO (phase 2): replace with documents fetched from your server
const recentDocs = [
  { id: "1", name: "Annual report 2025.pdf" },
  { id: "2", name: "Lease agreement.pdf" },
  { id: "3", name: "Research paper.pdf" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    let saved = false;
    try {
      saved = localStorage.getItem("theme") === "light";
    } catch {}
    setLight(saved);
    document.documentElement.dataset.theme = saved ? "light" : "dark";
    // stay in sync when the theme is changed on the Settings page
    const watcher = new MutationObserver(() =>
      setLight(document.documentElement.dataset.theme === "light"),
    );
    watcher.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function toggleTheme() {
    const theme = light ? "dark" : "light";
    setLight(!light);
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }

  const links = (items: typeof nav) =>
    items.map(({ href, label, icon: Icon }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`);
      return (
        <Link
          key={href}
          href={href}
          onClick={close}
          aria-current={active ? "page" : undefined}
          className={`side-link${active ? " active" : ""}`}
        >
          <Icon size={18} />
          {label}
        </Link>
      );
    });

  return (
    <>
      {/* mobile top bar */}
      <div className="app-topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu size={20} />
        </button>
        <span className="logo">
          <span className="logo-mark">D</span>
          DocMind.ai
        </span>
      </div>

      {open && <div className="side-backdrop" onClick={close} />}

      <aside className={`sidebar${open ? " open" : ""}`}>
        <div className="side-head">
          <Link href="/dashboard" className="logo" onClick={close}>
            <span className="logo-mark">D</span>
            DocMind.ai
          </Link>
          <button
            type="button"
            className="icon-btn side-close"
            onClick={close}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="side-body">
          <nav className="side-nav" aria-label="Main">
            {links(nav)}
          </nav>

          <div className="side-docs">
            <p className="side-label">Recent documents</p>
            {recentDocs.map((doc) => (
              <Link
                key={doc.id}
                href={`/chat?doc=${doc.id}`}
                onClick={close}
                className="side-link"
              >
                <FileText size={16} />
                <span className="truncate">{doc.name}</span>
              </Link>
            ))}
          </div>

          <nav className="side-nav" aria-label="Account">
            <p className="side-label">Account</p>
            {links(account)}
            <button type="button" className="side-link" onClick={toggleTheme}>
              {light ? <Moon size={18} /> : <Sun size={18} />}
              {light ? "Dark mode" : "Light mode"}
            </button>
          </nav>
        </div>

        <div className="side-foot">
          <span className="avatar">SA</span>
          <div className="side-user">
            <p>Your account</p>
            <span>Free plan</span>
          </div>
          <Link href="/login" className="icon-btn" aria-label="Log out">
            <LogOut size={16} />
          </Link>
        </div>
      </aside>
    </>
  );
}
