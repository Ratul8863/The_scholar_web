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
            "Approved content for this section will describe which services and visitors the privacy policy covers.",
        },
        {
          id: "information",
          title: "Information that may be collected",
          description:
            "Approved content for this section will describe information submitted through newsletter and contact forms, if those features collect it.",
        },
        {
          id: "use",
          title: "How information is used",
          description:
            "Approved content for this section will explain the purposes for which submitted information is used.",
        },
        {
          id: "sharing",
          title: "Sharing and service providers",
          description:
            "Approved content for this section will describe any sharing with service providers.",
        },
        {
          id: "retention",
          title: "Retention",
          description:
            "Approved content for this section will describe how long information is kept.",
        },
        {
          id: "choices",
          title: "Choices and requests",
          description:
            "Approved content for this section will describe choices available to visitors, including newsletter unsubscribe.",
        },
        {
          id: "changes",
          title: "Changes to this policy",
          description:
            "Approved content for this section will explain how updates to the policy are communicated.",
        },
        {
          id: "contact",
          title: "Contact",
          description:
            "Approved content for this section will include contact details only after they are approved.",
        },
      ]}
      links={[
        { href: "/contact", label: "Contact" },
        { href: "/terms", label: "Terms & Conditions" },
      ]}
    />
  );
}
