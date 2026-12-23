"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/**
 * Submit button for server action forms. It shows progress and ignores repeat submissions.
 * Without JavaScript it behaves as a normal submit button.
 */
export function SubmitButton({
  children,
  pendingLabel,
  className,
}: {
  children: ReactNode;
  pendingLabel: string;
  className: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      aria-disabled={pending}
      onClick={pending ? (event) => event.preventDefault() : undefined}
      className={`${className} aria-disabled:cursor-wait aria-disabled:opacity-70`}
    >
      <span aria-live="polite">{pending ? pendingLabel : children}</span>
    </button>
  );
}
