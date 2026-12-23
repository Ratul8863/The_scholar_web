"use client";

import { Check, Link2 } from "lucide-react";
import { useState, type MouseEvent } from "react";

export function ShareControls({ title, path }: { title: string; path: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [url, setUrl] = useState("");

  function currentUrl() {
    return window.location.href.split("#")[0] ?? window.location.href;
  }

  function openShare(event: MouseEvent<HTMLAnchorElement>, kind: "email" | "linkedin") {
    event.preventDefault();
    const current = currentUrl();
    const destination =
      kind === "email"
        ? `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(current)}`
        : `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(current)}`;
    if (kind === "email") window.location.href = destination;
    else window.open(destination, "_blank", "noopener,noreferrer");
  }

  async function copy() {
    const current = window.location.href.split("#")[0] ?? window.location.href;
    try {
      await navigator.clipboard.writeText(current);
      setStatus("copied");
    } catch {
      setStatus("failed");
      setUrl(current);
    }
  }

  const linkClass =
    "inline-flex min-h-11 items-center px-3 text-sm font-semibold text-primary underline underline-offset-4";

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-sm font-semibold text-primary">Share this article</span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border-strong px-4 text-sm font-semibold text-primary hover:bg-surface-muted"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Link2 aria-hidden="true" className="size-4" />
        )}
        Copy link
      </button>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(path)}`}
        onClick={(event) => openShare(event, "email")}
        className={linkClass}
      >
        Email
      </a>
      <a
        href="https://www.linkedin.com/sharing/share-offsite/"
        onClick={(event) => openShare(event, "linkedin")}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        LinkedIn
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <p role="status" className="w-full text-sm text-foreground-muted">
        {status === "copied" ? "Link copied" : null}
        {status === "failed" ? `The link could not be copied. Copy this address: ${url}` : null}
      </p>
    </div>
  );
}
