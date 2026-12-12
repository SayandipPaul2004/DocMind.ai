import Link from "next/link";
import css from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={css.hero}>
      <h1>
        Ask your documents. <span>Get answers you can check.</span>
      </h1>
      <p>
        Upload a contract, report or handbook. DocMind answers in plain language
        and shows the page each answer came from.
      </p>
      <div className={css.actions}>
        <Link href="/upload" className={css.primary}>
          Upload a document
        </Link>
        <a href="#how-it-works" className={css.secondary}>
          See how it works
        </a>
      </div>
      <small>PDF files up to 20 MB.</small>
    </section>
  );
}
