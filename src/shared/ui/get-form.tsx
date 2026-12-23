"use client";

import type { FormEvent, ReactNode } from "react";

/** Leaves empty fields out of the address. Without JavaScript the form still submits normally. */
function omitEmptyFields(event: FormEvent<HTMLFormElement>) {
  const empty = [
    ...event.currentTarget.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[name]"),
  ].filter((field) => !field.disabled && field.value === "");
  for (const field of empty) field.disabled = true;
  setTimeout(() => {
    for (const field of empty) field.disabled = false;
  }, 0);
}

export function GetForm({
  action,
  label,
  className,
  children,
}: {
  action: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <form
      method="get"
      action={action}
      aria-label={label}
      className={className}
      onSubmit={omitEmptyFields}
    >
      {children}
    </form>
  );
}
