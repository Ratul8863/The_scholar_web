import type { Metadata } from "next";
import { messages } from "@/shared/content/messages";
import { NotFoundContent } from "@/shared/ui/not-found-content";

export const metadata: Metadata = {
  title: messages.states.notFoundTitle,
  robots: { index: false, follow: false },
};

export default function PublicNotFound() {
  return <NotFoundContent />;
}
