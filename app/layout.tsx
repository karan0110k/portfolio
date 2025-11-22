import type { Metadata } from "next";
import "./globals.css";
import type { Viewport } from "next";

export const metadata: Metadata = {
  title: "Karan Kalra | AI & Web Developer",
  description:
    "Portfolio of Karan Kalra, Computer Science and AI student specializing in AI, Machine Learning, Agentic AI, and Web Development.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a", // slate-950
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a href="#hero" className="sr-only">Skip to content</a>
        {children}
      </body>
    </html>
  );
}