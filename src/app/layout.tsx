import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rushil Kaul — Product Manager",
  description:
    "From a 2018 science-fair finalist to shipping a $500K→$1M ARR product at TestMU AI. A scroll-driven story of building things.",
  authors: [{ name: "Rushil Kaul" }],
  keywords: [
    "Rushil Kaul",
    "Product Manager",
    "APM",
    "TestMU AI",
    "LambdaTest",
    "SmartUI",
    "DevTools",
    "B2B SaaS",
    "AI Product Manager",
  ],
  openGraph: {
    title: "Rushil Kaul — Product Manager",
    description:
      "A scroll-driven portfolio — 2018 science-fair finalist to APM shipping AI developer tools.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rushil Kaul — Product Manager",
    description:
      "A scroll-driven portfolio — 2018 science-fair finalist to APM shipping AI developer tools.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#f6efe0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
