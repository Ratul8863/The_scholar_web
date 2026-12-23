"use client";

import { messages } from "@/shared/content/messages";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open sample dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="pr-10 font-heading text-2xl font-bold text-primary">
          Sample dialog
        </DialogTitle>
        <DialogDescription className="mt-3 text-foreground-muted">
          Development fixture for checking dialog layout, focus handling and keyboard dismissal.
        </DialogDescription>
        <div className="mt-6 flex justify-end gap-3">
          <DialogClose asChild>
            <Button variant="outline">{messages.common.close}</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Confirm</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
