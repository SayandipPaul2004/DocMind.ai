"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();
    setError("");

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      // TODO: replace this block with a real call to your server, for example:
      // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });
      // if (!res.ok) throw new Error("Invalid email or password.");
      await new Promise((r) => setTimeout(r, 600)); // placeholder, not real authentication
      router.push("/upload");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not log in. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <section className={styles.formSide}>
        <Link href="/" className="logo">
          <span className="logo-mark">D</span>
          DocMind
        </Link>

        <div className={styles.formWrap}>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.sub}>
            Log in to ask questions about your documents.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <label htmlFor="password">Password</label>
                <Link href="/forgot-password">Forgot password?</Link>
              </div>
              <div className={styles.pw}>
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="At least 8 characters"
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={() => setShow(!show)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <p className={styles.error} role="alert" aria-live="polite">
              {error}
            </p>

            <button
              type="submit"
              className={`btn btn-solid btn-lg ${styles.submit}`}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className={styles.alt}>
            New to DocMind? <Link href="/signup">Create an account</Link>
          </p>
        </div>
      </section>

      <aside className={styles.side} aria-hidden="true">
        <div className={styles.sideInner}>
          <p className={styles.sideText}>
            Every answer shows the page it came from.
          </p>
          <div className={styles.sideCard}>
            <p>Notice period for employees after probation is 30 days.</p>
            <span>Page 8, Termination clause</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
