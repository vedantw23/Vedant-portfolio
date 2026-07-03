import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import { resume } from "@/data/resume";

export const metadata: Metadata = {
  title: `${resume.fullName} | ${resume.title}`,
  description: resume.summary,
  keywords: [
    "Vedant Anil Waghunde",
    "Full Stack Developer",
    "Web Developer",
    "Software Engineer",
    "Portfolio",
    "Pune",
    "GitHub",
    "LeetCode",
  ],
  openGraph: {
    title: `${resume.fullName} | ${resume.title}`,
    description: resume.summary,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${resume.fullName} | ${resume.title}`,
    description: resume.summary,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent selection:text-background"
      >
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
