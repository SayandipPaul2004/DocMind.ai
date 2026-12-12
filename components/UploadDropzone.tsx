"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileText, UploadCloud, X } from "lucide-react";
import css from "./UploadDropzone.module.css";

const MAX_MB = 20;
const steps = ["Upload", "Process", "Chat"];

function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function UploadDropzone() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "done">("idle");
  const step = status === "done" ? 2 : status === "uploading" ? 1 : 0;

  function stop() {
    if (timer.current) clearInterval(timer.current);
  }

  useEffect(() => stop, []);

  useEffect(() => {
    if (status === "uploading" && progress >= 100) {
      stop();
      setStatus("done");
    }
  }, [progress, status]);

  function pick(f: File | undefined) {
    setError("");
    if (!f) return;
    if (
      f.type !== "application/pdf" &&
      !f.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are supported.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`This file is larger than ${MAX_MB} MB. Choose a smaller PDF.`);
      return;
    }
    setFile(f);
    setStatus("idle");
    setProgress(0);
  }

  function reset() {
    stop();
    setFile(null);
    setStatus("idle");
    setProgress(0);
  }

  function upload() {
    if (!file) return;
    setStatus("uploading");
    // TODO (phase 2): send the file to your server, e.g.
    // const form = new FormData(); form.append("file", file);
    // await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, { method: "POST", body: form });
    // Then use the document id the server returns in the redirect below.
    timer.current = setInterval(
      () => setProgress((p) => Math.min(p + 10, 100)),
      200,
    );
  }

  return (
    <div className={css.page}>
      <div className={css.wrap}>
        <header>
          <h1>Upload a document</h1>
          <p>Add a PDF and ask it questions once it has been processed.</p>
        </header>

        <ol className={css.steps}>
          {steps.map((s, i) => (
            <li
              key={s}
              className={i <= step ? css.on : ""}
              aria-current={i === step ? "step" : undefined}
            >
              {s}
            </li>
          ))}
        </ol>

        {!file ? (
          <label
            className={`${css.drop} ${dragging ? css.drag : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node))
                setDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pick(e.dataTransfer.files?.[0]);
            }}
          >
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={(e) => {
                pick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <span className={css.icon}>
              <UploadCloud size={26} />
            </span>
            <strong>
              <span className={css.desktop}>Drag and drop your PDF here</span>
              <span className={css.phone}>Add your PDF</span>
            </strong>
            <span className={css.button}>Choose file</span>
            <small>PDF only, up to {MAX_MB} MB</small>
          </label>
        ) : (
          <div className={css.card}>
            <div className={css.row}>
              <span className={css.icon}>
                <FileText size={20} />
              </span>
              <div className={css.name}>
                <p title={file.name}>{file.name}</p>
                <small>
                  {formatSize(file.size)}
                  {status === "uploading" && `, processing ${progress}%`}
                  {status === "done" && ", ready to chat"}
                </small>
              </div>
              {status !== "done" && (
                <button
                  type="button"
                  className={css.close}
                  onClick={reset}
                  aria-label={
                    status === "idle" ? "Remove file" : "Cancel upload"
                  }
                >
                  <X size={16} />
                </button>
              )}
              {status === "done" && <CheckCircle2 size={22} />}
            </div>

            {status !== "idle" && (
              <progress
                value={progress}
                max={100}
                aria-label="Upload progress"
              />
            )}

            {status === "idle" && (
              <button type="button" className={css.button} onClick={upload}>
                Upload and process
              </button>
            )}
            {status === "done" && (
              <div className={css.actions}>
                <button
                  type="button"
                  className={css.button}
                  onClick={() => router.push("/chat?doc=1")}
                >
                  Start chatting
                </button>
                <button type="button" className={css.ghost} onClick={reset}>
                  Upload another
                </button>
              </div>
            )}
          </div>
        )}

        {error && (
          <p className={css.error} role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
