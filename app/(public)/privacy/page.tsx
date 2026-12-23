import type { Metadata } from "next";
import { LegalPage } from "@/shared/ui/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "The Privacy Policy is awaiting approval and is not yet published.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      notice="The Privacy Policy is awaiting approval and is not yet published."
      sections={[
        {
          id: "scope",
          title: "Scope of this policy",
          description:
            "This draft covers the public pages of The Scholar: listings, search, articles, the newsletter form and the contact form. Websites that we link to have their own policies.",
        },
        {
          id: "information",
          title: "Information that may be collected",
          description:
            "The newsletter form asks for an email address and your consent. The contact form asks for a name, an email address and a message. In this preview, both forms check what you type and then discard it.",
        },
        {
          id: "use",
          title: "How information is used",
          description:
            "Once the service is live, an email address would be used only to send the updates you asked for, and a message only to reply to you. The final purposes need owner approval.",
        },
        {
          id: "sharing",
          title: "Sharing and service providers",
          description:
            "This preview does not pass form entries to any provider. The providers used at launch have not been chosen, and they will be listed here once they are.",
        },
        {
          id: "retention",
          title: "Retention",
          description:
            "Nothing submitted in this preview is kept. Retention periods for the live service have not been approved yet.",
        },
        {
          id: "choices",
          title: "Choices and requests",
          description:
            "You can read every public page without an account. Each newsletter would include an unsubscribe link, and you can already try that page in this preview.",
        },
        {
          id: "changes",
          title: "Changes to this policy",
          description:
            "When a policy is approved, this page will show the date it took effect. Later changes will be dated in the same way.",
        },
        {
          id: "contact",
          title: "Contact",
          description:
            "An official contact for privacy questions will be added once it is approved.",
        },
      ]}
      links={[
        { href: "/contact", label: "Contact" },
        { href: "/terms", label: "Terms & Conditions" },
      ]}
    />
  );
}
