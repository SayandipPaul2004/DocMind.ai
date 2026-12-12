"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUp,
  CalendarDays,
  Check,
  Copy,
  ListChecks,
  Sparkles,
  SquarePen,
} from "lucide-react";
import css from "./ChatView.module.css";

type Source = { page: number; text: string };
type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
};

// TODO (phase 2): load the real document name from your server
const docNames: Record<string, string> = {
  "1": "Annual report 2025.pdf",
  "2": "Lease agreement.pdf",
  "3": "Research paper.pdf",
};

const suggestions = [
  {
    icon: Sparkles,
    title: "Summarize this document",
    hint: "A short overview",
  },
  {
    icon: ListChecks,
    title: "What are the key points?",
    hint: "The main takeaways",
  },
  {
    icon: CalendarDays,
    title: "List any dates and deadlines",
    hint: "Everything time-bound",
  },
];

// TODO (phase 2): replace with a call to your RAG endpoint
async function askDocument(
  question: string,
): Promise<{ answer: string; sources: Source[] }> {
  await new Promise((r) => setTimeout(r, 900));
  return {
    answer: `This is a placeholder answer to “${question}”. Once your server is connected, the answer will come from the passages retrieved from your document.`,
    sources: [{ page: 12, text: "Placeholder passage from the document." }],
  };
}

export default function ChatView() {
  const docId = useSearchParams().get("doc");
  // key resets the conversation when you switch documents
  return <Chat key={docId ?? "none"} docId={docId} />;
}

function Chat({ docId }: { docId: string | null }) {
  const docName = (docId && docNames[docId]) || "Your document";
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLTextAreaElement>(null);
  const session = useRef(0);

  useEffect(() => {
    if (messages.length)
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  // grow the textarea with its content
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);

  const add = (m: Omit<Message, "id">) =>
    setMessages((all) => [...all, { ...m, id: crypto.randomUUID() }]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || loading) return;
    const current = session.current;
    add({ role: "user", content: question });
    setInput("");
    setLoading(true);
    try {
      const { answer, sources } = await askDocument(question);
      if (current === session.current)
        add({ role: "assistant", content: answer, sources });
    } catch {
      if (current === session.current)
        add({
          role: "assistant",
          content: "Couldn’t read the document. Try asking again.",
        });
    } finally {
      if (current === session.current) setLoading(false);
    }
  }

  function newChat() {
    session.current++;
    setMessages([]);
    setInput("");
    setLoading(false);
  }

  async function copy(m: Message) {
    try {
      await navigator.clipboard.writeText(m.content);
      setCopied(m.id);
      setTimeout(() => setCopied(""), 1500);
    } catch {}
  }

  return (
    <div className={css.view}>
      <header className={css.bar}>
        <span className={css.logo} aria-hidden="true">
          D
        </span>
        <div className={css.title}>
          <small className={css.docName}>{docName}</small>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            className={css.newChat}
            onClick={newChat}
            aria-label="New chat"
          >
            <SquarePen size={16} />
            <span>New chat</span>
          </button>
        )}
      </header>

      <div className={css.scroll}>
        <div className={css.thread}>
          {messages.length === 0 && (
            <div className={css.empty}>
              <span className={css.orb}>
                <Sparkles size={24} />
              </span>
              <h2>Ask anything about this document</h2>
              <p>Answers include the page they came from.</p>
              <div className={css.cards}>
                {suggestions.map(({ icon: Icon, title, hint }) => (
                  <button
                    type="button"
                    key={title}
                    className={css.card}
                    onClick={() => send(title)}
                  >
                    <Icon size={18} />
                    <span>
                      {title}
                      <small>{hint}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className={css.user}>
                {m.content}
              </div>
            ) : (
              <div key={m.id} className={css.bot}>
                <span className={css.avatar}>
                  <Sparkles size={15} />
                </span>
                <div className={css.answer}>
                  <p>{m.content}</p>
                  {m.sources?.map((s, i) => (
                    <details key={i} className={css.source}>
                      <summary>Page {s.page}</summary>
                      <blockquote>{s.text}</blockquote>
                    </details>
                  ))}
                  <button
                    type="button"
                    className={css.copy}
                    onClick={() => copy(m)}
                  >
                    {copied === m.id ? <Check size={14} /> : <Copy size={14} />}
                    {copied === m.id ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            ),
          )}

          {loading && (
            <div
              className={css.bot}
              role="status"
              aria-label="Reading the document"
            >
              <span className={css.avatar}>
                <Sparkles size={15} />
              </span>
              <div className={css.dots}>
                <i />
                <i />
                <i />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      <form
        className={css.dock}
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <div className={css.composer}>
          <textarea
            ref={boxRef}
            value={input}
            rows={1}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Ask about this document"
            aria-label="Your question"
          />
          <button
            type="submit"
            className={css.send}
            disabled={!input.trim() || loading}
            aria-label="Send"
          >
            <ArrowUp size={18} />
          </button>
        </div>
        <p className={css.note}>
          Check important answers against the cited page.
        </p>
      </form>
    </div>
  );
}
