"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import css from "./profile.module.css";

const empty = { name: "", email: "", role: "", company: "" };

const fields = [
  {
    key: "name",
    label: "Full name",
    type: "text",
    auto: "name",
    hint: "Your name",
  },
  {
    key: "email",
    label: "Email",
    type: "email",
    auto: "email",
    hint: "you@example.com",
  },
  {
    key: "role",
    label: "Role",
    type: "text",
    auto: "organization-title",
    hint: "Your job title",
  },
  {
    key: "company",
    label: "Company",
    type: "text",
    auto: "organization",
    hint: "Where you work",
  },
] as const;

export default function ProfilePage() {
  const [profile, setProfile] = useState(empty);
  const [status, setStatus] = useState("");

  // TODO (phase 2): load and save the profile through your server
  useEffect(() => {
    try {
      const saved = localStorage.getItem("profile");
      if (saved) setProfile({ ...empty, ...JSON.parse(saved) });
    } catch {}
  }, []);

  function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      localStorage.setItem("profile", JSON.stringify(profile));
      setStatus("Saved on this device");
    } catch {
      setStatus("Couldn’t save in this browser");
    }
  }

  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w.charAt(0))
      .join("")
      .toUpperCase() || "?";

  return (
    <div className={css.page}>
      <div className={css.wrap}>
        <header>
          <h1>Profile</h1>
          <p className={css.muted}>Your personal details.</p>
        </header>

        <section className={`${css.panel} ${css.identity}`}>
          <span className={css.avatar} aria-hidden="true">
            {initials}
          </span>
          <div className={css.who}>
            <h2>{profile.name || "Your account"}</h2>
            <p className={css.muted}>{profile.email || "No email added"}</p>
          </div>
          <Link href="/billing" className={css.ghost}>
            Free plan
          </Link>
        </section>

        <form className={css.panel} onSubmit={save}>
          <h2>Personal information</h2>
          <div className={css.grid}>
            {fields.map((f) => (
              <label key={f.key}>
                {f.label}
                <input
                  type={f.type}
                  autoComplete={f.auto}
                  placeholder={f.hint}
                  value={profile[f.key]}
                  onChange={(e) => {
                    setProfile({ ...profile, [f.key]: e.target.value });
                    setStatus("");
                  }}
                />
              </label>
            ))}
          </div>
          <div className={css.foot}>
            <span role="status" className={css.muted}>
              {status}
            </span>
            <button type="submit" className={css.button}>
              Save changes
            </button>
          </div>
        </form>

        <section className={`${css.panel} ${css.identity}`}>
          <div className={css.who}>
            <h2>Session</h2>
            <p className={css.muted}>Sign out of DocMind on this device.</p>
          </div>
          <Link href="/login" className={css.ghost}>
            Log out
          </Link>
        </section>
      </div>
    </div>
  );
}
