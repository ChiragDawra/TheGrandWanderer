import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chirag Dawra — Portfolio",
  description: "[PLACEHOLDER: one-line pitch — real copy comes from §5 of the master plan]",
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
