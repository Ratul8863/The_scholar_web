import type { ReactNode } from "react";
import { cn } from "@/shared/ui/lib/cn";

/**
 * Typographic cover for e-books, guides and study materials.
 * Covers are drawn from the record title, so no third-party artwork is implied.
 * The cover is decorative. The surrounding card supplies the accessible title.
 */
const palettes = [
  { surface: "#1f2b5b", ink: "#ffffff", shape: "#f2aa1d" },
  { surface: "#f2aa1d", ink: "#1f2b5b", shape: "#ffffff" },
  { surface: "#efe8da", ink: "#1f2b5b", shape: "#1f2b5b" },
  { surface: "#dfe5f3", ink: "#1f2b5b", shape: "#f2aa1d" },
  { surface: "#121a3c", ink: "#ffffff", shape: "#8ea0d6" },
] as const;

const shapes: ((color: string) => ReactNode)[] = [
  (color) => (
    <>
      <circle cx="76" cy="34" r="30" fill={color} />
      <path d="M0 64a50 50 0 0 1 100 0" fill="none" stroke={color} strokeWidth="1.5" />
    </>
  ),
  (color) => (
    <>
      <path d="M0 62 34 22l22 26 16-18 28 32Z" fill={color} />
    </>
  ),
  (color) => (
    <g fill="none" stroke={color} strokeWidth="4">
      <path d="M50 62a12 12 0 0 1 24 0M38 62a24 24 0 0 1 48 0M26 62a36 36 0 0 1 72 0" />
    </g>
  ),
  (color) => (
    <>
      <path d="M50 4a29 29 0 0 1 0 58Z" fill={color} />
      <path d="M50 4a29 29 0 0 0 0 58" fill="none" stroke={color} strokeWidth="1.5" />
    </>
  ),
  (color) => (
    <g fill={color}>
      <path d="M12 62V30h12v32ZM32 62V14h12v48ZM52 62V24h12v38ZM72 62V6h12v56Z" />
    </g>
  ),
];

function seed(value: string): number {
  let total = 0;
  for (const character of value) total = (total * 31 + character.charCodeAt(0)) % 9973;
  return total;
}

export function BookCover({
  id,
  title,
  author,
  language,
  className,
}: {
  id: string;
  title: string;
  author?: string | undefined;
  language?: string | undefined;
  className?: string;
}) {
  const value = seed(id);
  const palette = palettes[value % palettes.length]!;
  const shape = shapes[(value >> 2) % shapes.length]!;
  return (
    <div
      aria-hidden="true"
      lang={language}
      style={{ backgroundColor: palette.surface, color: palette.ink }}
      className={cn(
        "@container relative flex aspect-[2/3] flex-col overflow-hidden rounded-[3px_8px_8px_3px] shadow-[0_14px_28px_-10px_rgb(18_26_60/0.45)]",
        className,
      )}
    >
      <span className="absolute inset-y-0 left-0 w-[5%] bg-black/10" />
      <span
        className={cn(
          "px-[11cqw] pt-[12cqw] text-[11cqw] leading-[1.12] text-balance",
          language === "bn" ? "font-bengali font-bold" : "font-display",
        )}
      >
        {title}
      </span>
      <svg viewBox="0 0 100 64" className="mt-auto w-full" focusable="false">
        {shape(palette.shape)}
      </svg>
      <span
        style={{ backgroundColor: palette.surface }}
        className="px-[11cqw] py-[6cqw] text-[6.2cqw] leading-tight font-medium"
      >
        {author ?? "The Scholar preview"}
      </span>
    </div>
  );
}

/** Printed formats use a cover. Courses, careers and platforms use photography. */
export function usesBookCover(type: string): boolean {
  return type === "E-book" || type === "Guide" || type === "Study Material";
}
