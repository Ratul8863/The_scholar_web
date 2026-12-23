import { Container } from "@/shared/ui/layout";

export const syntheticNoticeText = "Preview content: synthetic examples for development.";

/**
 * Centralized notice shown on mock frontend pages.
 *
 * The notice is fixed to the bottom of the viewport so it stays visible while
 * scrolling. It arrives after the initial streamed shell, and fixed positioning
 * keeps that late insertion from moving the page content. The spacer keeps the
 * end of the footer reachable above the notice.
 */
export function SyntheticNotice() {
  return (
    <>
      <aside
        aria-label="Preview notice"
        data-preview-notice=""
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface-muted"
      >
        <Container className="flex min-h-8 items-center py-1">
          <p className="text-xs text-foreground-muted">
            <span
              aria-hidden="true"
              className="mr-2 inline-block h-1.5 w-1.5 bg-accent align-middle"
            />
            {syntheticNoticeText}
          </p>
        </Container>
      </aside>
      <div aria-hidden="true" className="h-12 shrink-0 bg-surface-footer sm:h-8" />
    </>
  );
}
