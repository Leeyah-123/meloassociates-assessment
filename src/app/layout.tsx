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
  title: "InterviewIQ — AI-Powered Interview Question Generator",
  description:
    "Generate thoughtful, role-specific interview questions with evaluation criteria using AI. Built for hiring managers and recruiters.",
  keywords: ["interview questions", "HR", "hiring", "AI", "recruitment"],
  authors: [{ name: "InterviewIQ" }],
  robots: "index, follow",
  openGraph: {
    title: "InterviewIQ — AI-Powered Interview Question Generator",
    description:
      "Generate tailored interview questions for any role in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full`}
      >
        {children}
      </body>
    </html>
  );
}
