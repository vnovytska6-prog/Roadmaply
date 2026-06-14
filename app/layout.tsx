import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roadmaply",
  description: "Turn career goals into clear study roadmaps."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
