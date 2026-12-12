import { FileText, Quote, ShieldCheck, Zap } from "lucide-react";
import css from "./Features.module.css";

const items = [
  {
    icon: Quote,
    title: "Answers with sources",
    text: "Every answer points to the passage and page it came from, so you can verify it in seconds.",
    tags: ["Page 12", "Page 13", "Exact passage"],
    wide: true,
  },
  {
    icon: Zap,
    title: "Long documents, quick answers",
    text: "Ask about a 300-page report the way you would ask a colleague. No keyword hunting.",
  },
  {
    icon: ShieldCheck,
    title: "Your files stay yours",
    text: "Delete a document and its indexed content whenever you want.",
  },
  {
    icon: FileText,
    title: "Built for PDFs",
    text: "Drop in a contract, report or handbook and start asking once it’s processed.",
    tags: ["Contracts", "Reports", "Handbooks"],
    wide: true,
  },
];

export default function Features() {
  return (
    <section id="features" className={css.section}>
      <header className={css.head}>
        <span>Features</span>
        <h2>Everything you need to trust the answer</h2>
        <p>Find what matters in your documents, then check it for yourself.</p>
      </header>

      <div className={css.grid}>
        {items.map(({ icon: Icon, title, text, tags, wide }) => (
          <article
            key={title}
            className={`${css.card} ${wide ? css.wide : ""}`}
          >
            <span className={css.icon}>
              <Icon size={20} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
            {tags && (
              <ul>
                {tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
