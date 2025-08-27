import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Minimal Product Redirect",
  description: "Lightweight modern product card with redirect",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}


