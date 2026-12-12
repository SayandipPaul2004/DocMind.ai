import { MessageSquare, SearchCheck, Upload } from "lucide-react";
import css from "./HowItWorks.module.css";

const steps = [
  {
    icon: Upload,
    title: "Upload a document",
    text: "Drop in a file. DocMind reads it and prepares it for search.",
  },
  {
    icon: MessageSquare,
    title: "Ask a question",
    text: "Type it the way you would say it. No special syntax.",
  },
  {
    icon: SearchCheck,
    title: "Check the source",
    text: "Read the answer, then open the exact passage it was taken from.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={css.section}>
      <header className={css.head}>
        <span>How it works</span>
        <h2>From PDF to answer in three steps</h2>
        <p>No setup and no search tricks. Just ask.</p>
      </header>

      <ol className={css.grid}>
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className={css.card}>
            <div className={css.top}>
              <span className={css.icon}>
                <Icon size={20} />
              </span>
              <span className={css.step}>Step {i + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
