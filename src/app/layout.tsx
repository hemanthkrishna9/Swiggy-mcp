import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swiggy Super Agent — One agent for Food, Instamart & Dineout",
  description:
    "A unified AI concierge for Swiggy. Built to ship on Swiggy MCP — Food, Instamart and Dineout in a single conversational surface.",
  themeColor: "#0B0B0F",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0B0B0F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-bg">
      <body className="bg-bg text-ink antialiased">{children}</body>
    </html>
  );
}
