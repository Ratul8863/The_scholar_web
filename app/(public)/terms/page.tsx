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
            "This preview is for private review and must not be relied on. Scholarship, internship and event listings repeat source notes supplied to The Scholar and have not yet been verified. Other opportunity listings and learning resources come from official pages and still await verification. Advertisements are examples.",
        },
        {
          id: "content",
          title: "Information about opportunities",
          description:
            "Listings are summaries. Before you apply for anything, read the official source and confirm the eligibility rules, funding and deadline there. Details we cannot confirm are shown as unknown.",
        },
        {
          id: "external-links",
          title: "External links",
          description:
            "Application, registration and course buttons lead to other websites. Listings from the supplied source notes have no application link unless the notes include one. Researched listings and learning resources link to the official page. Outside providers are responsible for their own pages, prices and decisions.",
        },
        {
          id: "learning",
          title: "Learning resources",
          description:
            "Some resources are open to everyone, some belong to outside providers and some are reserved for webinar participants. No files can be downloaded in this preview.",
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          description:
            "The Scholar name and logo belong to their owner. Photographs are used under the licences recorded in the project documentation. Terms for reusing articles have not been approved yet.",
        },
        {
          id: "liability",
          title: "Availability and responsibility",
          description:
            "The preview may change or be unavailable at any time. Wording about responsibility for the live service needs legal review and owner approval.",
        },
        {
          id: "changes",
          title: "Changes to these terms",
          description: "Approved terms will be published here with the date they take effect.",
        },
        {
          id: "contact",
          title: "Contact",
          description: "For questions about these terms, write to thescholarbd@gmail.com.",
        },
      ]}
      links={[
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
