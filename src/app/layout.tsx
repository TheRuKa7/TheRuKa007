import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const CANONICAL_URL = "https://www.rushilkaul.com";

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Rushil Kaul — AI Product Manager | The Decision Machine",
    template: "%s — Rushil Kaul",
  },
  description:
    "AI Product Manager working across autonomous agents, enterprise software, and real-world operations. Currently at Moglix; previously at TestMu AI and Quark.",
  authors: [{ name: "Rushil Kaul", url: CANONICAL_URL }],
  keywords: [
    "Rushil Kaul",
    "AI Product Manager",
    "Moglix",
    "TestMu AI",
    "Quark",
    "KaneAI",
    "Voice AI",
    "Enterprise SaaS",
    "Product Management Portfolio",
    "The Decision Machine",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: CANONICAL_URL,
    siteName: "Rushil Kaul — The Decision Machine",
    title: "Rushil Kaul — AI Product Manager",
    description:
      "I build products that make decisions. And decide when they shouldn't. Currently at Moglix; previously at TestMu AI and Quark.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rushil Kaul — AI Product Manager",
    description:
      "I build products that make decisions. And decide when they shouldn't. Interactive product portfolio.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#101311" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rushil Kaul",
  url: CANONICAL_URL,
  jobTitle: "AI Product Manager",
  worksFor: {
    "@type": "Organization",
    name: "Moglix",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Thapar Institute of Engineering and Technology",
  },
  sameAs: [
    "https://github.com/TheRuKa7",
    "https://www.linkedin.com/in/rushil-kaul",
  ],
  knowsAbout: [
    "Autonomous AI Agents",
    "Model Routing & Evaluations",
    "Enterprise B2B SaaS",
    "Voice AI",
    "Procurement & Logistics Operations",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent)] selection:text-white">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
