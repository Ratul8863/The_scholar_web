"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { messages } from "@/shared/content/messages";
import type { SearchContentType, SearchResult } from "@/shared/domain/public-content";

const typeInfo: Record<SearchContentType, { label: string; path: string }> = {
  scholarship: { label: "Scholarships", path: "/scholarships" },
  opportunity: { label: "Opportunities", path: "/opportunities" },
  event: { label: "Events", path: "/events" },
  learning: { label: "Free Learning", path: "/learning" },
  article: { label: "Resources", path: "/resources" },
};

type SuggestionState =
  | { status: "idle" }
  | { status: "loading"; query: string }
  | { status: "ready"; query: string; groups: { type: SearchContentType; items: SearchResult[] }[] }
  | { status: "empty"; query: string }
  | { status: "error"; query: string; message: string };

export function HeaderSearch({
  query,
  onQueryChange,
  onClose,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (q.length < 2) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
    onClose();
  }

  return (
    <form
      role="search"
      action="/search"
      method="get"
      onSubmit={onSubmit}
      className="search-field flex min-h-11 w-full min-w-0 items-center rounded-sm bg-surface"
    >
      <label htmlFor={inputId} className="sr-only">
        {messages.navigation.searchLabel}
      </label>
      <Search aria-hidden="true" className="ml-3 size-4 shrink-0 text-foreground-muted" />
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        name="q"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={messages.navigation.searchPlaceholder}
        minLength={2}
        maxLength={100}
        autoComplete="off"
        className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-base text-foreground outline-none placeholder:text-foreground-muted"
      />
    </form>
  );
}

export function HeaderSearchPanel({ query }: { query: string }) {
  const [state, setState] = useState<SuggestionState>({ status: "idle" });
  const trimmed = query.trim();
  const visible =
    trimmed.length < 2
      ? { status: "idle" as const }
      : state.status !== "idle" && state.query === trimmed
        ? state
        : { status: "loading" as const };

  useEffect(() => {
    if (trimmed.length < 2) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setState({ status: "loading", query: trimmed });
      try {
        const response = await fetch(`/api/v1/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        const body = (await response.json()) as
          | {
              ok: true;
              data: { groups: { type: SearchContentType; items: SearchResult[] }[] };
            }
          | { ok: false; error: { message: string } };
        if (!response.ok || !body.ok) {
          setState({
            status: "error",
            query: trimmed,
            message: body.ok ? messages.states.errorDescription : body.error.message,
          });
          return;
        }
        const groups = body.data.groups.filter((group) => group.items.length > 0);
        setState(
          groups.length > 0
            ? { status: "ready", query: trimmed, groups }
            : { status: "empty", query: trimmed },
        );
      } catch {
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          query: trimmed,
          message: messages.states.errorDescription,
        });
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed]);

  return (
    <div
      id="header-search-panel"
      className="nav-panel absolute inset-x-0 top-full max-h-[min(32rem,calc(100dvh-var(--header-height)))] overflow-y-auto bg-surface text-foreground shadow-overlay"
    >
      <div className="container-content py-8 md:py-10">
        {visible.status === "idle" ? (
          <p className="text-foreground-muted">{messages.navigation.searchHint}</p>
        ) : null}
        {visible.status === "loading" ? (
          <p role="status" className="text-foreground-muted">
            {messages.navigation.searching}
          </p>
        ) : null}
        {visible.status === "error" ? (
          <p role="status" className="text-foreground-muted">
            {visible.message}
          </p>
        ) : null}
        {visible.status === "empty" ? (
          <p role="status" className="text-foreground-muted">
            {messages.states.emptyTitle}
          </p>
        ) : null}
        {visible.status === "ready" ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {visible.groups.map((group) => (
              <section key={group.type} aria-labelledby={`header-search-${group.type}`}>
                <h2 id={`header-search-${group.type}`} className="text-sm text-foreground-muted">
                  {typeInfo[group.type].label}
                </h2>
                <ul className="mt-2">
                  {group.items.map((item) => (
                    <li key={`${item.type}-${item.id}`}>
                      <Link
                        prefetch={false}
                        href={`${typeInfo[item.type].path}/${item.slug}`}
                        className="inline-flex min-h-11 items-center text-lg font-medium text-primary underline-offset-[6px] hover:underline"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : null}
        {trimmed.length >= 2 ? (
          <Link
            prefetch={false}
            href={`/search?q=${encodeURIComponent(trimmed)}`}
            className="mt-8 inline-flex min-h-11 items-center font-semibold text-primary"
          >
            {messages.navigation.viewAllResults}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
