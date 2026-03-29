import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookPulse — Simple Scheduling for Small Business",
  description: "Let clients book you online. Shareable booking links, calendar sync, and automatic reminders. From $8/mo.",
  openGraph: {
    title: "BookPulse - Free Calendly Alternative",
    description: "Shareable booking pages. Calendar sync. From $8/mo.",
    type: "website",
    siteName: "BookPulse",
  },
  twitter: {
    card: "summary_large_image",
    title: "BookPulse - Free Calendly Alternative",
    description: "Shareable booking pages. Calendar sync. From $8/mo.",
  },
  keywords: ["appointment scheduling", "calendly alternative", "booking page", "online scheduling", "meeting scheduler"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
