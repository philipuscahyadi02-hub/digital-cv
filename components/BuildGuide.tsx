"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Inline markdown: `code` and **bold**. */
function inline(text: string, key: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 1)
      return (
        <code key={`${key}-${i}`} className="rounded bg-white/10 px-1 py-0.5 font-mono text-[0.85em] text-white/90">
          {part.slice(1, -1)}
        </code>
      );
    if (part.startsWith("**") && part.endsWith("**"))
      return (
        <strong key={`${key}-${i}`} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    return part;
  });
}

/** A small renderer for the subset of markdown the build guides use. */
function renderMarkdown(md: string): ReactNode[] {
  const lines = md.replace(/\r/g, "").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const k = `b${i}`;
    if (line.startsWith("```")) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) body.push(lines[i++]);
      i++;
      out.push(
        <pre key={k} className="my-4 overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-[12px] leading-relaxed text-white/80">
          {body.join("\n")}
        </pre>,
      );
      continue;
    }
    if (line.startsWith("# ")) {
      out.push(<h3 key={k} className="text-xl font-semibold tracking-tight text-white">{inline(line.slice(2), k)}</h3>);
    } else if (line.startsWith("## ")) {
      out.push(<h4 key={k} className="mt-7 text-base font-semibold text-accent">{inline(line.slice(3), k)}</h4>);
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i].split("|").slice(1, -1).map((c) => c.trim());
        if (!cells.every((c) => /^-+$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      out.push(
        <div key={k} className="my-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr>{head.map((c, j) => <th key={j} className="border-b border-white/15 px-2 py-1.5 font-semibold text-white/85">{inline(c, `${k}h${j}`)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>{r.map((c, j) => <td key={j} className="border-b border-white/5 px-2 py-1.5 align-top text-white/65">{inline(c, `${k}r${ri}c${j}`)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(lines[i++].replace(/^(- |\d+\. )/, ""));
      const cls = `my-3 space-y-1.5 pl-5 text-sm leading-relaxed text-white/70 ${ordered ? "list-decimal" : "list-disc"}`;
      const lis = items.map((t, j) => <li key={j}>{inline(t, `${k}l${j}`)}</li>);
      out.push(ordered ? <ol key={k} className={cls}>{lis}</ol> : <ul key={k} className={cls}>{lis}</ul>);
      continue;
    } else if (line.startsWith("> ")) {
      out.push(<blockquote key={k} className="my-3 border-l-2 border-accent/60 pl-3 font-mono text-[13px] text-white/80">{inline(line.slice(2), k)}</blockquote>);
    } else if (line.trim()) {
      out.push(<p key={k} className="my-3 text-sm leading-relaxed text-white/70">{inline(line, k)}</p>);
    }
    i++;
  }
  return out;
}

/** A button that opens a build guide (.md in /public) in a pop-up, with copy and download. */
export default function BuildGuide({ src, name, className = "" }: { src: string; name: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [md, setMd] = useState<string | null>(null);
  const [err, setErr] = useState(false);
  const [copied, setCopied] = useState(false);

  const open = () => {
    dialog.current?.showModal();
    if (md === null)
      fetch(src)
        .then((r) => (r.ok ? r.text() : Promise.reject()))
        .then(setMd)
        .catch(() => setErr(true));
  };

  // Lock page scroll while the guide is open.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => (document.documentElement.style.overflow = "");
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const copy = async () => {
    if (!md) return;
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const file = src.split("/").pop();

  return (
    <>
      <button
        type="button"
        onClick={() => {
          document.documentElement.style.overflow = "hidden";
          open();
        }}
        className={`inline-flex items-center gap-1.5 rounded-full border border-current/30 px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-white/5 ${className}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <path d="M14 3v6h6M8 13h8M8 17h5" />
        </svg>
        How it&apos;s built (.md)
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name} build guide`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(46rem,calc(100vw-2rem))] max-h-[min(85vh,52rem)] overflow-hidden rounded-2xl border border-white/10 bg-surface p-0 text-white shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[min(85vh,52rem)] flex-col">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <span className="flex-1 truncate font-mono text-xs text-white/55">{file}</span>
            <button type="button" onClick={copy} disabled={!md} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80 hover:bg-white/5 disabled:opacity-40">
              {copied ? "Copied ✓" : "Copy"}
            </button>
            <a href={src} download className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80 hover:bg-white/5">
              Download
            </a>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="ml-1 grid h-8 w-8 place-items-center rounded-full text-white/70 hover:bg-white/10">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-6 py-5">
            {err ? (
              <p className="text-sm text-white/60">Couldn&apos;t load the guide. <a href={src} className="text-accent underline">Open the file</a> instead.</p>
            ) : md === null ? (
              <p className="text-sm text-white/50">Loading…</p>
            ) : (
              renderMarkdown(md)
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
