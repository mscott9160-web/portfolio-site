import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = "https://myles-scott-portfolio.vercel.app";
const pageTitle = "Myles B. Scott | AI Systems for Financial Infrastructure";
const pageDescription =
  "Applied AI and LLM integration for regulated financial infrastructure at USAA, " +
  "with real-time systems built using Java, Spring Boot, and Kafka.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    images: ["/og-image.png"],
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
