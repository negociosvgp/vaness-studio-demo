import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaness Studio — Personalized Gifts",
  description: "Personalized Elegance for Every Occasion",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}