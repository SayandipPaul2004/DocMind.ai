"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./LoginForm.module.css"; // shares the login page styles

export default function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) return setError("Enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(email))
      return setError("Enter a valid email address.");
    if (password.length < 8)
      return setError("Your password must be at least 8 characters.");
    if (password !== confirm) return setError("The two passwords don't match.");
    if (!agreed)
      return setError("Accept the terms and privacy policy to continue.");

    setLoading(true);
    try {
      // TODO: replace this block with a real call to your server, for example:
      // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/signup`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ name, email, password }),
      // });
      // if (!res.ok) throw new Error("Could not create your account.");
      await new Promise((r) => setTimeout(r, 600)); // placeholder, no account is created
      router.push("/upload");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not create your account. Try again.",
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
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.sub}>
            Upload a document and start asking questions in minutes.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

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
              <label htmlFor="password">Password</label>
              <div className={styles.pw}>
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="new-password"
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

            <div className={styles.field}>
              <label htmlFor="confirm">Confirm password</label>
              <input
                id="confirm"
                type={show ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repeat your password"
                className={styles.input}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>

            <label className={styles.check}>
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>
                I agree to the <Link href="/terms">Terms</Link> and{" "}
                <Link href="/privacy">Privacy Policy</Link>.
              </span>
            </label>

            <p className={styles.error} role="alert" aria-live="polite">
              {error}
            </p>

            <button
              type="submit"
              className={`btn btn-solid btn-lg ${styles.submit}`}
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className={styles.alt}>
            Already have an account? <Link href="/login">Log in</Link>
          </p>
        </div>
      </section>

      <aside className={styles.side} aria-hidden="true">
        <div className={styles.sideInner}>
          <p className={styles.sideText}>
            Upload once. Ask as many questions as you like.
          </p>
          <div className={styles.sideCard}>
            <p>Which clauses mention late payment fees?</p>
            <span>3 passages found in contract-2026.pdf</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
