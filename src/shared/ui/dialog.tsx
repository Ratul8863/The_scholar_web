"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { messages } from "@/shared/content/messages";
import { clsx as cn } from "clsx";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

function Overlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cn("animate-overlay-in fixed inset-0 z-50 bg-navy/60", className)}
      {...props}
    />
  );
}

function CloseButton({ inverse = false }: { inverse?: boolean }) {
  return (
    <DialogPrimitive.Close
      className={cn(
        "absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-sm transition-colors duration-150",
        inverse
          ? "text-foreground-inverse hover:bg-inverse-hover"
          : "text-primary hover:bg-surface-muted",
      )}
    >
      <X aria-hidden="true" className="size-5" />
      <span className="sr-only">{messages.common.close}</span>
    </DialogPrimitive.Close>
  );
}

export function DialogContent({
  className,
  children,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { children: ReactNode }) {
  return (
    <DialogPrimitive.Portal>
      <Overlay />
      <DialogPrimitive.Content
        className={cn(
          "animate-dialog-in fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-md border border-border bg-surface p-6 shadow-overlay",
          className,
        )}
        {...props}
      >
        {children}
        <CloseButton />
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DrawerContent({
  className,
  children,
  side = "right",
  inverse = false,
  fullScreen = false,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & {
  children: ReactNode;
  side?: "right" | "left";
  inverse?: boolean;
  fullScreen?: boolean;
}) {
  return (
    <DialogPrimitive.Portal>
      <Overlay />
      <DialogPrimitive.Content
        className={cn(
          "animate-drawer-in fixed inset-y-0 z-50 flex flex-col overflow-y-auto shadow-overlay",
          fullScreen ? "w-full" : "w-[min(22rem,calc(100%-2.5rem))]",
          side === "right" ? "right-0" : "left-0",
          inverse
            ? "on-inverse bg-surface-inverse text-foreground-inverse"
            : "bg-surface text-foreground",
          className,
        )}
        {...props}
      >
        {children}
        <CloseButton inverse={inverse} />
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
