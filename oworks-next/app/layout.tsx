import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Healthcare Branding and Marketing Agency Bengaluru — Oworks",
  description: "Healthcare branding, video production, digital communication and brand experience from Oworks, based in Bengaluru and working across Kalyan Karnataka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} font-sans antialiased`}>
      <body className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-accent-ink">
        {children}
      </body>
    </html>
  );
}
