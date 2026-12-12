"use client";

import { useEffect, useState } from "react";
import css from "./settings.module.css";

const defaults = {
  language: "English",
  length: "Balanced",
  citations: true,
  emails: true,
};

export default function SettingsPage() {
  const [prefs, setPrefs] = useState(defaults);
  const [theme, setTheme] = useState("dark");
  const [status, setStatus] = useState("");
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("prefs");
      if (saved) setPrefs({ ...defaults, ...JSON.parse(saved) });
    } catch {}
    const read = () =>
      setTheme(document.documentElement.dataset.theme || "dark");
    read();
    const watcher = new MutationObserver(read);
    watcher.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    return () => watcher.disconnect();
  }, []);

  function changeTheme(value: string) {
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }

  // TODO (phase 2): also save preferences to your server
  function update(change: Partial<typeof defaults>) {
    const next = { ...prefs, ...change };
    setPrefs(next);
    try {
      localStorage.setItem("prefs", JSON.stringify(next));
      setStatus("Saved on this device");
    } catch {
      setStatus("Couldn’t save in this browser");
    }
  }

  return (
    <div className={css.page}>
      <div className={css.wrap}>
        <header>
          <h1>Settings</h1>
          <p className={css.muted}>Choose how DocMind looks and answers.</p>
        </header>

        <section className={css.panel}>
          <h2>Appearance</h2>
          <label className={css.row}>
            <span>Theme</span>
            <select value={theme} onChange={(e) => changeTheme(e.target.value)}>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
        </section>

        <section className={css.panel}>
          <h2>Answers</h2>
          <label className={css.row}>
            <span>Language</span>
            <select
              value={prefs.language}
              onChange={(e) => update({ language: e.target.value })}
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Bengali</option>
            </select>
          </label>
          <label className={css.row}>
            <span>Answer length</span>
            <select
              value={prefs.length}
              onChange={(e) => update({ length: e.target.value })}
            >
              <option>Short</option>
              <option>Balanced</option>
              <option>Detailed</option>
            </select>
          </label>
          <label className={css.row}>
            <span>Show page citations</span>
            <input
              type="checkbox"
              role="switch"
              checked={prefs.citations}
              onChange={(e) => update({ citations: e.target.checked })}
            />
          </label>
        </section>

        <section className={css.panel}>
          <h2>Notifications</h2>
          <label className={css.row}>
            <span>Product update emails</span>
            <input
              type="checkbox"
              role="switch"
              checked={prefs.emails}
              onChange={(e) => update({ emails: e.target.checked })}
            />
          </label>
        </section>

        <p role="status" className={css.muted}>
          {status}
        </p>

        <section className={css.panel}>
          <h2>Delete account</h2>
          <p className={css.muted}>
            This removes your account and all uploaded documents.
          </p>
          <div className={css.actions}>
            {confirming ? (
              <>
                <button
                  type="button"
                  className={css.danger}
                  onClick={() => {
                    setConfirming(false);
                    setStatus(
                      "Account deletion isn’t connected yet. Nothing was deleted.",
                    );
                  }}
                >
                  Yes, delete my account
                </button>
                <button type="button" onClick={() => setConfirming(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                className={css.danger}
                onClick={() => setConfirming(true)}
              >
                Delete account
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
