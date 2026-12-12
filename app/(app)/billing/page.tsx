"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import css from "./billing.module.css";
// TODO: placeholder plans, limits and prices. Replace with your real ones.
const plans = [
  {
    name: "Free",
    monthly: 0,
    text: "For trying DocMind",
    features: ["5 documents", "50 questions a month", "Page citations"],
  },
  {
    name: "Pro",
    monthly: 499,
    text: "For regular work",
    features: [
      "100 documents",
      "2,000 questions a month",
      "Larger files",
      "Email support",
    ],
  },
  {
    name: "Team",
    monthly: 1499,
    text: "For shared workspaces",
    features: [
      "1,000 documents",
      "10,000 questions a month",
      "Shared library",
      "Priority support",
    ],
  },
];

// TODO: load the current plan and usage from your server
const currentPlan = "Free";
const usage = [
  { label: "Documents", used: 3, limit: 5 },
  { label: "Questions this month", used: 12, limit: 50 },
];

export default function BillingPage() {
  const [yearly, setYearly] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <div className={css.page}>
      <div className={css.wrap}>
        <header>
          <h1>Billing</h1>
          <p className={css.muted}>Manage your plan, usage and invoices.</p>
        </header>

        <section className={css.panel}>
          <h2>You’re on the {currentPlan} plan</h2>
          <div className={css.usage}>
            {usage.map((u) => (
              <label key={u.label}>
                <span>
                  {u.label}
                  <span className={css.muted}>
                    {u.used} of {u.limit}
                  </span>
                </span>
                <progress value={u.used} max={u.limit} />
              </label>
            ))}
          </div>
        </section>

        <section>
          <div className={css.row}>
            <h2>Plans</h2>
            <div
              className={css.toggle}
              role="group"
              aria-label="Billing period"
            >
              <button
                type="button"
                aria-pressed={!yearly}
                onClick={() => setYearly(false)}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={yearly}
                onClick={() => setYearly(true)}
              >
                Yearly, 2 months free
              </button>
            </div>
          </div>

          <div className={css.plans}>
            {plans.map((p) => {
              const current = p.name === currentPlan;
              const price = yearly ? p.monthly * 10 : p.monthly;
              return (
                <article
                  key={p.name}
                  className={`${css.panel} ${p.name === "Pro" ? css.featured : ""}`}
                >
                  <h3>{p.name}</h3>
                  <p className={css.muted}>{p.text}</p>
                  <p className={css.price}>
                    ₹{price.toLocaleString("en-IN")}
                    <small>/{yearly ? "year" : "month"}</small>
                  </p>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>
                        <Check size={16} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={css.cta}
                    disabled={current}
                    onClick={() =>
                      setNotice(
                        `Payments aren’t connected yet, so ${p.name} can’t be selected.`,
                      )
                    }
                  >
                    {current ? "Current plan" : `Choose ${p.name}`}
                  </button>
                </article>
              );
            })}
          </div>
          <p role="status" className={css.muted}>
            {notice}
          </p>
        </section>

        <section className={css.panel}>
          <h2>Invoices</h2>
          <p className={css.muted}>
            No invoices yet. They’ll appear here after your first payment.
          </p>
        </section>
      </div>
    </div>
  );
}
