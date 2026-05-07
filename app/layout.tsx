import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Libro del Aventurero",
  description: "Shared land purchase payment tracker for two families",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[--color-background] text-[--color-on-surface]">
        {children}
      </body>
    </html>
  );
}
