import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Happyjoy Uzum Market",
  description: "Happyjoy Uzum Market",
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


