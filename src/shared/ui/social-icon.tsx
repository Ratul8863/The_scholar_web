import type { ReactNode } from "react";

const marks: Record<string, ReactNode> = {
  Facebook: (
    <path d="M14.2 8.4h2.4V5.2h-2.4c-2.3 0-3.8 1.6-3.8 3.9v1.5H8.2v3.1h2.2V21h3.3v-7.3h2.5l.5-3.1h-3V9.3c0-.6.3-.9.5-.9z" />
  ),
  Instagram: (
    <>
      <rect
        x="3.6"
        y="3.6"
        width="16.8"
        height="16.8"
        rx="4.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.7" cy="7.3" r="0.9" />
    </>
  ),
  LinkedIn: (
    <path d="M6.2 9.4H3.6V20.2h2.6V9.4zM4.9 4a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1zM20.4 20.2h-2.6v-5.6c0-1.6-.6-2.5-2-2.5-1.1 0-1.7.7-2 1.5-.1.3-.1.7-.1 1v5.6h-2.6V9.4h2.6v1.5c.5-.9 1.6-1.9 3.6-1.9 2.5 0 4.1 1.6 4.1 5.1v6.1z" />
  ),
  YouTube: (
    <path d="M21.4 7.4a2.6 2.6 0 0 0-1.8-1.8C17.8 5.2 12 5.2 12 5.2s-5.8 0-7.6.4A2.6 2.6 0 0 0 2.6 7.4 27 27 0 0 0 2.2 12a27 27 0 0 0 .4 4.6 2.6 2.6 0 0 0 1.8 1.8c1.8.4 7.6.4 7.6.4s5.8 0 7.6-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 21.8 12a27 27 0 0 0-.4-4.6zM10.1 15V9l5.2 3-5.2 3z" />
  ),
};

export function SocialIcon({ name }: { name: string }) {
  const mark = marks[name];
  if (!mark) return null;
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      {mark}
    </svg>
  );
}
