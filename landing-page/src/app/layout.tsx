import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Mastery Bundle | 1000+ Ready-to-Use Prompts",
  description: "Copy-paste prompts for ChatGPT, Claude, Gemini & more. Organized by business type. Save hours, get better results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
