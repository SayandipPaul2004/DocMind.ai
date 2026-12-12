import Link from "next/link";
import Year from "@/components/Year";
import css from "./Footer.module.css";

const columns = [
  {
    title: "Product",
    links: [
      ["Features", "/#features"],
      ["How it works", "/#how-it-works"],
      ["Upload", "/upload"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.inner}>
        <div className={css.brand}>
          <Link href="/" className={css.logo}>
            <span className={css.mark}>D</span>
            DocMind.ai
          </Link>
          <p>Ask your documents and check the answers.</p>
          <Link href="/upload" className={css.cta}>
            Get started
          </Link>
        </div>

        {columns.map((c) => (
          <nav key={c.title} className={css.col} aria-label={c.title}>
            <h4>{c.title}</h4>
            {c.links.map(([label, href]) => (
              <Link key={label} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className={css.bottom}>
        © <Year /> DocMind.ai. All rights reserved.
      </div>
    </footer>
  );
}
