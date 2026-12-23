import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

/*
 * Approved D03 font families, served from local files under the SIL Open Font
 * License. Local files avoid a network download during development and builds.
 */
/*
 * ADLaM Display is used for hero headlines, page titles and major section
 * headings, as requested for the complete public frontend.
 * SIL Open Font License 1.1.
 */
const adlamDisplay = localFont({
  src: "../src/shared/fonts/adlam-display-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-adlam",
  display: "swap",
  fallback: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
});

const plusJakartaSans = localFont({
  src: "../src/shared/fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const inter = localFont({
  src: "../src/shared/fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const notoSansBengali = localFont({
  src: "../src/shared/fonts/noto-sans-bengali-bengali.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-noto-bengali",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "The Scholar",
    template: "%s | The Scholar",
  },
  description:
    "Discover global education, scholarships, opportunities, events and learning resources.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${adlamDisplay.variable} ${plusJakartaSans.variable} ${inter.variable} ${notoSansBengali.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        {/*
         * Streamed content arrives in hidden containers that client scripts move
         * into place. Without JavaScript, show the completed containers before
         * the footer and hide loading fallbacks that they replace. The theme layer
         * precedes the Tailwind base layer, so its important rules win there.
         */}
        <noscript>
          <style>{`
            @layer theme {
              body > div[hidden][id^="S:"] { display: block !important; }
              body > div[hidden][id^="S:"]:has(> nav, > button) { display: none !important; }
              template[id^="B:"] + [aria-busy="true"] { display: none !important; }
            }
            body > div[hidden][id^="S:"] { order: 1; }
            body > footer { order: 2; }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
