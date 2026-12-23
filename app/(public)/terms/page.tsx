import type { Metadata } from "next";
import { LegalPage } from "@/shared/ui/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The Terms & Conditions are awaiting approval and are not yet published.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      notice="The Terms & Conditions are awaiting approval and are not yet published."
      sections={[
        {
          id: "acceptance",
          title: "Use of the website",
          description:
            "Approved content for this section will describe the terms that apply to use of the website.",
        },
        {
          id: "content",
          title: "Information about opportunities",
          description:
            "Approved content for this section will explain how opportunity information should be checked against official sources.",
        },
        {
          id: "external-links",
          title: "External links",
          description:
            "Approved content for this section will describe links to external application, registration and learning destinations.",
        },
        {
          id: "learning",
          title: "Learning resources",
          description:
            "Approved content for this section will describe access to learning resources and e-books.",
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          description:
            "Approved content for this section will describe permitted use of website content.",
        },
        {
          id: "liability",
          title: "Availability and responsibility",
          description:
            "Approved content for this section will describe availability of the website and limits of responsibility.",
        },
        {
          id: "changes",
          title: "Changes to these terms",
          description:
            "Approved content for this section will explain how changes to the terms are communicated.",
        },
        {
          id: "contact",
          title: "Contact",
          description:
            "Approved content for this section will include contact details only after they are approved.",
        },
      ]}
      links={[
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
