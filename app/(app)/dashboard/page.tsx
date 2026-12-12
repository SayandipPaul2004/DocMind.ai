import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  HardDrive,
  Layers,
  MessageSquare,
  Upload,
  UploadCloud,
} from "lucide-react";

export const metadata: Metadata = { title: "Dashboard" };

// TODO (phase 2): fetch all of this from your server
const stats = [
  { label: "Documents", value: "3", note: "+1 this week", icon: FileText },
  {
    label: "Questions asked",
    value: "48",
    note: "+12 this week",
    icon: MessageSquare,
  },
  {
    label: "Pages indexed",
    value: "127",
    note: "Across 3 files",
    icon: Layers,
  },
  { label: "Storage used", value: "42 MB", note: "of 100 MB", icon: HardDrive },
];

const documents = [
  {
    id: "1",
    name: "Annual report 2025.pdf",
    pages: 84,
    added: "Today",
    status: "ready",
  },
  {
    id: "2",
    name: "Lease agreement.pdf",
    pages: 12,
    added: "Yesterday",
    status: "ready",
  },
  {
    id: "3",
    name: "Research paper.pdf",
    pages: 31,
    added: "3 days ago",
    status: "indexing",
  },
];

const chats = [
  {
    id: "a",
    title: "What are the key risks in the report?",
    doc: "Annual report 2025.pdf",
    when: "2h ago",
  },
  {
    id: "b",
    title: "Notice period and termination terms",
    doc: "Lease agreement.pdf",
    when: "Yesterday",
  },
  {
    id: "c",
    title: "Summarize the methodology section",
    doc: "Research paper.pdf",
    when: "3 days ago",
  },
];

const usage = [
  { label: "Questions this month", used: 38, total: 50, unit: "" },
  { label: "Storage", used: 42, total: 100, unit: " MB" },
];

export default function DashboardPage() {
  return (
    <div className="dash">
      <header className="dash-head">
        <div>
          <h1>Dashboard</h1>
          <p>Your documents and conversations at a glance.</p>
        </div>
        <Link href="/upload" className="btn btn-solid">
          <Upload size={16} />
          &nbsp;Upload PDF
        </Link>
      </header>

      <section className="stat-grid" aria-label="Summary">
        {stats.map(({ label, value, note, icon: Icon }) => (
          <div key={label} className="stat-card">
            <span className="stat-icon">
              <Icon size={18} />
            </span>
            <p className="stat-label">{label}</p>
            <p className="stat-value">{value}</p>
            <p className="stat-note">{note}</p>
          </div>
        ))}
      </section>

      <div className="dash-grid">
        <div className="dash-col">
          <section className="panel">
            <div className="panel-head">
              <h2>Recent documents</h2>
              <Link href="/upload" className="panel-link">
                Add new <ArrowUpRight size={14} />
              </Link>
            </div>
            <ul className="doc-list">
              {documents.map((d) => (
                <li key={d.id} className="doc-row">
                  <span className="doc-icon">
                    <FileText size={18} />
                  </span>
                  <div className="doc-main">
                    <p className="truncate">{d.name}</p>
                    <span>
                      {d.pages} pages · {d.added}
                    </span>
                  </div>
                  <span
                    className={`status ${d.status === "ready" ? "status-ok" : "status-warn"}`}
                  >
                    {d.status === "ready" ? "Ready" : "Indexing"}
                  </span>
                  {d.status === "ready" ? (
                    <Link
                      href={`/chat?doc=${d.id}`}
                      className="btn btn-line btn-sm doc-action"
                    >
                      Chat
                    </Link>
                  ) : (
                    <span className="doc-action" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Recent conversations</h2>
            </div>
            <ul className="doc-list">
              {chats.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/chat?id=${c.id}`}
                    className="doc-row doc-row-link"
                  >
                    <span className="doc-icon">
                      <MessageSquare size={18} />
                    </span>
                    <div className="doc-main">
                      <p className="truncate">{c.title}</p>
                      <span className="truncate">{c.doc}</span>
                    </div>
                    <span className="doc-when">{c.when}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="dash-col">
          <Link href="/upload" className="drop-cta">
            <UploadCloud size={26} />
            <strong>Add a document</strong>
            <span>PDF up to 20 MB</span>
          </Link>

          <section className="panel">
            <div className="panel-head">
              <h2>Usage</h2>
              <span className="plan-pill">Free plan</span>
            </div>
            <div className="usage">
              {usage.map((u) => {
                const pct = Math.round((u.used / u.total) * 100);
                return (
                  <div key={u.label}>
                    <div className="usage-top">
                      <span>{u.label}</span>
                      <span>
                        {u.used}
                        {u.unit} / {u.total}
                        {u.unit}
                      </span>
                    </div>
                    <div
                      className="meter"
                      role="progressbar"
                      aria-label={u.label}
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
